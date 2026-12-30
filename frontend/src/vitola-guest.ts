// Vitola's guest page (SPEC §13.6): the cigar menu and its picker, in the shared frame (guest/frame.ts). A bundle of
// its own that guest.py writes into the page, so it fetches nothing but the menu and its pictures.

import "./i18n/guest.ts";
import { type Answers, type Pick, startGuestPage } from "./guest/frame.ts";
import { ENTRY_CSS, entryText, strengthName } from "./guest-entry.ts";
import { choose, goesWell, type MenuData, type MenuEntry, STRENGTHS, surprise, TIMES } from "./guest-picker.ts";
import { t } from "./i18n/index.ts";

const TIME_KEYS = { short: "guestMenu.timeShort", hour: "guestMenu.timeHour", long: "guestMenu.timeLong" } as const;

/** One line of why: what the guest asked about first, else what there is to say. */
function why(entry: MenuEntry, data: MenuData, answers: Answers): string {
  const kinds = data.drinks.reduce<{ id: string; name: string }[]>((all, f) => all.concat(f.kinds), []);
  const asked = answers.drink ? kinds.filter((k) => k.id === answers.drink && goesWell(entry, k.id)).map((k) => k.name) : entry.goes_with.slice(0, 1);
  const line = [
    strengthName(entry.strength),
    entry.minutes == null ? "" : t("guestMenu.whyMinutes", { minutes: entry.minutes }),
    asked.length ? t("guestMenu.whyDrink", { drink: asked[0] }) : "",
  ]
    .filter(Boolean)
    .join(" · ");
  return line || entry.name;
}

// Between cigars that fit equally well, a different order on every phone rather than always the same brand first.
const seed = Math.floor(Math.random() * 9973) + 1;
const order = (id: string): number => id.split("").reduce((n, ch) => (n * 31 + ch.charCodeAt(0) * seed) % 1000003, seed);

const pick = (entry: MenuEntry, data: MenuData, answers: Answers): Pick<MenuEntry> => ({ entry, why: why(entry, data, answers) });

startGuestPage<MenuEntry, MenuData>({
  css: ENTRY_CSS,
  entry: entryText,
  questions: (data) => [
    { id: "time", label: t("guestMenu.time"), groups: [{ choices: TIMES.map((id) => ({ id, label: t(TIME_KEYS[id]) })) }] },
    { id: "strength", label: t("guestMenu.strength"), groups: [{ choices: STRENGTHS.map((id) => ({ id, label: strengthName(id) })) }] },
    {
      id: "drink",
      label: t("guestMenu.drink"),
      groups: data.drinks.map((f) => ({ label: f.family, choices: f.kinds.map((k) => ({ id: k.id, label: k.name })) })),
    },
  ],
  choose: (data, answers) => {
    const { list, near } = choose(data.entries, answers, order);
    return { picks: list.map((e) => pick(e, data, answers)), near };
  },
  surprise: (data, answers, last) => {
    const entry = surprise(data.entries, answers, last);
    return entry && pick(entry, data, answers);
  },
});
