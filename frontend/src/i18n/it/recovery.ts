import type en from "../en/recovery.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Recupero",
  figure: "Di nuovo normale circa {duration} dopo la chiusura dello sportello ({visits} aperture; {typical}).",
  never: "Di solito non torna normale entro 6 ore dalla chiusura dello sportello ({visits} aperture; {typical}).",
  typicalDip: "calo tipico {change}",
  typicalRise: "aumento tipico {change}",
  slower:
    "Sembra più lento di un mese fa (allora {before}). Può dipendere da bustine o perle esaurite, o da una guarnizione che non tiene.",
  faster: "Sembra più veloce di un mese fa (allora {before}).",
  longer: "Aperture senza ritorno alla normalità entro 6 ore: {count} su {visits}.",
  notEnough: "Ancora troppe poche aperture dello sportello per dirlo ({measured} su {needed}).",
  noMark: {
    one: "Aperture senza effetto visibile: {count} su {visits}.",
    other: "Aperture senza effetto visibile: {count} su {visits}.",
  },
  notMeasured: "Non misurate: {list}.",
  lastDays: {
    one: "Qui conta solo l'ultimo giorno.",
    other: "Qui contano solo gli ultimi {count} giorni.",
  },
  visit: "Le aperture a meno di 5 minuti l'una dall'altra contano come una sola.",
  moves:
    "Il tempo di apertura dello sportello, una scatola di sigari nuovi e l'umidità della stanza influenzano questo numero.",
  open: "Aperto {duration}",
  fell: "calo: {change}",
  rose: "aumento: {change}",
  back: "di nuovo normale dopo {duration}",
  tapNotBack: "non tornata normale entro 6 ore",
  tapNoMark: "nessun effetto visibile sull'umidità",
  tapNotMeasured: "non misurata: {why}",
  tooSoon: "troppo presto per dirlo",
  whyInterrupted: "un'altra apertura prima del ritorno dell'umidità",
  whyLeftOpen: "aperto per più di 15 min",
  whyPaused: "avvisi sospesi",
  whyHumidification: "umidificazione cambiata quel giorno",
  whyCalibrated: "igrometro calibrato quel giorno",
  whyNoReading: "nessuna lettura dell'umidità",
} satisfies Translated<typeof en>;

export const same: string[] = [];
