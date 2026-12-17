// The smoking calendar's layout (SPEC §9b): which column and row each day takes.
// Days are plain "YYYY-MM-DD" dates already bucketed in HA's time zone by the server,
// so all arithmetic here is on UTC midnights and never meets a DST change.

/** Day of week as Intl's week info counts it: 1 = Monday … 7 = Sunday. */
export type Weekday = 1 | 2 | 3 | 4 | 5 | 6 | 7;

const HA_WEEKDAYS: Record<string, Weekday> = {
  monday: 1,
  tuesday: 2,
  wednesday: 3,
  thursday: 4,
  friday: 5,
  saturday: 6,
  sunday: 7,
};

/** The week's first day: HA's profile setting, else the language's, else Monday. */
export function firstWeekday(setting: string | undefined, language: string): Weekday {
  if (setting && HA_WEEKDAYS[setting]) return HA_WEEKDAYS[setting];
  try {
    const locale = new Intl.Locale(language) as Intl.Locale & {
      weekInfo?: { firstDay: number };
      getWeekInfo?: () => { firstDay: number };
    };
    const day = (locale.getWeekInfo?.() ?? locale.weekInfo)?.firstDay;
    if (day && day >= 1 && day <= 7) return day as Weekday;
  } catch {
    // An odd language tag: fall through.
  }
  return 1;
}

const DAY = 86_400_000;
const parse = (iso: string): number => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10));
const format = (ms: number): string => new Date(ms).toISOString().slice(0, 10);
/** 1 = Monday … 7 = Sunday. */
const weekday = (ms: number): Weekday => (((new Date(ms).getUTCDay() + 6) % 7) + 1) as Weekday;

export interface CalendarDay {
  date: string;
  col: number;
  /** 0 is the week's first day. */
  row: number;
}

export interface CalendarGrid {
  days: CalendarDay[];
  weeks: number;
  /** A month name goes over the column holding its first day (and the first column). */
  months: { col: number; year: number; month: number }[];
  /** The weekday of each row, 1 = Monday … 7 = Sunday. */
  rows: Weekday[];
}

/** Every day from start to end (inclusive), in week columns starting on `first`. */
export function calendarGrid(start: string, end: string, first: Weekday): CalendarGrid {
  const from = parse(start);
  const to = parse(end);
  const offset = (weekday(from) - first + 7) % 7;
  const days: CalendarDay[] = [];
  const months: CalendarGrid["months"] = [];
  for (let ms = from, i = offset; ms <= to; ms += DAY, i++) {
    const date = format(ms);
    const col = Math.floor(i / 7);
    days.push({ date, col, row: i % 7 });
    if (ms === from || date.endsWith("-01")) {
      const label = { col, year: +date.slice(0, 4), month: +date.slice(5, 7) };
      // A month that starts a column or two after the first one would crowd it; keep the later.
      const last = months[months.length - 1];
      if (last && col - last.col < 3) months.pop();
      months.push(label);
    }
  }
  const rows = Array.from({ length: 7 }, (_, r) => ((((first - 1 + r) % 7) + 1) as Weekday));
  return { days, weeks: days.length ? days[days.length - 1].col + 1 : 0, months, rows };
}

/** How dark a day is: 0, 1, 2 or 3 for three smokes and more. */
export const level = (smokes: number): 0 | 1 | 2 | 3 => (smokes >= 3 ? 3 : (smokes as 0 | 1 | 2));
