"""The kinds of drink Vitola knows, and what each is like beside a cigar (SPEC §13.3).

Vitola's own table, written for Vitola and judged by taste, not taken from anywhere. This is
the one place to change it: the rules that read it are in `pairing.py`, and the names people
see are in `strings/<lang>.json` under `drink`.
"""

from __future__ import annotations

from dataclasses import dataclass
import re
from typing import Any

from .messages import STRINGS
from .myhumidor import name_key

# What a drink does beside a cigar.
SWEET, FRESH, BUBBLES, TANNIN, BITTER = "sweet", "fresh", "bubbles", "tannin", "bitter"

# How the kinds are listed: four families with alcohol, then everything without.
NO_ALCOHOL = "no_alcohol"
FAMILIES = ("spirits", "wine", "beer", "cocktails", NO_ALCOHOL)

OTHER = "other"
SPARKLING_WATER = "sparkling_water"
ALCOHOL_FREE_BEER = "alcohol_free_beer"
ALCOHOL_FREE_COCKTAIL = "alcohol_free_cocktail"
# Never suggested: water is in the fixed line under every suggestion, "other" says nothing.
NEVER_SUGGESTED = (SPARKLING_WATER, OTHER)


@dataclass(frozen=True)
class Kind:
    """One kind of drink."""

    # The heading it is listed under ("other" has none).
    family: str
    # 1 (light) … 5 (heavy), against the cigar's strength; 0 for "other", which has none.
    weight: int
    # The flavor wheel's groups (SPEC §7) it leans on.
    groups: tuple[str, ...] = ()
    does: tuple[str, ...] = ()
    # A spirit, port, dessert wine or strong cocktail.
    strong: bool = False
    # Two suggestions never share a branch. It is the family, except without alcohol, where
    # coffee, tea and soft drinks are as far apart as wine and beer.
    branch: str = ""
    # Plain words that tell the kind, in any language, as `name_key` spells them.
    words: tuple[str, ...] = ()

    @property
    def alcohol(self) -> bool:
        return self.family != NO_ALCOHOL


def _spirit(weight: int, groups: tuple[str, ...], *does: str, words: tuple[str, ...]) -> Kind:
    return Kind("spirits", weight, groups, does, strong=True, branch="spirits", words=words)


KINDS: dict[str, Kind] = {
    # Spirits
    "white_rum": _spirit(2, ("sweet", "fruit"), words=(
        "white rum", "light rum", "silver rum", "ron blanco", "rhum blanc", "rum blanc", "rum bianco",
        "weisser rum", "weissen rum", "witte rum", "vit rom", "ljus rom",
    )),
    "aged_rum": _spirit(4, ("sweet", "fruit"), SWEET, words=("rum", "ron", "rhum", "rom", "dark rum")),
    "bourbon": _spirit(4, ("sweet", "earth", "spice"), SWEET, words=("bourbon", "tennessee whiskey")),
    "rye": _spirit(4, ("spice", "earth"), words=("rye", "rye whiskey", "rye whisky")),
    "scotch": _spirit(3, ("fruit", "sweet", "nut"), words=(
        "scotch", "whisky", "single malt", "malt whisky", "malt whiskey", "maltwhisky", "blended malt",
    )),
    "peated_whisky": _spirit(5, ("roast", "mineral", "earth"), words=(
        "peated", "peaty", "islay", "smoky whisky", "smoky scotch", "tourbe", "whisky ahumado", "whisky turbado",
        "whisky torbato", "torbato", "rokig whisky", "rokt whisky", "turfwhisky", "torfwhisky", "torfiger whisky",
        "rauchiger whisky",
    )),
    "irish_whiskey": _spirit(2, ("sweet", "cream", "fruit"), words=(
        "irish whiskey", "irish whisky", "irischer whiskey", "irischer whisky", "whiskey irlandes", "whisky irlandes",
        "whiskey irlandais", "whisky irlandais", "whiskey irlandese", "whisky irlandese", "ierse whiskey",
        "ierse whisky", "irlandsk whiskey", "irlandsk whisky",
    )),
    "cognac": _spirit(4, ("fruit", "sweet", "floral_herbal"), words=(
        "cognac", "konjak", "brandy", "armagnac", "calvados", "conac", "weinbrand",
    )),
    "aged_tequila": _spirit(4, ("earth", "spice", "roast"), words=("tequila", "mezcal", "anejo", "reposado")),
    "gin": _spirit(2, ("floral_herbal", "fruit"), FRESH, words=("gin", "genever", "jenever")),
    # Wine
    "port": Kind("wine", 4, ("sweet", "fruit", "nut"), (SWEET,), strong=True, branch="wine", words=(
        "port", "porto", "oporto", "portvin", "portwein", "ruby port", "tawny", "tawny port", "vintage port",
    )),
    "sherry": Kind("wine", 3, ("nut", "fruit", "mineral"), branch="wine", words=(
        "sherry", "jerez", "xeres", "oloroso", "amontillado", "manzanilla sherry", "fino sherry",
    )),
    "red_wine": Kind("wine", 3, ("fruit", "earth", "spice"), (TANNIN,), branch="wine", words=(
        "red wine", "vino tinto", "tinto", "vin rouge", "vino rosso", "rotwein", "rode wijn", "rodvin", "rott vin",
        "cabernet", "merlot", "malbec", "syrah", "shiraz", "pinot noir", "tempranillo", "zinfandel", "rioja",
        "barolo", "chianti", "bordeaux", "amarone",
    )),
    "white_wine": Kind("wine", 2, ("fruit", "floral_herbal", "mineral"), (FRESH,), branch="wine", words=(
        "white wine", "vino blanco", "vin blanc", "vino bianco", "weisswein", "witte wijn", "vitt vin", "vittvin",
        "chardonnay", "riesling", "sauvignon blanc", "chablis", "albarino", "pinot grigio", "pinot gris",
        "gruner veltliner",
    )),
    "sparkling_wine": Kind("wine", 2, ("fruit", "cream", "mineral"), (BUBBLES, FRESH), branch="wine", words=(
        "sparkling wine", "champagne", "champagner", "champana", "prosecco", "cava", "cremant", "sekt", "spumante",
        "franciacorta", "mousserande vin", "mousserende wijn", "vin mousseux", "vino espumoso", "schaumwein",
    )),
    "dessert_wine": Kind("wine", 3, ("sweet", "fruit"), (SWEET,), strong=True, branch="wine", words=(
        "dessert wine", "sweet wine", "dessertvin", "dessertwein", "dessertwijn", "vino dulce", "vino de postre",
        "vin doux", "vino dolce", "sauternes", "tokaji", "tokay", "ice wine", "eiswein", "madeira", "marsala",
        "moscatel", "vin santo", "pedro ximenez",
    )),
    # Beer
    "lager": Kind("beer", 1, ("floral_herbal", "roast"), (BUBBLES,), branch="beer", words=(
        "lager", "pilsner", "pilsener", "pils", "helles", "lagerbier", "beer", "cerveza", "bier", "biere", "birra", "ol",
    )),
    "ale": Kind("beer", 3, ("sweet", "fruit", "spice"), (BUBBLES,), branch="beer", words=(
        "ale", "brown ale", "amber ale", "red ale", "scotch ale", "belgian ale", "dubbel", "tripel", "quadrupel",
        "trappist", "trappiste", "barley wine", "barleywine", "bock", "doppelbock", "sour beer", "sour ale",
    )),
    "stout": Kind("beer", 4, ("roast", "sweet", "cream"), branch="beer", words=("stout", "porter", "imperial stout")),
    "ipa": Kind("beer", 3, ("fruit", "floral_herbal"), (BITTER,), branch="beer", words=(
        "ipa", "neipa", "india pale ale", "pale ale", "apa",
    )),
    # Cocktails
    "strong_cocktail": Kind("cocktails", 4, ("sweet", "spice"), (SWEET,), strong=True, branch="cocktails", words=(
        "old fashioned", "negroni", "manhattan", "sazerac", "boulevardier", "martini", "espresso martini",
        "godfather", "rusty nail", "cocktail", "coctel", "cocktails", "vieux carre", "rum old fashioned", "bourbon old fashioned", "rye old fashioned", "irish coffee",
    )),
    "sour": Kind("cocktails", 3, ("fruit", "sweet"), (FRESH,), branch="cocktails", words=(
        "sour", "sours", "whisky sour", "whiskey sour", "pisco sour", "daiquiri", "margarita", "sidecar", "gimlet",
        "mai tai", "caipirinha", "cosmopolitan", "white lady",
    )),
    "long_drink": Kind("cocktails", 2, ("fruit", "floral_herbal"), (BUBBLES, FRESH), branch="cocktails", words=(
        "long drink", "longdrink", "highball", "whisky highball", "mojito", "gin tonic", "gin and tonic",
        "gin y tonic", "g t", "gt", "cuba libre", "rum and coke", "rum and cola", "rum coke", "rum cola", "rom cola", "rom och cola",
        "rum och cola", "ron con cola", "rhum coca", "rum en cola", "whisky cola", "whiskey cola", "bourbon cola",
        "whisky soda", "whiskey soda", "spritz", "aperol spritz", "moscow mule", "mule", "dark n stormy",
        "dark and stormy", "tom collins", "collins", "paloma", "gin fizz", "french 75",
    )),
    # Without alcohol
    "espresso": Kind(NO_ALCOHOL, 4, ("roast", "sweet"), (BITTER,), branch="coffee", words=(
        "espresso", "expresso", "ristretto", "doppio", "cafe solo", "caffe", "double espresso", "cafe serre",
        "lungo", "caffe lungo",
    )),
    "coffee": Kind(NO_ALCOHOL, 3, ("roast", "nut"), branch="coffee", words=(
        "coffee", "black coffee", "kaffe", "kaffee", "koffie", "cafe", "americano", "caffe americano",
        "cold brew", "bryggkaffe", "filterkaffee", "filterkoffie", "cafe negro", "cafe noir",
    )),
    "coffee_milk": Kind(NO_ALCOHOL, 2, ("cream", "roast", "sweet"), branch="coffee", words=(
        "coffee with milk", "milk coffee", "cappuccino", "latte", "caffe latte", "cafe latte", "cortado",
        "flat white", "macchiato", "espresso macchiato", "caffe macchiato", "latte macchiato", "cafe con leche",
        "cafe au lait", "cafe creme", "milchkaffee", "koffie verkeerd", "kaffe latte", "kaffe med mjolk",
        "caffellatte", "mocha",
    )),
    "black_tea": Kind(NO_ALCOHOL, 2, ("floral_herbal", "earth"), branch="tea", words=(
        "tea", "te", "tee", "thee", "black tea", "te negro", "the noir", "te nero", "schwarzer tee", "schwarztee",
        "zwarte thee", "svart te", "earl grey", "darjeeling", "assam", "ceylon tea", "chai",
    )),
    "smoked_tea": Kind(NO_ALCOHOL, 4, ("roast", "earth"), branch="tea", words=(
        "lapsang", "lapsang souchong", "smoked tea", "smoky tea", "the fume", "te ahumado", "te affumicato",
        "rauchtee", "gerookte thee", "rokt te",
    )),
    "green_tea": Kind(NO_ALCOHOL, 1, ("floral_herbal",), (FRESH,), branch="tea", words=(
        "green tea", "te verde", "the vert", "gruner tee", "gruntee", "groene thee", "gront te", "sencha", "matcha",
        "jasmine tea",
    )),
    "mate": Kind(NO_ALCOHOL, 3, ("floral_herbal", "earth"), (BITTER,), branch="tea", words=(
        "mate", "yerba mate", "terere", "mate tee", "matetee",
    )),
    "hot_chocolate": Kind(NO_ALCOHOL, 3, ("sweet", "cream"), (SWEET,), branch="chocolate", words=(
        "hot chocolate", "cocoa", "chocolate caliente", "chocolat chaud", "cioccolata calda", "cioccolata",
        "heisse schokolade", "kakao", "warme chocolademelk", "chocolademelk", "varm choklad", "choklad",
    )),
    "cola": Kind(NO_ALCOHOL, 3, ("sweet", "spice"), (SWEET, BUBBLES), branch="soft", words=("cola", "coke")),
    "root_beer": Kind(NO_ALCOHOL, 3, ("sweet", "spice", "floral_herbal"), (SWEET, BUBBLES), branch="soft", words=(
        "root beer", "rootbeer", "sarsaparilla",
    )),
    "ginger_beer": Kind(NO_ALCOHOL, 3, ("spice", "fruit"), (BUBBLES,), branch="soft", words=(
        "ginger beer", "ginger ale", "ingefarsol", "gemberbier", "ingwerbier",
    )),
    ALCOHOL_FREE_BEER: Kind(NO_ALCOHOL, 1, ("floral_herbal", "roast"), (BUBBLES,), branch="beer", words=(
        "alcohol free beer", "non alcoholic beer", "na beer", "0 0", "0 0 beer", "cerveza sin alcohol", "cerveza 0 0",
        "biere sans alcool", "birra analcolica", "alkoholfreies bier", "alcoholvrij bier", "alkoholfri ol",
        "alkoholfri lager", "alcohol free stout", "alcohol free ipa", "alcohol free lager", "alcohol free ale",
    )),
    ALCOHOL_FREE_COCKTAIL: Kind(
        NO_ALCOHOL, 2, ("fruit", "floral_herbal"), (FRESH,), branch="cocktails_free", words=("mocktail", "mocktails"),
    ),
    SPARKLING_WATER: Kind(NO_ALCOHOL, 1, ("mineral",), (BUBBLES,), branch="water", words=(
        "sparkling water", "water", "mineral water", "soda water", "club soda", "seltzer", "agua", "agua con gas",
        "agua mineral", "eau", "eau gazeuse", "eau petillante", "acqua", "acqua frizzante", "wasser", "sprudel", "sprudelwasser",
        "mineralwasser", "bruiswater", "spa rood", "vatten", "kolsyrat vatten", "bubbelvatten", "mineralvatten",
        "tonic", "tonic water",
    )),
    # Anything else: counted in Stats, never suggested.
    OTHER: Kind(OTHER, 0),
}


def drink_key(name: str) -> str:
    """For matching drink names, as every name is matched: case, accents, spaces and punctuation
    ignored. A name with no Latin letters or digits is matched as typed, but for case."""
    return name_key(name) or " ".join(name.casefold().split())


def kinds_of(data: dict[str, Any]) -> dict[str, str]:
    """Each remembered drink's kind by its name's key, for looking up what a review's drink is."""
    return {
        drink_key(d["name"]): d["kind"] for d in data.get("drinks", {}).values() if d.get("kind") in KINDS
    }


# Words that say little beside a clearer one: "chocolate stout beer" is a stout, "bourbon and water" a bourbon,
# "single malt, peated" a peated whisky.
_GENERIC = frozenset({
    "beer", "cerveza", "bier", "biere", "birra", "ol", "coffee", "black coffee", "kaffe", "kaffee", "koffie", "cafe",
    "caffe", "tea", "te", "tee", "thee", "scotch", "whisky", "single malt", "malt whisky", "malt whiskey", "maltwhisky",
    "blended malt", "water", "agua", "eau", "acqua", "wasser", "vatten", "tonic",
})  # fmt: skip


# What says a drink is without alcohol, as `name_key` spells it.
_WITHOUT_ALCOHOL = (
    "alcohol free", "non alcoholic", "nonalcoholic", "no alcohol", "without alcohol", "0 0", "mocktail", "mocktails",
    "sin alcohol", "sans alcool", "senza alcol", "senza alcool", "analcolico", "analcolica", "alcoholvrij",
    "alcoholvrije", "zonder alcohol", "alkoholfrei", "alkoholfreier", "alkoholfreies", "alkoholfreie",
    "alkoholfreien", "ohne alkohol", "alkoholfri", "alkoholfritt", "alkoholfria", "utan alkohol",
)  # fmt: skip


def _phrases() -> dict[tuple[str, ...], str]:
    """Every phrase that tells a kind: the words above, and each kind's own name in every
    language Vitola has."""
    found: dict[tuple[str, ...], str] = {}
    for kind, entry in KINDS.items():
        for phrase in entry.words:
            found.setdefault(tuple(phrase.split()), kind)
    for strings in STRINGS.values():
        for kind in KINDS:
            name = name_key(strings.get("drink", {}).get(kind) or "")
            if name and kind != OTHER:
                found.setdefault(tuple(name.split()), kind)
    return found


_PHRASES = _phrases()
_LONGEST = max(map(len, _PHRASES))


def guess(name: str) -> str | None:
    """The kind a drink's name says it is ("Aged rum, neat" → aged_rum), or None when no word tells.

    A cocktail's name wins over what is in it, a generic word loses to any other, and else the
    first one named counts. Words that say it is without alcohol win over all of them.
    """
    words = name_key(name).split()
    kind = _named(words)
    if kind is not None and not KINDS[kind].alcohol:
        return kind
    family = KINDS[kind].family if kind else None
    # "Virgin" says it of a cocktail, known here or not, but not of a rum from the Virgin Islands.
    if "virgin" in words and family in (None, "cocktails"):
        return ALCOHOL_FREE_COCKTAIL
    text = f" {' '.join(words)} "
    if any(f" {phrase} " in text for phrase in _WITHOUT_ALCOHOL):
        # An alcohol-free wine or spirit has no kind of its own, and is not the one with alcohol.
        return {"beer": ALCOHOL_FREE_BEER, "cocktails": ALCOHOL_FREE_COCKTAIL}.get(family or "")
    return kind


def _named(words: list[str]) -> str | None:
    """The kind of the words that tell most."""
    best: tuple[int, int, int] | None = None
    kind = None
    for start in range(len(words)):
        for size in range(min(_LONGEST, len(words) - start), 0, -1):
            phrase = tuple(words[start : start + size])
            if (found := _PHRASES.get(phrase)) is None:
                continue
            rank = 0 if KINDS[found].family == "cocktails" else 2 if " ".join(phrase) in _GENERIC else 1
            if best is None or (rank, start, -size) < best:
                best, kind = (rank, start, -size), found
            # What a longer phrase holds is part of it ("root beer" is no beer).
            break
    return kind


def kind_from_text(text: str) -> str | None:
    """A kind as a file has it: its key ("aged_rum") or its name in any language ("Aged rum")."""
    wanted = re.sub(r"[^a-z_]", "", text.strip().lower().replace(" ", "_"))
    if wanted in KINDS:
        return wanted
    key = name_key(text)
    for strings in STRINGS.values():
        for kind in KINDS:
            if key and name_key(strings.get("drink", {}).get(kind) or "") == key:
                return kind
    return None
