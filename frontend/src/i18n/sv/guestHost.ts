// The guest page as the host sees it (SPEC §13.6): starting it, running it, and the settings.

import type en from "../en/guestHost.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Gästsida",
  intro:
    "Kvällens cigarrer på en tv och i gästernas egna telefoner. De skannar koden och ser menyn, med hjälp att välja: ingen app, inget konto, ingen inloggning. De ser aldrig antal, priser, platser, anteckningar eller personer.",
  humidors: "Humidorer",
  hours: "Avslutas av sig själv efter",
  hoursN: "{hours} timmar",
  minSticks: "Utelämna cigarrer med färre än så här många kvar",
  showScore: "Vårt betyg",
  showScoreText: "Ert snitt och publicerade betyg, vid varje cigarr.",
  offMenu: "Inte på gästmenyn",
  offMenuHint: "Vill du hålla en cigarr utanför menyn, redigera den och kryssa i ”Inte på gästmenyn”.",
  address: "Var länken fungerar",
  atHome: "Bara hemma",
  anywhere: "Varifrån som helst",
  wifi:
    "Gästerna måste vara på ett wifi som når Home Assistant. Många gästnätverk är inställda på att inte göra det, så prova länken på ditt först.",
  anywhereText:
    "Sidan går att nå från internet, utan inloggning, för alla som har länken, tills den avslutas.",
  start: "Starta gästsidan",
  startAgain: "Starta om med en ny kod",
  confirmAgain: "Starta om? Länken gästerna har nu slutar fungera.",
  running: "Gästsidan är igång",
  endsAt: "Avslutas {time}",
  scan: "Gästerna skannar koden eller öppnar länken.",
  openLarge: "Öppna den stora vyn",
  end: "Avsluta gästsidan",
  confirmEnd: "Avsluta gästsidan? Länken slutar fungera direkt.",
  tvTitle: "Visa på en tv",
  tvText: "Öppna den här adressen i tv:ns webbläsare. Den visar en kod; skriv den här.",
  tvCode: "Koden på tv:n",
  letIn: "Visa menyn",
  letInDone: "Klart. Tv:n visar menyn om några sekunder.",
  remoteCheck: "Tillåt gästsidan på den externa adressen",
  remoteText:
    "Av: länken fungerar bara hemma. På: den som startar en gästsida kan välja att länken ska fungera från internet. Då ser alla som har länken menyn utan inloggning, tills sidan avslutas. Bara en administratör kan ändra det här.",
  proxyText:
    "Når du Home Assistant genom en egen proxy eller tunnel? Se då till att den skickar vidare besökarens adress. Annars ser alla ut att vara hemma, och länken fungerar från internet även när det här är av.",
  noRemote: "Home Assistant har ingen extern adress inställd, så det finns inget att använda än.",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
