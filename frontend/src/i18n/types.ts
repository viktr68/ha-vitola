// Shapes shared by the language files (SPEC §6c).

/** A text, or its plural forms picked by `params.count` (Intl.PluralRules categories). */
export type Text = string | PluralText;
export type PluralText = { other: string } & Partial<Record<Intl.LDMLPluralRule, string>>;

/** One area of the English file: keys to texts. */
export type Area = Record<string, Text>;

/** Another language's version of an English area: same keys (the test checks none is missing). */
export type Translated<A extends Area> = { [K in keyof A]?: Text };
