"""Stock count (SPEC §4b): count a humidor by hand, resolve the differences, apply.

A count is a record in `counts`. While `open` it holds one row per cigar per
spot (shelf + compartment) in scope, with what Vitola expected there when the
row was taken, what the user counted, and what happened to any difference.
Nothing in stock changes until `apply`, which works on copies of purchases and
holdings, checks every row and the stock rule, and only then writes.
"""

from __future__ import annotations

from collections.abc import Iterable
from copy import deepcopy
from datetime import date
from typing import Any

from homeassistant.util import dt as dt_util

from .manager import EVENT_STOCK_COUNTED, Change, VitolaError, VitolaManager, _new_id, _now

OPEN = "open"
APPLIED = "applied"
UNDONE = "undone"

# What a difference can be explained by (SPEC §4b).
FEWER_ACTIONS = ("smoked", "given_away", "moved", "written_off")
MORE_ACTIONS = ("moved_here", "still_here", "quantity")
WRITE_OFF_REASONS = ("lost", "damaged", "unknown")
TAKE_BACK = ("smoked", "given_away", "written_off")

# Purchase fields a count may change; undo puts exactly these back.
_PURCHASE_FIELDS = (
    "quantity",
    "smoked_count",
    "given_away_count",
    "given_away",
    "written_off_count",
    "written_off",
)

Spot = tuple[str | None, str | None]
Key = tuple[str | None, str | None, str]  # shelf, compartment, cigar_id


# ----- reading -------------------------------------------------------------------


def _today() -> str:
    return dt_util.now().date().isoformat()


def _key(row: dict[str, Any]) -> Key:
    return (row["shelf"], row["compartment"], row["cigar_id"])


def _spot_text(shelf: str | None, compartment: str | None) -> str:
    if not shelf:
        return "outside any shelf"
    return f"{shelf} / {compartment}" if compartment else shelf


def in_scope(count: dict[str, Any], humidor_id: str, shelf: str | None) -> bool:
    """Whether a spot in a humidor is part of this count."""
    return humidor_id == count["humidor_id"] and (count["shelf"] is None or shelf == count["shelf"])


def _current(
    manager: VitolaManager, count: dict[str, Any], holdings: Iterable[dict[str, Any]] | None = None
) -> dict[Key, dict[str, int]]:
    """Holdings in scope now, grouped by spot and cigar: {key: {holding_id: quantity}}."""
    purchases = manager.data["purchases"]
    out: dict[Key, dict[str, int]] = {}
    for h in manager.data["holdings"].values() if holdings is None else holdings:
        if not in_scope(count, h["humidor_id"], h["shelf"]):
            continue
        key = (h["shelf"] or None, h.get("compartment") or None, purchases[h["purchase_id"]]["cigar_id"])
        out.setdefault(key, {})[h["id"]] = h["quantity"]
    return out


def open_count(manager: VitolaManager, humidor_id: str) -> dict[str, Any] | None:
    return next(
        (c for c in manager.data["counts"].values() if c["humidor_id"] == humidor_id and c["status"] == OPEN),
        None,
    )


def last_counted(manager: VitolaManager, humidor_id: str) -> str | None:
    """When the humidor (or a shelf of it) was last counted, or None."""
    return max(
        (
            c["applied_at"]
            for c in manager.data["counts"].values()
            if c["humidor_id"] == humidor_id and c["status"] == APPLIED
        ),
        default=None,
    )


def _get_open(manager: VitolaManager, count_id: str) -> dict[str, Any]:
    count = manager.get("counts", count_id)
    if count["status"] != OPEN:
        raise VitolaError("invalid", "This count is already finished")
    return count


def _check_scope(manager: VitolaManager, count: dict[str, Any]) -> dict[str, Any]:
    humidor = manager.data["humidors"].get(count["humidor_id"])
    if humidor is None:
        raise VitolaError("not_found", "That humidor is gone; discard this count")
    if count["shelf"] is not None and count["shelf"] not in humidor["shelves"]:
        raise VitolaError("invalid", f"{humidor['name']} has no shelf {count['shelf']} any more; discard this count")
    return humidor


def _row(key: Key, holdings: dict[str, int], *, found: bool = False) -> dict[str, Any]:
    return {
        "id": _new_id(),
        "shelf": key[0],
        "compartment": key[1],
        "cigar_id": key[2],
        "expected": sum(holdings.values()),
        "holdings": dict(holdings),
        "counted": None,
        "found": found,
        "resolutions": [],
    }


def changed_rows(manager: VitolaManager, count: dict[str, Any]) -> list[dict[str, Any]]:
    """Rows whose stock changed since they were taken, and cigars newly in scope."""
    now = _current(manager, count)
    out = []
    seen: set[Key] = set()
    for row in count["rows"]:
        key = _key(row)
        seen.add(key)
        current = now.get(key, {})
        if current != row["holdings"]:
            out.append(_change(manager, row, current))
    for key, current in now.items():
        if key not in seen:
            out.append(_change(manager, {"id": None, "shelf": key[0], "compartment": key[1], "cigar_id": key[2], "expected": 0}, current))
    return out


def _change(manager: VitolaManager, row: dict[str, Any], current: dict[str, int]) -> dict[str, Any]:
    return {
        "row_id": row["id"],
        "shelf": row["shelf"],
        "compartment": row["compartment"],
        "cigar_id": row["cigar_id"],
        "cigar": manager.cigar_label(row["cigar_id"]),
        "before": row["expected"],
        "after": sum(current.values()),
    }


# ----- an open count -------------------------------------------------------------------


def start(manager: VitolaManager, humidor_id: str, shelf: str | None, user_id: str | None) -> dict[str, Any]:
    """Open a count of a whole humidor (shelf None) or one shelf."""
    humidor = manager.get("humidors", humidor_id)
    shelf = shelf or None
    if shelf is not None and shelf not in humidor["shelves"]:
        raise VitolaError("invalid", f"{humidor['name']} has no shelf named {shelf}")
    if open_count(manager, humidor_id):
        raise VitolaError("count_open", f"A count of {humidor['name']} is already open; resume or discard it")
    now = _now()
    count: dict[str, Any] = {
        "id": _new_id(),
        "humidor_id": humidor_id,
        "humidor_name": humidor["name"],
        "shelf": shelf,
        "status": OPEN,
        "step": 0,
        "started_at": now,
        "started_by": user_id,
        "created_at": now,
        "updated_at": now,
        "created_by": user_id,
        "rows": [],
        "applied_at": None,
        "applied_by": None,
        "applied_by_name": None,
        "rows_checked": 0,
        "differences": [],
        "changes": None,
        "undone_at": None,
    }
    count["rows"] = [_row(key, holdings) for key, holdings in sorted(_current(manager, count).items(), key=_sort_key)]
    manager.data["counts"][count["id"]] = count
    manager._changed(Change("created", "counts", count["id"]))  # noqa: SLF001
    return count


def _sort_key(item: tuple[Key, Any]) -> tuple[str, str, str]:
    shelf, compartment, cigar = item[0]
    return (shelf or "", compartment or "", cigar)


def _touch(manager: VitolaManager, count: dict[str, Any]) -> dict[str, Any]:
    count["updated_at"] = _now()
    manager._changed(Change("updated", "counts", count["id"]))  # noqa: SLF001
    return count


def _find_row(count: dict[str, Any], row_id: str) -> dict[str, Any]:
    for row in count["rows"]:
        if row["id"] == row_id:
            return row
    raise VitolaError("not_found", f"No row {row_id} in this count")


def set_rows(
    manager: VitolaManager, count_id: str, rows: list[dict[str, Any]], step: int | None = None
) -> dict[str, Any]:
    """Save counts and reasons for some rows, and where the user is."""
    count = _get_open(manager, count_id)
    targets = [(_find_row(count, r["id"]), r) for r in rows]
    for _, values in targets:
        if values.get("counted") is not None and int(values["counted"]) < 0:
            raise VitolaError("invalid", "A count cannot be negative")
    for row, values in targets:
        if "counted" in values:
            row["counted"] = None if values["counted"] is None else int(values["counted"])
        if "resolutions" in values:
            row["resolutions"] = [dict(part) for part in values["resolutions"]]
    if step is not None:
        count["step"] = max(0, int(step))
    return _touch(manager, count)


def add_row(
    manager: VitolaManager,
    count_id: str,
    shelf: str | None,
    compartment: str | None,
    cigar_id: str,
    counted: int,
) -> dict[str, Any]:
    """A cigar found at a spot where Vitola listed none (or more of one it did)."""
    count = _get_open(manager, count_id)
    humidor = _check_scope(manager, count)
    shelf, compartment = shelf or None, (compartment or None) if shelf else None
    manager._check_shelf(humidor, shelf, compartment)  # noqa: SLF001
    if not in_scope(count, humidor["id"], shelf):
        raise VitolaError("invalid", "That spot is not part of this count")
    manager.get("cigars", cigar_id)
    if int(counted) < 0:
        raise VitolaError("invalid", "A count cannot be negative")
    key = (shelf, compartment, cigar_id)
    row = next((r for r in count["rows"] if _key(r) == key), None)
    if row is None:
        row = _row(key, {}, found=True)
        count["rows"].append(row)
    row["counted"] = int(counted)
    return _touch(manager, count)


def remove_row(manager: VitolaManager, count_id: str, row_id: str) -> dict[str, Any]:
    """Take back a found cigar added by mistake."""
    count = _get_open(manager, count_id)
    row = _find_row(count, row_id)
    if not row["found"] or row["expected"]:
        raise VitolaError("invalid", "Only a found cigar can be removed; count it as 0 instead")
    count["rows"].remove(row)
    return _touch(manager, count)


def refresh(manager: VitolaManager, count_id: str) -> dict[str, Any]:
    """Take the new numbers of changed rows as expected and ask for them again."""
    count = _get_open(manager, count_id)
    _check_scope(manager, count)
    now = _current(manager, count)
    keep = []
    seen: set[Key] = set()
    for row in count["rows"]:
        key = _key(row)
        seen.add(key)
        current = now.get(key, {})
        if current != row["holdings"]:
            row["holdings"] = dict(current)
            row["expected"] = sum(current.values())
            row["counted"] = None
            row["resolutions"] = []
            if not current and not row["found"]:
                continue  # nothing expected there any more
        keep.append(row)
    for key, current in sorted(now.items(), key=_sort_key):
        if key not in seen:
            keep.append(_row(key, current))
    count["rows"] = keep
    return _touch(manager, count)


def discard(manager: VitolaManager, count_id: str) -> None:
    """Throw an open count away. Nothing in stock changed."""
    _get_open(manager, count_id)
    del manager.data["counts"][count_id]
    manager._changed(Change("deleted", "counts", count_id))  # noqa: SLF001


def view(manager: VitolaManager, count_id: str) -> dict[str, Any]:
    """A count with what changed in stock since its rows were taken."""
    count = manager.get("counts", count_id)
    changed = changed_rows(manager, count) if count["status"] == OPEN else []
    return {"count": count, "changed": changed}


# ----- apply -------------------------------------------------------------------------


class _Work:
    """Copies of purchases and holdings that apply changes; written back only if all is well."""

    def __init__(self, manager: VitolaManager, count: dict[str, Any], humidor: dict[str, Any]) -> None:
        self.manager = manager
        self.count = count
        self.humidor = humidor
        self.purchases = deepcopy(manager.data["purchases"])
        self.holdings = deepcopy(manager.data["holdings"])
        self.where = ""

    def fail(self, message: str) -> None:
        raise VitolaError("invalid", f"{self.where}: {message}" if self.where else message)

    def resting(self, purchase_id: str) -> str:
        return self.manager.resting_since(purchase_id)

    def at(self, humidor_id: str, shelf: str | None, compartment: str | None, cigar_id: str) -> list[dict[str, Any]]:
        return [
            h
            for h in self.holdings.values()
            if h["humidor_id"] == humidor_id
            and (h["shelf"] or None) == shelf
            and (h.get("compartment") or None) == compartment
            and self.purchases[h["purchase_id"]]["cigar_id"] == cigar_id
        ]

    def take_from_spot(self, row: dict[str, Any], n: int) -> list[tuple[str, int]]:
        """Take n sticks of the row's cigar at its spot, oldest purchase first."""
        found = sorted(
            self.at(self.humidor["id"], row["shelf"], row["compartment"], row["cigar_id"]),
            key=lambda h: (self.resting(h["purchase_id"]), h["id"]),
        )
        if sum(h["quantity"] for h in found) < n:
            self.fail(f"there aren't {n} sticks there to take")
        taken: list[tuple[str, int]] = []
        for h in found:
            if not n:
                break
            k = min(n, h["quantity"])
            self.take(h, k)
            taken.append((h["purchase_id"], k))
            n -= k
        return taken

    def take(self, holding: dict[str, Any], n: int) -> None:
        holding["quantity"] -= n
        if holding["quantity"] == 0:
            del self.holdings[holding["id"]]

    def put(self, purchase_id: str, humidor_id: str, shelf: str | None, compartment: str | None, n: int) -> None:
        for h in self.holdings.values():
            if (
                h["purchase_id"] == purchase_id
                and h["humidor_id"] == humidor_id
                and (h["shelf"] or None) == shelf
                and (h.get("compartment") or None) == compartment
            ):
                h["quantity"] += n
                return
        new = {
            "id": _new_id(),
            "purchase_id": purchase_id,
            "humidor_id": humidor_id,
            "shelf": shelf,
            "compartment": compartment,
            "quantity": n,
        }
        self.holdings[new["id"]] = new

    def purchase_of_cigar(self, purchase_id: str | None, cigar_id: str) -> dict[str, Any]:
        purchase = self.purchases.get(purchase_id or "")
        if purchase is None:
            self.fail("pick the purchase")
        if purchase["cigar_id"] != cigar_id:
            self.fail("that purchase is a different cigar")
        return purchase


def _target(manager: VitolaManager, part: dict[str, Any]) -> tuple[str, str | None, str | None]:
    humidor = manager.get("humidors", part.get("humidor_id"))
    shelf = part.get("shelf") or None
    compartment = (part.get("compartment") or None) if shelf else None
    manager._check_shelf(humidor, shelf, compartment)  # noqa: SLF001
    return humidor["id"], shelf, compartment


def _date(value: Any) -> str:
    if not value:
        return _today()
    try:
        return date.fromisoformat(str(value)[:10]).isoformat()
    except ValueError as err:
        raise VitolaError("invalid", f"Not a date: {value}") from err


def _part_quantity(work: _Work, part: dict[str, Any]) -> int:
    try:
        n = int(part.get("quantity") or 0)
    except (TypeError, ValueError):
        n = 0
    if n < 1:
        work.fail("each reason needs at least 1 stick")
    return n


def _incoming(manager: VitolaManager, count: dict[str, Any]) -> dict[str, int]:
    """Sticks each row receives from moves inside this count, by row id."""
    by_key = {_key(r): r for r in count["rows"]}
    incoming: dict[str, int] = {}
    for row in count["rows"]:
        # Only a row with fewer sticks than expected can send any away.
        if row["counted"] is None or row["counted"] >= row["expected"]:
            continue
        for part in row["resolutions"]:
            if part.get("action") != "moved" or part.get("humidor_id") != count["humidor_id"]:
                continue
            shelf = part.get("shelf") or None
            compartment = (part.get("compartment") or None) if shelf else None
            if not in_scope(count, count["humidor_id"], shelf):
                continue
            target = by_key.get((shelf, compartment, row["cigar_id"]))
            if target is None:
                raise VitolaError(
                    "invalid",
                    f"{manager.cigar_label(row['cigar_id'])} moved to {_spot_text(shelf, compartment)}, "
                    "but none were counted there; add them there as found",
                )
            if target is row:
                raise VitolaError("invalid", f"{manager.cigar_label(row['cigar_id'])} can't move to where it is")
            try:
                incoming[target["id"]] = incoming.get(target["id"], 0) + int(part.get("quantity") or 0)
            except (TypeError, ValueError):
                pass
    return incoming


def need(row: dict[str, Any], incoming: dict[str, int]) -> int:
    """Sticks the row's reasons must explain: below 0 missing, above 0 extra."""
    return int(row["counted"]) - row["expected"] - incoming.get(row["id"], 0)


def apply(manager: VitolaManager, count_id: str, user_id: str | None, user_name: str | None = None) -> dict[str, Any]:
    """Make stock match the count, all or nothing (SPEC §4b)."""
    count = _get_open(manager, count_id)
    humidor = _check_scope(manager, count)
    if changed_rows(manager, count):
        raise VitolaError("stale", "Stock changed since these rows were counted; count them again first")
    uncounted = [r for r in count["rows"] if r["counted"] is None]
    if uncounted:
        raise VitolaError("invalid", f"{len(uncounted)} {'row is' if len(uncounted) == 1 else 'rows are'} not counted yet")

    incoming = _incoming(manager, count)
    work = _Work(manager, count, humidor)
    differences = []

    def label(row: dict[str, Any]) -> str:
        return f"{manager.cigar_label(row['cigar_id'])} ({_spot_text(row['shelf'], row['compartment'])})"

    # Check every row's reasons against its difference.
    for row in count["rows"]:
        work.where = label(row)
        n = need(row, incoming)
        parts = row["resolutions"]
        allowed = FEWER_ACTIONS if n < 0 else MORE_ACTIONS
        if n == 0:
            parts = []
        moved_in = incoming.get(row["id"], 0)
        if moved_in and n < 0:
            work.fail(
                f"{moved_in} moved here from elsewhere in this count, so {row['expected'] + moved_in} "
                f"should be here, but {row['counted']} were counted"
            )
        for part in parts:
            if part.get("action") not in allowed:
                work.fail(f"{part.get('action')} doesn't fit {'missing' if n < 0 else 'extra'} sticks")
        total = sum(_part_quantity(work, p) for p in parts)
        if total != abs(n):
            work.fail(
                f"{abs(n)} {'missing' if n < 0 else 'extra'} {'stick' if abs(n) == 1 else 'sticks'}, "
                f"but the reasons cover {total}"
            )

    # Missing sticks first: take them all, then say where they went.
    taken: list[tuple[dict[str, Any], dict[str, Any], list[tuple[str, int]]]] = []
    for row in count["rows"]:
        work.where = label(row)
        if need(row, incoming) < 0:
            for part in row["resolutions"]:
                taken.append((row, part, work.take_from_spot(row, int(part["quantity"]))))
    for row, part, lots in taken:
        work.where = label(row)
        _fewer(manager, work, count, part, lots)

    # Then extra sticks.
    for row in count["rows"]:
        work.where = label(row)
        if need(row, incoming) > 0:
            for part in row["resolutions"]:
                _more(manager, work, count, row, part)

    # Check: every row ends at its count, nothing lands uncounted, every purchase adds up.
    work.where = ""
    end = _current(manager, count, work.holdings.values())
    counted = {_key(r): r for r in count["rows"]}
    for key, holdings in end.items():
        row = counted.get(key)
        got = sum(holdings.values())
        if row is None:
            work.fail(f"{manager.cigar_label(key[2])} would end up at {_spot_text(key[0], key[1])}, which wasn't counted")
        elif got != row["counted"]:
            work.fail(f"{label(row)} would end at {got}, not the {row['counted']} counted")
    for key, row in counted.items():
        if key not in end and row["counted"]:
            work.fail(f"{label(row)} would end at 0, not the {row['counted']} counted")
    changes = _diff(manager, work)
    _check_sum(work, {c["purchase_id"] for c in changes["purchases"]})

    # All good: write.
    now = _now()
    for change in changes["purchases"]:
        purchase = manager.data["purchases"][change["purchase_id"]]
        purchase.update(deepcopy(change["after"]))
        purchase["updated_at"] = now
    manager.data["holdings"].clear()
    manager.data["holdings"].update(work.holdings)

    for row in count["rows"]:
        if row["counted"] != row["expected"] or (row["resolutions"] and need(row, incoming)):
            differences.append(
                {
                    "row_id": row["id"],
                    "cigar_id": row["cigar_id"],
                    "cigar": manager.cigar_label(row["cigar_id"]),
                    "shelf": row["shelf"],
                    "compartment": row["compartment"],
                    "expected": row["expected"],
                    "counted": row["counted"],
                    "found": row["found"],
                    "moved_in": incoming.get(row["id"], 0),
                    "resolutions": [_describe(manager, p) for p in row["resolutions"]] if need(row, incoming) else [],
                }
            )
    count.update(
        {
            "status": APPLIED,
            "applied_at": now,
            "applied_by": user_id,
            "applied_by_name": user_name,
            "rows_checked": len(count["rows"]),
            "differences": differences,
            "changes": changes,
            "updated_at": now,
        }
    )
    manager._changed(Change("stock", "holdings", None))  # noqa: SLF001
    manager._changed(Change("updated", "counts", count_id))  # noqa: SLF001
    manager._fire(  # noqa: SLF001
        EVENT_STOCK_COUNTED,
        {
            "count_id": count_id,
            "humidor_id": count["humidor_id"],
            "humidor": humidor["name"],
            "shelf": count["shelf"],
            "rows_checked": count["rows_checked"],
            "differences": len(differences),
        },
    )
    return count


def _fewer(
    manager: VitolaManager,
    work: _Work,
    count: dict[str, Any],
    part: dict[str, Any],
    lots: list[tuple[str, int]],
) -> None:
    action = part["action"]
    on = _date(part.get("on")) if action != "moved" else None
    if action == "moved":
        target = _target(manager, part)
    if action == "written_off" and (part.get("reason") or "unknown") not in WRITE_OFF_REASONS:
        work.fail(f"unknown reason {part.get('reason')}")
    for purchase_id, k in lots:
        purchase = work.purchases[purchase_id]
        if action == "smoked":
            purchase["smoked_count"] += k
        elif action == "given_away":
            purchase["given_away_count"] += k
            purchase["given_away"].append(
                {"quantity": k, "to": str(part.get("to") or "").strip(), "on": on, "count_id": count["id"]}
            )
        elif action == "written_off":
            purchase["written_off_count"] += k
            purchase["written_off"].append(
                {"quantity": k, "reason": part.get("reason") or "unknown", "on": on, "count_id": count["id"]}
            )
        else:
            work.put(purchase_id, *target, k)


def _more(manager: VitolaManager, work: _Work, count: dict[str, Any], row: dict[str, Any], part: dict[str, Any]) -> None:
    action = part["action"]
    k = int(part["quantity"])
    spot = (count["humidor_id"], row["shelf"], row["compartment"])
    if action == "moved_here":
        source = work.holdings.get(part.get("holding_id") or "")
        if source is None:
            work.fail("pick where they came from")
        if in_scope(count, source["humidor_id"], source["shelf"]):
            work.fail("that place is part of this count; say the sticks moved from there instead")
        if work.purchases[source["purchase_id"]]["cigar_id"] != row["cigar_id"]:
            work.fail("those sticks are a different cigar")
        if source["quantity"] < k:
            work.fail(f"there are only {source['quantity']} sticks there")
        work.take(source, k)
        work.put(source["purchase_id"], *spot, k)
        return
    purchase = work.purchase_of_cigar(part.get("purchase_id"), row["cigar_id"])
    if action == "quantity":
        purchase["quantity"] += k
    else:
        what = part.get("from")
        if what not in TAKE_BACK:
            work.fail("say whether it was marked smoked, given away or written off")
        available = purchase[f"{what}_count"]
        if what == "smoked":
            # A smoke with a review stays smoked.
            available -= sum(
                1 for r in manager.data["reviews"].values() if r["purchase_id"] == purchase["id"]
            )
            # So does the stick of a smoke that is still going: it comes back
            # only by cancelling that smoke.
            available -= sum(
                1 for s in manager.data["sessions"].values() if s["purchase_id"] == purchase["id"]
            )
        if what == "given_away":
            # A stick a guest smoked at a gathering stays with the gathering.
            available -= sum(e["quantity"] for e in purchase[what] if e.get("gathering_id"))
        if available < k:
            work.fail(f"only {max(available, 0)} of that purchase can be taken back from {what.replace('_', ' ')}")
        purchase[f"{what}_count"] -= k
        if what in ("given_away", "written_off"):
            _shorten(purchase[what], k)
    work.put(purchase["id"], *spot, k)


def _shorten(entries: list[dict[str, Any]], k: int) -> None:
    """Take k sticks off a give-away or write-off list, newest first.

    Give-aways made at a gathering are left alone."""
    for entry in reversed(list(entries)):
        if not k:
            return
        if entry.get("gathering_id"):
            continue
        n = min(k, entry["quantity"])
        entry["quantity"] -= n
        k -= n
        if entry["quantity"] == 0:
            entries.remove(entry)


def _describe(manager: VitolaManager, part: dict[str, Any]) -> dict[str, Any]:
    """A reason as the history shows it, with names kept in case records go."""
    out = dict(part)
    if part.get("humidor_id"):
        humidor = manager.data["humidors"].get(part["humidor_id"])
        out["humidor"] = humidor["name"] if humidor else None
    if part.get("holding_id"):
        source = manager.data["holdings"].get(part["holding_id"])
        if source:
            humidor = manager.data["humidors"].get(source["humidor_id"])
            out["from_spot"] = {
                "humidor": humidor["name"] if humidor else None,
                "shelf": source["shelf"],
                "compartment": source.get("compartment"),
            }
    return out


def _spot_of(h: dict[str, Any]) -> tuple[str, str, str | None, str | None]:
    return (h["purchase_id"], h["humidor_id"], h["shelf"] or None, h.get("compartment") or None)


def _totals(holdings: Iterable[dict[str, Any]]) -> dict[tuple[str, str, str | None, str | None], int]:
    out: dict[tuple[str, str, str | None, str | None], int] = {}
    for h in holdings:
        out[_spot_of(h)] = out.get(_spot_of(h), 0) + h["quantity"]
    return out


def _diff(manager: VitolaManager, work: _Work) -> dict[str, list[dict[str, Any]]]:
    """Before and after of every holding spot and purchase the count changes."""
    before, after = _totals(manager.data["holdings"].values()), _totals(work.holdings.values())
    holdings = [
        {
            "purchase_id": spot[0],
            "humidor_id": spot[1],
            "shelf": spot[2],
            "compartment": spot[3],
            "before": before.get(spot, 0),
            "after": after.get(spot, 0),
        }
        for spot in sorted(set(before) | set(after), key=str)
        if before.get(spot, 0) != after.get(spot, 0)
    ]
    purchases = []
    for purchase_id, new in work.purchases.items():
        old = manager.data["purchases"][purchase_id]
        old_fields = {f: deepcopy(old.get(f)) for f in _PURCHASE_FIELDS}
        new_fields = {f: deepcopy(new.get(f)) for f in _PURCHASE_FIELDS}
        if old_fields != new_fields:
            purchases.append({"purchase_id": purchase_id, "before": old_fields, "after": new_fields})
    touched = {h["purchase_id"] for h in holdings} - {p["purchase_id"] for p in purchases}
    for purchase_id in sorted(touched):
        fields = {f: deepcopy(work.purchases[purchase_id].get(f)) for f in _PURCHASE_FIELDS}
        purchases.append({"purchase_id": purchase_id, "before": fields, "after": deepcopy(fields)})
    return {"holdings": holdings, "purchases": purchases}


def _check_sum(work: _Work, purchase_ids: set[str]) -> None:
    placed: dict[str, int] = {}
    for h in work.holdings.values():
        placed[h["purchase_id"]] = placed.get(h["purchase_id"], 0) + h["quantity"]
    for purchase_id in purchase_ids:
        p = work.purchases[purchase_id]
        if (
            placed.get(purchase_id, 0) + p["smoked_count"] + p["given_away_count"] + p["written_off_count"]
            != p["quantity"]
            or sum(e["quantity"] for e in p["given_away"]) != p["given_away_count"]
            or sum(e["quantity"] for e in p["written_off"]) != p["written_off_count"]
        ):
            work.fail(f"the sticks of {work.manager.cigar_label(p['cigar_id'])} wouldn't add up")


# ----- undo ---------------------------------------------------------------------------


def undo(manager: VitolaManager, count_id: str) -> dict[str, Any]:
    """Put back what the most recent count changed, unless any of it changed since."""
    count = manager.get("counts", count_id)
    if count["status"] != APPLIED:
        raise VitolaError("invalid", "Only an applied count can be undone")
    latest = max(
        (c for c in manager.data["counts"].values() if c["status"] == APPLIED),
        key=lambda c: c["applied_at"],
    )
    if latest["id"] != count_id:
        raise VitolaError("invalid", "Only the most recent count can be undone")

    data = manager.data
    changes = count["changes"] or {"holdings": [], "purchases": []}
    problems = []
    for change in changes["purchases"]:
        purchase = data["purchases"].get(change["purchase_id"])
        if purchase is None:
            problems.append("a purchase it changed was deleted")
            continue
        if {f: purchase.get(f) for f in _PURCHASE_FIELDS} != change["after"]:
            problems.append(f"{manager.cigar_label(purchase['cigar_id'])} was smoked, given away or changed since")
    now = _totals(data["holdings"].values())
    for change in changes["holdings"]:
        spot = (change["purchase_id"], change["humidor_id"], change["shelf"], change["compartment"])
        if now.get(spot, 0) != change["after"]:
            purchase = data["purchases"].get(change["purchase_id"])
            name = manager.cigar_label(purchase["cigar_id"]) if purchase else "a purchase"
            problems.append(f"sticks of {name} at {_spot_text(change['shelf'], change['compartment'])} changed since")
        elif change["before"] and change["humidor_id"] not in data["humidors"]:
            problems.append("a humidor it moved sticks from was deleted")
    if problems:
        raise VitolaError("in_use", "Can't undo: " + "; ".join(sorted(set(problems))) + ".")

    stamp = _now()
    for change in changes["purchases"]:
        purchase = data["purchases"][change["purchase_id"]]
        purchase.update(deepcopy(change["before"]))
        purchase["updated_at"] = stamp
    for change in changes["holdings"]:
        spot = (change["purchase_id"], change["humidor_id"], change["shelf"], change["compartment"])
        matching = [h for h in data["holdings"].values() if _spot_of(h) == spot]
        for h in matching[1:]:
            del data["holdings"][h["id"]]
        if change["before"] == 0:
            if matching:
                del data["holdings"][matching[0]["id"]]
        elif matching:
            matching[0]["quantity"] = change["before"]
        else:
            holding = {
                "id": _new_id(),
                "purchase_id": spot[0],
                "humidor_id": spot[1],
                "shelf": spot[2],
                "compartment": spot[3],
                "quantity": change["before"],
            }
            data["holdings"][holding["id"]] = holding
    count["status"] = UNDONE
    count["undone_at"] = stamp
    count["updated_at"] = stamp
    manager._changed(Change("stock", "holdings", None))  # noqa: SLF001
    manager._changed(Change("updated", "counts", count_id))  # noqa: SLF001
    return count
