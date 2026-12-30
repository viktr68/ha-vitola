"""Translations of the backend (SPEC §6c): files, keys, English unchanged, every other language where it shows."""

from __future__ import annotations

import ast
import json
from pathlib import Path
import re
from typing import Any

import pytest
import voluptuous as vol

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers.translation import async_get_translations

from custom_components.vitola import messages
from custom_components.vitola.bandscan import BandScanError
from custom_components.vitola.calendar import calendar_events
from custom_components.vitola.const import COLLECTIONS, DOMAIN
from custom_components.vitola.flavors import FLAVOR_WHEEL
from custom_components.vitola.linkreader import LinkError
from custom_components.vitola.manager import _SINGULAR, VitolaError, cant_undo, not_found
from custom_components.vitola.messages import Items, Msg, plain, plural, render, wire
from custom_components.vitola.models import STRENGTHS
from custom_components.vitola.pairings import FAMILIES, KINDS
from custom_components.vitola.photos import PhotoError

INTEGRATION = Path(__file__).parent.parent / "custom_components" / "vitola"
# Vitola's languages: English is the source, the others are checked against it.
TRANSLATED = ("sv", "es", "de", "fr", "nl", "it")
# Languages that hold only the texts that differ from English; the rest falls back key by key.
PARTIAL = ("en-GB",)
LANGUAGES = ("en", *TRANSLATED, *PARTIAL)
# Home Assistant languages that get a copy of a Vitola language's translations file (HA loads
# translations/<its language>.json and English, never the base language).
REGIONAL = {"es-419": "es"}
PLACEHOLDER = re.compile(r"\{(\w+)\}")


def _load(folder: str, lang: str) -> dict[str, Any]:
    return json.loads((INTEGRATION / folder / f"{lang}.json").read_text(encoding="utf-8"))


def _flat(tree: dict[str, Any], prefix: str = "") -> dict[str, Any]:
    out: dict[str, Any] = {}
    for key, value in tree.items():
        if isinstance(value, dict):
            out |= _flat(value, f"{prefix}{key}.")
        else:
            out[f"{prefix}{key}"] = value
    return out


# ----- the files ------------------------------------------------------------------------


@pytest.mark.parametrize("lang", TRANSLATED)
@pytest.mark.parametrize("folder", ["translations", "strings"])
def test_same_keys_and_placeholders(folder: str, lang: str) -> None:
    """Every key of a language exists in English and the other way round, with the same placeholders."""
    en, other = _flat(_load(folder, "en")), _flat(_load(folder, lang))
    assert set(other) - set(en) == set(), "keys English lacks"
    assert set(en) - set(other) == set(), "English keys it lacks"
    for key, text in en.items():
        assert set(PLACEHOLDER.findall(text)) == set(PLACEHOLDER.findall(other[key])), key


@pytest.mark.parametrize("lang", PARTIAL)
@pytest.mark.parametrize("folder", ["translations", "strings"])
def test_partial_language_holds_only_what_differs(folder: str, lang: str) -> None:
    """Every key exists in English with the same placeholders, and every text is another one."""
    en, other = _flat(_load(folder, "en")), _flat(_load(folder, lang))
    assert other
    assert set(other) - set(en) == set(), "keys English lacks"
    for key, text in other.items():
        assert set(PLACEHOLDER.findall(text)) == set(PLACEHOLDER.findall(en[key])), key
        assert text != en[key], f"{key} is the English text; leave it out"


# The same list as frontend/test/i18n.test.ts.
US_SPELLING = re.compile(
    r"color|flavor|favorite|\bgray|\baging|\bcenter|\bcatalog\b|\b(milli|centi)?meters?\b|\bliters?\b|\btoward\b"
    r"|\bdialog\b|canceled|labeled|\w(iz|yz)(e|ed|es|ing|ation)\b",
    re.IGNORECASE,
)


@pytest.mark.parametrize("folder", ["translations", "strings"])
def test_no_us_spelling_in_uk_english(folder: str) -> None:
    """In everything a UK user sees: the UK texts over the English ones."""
    seen = _flat(_load(folder, "en")) | _flat(_load(folder, "en-GB"))
    shown = {k: re.sub(r"\{\w+\}|\bsize[sd]?\b", "", v, flags=re.IGNORECASE) for k, v in seen.items()}
    assert {k: v for k, v in shown.items() if US_SPELLING.search(v)} == {}


async def test_home_assistant_shows_uk_english_over_english(hass: HomeAssistant, loaded_entry) -> None:
    """Home Assistant's loader finds the file by its own code and fills the rest from English."""
    texts = await async_get_translations(hass, "en-GB", "services", [DOMAIN])
    field = f"component.{DOMAIN}.services.add_purchase.fields"
    assert texts[f"{field}.aging_goal.name"] == "Ageing goal"
    assert texts[f"{field}.aging_goal.description"].startswith("How long the sticks should rest")
    exceptions = await async_get_translations(hass, "en-GB", "exceptions", [DOMAIN])
    assert exceptions[f"component.{DOMAIN}.exceptions.no_cigar.message"] == "No cigar {id}"


# Texts that are the same as the English on purpose, per language.
# Pure placeholders and "Vitola", in every language.
_SAME_STRINGS_ALL = {
    "notification.tag_title",
    "list.sentence",
    "restore.label",
    "restore.record_error",
    "count.spot",
    "count.row_label",
    "picker.span_years_months",
    "picker.reason",
}
SAME_STRINGS = {
    "sv": {
        "picker.answer_minutes",  # "under {minutes} min"
        "picker.strength_mild",
        "picker.strength_medium",
        "record.humidors",
        "record.imports",
        "records.humidors_one",
        "records.imports_one",
        "record.purchases",
        "collection.purchases",
        "collection.gatherings",
        # Flavor words that are the same in Swedish (frontend sv/flavor.ts `same`).
        "flavor.group_mineral",
        "flavor.cashew",
        "flavor.citrus",
        "flavor.espresso",
        "flavor.salt",
        "flavor.mineral",
        # Drink words that are the same.
        "drink.bourbon",
        "drink.gin",
        "drink.sherry",
        "drink.lager",
        "drink.ale",
        "drink.ipa",
        "drink.sour",
        "drink.espresso",
        "drink.mate",
        "drink.cola",
        "drink.root_beer",
        "drink.ginger_beer",
        "drink.family_cocktails",
    },
    "es": {
        "record.humidors",
        "records.humidors_one",
        # Flavor words that are the same in Spanish (frontend es/flavor.ts `same`).
        "flavor.group_floral_herbal",
        "flavor.group_mineral",
        "flavor.chocolate",
        "flavor.espresso",
        "flavor.floral",
        "flavor.mineral",
        # Drink words that are the same.
        "drink.bourbon",
        "drink.ipa",
        "drink.sour",
        "drink.espresso",
        "drink.mate",
        "drink.root_beer",
    },
    "de": {
        "picker.strength_mild",
        # Drink words that are the same.
        "drink.ipa",
        "drink.sour",
    },
    "fr": {
        "record.photos",
        "collection.photos",
        "records.photos_one",
        "records.photos_other",
        "flavor.caramel",
        "flavor.espresso",
        # Drink words that are the same.
        "drink.bourbon",
        "drink.gin",
        "drink.lager",
        "drink.ale",
        "drink.ipa",
        "drink.sour",
        "drink.long_drink",
        "drink.espresso",
        "drink.cola",
        "drink.root_beer",
        "drink.ginger_beer",
        "drink.family_cocktails",
    },
    "nl": {
        "notification.tag_open",  # "Open {name} in Vitola"
        "calendar.goal_weeks_one",  # "{count} week"
        "picker.weeks_one",
        "picker.strength_mild",
        "picker.strength_medium",
        "record.humidors",
        "record.imports",
        "collection.humidors",
        "collection.imports",
        "records.humidors_one",
        "records.humidors_other",
        "records.imports_one",
        "records.imports_other",
        # Flavor words that are the same in Dutch (frontend nl/flavor.ts `same`).
        "flavor.cashew",
        "flavor.citrus",
        "flavor.espresso",
        # Drink words that are the same.
        "drink.bourbon",
        "drink.gin",
        "drink.port",
        "drink.sherry",
        "drink.lager",
        "drink.ale",
        "drink.ipa",
        "drink.sour",
        "drink.espresso",
        "drink.mate",
        "drink.cola",
        "drink.root_beer",
        "drink.family_cocktails",
    },
    "it": {
        "record.humidors", "records.humidors_one", "import.files_one", "picker.answer_humidors", "flavor.espresso",
        # Drink words that are the same.
        "drink.bourbon",
        "drink.gin",
        "drink.sherry",
        "drink.ipa",
        "drink.sour",
        "drink.long_drink",
        "drink.espresso",
        "drink.mate",
        "drink.cola",
        "drink.root_beer",
        "drink.ginger_beer",
    },
}
SAME_EXCEPTIONS = {"message", "row_error", "count_row_error"}
SAME_EXCEPTIONS_IN = {"sv": {"person_line"}, "es": set(), "de": {"person_line"}, "fr": set(), "nl": set(), "it": set()}
# The rest of the Home Assistant file (names like "Medium" and "Normal" can be the same).
SAME_TRANSLATIONS = {
    "sv": {
        "selector.strength.options.mild",
        "selector.strength.options.medium",
        "selector.wishlist_priority.options.normal",
        "services.scan_band.fields.media_content_id.name",
        "entity.sensor.ready_to_smoke.unit_of_measurement",
    },
    "es": {
        "entity.sensor.humidification_age.state_attributes.humidification_low.state.false",  # No
        "entity.binary_sensor.humidity_alert.state_attributes.paused.state.false",  # No
        "selector.would_buy_again.options.no",
        "selector.packaging.options.sampler",
        "selector.wishlist_priority.options.normal",
    },
    "de": {
        "selector.packaging.options.sampler",
        "selector.strength.options.mild",
        "selector.wishlist_priority.options.normal",
    },
    "fr": {"services.log_review.fields.occasion.name"},
    "nl": {
        "selector.packaging.options.sampler",
        "selector.strength.options.mild",
        "selector.strength.options.medium",
        "services.log_review.fields.score.name",
        "services.finish_smoke.fields.score.name",
        "services.suggest_smoke.fields.humidors.name",
        "services.scan_band.fields.media_content_id.name",
    },
    "it": {
        "entity.sensor.humidification_age.state_attributes.humidification_low.state.false",  # No
        "entity.binary_sensor.humidity_alert.state_attributes.paused.state.false",  # No
        "selector.packaging.options.sampler",
        "selector.would_buy_again.options.no",
    },
}


@pytest.mark.parametrize("lang", TRANSLATED)
def test_language_is_translated(lang: str) -> None:
    """No text left as the English one, except words that are the same."""
    same_ok = _SAME_STRINGS_ALL | SAME_STRINGS[lang]
    en, other = _flat(_load("strings", "en")), _flat(_load("strings", lang))
    left = [k for k, v in en.items() if other[k] == v and k not in same_ok and re.search(r"[A-Za-z]{3}", v)]
    assert left == []
    exc_same_ok = SAME_EXCEPTIONS | SAME_EXCEPTIONS_IN[lang]
    en_exc, other_exc = _load("translations", "en")["exceptions"], _load("translations", lang)["exceptions"]
    left = [k for k in en_exc if en_exc[k] == other_exc[k] and k not in exc_same_ok]
    assert left == []
    en_all, other_all = _flat(_load("translations", "en")), _flat(_load("translations", lang))
    same = [k for k, v in en_all.items() if not k.startswith("exceptions.") and other_all[k] == v]
    assert set(same) <= SAME_TRANSLATIONS[lang], same


@pytest.mark.parametrize(("regional", "base"), sorted(REGIONAL.items()))
def test_regional_copy_is_its_base_language(regional: str, base: str) -> None:
    """Written by `npm run texts`; never edited by hand."""
    folder = INTEGRATION / "translations"
    assert (folder / f"{regional}.json").read_bytes() == (folder / f"{base}.json").read_bytes()
    # Vitola's own texts need no copy: they fall back to the base language.
    assert not (INTEGRATION / "strings" / f"{regional}.json").exists()
    assert render("delete_purchase_instead", regional) == render("delete_purchase_instead", base)
    assert render("calendar.smoked", regional, cigar="X", score="") == render("calendar.smoked", base, cigar="X", score="")


def test_no_other_language_files() -> None:
    """Every file in the two folders is a language the tests above cover."""
    assert {p.stem for p in (INTEGRATION / "translations").glob("*.json")} == set(LANGUAGES) | set(REGIONAL)
    assert {p.stem for p in (INTEGRATION / "strings").glob("*.json")} == set(LANGUAGES)


# Mirrors script/hassfest/translations.py for a custom integration, as far as it applies:
# HA's categories only, keys in lower snake case, texts non-empty, no HTML, placeholders
# well formed and not in single quotes, exceptions {key: {message}}.
_KEY = re.compile(r"^(?!.+[_-]{2})(?![_-])[a-z0-9-_]+(?<![_-])$")


def _key(value: Any) -> str:
    if not isinstance(value, str) or not _KEY.match(value):
        raise vol.Invalid(f"invalid translation key {value!r}")
    return value


def _text(value: Any) -> str:
    if not isinstance(value, str) or not value.strip():
        raise vol.Invalid("empty text")
    if value != value.strip():
        raise vol.Invalid(f"leading or trailing space in {value!r}")
    if re.search(r"<[a-z].*?>", value, re.IGNORECASE):
        raise vol.Invalid(f"HTML in {value!r}")
    if re.search(r"'\{\w*\}'", value):
        raise vol.Invalid(f"placeholder in single quotes in {value!r}")
    if value.count("{") != value.count("}") or re.search(r"\{(?!\w+\})", value):
        raise vol.Invalid(f"malformed placeholder in {value!r}")
    if "[%key:" in value:
        raise vol.Invalid("references are not resolved in custom integrations")
    return value


def _schema(required: type[vol.Marker]) -> vol.Schema:
    """`required` is vol.Optional for a partial language: hassfest checks only en.json, HA fills the rest from it."""
    fields = {_key: {required("name"): _text, required("description"): _text}}
    return vol.Schema(
        {
            vol.Optional("title"): _text,
            vol.Optional("config"): {
                vol.Optional("step"): {_key: {vol.Optional("title"): _text, vol.Optional("description"): _text, vol.Optional("data"): {_key: _text}}},
                vol.Optional("error"): {_key: _text},
                vol.Optional("abort"): {_key: _text},
            },
            vol.Optional("entity"): {
                _key: {
                    _key: {
                        vol.Optional("name"): _text,
                        vol.Optional("unit_of_measurement"): _text,
                        vol.Optional("state"): {_key: _text},
                        vol.Optional("state_attributes"): {
                            _key: {vol.Optional("name"): _text, vol.Optional("state"): {_key: _text}}
                        },
                    }
                }
            },
            vol.Optional("selector"): {_key: {required("options"): {_key: _text}}},
            vol.Optional("services"): {
                _key: {required("name"): _text, required("description"): _text, vol.Optional("fields"): fields}
            },
            vol.Optional("exceptions"): {_key: {vol.Required("message"): _text}},
            vol.Optional("issues"): {_key: dict},
            vol.Optional("options"): dict,
            vol.Optional("device"): dict,
            vol.Optional("device_automation"): dict,
            vol.Optional("system_health"): dict,
        }
    )


@pytest.mark.parametrize("lang", (*LANGUAGES, *REGIONAL))
def test_translation_file_passes_hassfest_rules(lang: str) -> None:
    _schema(vol.Optional if lang in PARTIAL else vol.Required)(_load("translations", lang))


@pytest.mark.parametrize("lang", LANGUAGES)
def test_strings_file_is_well_formed(lang: str) -> None:
    data = _load("strings", lang)
    vol.Schema({_key: {_key: _text}})(data)


def test_no_english_exception_ends_with_a_period() -> None:
    """Home Assistant drops it; a text that needs one lives in strings and goes in `message`."""
    for key, entry in _load("translations", "en")["exceptions"].items():
        assert not entry["message"].endswith("."), key


# ----- every key the code uses exists --------------------------------------------------


def _used_keys() -> set[str]:
    """Literal keys passed to VitolaError, Msg, plural and the error classes, from the source."""
    prefixes = {"LinkError": "link.", "PhotoError": "photo.", "BandScanError": "bandscan.", "fail": "count."}
    keys: set[str] = set()
    for path in INTEGRATION.glob("*.py"):
        for node in ast.walk(ast.parse(path.read_text(encoding="utf-8"))):
            if not isinstance(node, ast.Call):
                continue
            func = node.func
            name = func.id if isinstance(func, ast.Name) else getattr(func, "attr", None)

            def literal(i: int) -> str | None:
                arg = node.args[i] if len(node.args) > i else None
                return arg.value if isinstance(arg, ast.Constant) and isinstance(arg.value, str) else None

            if name in ("VitolaError", "_error") and literal(1):
                keys.add(literal(1))
            elif name in ("Msg", "render", "BackupError", "SheetError", "GuestError") and literal(0):
                keys.add(literal(0))
            elif name in prefixes and literal(0):
                keys.add(prefixes[name] + literal(0))
            elif name == "plural" and literal(0):
                keys |= {f"{literal(0)}_one", f"{literal(0)}_other"}
            elif name == "text" and path.name == "calendar.py" and literal(0):
                keys.add(f"calendar.{literal(0)}")
    return keys


def _dynamic_keys() -> set[str]:
    """Keys the code builds from a value."""
    keys = {f"no_{word.replace(' ', '_')}" for word in _SINGULAR.values()} | {"no_record"}
    keys |= {f"use_{c}_action" for c in ("purchase", "review", "photo")}
    for collection in COLLECTIONS:
        keys |= {f"record.{collection}", f"collection.{collection}"}
        keys |= {f"records.{collection}_one", f"records.{collection}_other"}
    keys |= {f"count.from_{what}" for what in ("smoked", "given_away", "written_off")}
    keys |= {f"count.cover_{kind}_{form}" for kind in ("missing", "extra") for form in ("one", "other")}
    keys |= {f"count_uncounted_{form}" for form in ("one", "other")}
    keys |= {f"place_gatherings_{form}" for form in ("one", "other")}
    keys |= {f"picker.strength_{s}" for s in STRENGTHS}
    keys |= {f"flavor.{tag.replace(' ', '_')}" for tags in FLAVOR_WHEEL.values() for tag in tags}  # like.py
    keys |= {f"flavor.group_{group}" for group in FLAVOR_WHEEL}
    keys |= {f"calendar.{base}_{form}" for base in ("sticks", "goal_days", "goal_weeks", "goal_months", "calibration_every") for form in ("one", "other")}
    keys |= {f"drink.{kind}" for kind in KINDS} | {f"drink.family_{family}" for family in FAMILIES}
    keys |= {f"pairing.how_{by}" for by in ("smokes", "wrapper", "strength_smokes", "strength_wrapper")}
    # Picked by a condition, or passed on by a class.
    keys |= {"pairing.as_medium", "pairing.as_full", "pairing.own_this", "pairing.own_alike"}
    keys |= {"count.misfit_missing", "count.misfit_extra", "link.not_page", "link.not_picture"}
    keys |= {"picker.answer_liked", "picker.answer_new", "picker.minutes", "picker.minutes_own"}
    keys |= {"band_scan_failed", "message"}
    keys |= {"places.home_indoor", "places.home_outdoor"}  # storage.DEFAULT_PLACES
    return keys


def test_every_key_used_exists_in_english() -> None:
    used = _used_keys() | _dynamic_keys()
    assert len(used) > 200
    missing = sorted(k for k in used if messages.template(k, "en") is None)
    assert missing == []


def test_every_english_key_is_used() -> None:
    """No leftovers: every exception and strings key is used somewhere."""
    used = _used_keys() | _dynamic_keys()
    exceptions = set(_load("translations", "en")["exceptions"])
    strings = set(_flat(_load("strings", "en")))
    assert sorted((exceptions | strings) - used) == []


# ----- English stays as it was ----------------------------------------------------------


@pytest.mark.parametrize(
    ("error", "old"),
    [
        (VitolaError("invalid", "placed_mismatch", placed=5, quantity=10), "Placed 5 sticks but the purchase is 10"),
        (
            VitolaError("invalid", "order_line", number=2, error=VitolaError("x", "placed_given_mismatch", placed=1, gone=2, quantity=5).as_message()),
            "Cigar 2: Placed 1 and gave away 2 sticks but the purchase is 5",
        ),
        (not_found("humidors", "abc"), "No humidor abc"),
        (not_found("wishlist", None), "No wishlist entry None"),
        (not_found("sessions", "s1"), "No smoke session s1"),
        (VitolaError.of("in_use", plural("place_reviews", 1)), "1 review was smoked here"),
        (VitolaError.of("in_use", plural("place_reviews", 3)), "3 reviews were smoked here"),
        (VitolaError("in_use", "move_sticks_off", spots=Items(["Lower", "Upper / Left"], ", ")), "Move the sticks off Lower, Upper / Left first"),
        (cant_undo([Msg("undo.on_wishlist", cigar="B"), Msg("undo.edited", what="A"), Msg("undo.on_wishlist", cigar="B")]), "Can't undo: A was edited; B is on the wishlist."),
        (BandScanError("no_photo"), "Couldn't read the band: no photo given."),
        (BandScanError("not_ai_task_entity", entity_id="ai_task.x"), "Couldn't read the band: ai_task.x is not an AI Task entity that reads images."),
        (VitolaError("invalid", "cant_restore", problems=Items([Msg("restore.twice", name="a"), Msg("restore.more", count=3)], " ")), "Can't restore: a is in the zip twice. …and 3 more."),
        (VitolaError.of("invalid", Msg("import.backup_files", expected=2, kind="cigars", files=plural("import.files", 2), picked=plural("import.picked", 1))), "The backup has 2 cigars files but 1 was picked. Pick every file of the backup."),
        (VitolaError.of("invalid", plural("count_uncounted", 1)), "1 row is not counted yet"),
        (VitolaError("invalid", "count_row_error", where=Msg("count.row_label", cigar="Oliva V", spot=Msg("count.outside_shelves")), error=Msg("count.cover_missing_other", count=2, total=1)), "Oliva V (outside any shelf): 2 missing sticks, but the reasons cover 1"),
        (VitolaError("invalid", "mark_third"), "Mark the second or final third"),
        (VitolaError("invalid", "score_range", scale=5), "Score must be between 0 and 5"),
        (VitolaError("invalid", "invalid_value", error="must not be empty"), "must not be empty"),
    ],
)
def test_english_is_unchanged(error: VitolaError, old: str) -> None:
    assert str(error) == old
    assert error.as_message().render("en") == old
    assert error.translation_domain == DOMAIN
    assert all(isinstance(v, str) for v in error.translation_placeholders.values())


def test_other_errors_keep_their_english() -> None:
    assert str(LinkError("refused")) == "The store didn't let Vitola read that page. Fill it in by hand."
    assert str(LinkError("http_error", status=404)) == "The page answered with error 404."
    assert str(PhotoError()) == "Not an image Vitola can read. Use JPEG, PNG, WebP or HEIC."
    assert messages.error_body(LinkError("not_page").message) == {
        "message": "That link is not a web page.",
        "translation_domain": DOMAIN,
        "translation_key": "message",
        "translation_placeholders": {"message": {"key": "link.not_page", "params": {}}},
    }


def test_render_falls_back_and_picks_plurals(monkeypatch: pytest.MonkeyPatch) -> None:
    assert render("delete_purchase_instead", "sv") == "Ta bort köpet i stället"
    assert render("delete_purchase_instead", "sv-FI") == "Ta bort köpet i stället"
    assert render("delete_purchase_instead", "fi") == "Delete the purchase instead"
    assert render("delete_purchase_instead", "es") == "Mejor elimina la compra"
    assert render("delete_purchase_instead", "es-419") == "Mejor elimina la compra"
    assert render("delete_purchase_instead", "es-MX") == "Mejor elimina la compra"
    assert render("delete_purchase_instead", "de-CH") == "Lösche stattdessen den Kauf"
    # UK English has its own few texts, under Home Assistant's code; the rest, and other Englishes, are English.
    assert render("picker.favorite", "en-GB") == render("picker.favorite", "en-gb") == "a favourite"
    assert render("picker.favorite", "en") == render("picker.favorite", "en-AU") == "a favorite"
    assert render("delete_purchase_instead", "en-GB") == "Delete the purchase instead"
    assert render("no_such_key", "sv") == "no_such_key"
    # A key Swedish lacks comes from English.
    monkeypatch.setitem(messages.STRINGS["sv"], "calendar", {})
    assert render("calendar.ready", "sv", cigar="X") == "X ready to smoke"
    # A {one, other} value picks by count.
    monkeypatch.setitem(messages.STRINGS["en"], "test", {"n": {"one": "{count} stick", "other": "{count} sticks"}})
    assert (render("test.n", count=1), render("test.n", count=4)) == ("1 stick", "4 sticks")


def test_wire_and_plain() -> None:
    message = Msg("picker.blocked", answer=Msg("picker.answer_minutes", minutes=45), fit=plural("picker.would_fit", 2))
    assert wire({"message": message, "n": [1]}) == {
        "message": {
            "key": "picker.blocked",
            "params": {
                "answer": {"key": "picker.answer_minutes", "params": {"minutes": 45}},
                "fit": {"key": "picker.would_fit_other", "params": {"count": 2}},
            },
        },
        "n": [1],
    }
    assert plain(wire({"m": message})) == {"m": "Without “under 45 min”, 2 cigars would fit."}
    assert plain({"m": message}, "sv") == {"m": "Utan ”under 45 min”: 2 cigarrer skulle passa."}
    assert plain({"m": message}, "es") == {"m": "Sin “menos de 45 min”, 2 puros encajarían."}
    assert Items(["a", Msg("picker.favorite")], " · ").as_dict() == {
        "items": ["a", {"key": "picker.favorite", "params": {}}],
        "sep": " · ",
    }


# ----- how errors leave Vitola ----------------------------------------------------------


@pytest.fixture
def manager(loaded_entry):
    return loaded_entry.runtime_data.manager


async def test_websocket_error_carries_nested_message(hass: HomeAssistant, hass_ws_client, manager) -> None:
    humidor = manager.create("humidors", {"name": "Cabinet"})
    cigar = manager.create("cigars", {"brand": "Oliva", "line": "V"})
    line = {"purchase": {"cigar_id": cigar["id"], "quantity": 3}, "placements": [{"humidor_id": humidor["id"], "quantity": 3}]}
    bad = {"purchase": {"cigar_id": cigar["id"], "quantity": 4}, "placements": [{"humidor_id": humidor["id"], "quantity": 3}]}
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "vitola/add_order", "lines": [line, bad]})
    reply = await client.receive_json()
    assert reply["error"] == {
        "code": "invalid",
        "message": "Cigar 2: Placed 3 sticks but the purchase is 4",
        "translation_key": "order_line",
        "translation_domain": DOMAIN,
        "translation_placeholders": {
            "number": 2,
            "error": {"key": "placed_mismatch", "params": {"placed": 3, "quantity": 4}},
        },
    }


async def test_action_error_is_translatable(hass: HomeAssistant, manager) -> None:
    with pytest.raises(ServiceValidationError) as info:
        await hass.services.async_call(DOMAIN, "smoke", {"cigar_id": "nope"}, blocking=True)
    err = info.value
    assert (str(err), err.translation_domain, err.translation_key) == ("No cigar nope", DOMAIN, "no_cigar")
    assert err.translation_placeholders == {"id": "nope"}


async def test_suggest_smoke_answers_in_the_server_language(hass: HomeAssistant, manager) -> None:
    await hass.config.async_update(language="sv")
    result = await hass.services.async_call(DOMAIN, "suggest_smoke", {}, blocking=True, return_response=True)
    assert result["message"] == "Det finns inget i lager att välja bland."


# ----- what the backend writes on its own -----------------------------------------------


async def test_calendar_in_other_languages(hass: HomeAssistant, manager, freezer) -> None:
    freezer.move_to("2026-03-10 19:00:00")
    await hass.config.async_update(language="sv")
    cabinet = manager.create(
        "humidors", {"name": "Skåpet", "humidification": "boveda_69", "humidification_changed_on": "2026-02-01"}
    )
    oliva = manager.create("cigars", {"brand": "Oliva", "line": "V"})
    manager.add_purchase(
        {"cigar_id": oliva["id"], "quantity": 1, "into_humidor_on": "2026-01-01", "aging_goal": 3, "aging_goal_unit": "weeks"},
        [{"humidor_id": cabinet["id"], "quantity": 1}],
    )
    manager.update_settings({"calendar_smokes": True})
    manager.log_review({"cigar_id": oliva["id"], "started_at": "2026-03-01T18:00:00+00:00", "score": 91})
    events = calendar_events(manager)
    assert [(e.summary, e.description) for e in events] == [
        ("Oliva V mogen att röka", "1 cigarr har lagrats 3 veckor."),
        ("Rökte Oliva V, 91", None),
        ("Byt befuktning: Skåpet", "Senast bytt 2026-02-01; byts var 60:e dag."),
    ]
    await hass.config.async_update(language="es-419")
    assert [(e.summary, e.description) for e in calendar_events(manager)] == [
        ("Oliva V listo para fumar", "1 puro con 3 semanas de reposo."),
        ("Fumado: Oliva V, 91", None),
        ("Cambiar humidificación: Skåpet", "Último cambio: 2026-02-01; se cambia cada 60 días."),
    ]
    await hass.config.async_update(language="de")
    assert [(e.summary, e.description) for e in calendar_events(manager)] == [
        ("Oliva V rauchreif", "1 Zigarre 3 Wochen gelagert."),
        ("Oliva V geraucht, 91", None),
        ("Befeuchtung wechseln: Skåpet", "Zuletzt gewechselt 2026-02-01; Wechsel alle 60 Tage."),
    ]
    await hass.config.async_update(language="en")
    assert calendar_events(manager)[0].description == "1 stick rested 3 weeks."


async def test_default_places_follow_the_server_language(hass) -> None:
    """A fresh install names its two places in Home Assistant's language; a restore accepts either."""
    from custom_components.vitola.storage import VitolaData, default_place_names  # noqa: PLC0415

    hass.config.language = "sv"
    store = VitolaData(hass)
    await store.async_load()
    assert sorted(p["name"] for p in store.data["places"].values()) == ["Hemma (inomhus)", "Hemma (utomhus)"]
    assert default_place_names("indoor") == {"Home (indoor)", "Hemma (inomhus)", "Casa (interior)", "Zuhause (drinnen)", "Maison (intérieur)", "Thuis (binnen)", "Casa (interno)"}
