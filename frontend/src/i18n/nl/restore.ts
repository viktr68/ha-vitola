import type en from "../en/restore.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Zet een Vitola-zip terug",
  restored: "Teruggezet: {when}.",
  restoredFrom: "Teruggezet: {when}, uit een export van {exported}.",
  restoredBy: "Teruggezet: {when}, met Vitola {version}.",
  restoredFromBy: "Teruggezet: {when}, uit een export van {exported} met Vitola {version}.",
  notEmpty:
    "Terugzetten kan alleen in een lege Vitola, zodat hier niets wordt overschreven. Deze bevat al: {reasons}. Op een nieuwe Home Assistant is Vitola leeg tot je iets toevoegt; wil je opnieuw beginnen, verwijder dan eerst wat hier staat.",
  pickText:
    "Zet een zip uit de export terug: bij de overstap naar een nieuwe Home Assistant, of om opnieuw te beginnen. Je ziet wat erin zit voordat er iets wordt bewaard, en daarna gaat alles er in één keer in, of niets.",
  pickZip: "Kies de zip",
  migrated: "Gemaakt met een oudere Vitola (schema {schema}); wordt bij het inlezen bijgewerkt.",
  smokesClosed: {
    one: "{count} smoke die nog liep toen de zip werd gemaakt, wordt bewaard als beoordeling en afgesloten zoals Vitola dat doet met een smoke die is blijven lopen.",
    other: "{count} smokes die nog liepen toen de zip werd gemaakt, worden bewaard als beoordelingen en afgesloten zoals Vitola dat doet met een smoke die is blijven lopen.",
  },
  photosDropped: {
    one: "{count} foto zit niet in de zip (een export zonder foto's?) en wordt weggelaten.",
    other: "{count} foto's zitten niet in de zip (een export zonder foto's?) en worden weggelaten.",
  },
  thumbnailsMade: {
    one: "{count} ontbrekende miniatuur wordt opnieuw gemaakt.",
    other: "{count} ontbrekende miniaturen worden opnieuw gemaakt.",
  },
  filesIgnored: {
    one: "{count} bestand in de zip hoort nergens bij en wordt overgeslagen.",
    other: "{count} bestanden in de zip horen nergens bij en worden overgeslagen.",
  },
  photosAttached: {
    one: "{count} foto van een bon of kist die een oudere Vitola los had laten staan, blijft bewaard bij de aankoop.",
    other: "{count} foto's van bonnen of kisten die een oudere Vitola los had laten staan, blijven bewaard bij hun aankopen.",
  },
  linkCleared: "{link} wordt leeggemaakt.",
  settingsLinkGone: "{link}: de koppeling blijft staan en wordt als ontbrekend getoond tot je de tag opnieuw koppelt.",
  exported: "Geëxporteerd: {when}.",
  exportedBy: "Geëxporteerd: {when}, met Vitola {version}.",
  anExport: "Een export.",
  anExportBy: "Een export van Vitola {version}.",
  sticksInStock: { one: "{count} sigaar op voorraad", other: "{count} sigaren op voorraad" },
  yourSettings: "je instellingen",
  notFoundTitle: "Hier niet gevonden, controleer ze",
  notFoundText:
    "Deze sensoren en entiteiten blijven zoals ze waren, maar deze Home Assistant heeft er geen met die naam. Kies daarna zelf de juiste.",
  peopleTitle: "Personen uit de andere Home Assistant",
  peopleText:
    "Beoordelingen en gegevens van gebruikers die niet op deze Home Assistant bestaan, staan op naam van een onbekende persoon. Vink aan wie jij was om ze op jouw naam te zetten.",
  personWasMe: { one: "Persoon {n} met {count} item was ik", other: "Persoon {n} met {count} items was ik" },
  thePersonWasMe: { one: "De persoon met {count} item was ik", other: "De persoon met {count} items was ik" },
  noUndo:
    "Er wordt niets bewaard tot je op “Zet terug” drukt. Ongedaan maken kan niet: wil je terug, begin dan opnieuw met een lege Vitola.",
  restoring: "Terugzetten…",
  restore: "Zet terug",
  sending: "Zip versturen… {pct}%",
  checking: "Alle gegevens en foto's controleren…",
  refused: "Deze zip kan niet worden teruggezet. Er is niets bewaard.",
  pickAnother: "Kies een andere zip",
  done: "Teruggezet. Alles uit de zip staat nu in Vitola.",
} satisfies Translated<typeof en>;

export const same: string[] = [];
