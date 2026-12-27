import type en from "../en/pick.ts";
import type { Translated } from "../types.ts";

export default {
  timeShort: "Meno di 45 min",
  timeHour: "Circa un'ora",
  timeLong: "90 min o più",
  strengthMild: "Leggera",
  strengthMildMedium: "Legg.–media",
  strengthMedium: "Media",
  strengthMediumFull: "Media–forte",
  strengthFull: "Forte",
  prefLiked: "Qualcosa che mi piace",
  prefNew: "Qualcosa di nuovo",
  howLong: "Quanto tempo hai?",
  strength: "Forza",
  humidors: "Humidor",
  mood: "Ho voglia di",
  readyOnly: "Solo pronti da fumare",
  readyHint: "I sigari senza obiettivo di riposo valgono come pronti.",
  includeLast: "Includi gli ultimi rimasti",
  includeLastHint: "Sigari di cui ne hai uno solo.",
  clear: "Cancella risposte",
  surprise: "Sorprendimi",
  looking: "Ricerca…",
  surprisePick: "Scelta a sorpresa",
  fit: { one: "1 sigaro adatto", other: "{count} sigari adatti" },
  ofTotal: "su {total}",
  anotherSurprise: "Un'altra sorpresa",
  startOver: "Ricomincia",
  another: "Un altro",
  nothingInStock: "Nelle scorte non c'è nulla tra cui scegliere.",
  addPurchase: "Aggiungi acquisto",
  drop: "Togli “{text}”",
  sticksLeft: { one: "resta {count} sigaro", other: "restano {count} sigari" },
  here: "({count} qui)",
  lastSmoked: "ultima fumata: {date}",
  cigarPage: "Pagina del sigaro",
  smokeThis: "Fuma questo",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
