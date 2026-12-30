// The guest page as the host sees it (SPEC §13.6): starting it, running it, and the settings.

import type en from "../en/guestHost.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Gastenpagina",
  intro:
    "De sigaren van vanavond op een tv en op de telefoons van je gasten. Ze scannen de code en zien de kaart, met hulp bij het kiezen: zonder app, account of login. Aantallen, prijzen, plekken, notities en personen zien ze nooit.",
  humidors: "Humidors",
  hours: "Stopt vanzelf na",
  hoursN: "{hours} uur",
  minSticks: "Laat sigaren weg waarvan er minder zijn dan",
  showScore: "Onze score",
  showScoreText: "Jullie gemiddelde en gepubliceerde scores, bij elke sigaar.",
  offMenu: "Niet op de gastenkaart",
  offMenuHint:
    "Wil je een sigaar van de kaart houden, bewerk hem dan en vink ‘Niet op de gastenkaart’ aan.",
  address: "Waar de link werkt",
  atHome: "Alleen thuis",
  anywhere: "Overal vandaan",
  wifi:
    "Je gasten moeten op een wifi zitten dat Home Assistant bereikt. Veel gastnetwerken staan dat niet toe, dus probeer de link eerst op dat van jou.",
  anywhereText:
    "Tot ze stopt is de pagina vanaf internet te bereiken, zonder login, voor iedereen die de link heeft.",
  start: "Start de gastenpagina",
  startAgain: "Start opnieuw met een nieuwe code",
  confirmAgain: "Opnieuw starten? De link die je gasten nu hebben, werkt dan niet meer.",
  running: "De gastenpagina is actief",
  endsAt: "Stopt: {time}",
  scan: "Je gasten scannen de code of openen de link.",
  openLarge: "Open de grote weergave",
  end: "Sluit de gastenpagina af",
  confirmEnd: "Gastenpagina afsluiten? De link werkt dan meteen niet meer.",
  tvTitle: "Toon op een tv",
  tvText: "Open dit adres in de browser van de tv. Die toont een code; typ hem hier.",
  tvCode: "Code op de tv",
  letIn: "Toon de kaart",
  letInDone: "Klaar. De tv toont de kaart over een paar seconden.",
  remoteCheck: "Sta de gastenpagina toe op de externe URL",
  remoteText:
    "Uit: de link werkt alleen thuis. Aan: wie een gastenpagina start, kan kiezen dat de link ook vanaf internet werkt. Iedereen met de link ziet dan de kaart zonder login, tot de pagina stopt. Alleen een beheerder kan dit wijzigen.",
  proxyText:
    "Bereik je Home Assistant via een eigen proxy of tunnel? Zorg dan dat die het adres van de bezoeker doorgeeft. Anders lijkt iedereen thuis te zijn en werkt de link ook vanaf internet, zelfs als dit uit staat.",
  noRemote: "In Home Assistant is geen externe URL ingesteld, dus er is nog niets te gebruiken.",
} satisfies Translated<typeof en>;

/** Keys whose Dutch is intentionally the same as the English. */
export const same: string[] = ["humidors"];
