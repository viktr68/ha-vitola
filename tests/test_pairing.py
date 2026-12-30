"""The pairing guide (SPEC §13.3): the kinds table, guessing, wrapper shades and the rules."""

from __future__ import annotations

import json
from pathlib import Path

import pytest

from custom_components.vitola import pairing, shades
from custom_components.vitola.messages import STRINGS, plain
from custom_components.vitola.flavors import FLAVOR_WHEEL
from custom_components.vitola.pairings import (
    BUBBLES,
    FAMILIES,
    KINDS,
    NEVER_SUGGESTED,
    OTHER,
    drink_key,
    guess,
    kind_from_text,
)

CASES = json.loads((Path(__file__).parent / "wrapper_shade_cases.json").read_text(encoding="utf-8"))


# ----- shades ------------------------------------------------------------------------


@pytest.mark.parametrize(("wrapper", "shade"), CASES.items())
def test_wrapper_shade(wrapper: str, shade: int | None) -> None:
    """The panel's drawing answers the same cases (frontend/test/cigar-shape.test.ts)."""
    assert shades.wrapper_shade(wrapper) == shade


def test_shade_groups() -> None:
    assert shades.wrapper_shade(None) is None and shades.shade_group("Ecuador") is None
    assert [shades.shade_group(w) for w in ("Candela", "Claro", "Cameroon", "Habano", "Colorado Maduro", "Maduro", "Oscuro")] == [
        "light", "light", "medium", "medium", "medium", "dark", "dark",
    ]


# ----- the table ----------------------------------------------------------------------


def test_the_table_is_whole() -> None:
    assert len(KINDS) == 38
    for key, kind in KINDS.items():
        if key == OTHER:
            continue
        assert kind.family in FAMILIES, key
        assert 1 <= kind.weight <= 5, key
        assert kind.groups and set(kind.groups) <= set(FLAVOR_WHEEL), key
        assert kind.alcohol == (kind.family != "no_alcohol"), key
    # Strong: the spirits, port, dessert wine and strong cocktails.
    assert {k for k, v in KINDS.items() if v.strong} == {
        k for k, v in KINDS.items() if v.family == "spirits"
    } | {"port", "dessert_wine", "strong_cocktail"}


# ----- guessing -----------------------------------------------------------------------


@pytest.mark.parametrize("lang", sorted(lang for lang in STRINGS if "drink" in STRINGS[lang]))
def test_every_kind_is_known_by_its_own_name(lang: str) -> None:
    for kind in KINDS:
        if kind != OTHER:
            name = STRINGS[lang]["drink"][kind]
            assert guess(name) == kind, name
            assert kind_from_text(name) == kind, name


@pytest.mark.parametrize(
    ("name", "kind"),
    [
        ("Rum", "aged_rum"),
        ("Ron añejo", "aged_rum"),
        ("Rhum", "aged_rum"),
        ("White rum", "white_rum"),
        ("BOURBON, neat", "bourbon"),
        ("Single malt", "scotch"),
        ("Cognac", "cognac"),
        ("Port", "port"),
        ("Irish stout", "stout"),
        ("Chocolate stout", "stout"),
        ("A pint of IPA", "ipa"),
        ("Espresso", "espresso"),
        ("Cappuccino", "coffee_milk"),
        ("Black coffee", "coffee"),
        ("Lapsang souchong", "smoked_tea"),
        ("Rum and cola", "long_drink"),
        ("Old Fashioned", "strong_cocktail"),
        ("Negroni", "strong_cocktail"),
        ("Alcohol-free lager", "alcohol_free_beer"),
        # Sours are not strong cocktails, and a sour beer is a beer.
        ("Daiquiri", "sour"),
        ("Whiskey sour", "sour"),
        ("Frozen margarita", "sour"),
        ("Mai Tai", "sour"),
        ("Sour beer", "ale"),
        ("French 75", "long_drink"),
        ("Irish coffee", "strong_cocktail"),
        # Without alcohol, said beside any cocktail or beer.
        ("Mocktail", "alcohol_free_cocktail"),
        ("Virgin Mojito", "alcohol_free_cocktail"),
        ("Virgin Mary", "alcohol_free_cocktail"),
        ("Gin and tonic, alcohol-free", "alcohol_free_cocktail"),
        ("Alkoholfri mojito", "alcohol_free_cocktail"),
        ("Non-alcoholic IPA", "alcohol_free_beer"),
        ("Alcohol-free cola", "cola"),
        # No kind of its own, and not the one with alcohol: the form asks.
        ("Alcohol-free red wine", None),
        ("Gin 0.0", None),
        ("Virgin Islands rum", "aged_rum"),
        # Not the names shown, but still typed.
        ("Lagerbier", "lager"),
        ("Pils", "lager"),
        ("Sprudelwasser", "sparkling_water"),
        ("Schaumwein", "sparkling_wine"),
        ("Caffè lungo", "espresso"),
        # Part of a word is not the word, and brands are nobody's list.
        ("Drum", None),
        ("Zacapa 23", None),
        ("", None),
    ],
)
def test_guess_from_plain_words(name: str, kind: str | None) -> None:
    assert guess(name) == kind


def test_kind_from_text() -> None:
    assert kind_from_text("aged_rum") == kind_from_text("Lagrad rom") == "aged_rum"
    assert kind_from_text("other") == OTHER
    assert kind_from_text("something blue") is None


def test_names_compare_without_case_accents_and_punctuation() -> None:
    assert drink_key("Zacapa 23") == drink_key("  zacapa-23 ") and drink_key("Añejo") == drink_key("anejo")


# ----- the rules ---------------------------------------------------------------------


def _ranked(strength=None, wrapper=None, **kw) -> list[str]:
    cigar = pairing.known({"strength": strength, "wrapper": wrapper}, None)
    return [s.kind for s in pairing.rank(cigar, **kw)]


def test_a_full_maduro() -> None:
    """Stout, espresso and aged rum near the top; the light ones at the bottom."""
    ranked = _ranked("full", "San Andrés Maduro")
    assert {"stout", "espresso", "aged_rum"} <= set(ranked[:5])
    assert {"green_tea", "white_wine", "gin"} <= set(ranked[-8:])


def test_a_mild_connecticut() -> None:
    """Sparkling wine and coffee with milk near the top; heavy spirits at the bottom. White rum
    beats every heavier spirit, though the table gives it nothing beyond its weight."""
    for strength in ("mild", "mild_medium"):
        ranked = _ranked(strength, "Connecticut Shade")
        assert "sparkling_wine" in ranked[:4] and "coffee_milk" in ranked[:10]
        spirits = [k for k in ranked if KINDS[k].family == "spirits" and KINDS[k].weight > 2]
        assert all(ranked.index("white_rum") < ranked.index(k) for k in spirits)
        assert "peated_whisky" in ranked[-4:]


def test_weight() -> None:
    mild = pairing.Known(1, None)
    assert [pairing.score(KINDS[k], mild)[1] for k in ("lager", "gin", "coffee", "bourbon", "peated_whisky")] == [
        1, 0.75, 0.5, 0.25, 0,
    ]


def _flavor(**groups: float) -> dict[str, float]:
    return dict.fromkeys(FLAVOR_WHEEL, 0.0) | groups


def test_contrast_and_cautions() -> None:
    spicy = pairing.Known(3, _flavor(spice=0.5, nut=0.5))
    # Sweet rounds off spice; tannin and bitter stack on it.
    assert pairing.score(KINDS["aged_rum"], spicy)[3] == 1
    total, close, complement, contrast = pairing.score(KINDS["red_wine"], spicy)
    assert (close, complement, contrast) == (1, 0.5, 0)
    assert total == pytest.approx(0.4 + 0.4 * 0.5 - pairing.CAUTION)
    # A little spice is not a lot.
    little = pairing.Known(3, _flavor(spice=0.1, nut=0.9))
    assert pairing.score(KINDS["aged_rum"], little)[3] == 0
    # Bubbles and fresh clear cream and sweet, more the richer it is.
    creamy = pairing.Known(3, _flavor(cream=0.4, sweet=0.2, earth=0.4))
    assert pairing.score(KINDS["sparkling_wine"], creamy)[3] == pytest.approx(0.6)
    assert pairing.score(KINDS["coffee"], creamy)[3] == 0
    # Strong and not sweet beside a full cigar.
    full, four = pairing.Known(5, None), pairing.Known(4, None)
    assert pairing.score(KINDS["cognac"], full)[0] == pytest.approx(0.75 - pairing.CAUTION)
    assert pairing.score(KINDS["aged_rum"], full)[0] == pytest.approx(0.75)
    assert pairing.score(KINDS["cognac"], four)[0] == 1


def _data(strength=None, wrapper=None, reviews=()) -> dict:
    return {
        "cigars": {"c1": {"id": "c1", "brand": "A", "strength": strength, "wrapper": wrapper}},
        "reviews": {str(i): {"id": str(i), "cigar_id": "c1"} | r for i, r in enumerate(reviews)},
    }


def test_too_little_known_gives_nothing() -> None:
    result = plain(pairing.suggest(_data(wrapper="Ecuador"), "c1"))
    assert result == {
        "suggestions": [], "how": None, "water": None,
        "message": "Add a strength or a wrapper to see what goes with it.",
    }
    assert _ranked() == []


def test_the_line_on_how_says_what_it_went_by() -> None:
    tasted = [{"thirds": {"first": {"flavors": [{"tag": "cocoa", "intensity": 3}]}}}]

    def how(**kw) -> str:
        return pairing.suggest(_data(**kw), "c1")["how"].key

    assert how(strength="full") == "pairing.how_strength"
    assert how(wrapper="Maduro") == "pairing.how_wrapper"
    assert how(reviews=tasted) == "pairing.how_smokes"
    assert how(strength="full", wrapper="Maduro") == "pairing.how_strength_wrapper"
    # Reviews say more than the wrapper's color.
    assert how(strength="full", wrapper="Maduro", reviews=tasted) == "pairing.how_strength_smokes"


@pytest.mark.parametrize("alcohol", [True, False])
def test_three_kinds(alcohol: bool) -> None:
    """For every strength and shade: three, one at least without alcohol, no two of one family."""
    for strength in (None, "mild", "mild_medium", "medium", "medium_full", "full"):
        for wrapper in (None, "Connecticut", "Habano", "Maduro"):
            if not strength and not wrapper:
                continue
            result = pairing.suggest(_data(strength, wrapper), "c1", alcohol=alcohol)
            kinds = [s["kind"] for s in result["suggestions"]]
            # Beside a full cigar of which only that is known, two drinks without alcohol come
            # near its weight; nothing true can be said for a third, so there is none.
            only_two = not alcohol and strength == "full" and not wrapper
            assert len(kinds) == (2 if only_two else 3), (strength, wrapper)
            assert not set(kinds) & set(NEVER_SUGGESTED)
            assert any(not KINDS[k].alcohol for k in kinds)
            assert len({KINDS[k].branch for k in kinds}) == len(kinds)
            families = [KINDS[k].family for k in kinds if KINDS[k].alcohol]
            assert len(set(families)) == len(families)
            if not alcohol:
                assert not families
            assert result["water"].key == "pairing.water"


def test_reasons_are_whole_sentences_in_every_language() -> None:
    result = pairing.suggest(_data("full", "Maduro"), "c1")
    assert plain(result)["suggestions"][0]["reason"] == "stout or porter: meets the cigar's sweet and roast notes"
    for lang in STRINGS:
        for row in plain(result, lang)["suggestions"]:
            assert "{" not in row["reason"] and "pairing." not in row["reason"], lang
    # What reviews name is named by its word, not by its group.
    tasted = [{"thirds": {"first": {"flavors": [{"tag": "cocoa", "intensity": 3}, {"tag": "espresso", "intensity": 2}]}}}]
    first = plain(pairing.suggest(_data("full", reviews=tasted), "c1"))["suggestions"][0]
    assert first["reason"] == "stout or porter: meets the cocoa and espresso"


# ----- the viewer's own smokes ---------------------------------------------------------


def _smokes(kind: str, *scores: float | None, user: str = "me", cigar: str = "c1") -> list[dict]:
    return [{"cigar_id": cigar, "pairing_drink": kind, "score": s, "smoked_by": user} for s in scores]


def _own(data: dict, user: str | None = "me", **kw) -> list[tuple[str, bool]]:
    result = pairing.suggest(data, "c1", user_id=user, kind_of=lambda n: n if n in KINDS else None, **kw)
    return [(s["kind"], s["yours"]) for s in result["suggestions"]]


def test_own_smokes_lead_with_the_fact() -> None:
    reviews = _smokes("green_tea", 90, 92, 91) + _smokes("coffee", 70)
    data = _data("full", "Maduro", reviews)
    result = pairing.suggest(data, "c1", user_id="me", kind_of=lambda n: n, show_score=lambda s: f"{s:.0f}")
    first = plain(result)["suggestions"][0]
    assert (first["kind"], first["yours"]) == ("green_tea", True)
    assert first["reason"] == "green tea: your 3 smokes of this with it averaged 91"
    # The guide fills the rest.
    assert [s["yours"] for s in result["suggestions"]] == [True, False, False]


def test_own_smokes_need_three_scored_and_no_less_than_the_average() -> None:
    assert not any(yours for _, yours in _own(_data("full", "Maduro", _smokes("green_tea", 90, 92, None))))
    low = _smokes("green_tea", 70, 70, 70) + _smokes("coffee", 90, 90, 90)
    assert [k for k, yours in _own(_data("full", "Maduro", low)) if yours] == ["coffee"]
    # Only the viewer's own; nobody in particular (an automation) has none.
    data = _data("full", "Maduro", _smokes("green_tea", 90, 92, 91, user="other"))
    assert not any(yours for _, yours in _own(data))
    assert not any(yours for _, yours in _own(_data("full", "Maduro", _smokes("green_tea", 90, 90, 90)), user=None))


def test_own_smokes_at_most_two_and_the_rules_still_hold() -> None:
    reviews = _smokes("aged_rum", 90, 90, 90) + _smokes("port", 90, 90, 90) + _smokes("lager", 90, 90, 90)
    rows = _own(_data("full", "Maduro", reviews))
    assert [yours for _, yours in rows] == [True, True, False]
    assert not KINDS[rows[2][0]].alcohol
    # Two spirits are one family: the second gives way.
    reviews = _smokes("aged_rum", 91, 91, 91) + _smokes("cognac", 91, 91, 91)
    assert [k for k, yours in _own(_data("full", "Maduro", reviews)) if yours] == ["aged_rum"]
    # Alcohol off holds for the viewer's own, too.
    assert all(not KINDS[k].alcohol for k, _ in _own(_data("full", "Maduro", reviews), alcohol=False))


def test_own_smokes_of_cigars_like_it() -> None:
    data = _data("full", "Maduro", _smokes("coffee", 90) + _smokes("coffee", 92, 94, cigar="c2"))
    data["cigars"]["c1"] |= {"country_of_origin": "Nicaragua", "shape": "toro"}
    data["cigars"]["c2"] = data["cigars"]["c1"] | {"id": "c2", "brand": "B"}
    result = pairing.suggest(data, "c1", user_id="me", kind_of=lambda n: n, show_score=lambda s: f"{s:.0f}")
    assert plain(result)["suggestions"][0]["reason"] == "coffee: your 3 smokes of cigars like this with it averaged 92"
    # A cigar that isn't like it doesn't count.
    data["cigars"]["c2"] |= {"strength": "mild", "wrapper": "Connecticut", "country_of_origin": "Cuba", "shape": "corona"}
    assert not any(s["yours"] for s in pairing.suggest(data, "c1", user_id="me", kind_of=lambda n: n)["suggestions"])


def test_a_sour_and_an_alcohol_free_cocktail_are_suggested() -> None:
    """By a cigar's own facts: a sour for a medium maduro, an alcohol-free cocktail for a light one."""
    assert "sour" in pairing.of_itself({"strength": "medium", "wrapper": "Maduro"})[0]
    light = {"strength": "mild_medium", "wrapper": "Connecticut Shade"}
    assert "alcohol_free_cocktail" in pairing.of_itself(light)[0]
    # A sour takes the one place for cocktails; without alcohol there is none.
    assert KINDS["sour"].branch == KINDS["strong_cocktail"].branch != KINDS["alcohol_free_cocktail"].branch
    without = pairing.rank(pairing.known(light, None), alcohol=False)
    assert "alcohol_free_cocktail" in {s.kind for s in without} and "sour" not in {s.kind for s in without}


def test_bubbles_and_alcohol_free_beer_are_one_branch_with_beer() -> None:
    assert BUBBLES in KINDS["alcohol_free_beer"].does
    assert KINDS["alcohol_free_beer"].branch == KINDS["lager"].branch
    assert KINDS["coffee"].branch != KINDS["green_tea"].branch
