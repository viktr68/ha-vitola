// The guest page as the host sees it (SPEC §13.6): starting it, running it, and the settings.

import type en from "../en/guestHost.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Gästeseite",
  intro:
    "Die Zigarren des Abends auf einem Fernseher und auf den Handys deiner Gäste. Sie scannen den Code und sehen die Karte, mit Hilfe beim Wählen: ohne App, Konto oder Anmeldung. Mengen, Preise, Orte, Notizen und Personen sehen sie nie.",
  humidors: "Humidore",
  hours: "Endet von selbst nach",
  hoursN: "{hours} Stunden",
  minSticks: "Zigarren weglassen, von denen weniger da sind als",
  showScore: "Unsere Wertung",
  showScoreText: "Euer Durchschnitt und veröffentlichte Wertungen, bei jeder Zigarre.",
  offMenu: "Nicht auf der Gästekarte",
  offMenuHint:
    "Soll eine Zigarre nicht auf die Karte, bearbeite sie und hake „Nicht auf der Gästekarte“ an.",
  address: "Wo der Link funktioniert",
  atHome: "Nur zu Hause",
  anywhere: "Von überall",
  wifi:
    "Deine Gäste müssen in einem WLAN sein, das Home Assistant erreicht. Viele Gastnetze sind so eingestellt, dass sie es nicht tun; probier den Link vorher in deinem aus.",
  anywhereText:
    "Bis zum Ende ist die Seite aus dem Internet erreichbar, ohne Anmeldung, für alle, die den Link haben.",
  start: "Gästeseite starten",
  startAgain: "Mit neuem Code neu starten",
  confirmAgain: "Neu starten? Der Link, den deine Gäste haben, funktioniert dann nicht mehr.",
  running: "Die Gästeseite läuft",
  endsAt: "Endet: {time}",
  scan: "Deine Gäste scannen den Code oder öffnen den Link.",
  openLarge: "Große Ansicht öffnen",
  end: "Gästeseite beenden",
  confirmEnd: "Gästeseite beenden? Der Link funktioniert dann sofort nicht mehr.",
  tvTitle: "Auf einem Fernseher zeigen",
  tvText: "Öffne diese Adresse im Browser des Fernsehers. Er zeigt einen Code; gib ihn hier ein.",
  tvCode: "Code auf dem Fernseher",
  letIn: "Karte zeigen",
  letInDone: "Fertig. Der Fernseher zeigt die Karte in ein paar Sekunden.",
  remoteCheck: "Gästeseite über die externe URL erlauben",
  remoteText:
    "Aus: Der Link funktioniert nur zu Hause. An: Wer eine Gästeseite startet, kann den Link auch aus dem Internet erreichbar machen. Dann sehen alle, die ihn haben, die Karte ohne Anmeldung, bis die Seite endet. Nur ein Administrator kann das ändern.",
  proxyText:
    "Wenn du Home Assistant über einen eigenen Proxy oder Tunnel erreichst, achte darauf, dass er die Adresse des Besuchers weitergibt. Sonst sieht es so aus, als wären alle zu Hause, und der Link funktioniert auch aus dem Internet, selbst wenn das hier aus ist.",
  noRemote: "In Home Assistant ist keine externe URL eingestellt, also gibt es noch nichts zu nutzen.",
} satisfies Translated<typeof en>;

/** Keys whose German is intentionally the same as the English. */
export const same: string[] = [];
