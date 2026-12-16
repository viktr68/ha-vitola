"""The built-in flavor wheel (SPEC §7). Users add their own tags in settings."""

from __future__ import annotations

FLAVOR_WHEEL: dict[str, list[str]] = {
    "earth": ["soil", "leather", "cedar", "oak", "hay", "mushroom"],
    "spice": ["black pepper", "red pepper", "cinnamon", "clove", "nutmeg", "baking spice"],
    "sweet": ["cocoa", "chocolate", "caramel", "honey", "molasses", "vanilla", "brown sugar"],
    "nut": ["almond", "cashew", "peanut", "walnut"],
    "fruit": ["dried fruit", "raisin", "citrus", "cherry", "fig"],
    "roast": ["coffee", "espresso", "toast", "char"],
    "cream": ["cream", "butter"],
    "floral_herbal": ["floral", "grass", "tea", "mint"],
    "mineral": ["salt", "mineral"],
}
