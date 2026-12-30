// The guest page as the host sees it (SPEC §13.6): starting it, running it, and the settings.

import type en from "../en/guestHost.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Pagina degli ospiti",
  intro:
    "I sigari di stasera su una TV e sui telefoni degli ospiti. Scansionano il codice e vedono il menu, con un aiuto per scegliere: senza app, account o accesso. Non vedono mai quantità, prezzi, posizioni, note o persone.",
  humidors: "Humidor",
  hours: "Termina da sola dopo",
  hoursN: "{hours} ore",
  minSticks: "Escludi i sigari con scorte inferiori a",
  showScore: "Il nostro punteggio",
  showScoreText: "La tua media e le valutazioni pubblicate, accanto a ogni sigaro.",
  offMenu: "Non nel menu degli ospiti",
  offMenuHint: "Per tenere un sigaro fuori dal menu, modificalo e seleziona “Non nel menu degli ospiti”.",
  address: "Dove funziona il link",
  atHome: "Solo in casa",
  anywhere: "Da qualsiasi luogo",
  wifi:
    "Gli ospiti devono essere su un Wi-Fi che raggiunge Home Assistant. Molte reti per gli ospiti lo impediscono: prova prima il link sulla tua.",
  anywhereText: "Fino alla fine, chiunque abbia il link può aprire la pagina da internet, senza accesso.",
  start: "Avvia la pagina degli ospiti",
  startAgain: "Riavvia con un nuovo codice",
  confirmAgain: "Riavviare? Il link che hanno ora gli ospiti smetterà di funzionare.",
  running: "La pagina degli ospiti è attiva",
  endsAt: "Termina: {time}",
  scan: "Gli ospiti scansionano il codice o aprono il link.",
  openLarge: "Apri la vista grande",
  end: "Termina la pagina degli ospiti",
  confirmEnd: "Terminare la pagina degli ospiti? Il link smetterà subito di funzionare.",
  tvTitle: "Mostra su una TV",
  tvText: "Apri questo indirizzo nel browser della TV. Mostra un codice: scrivilo qui.",
  tvCode: "Codice sulla TV",
  letIn: "Mostra il menu",
  letInDone: "Fatto. La TV mostrerà il menu tra pochi secondi.",
  remoteCheck: "Consenti la pagina degli ospiti sull'URL esterno",
  remoteText:
    "Se disattivato, il link funziona solo in casa. Se attivato, chi avvia una pagina degli ospiti può scegliere che il link funzioni anche da internet: chiunque lo abbia vede il menu senza accesso, finché la pagina non termina. Solo un amministratore può cambiarlo.",
  proxyText:
    "Se raggiungi Home Assistant tramite un tuo proxy o tunnel, assicurati che trasmetta l'indirizzo del visitatore. Altrimenti tutti sembrano essere in casa e il link funziona da internet anche se questa opzione è disattivata.",
  noRemote: "In Home Assistant non è impostato un URL esterno, quindi non c'è ancora nulla da usare.",
} satisfies Translated<typeof en>;

/** Keys whose Italian is intentionally the same as the English. */
export const same: string[] = [];
