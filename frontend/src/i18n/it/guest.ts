// The guest page's own words (SPEC §13.6), the same in every integration that has one.

import type en from "../en/guest.ts";
import type { Translated } from "../types.ts";

export default {
  loading: "Caricamento del menu…",
  ended: "La pagina degli ospiti è terminata",
  endedText: "Chiedi un nuovo codice a chi ti ospita.",
  tvTitle: "Mostra il menu su questo schermo",
  tvText: "Scrivi questo codice in {app} sul telefono: Pagina degli ospiti, sotto Mostra su una TV.",
  unavailable: "Appena finito",
  stale: "Nessun contatto al momento: potrebbe non essere aggiornato.",
  nothing: "Al momento il menu è vuoto.",
  help: "Aiutami a scegliere",
  scan: "Scansiona il codice per vedere tutto sul telefono",
  close: "Chiudi",
  skip: "Puoi saltare qualsiasi domanda.",
  surprise: "Sorprendimi",
  another: "Un'altra sorpresa",
  near: "Niente corrisponde a tutte le risposte. Questi ci vanno più vicino.",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
