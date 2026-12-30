import type en from "../en/pause.ts";
import type { Translated } from "../types.ts";

export default {
  pause: "Sospendi avvisi",
  intro: "L'avviso di umidità resta spento fino ad allora, e quel tempo non conta nei valori dell'humidor.",
  why: "Perché",
  howLong: "Per quanto",
  hours: "Ore",
  days: "Giorni",
  until: "Fino a",
  go: "Sospendi",
  change: "Modifica",
  resume: "Riprendi ora",
  line: "Avvisi sospesi fino a {until} · {reason}",
  leftOutDays: {
    one: "{count} giorno di sospensione ({reasons}) non è conteggiato.",
    other: "{count} giorni di sospensione ({reasons}) non sono conteggiati.",
  },
  leftOutHours: {
    one: "{count} ora di sospensione ({reasons}) non è conteggiata.",
    other: "{count} ore di sospensione ({reasons}) non sono conteggiate.",
  },
  leftOutShort: "sospensioni escluse",
  allPaused: "Gli avvisi sono rimasti sospesi per tutto il tempo, quindi non c'è nulla da valutare.",
  steadyDays: {
    one: "Entro il tuo obiettivo nell'ultimo giorno, senza interruzioni.",
    other: "Entro il tuo obiettivo negli ultimi {count} giorni, senza interruzioni.",
  },
  steadyHours: {
    one: "Entro il tuo obiettivo nell'ultima ora, senza interruzioni.",
    other: "Entro il tuo obiettivo nelle ultime {count} ore, senza interruzioni.",
  },
  inSeasoning: "condizionamento",
  inCalibrating: "calibrazione",
  inCleaning: "pulizia",
  inOther: "altro motivo",
  graph: "sospeso: {reason}",
  duringTest: "Sospendi gli avvisi mentre il sensore è nella prova",
  startTest: "Inizia la prova",
  testHelp:
    "Gli avvisi restano spenti per 2 giorni al massimo. Quando salvi la calibrazione, la sospensione termina 2 ore dopo, quando il sensore si è stabilizzato nell'humidor.",
} satisfies Translated<typeof en>;

export const same: string[] = [];
