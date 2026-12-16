import type en from "../en/restore.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Återställ från en Vitola-zip",
  restored: "Återställd {when}.",
  restoredFrom: "Återställd {when} från en export gjord {exported}.",
  restoredBy: "Återställd {when} av Vitola {version}.",
  restoredFromBy: "Återställd {when} från en export gjord {exported} av Vitola {version}.",
  notEmpty:
    "Återställning går bara in i ett tomt Vitola, så inget här skrivs över. Det här har {reasons}. I en ny Home Assistant är det tomt tills du lägger till något; för att börja om, ta bort det först.",
  pickText:
    "Ta tillbaka en zip-fil gjord med Export: när du flyttar till en ny Home Assistant eller börjar om. Du ser vad den innehåller innan något sparas, och sedan går allt in på en gång, eller inget.",
  pickZip: "Välj zip-filen",
  migrated: "Gjord av ett äldre Vitola (schema {schema}); den uppdateras på vägen in.",
  smokesClosed: {
    one: "{count} rökning som pågick när zip-filen gjordes sparas som en recension, avslutad på samma sätt som Vitola avslutar en som lämnats igång.",
    other: "{count} rökningar som pågick när zip-filen gjordes sparas som recensioner, avslutade på samma sätt som Vitola avslutar en som lämnats igång.",
  },
  photosDropped: {
    one: "{count} foto finns inte i zip-filen (en export utan foton?), så det tas inte med.",
    other: "{count} foton finns inte i zip-filen (en export utan foton?), så de tas inte med.",
  },
  thumbnailsMade: {
    one: "{count} saknad miniatyr skapas på nytt.",
    other: "{count} saknade miniatyrer skapas på nytt.",
  },
  filesIgnored: {
    one: "{count} fil i zip-filen hör inte till något och hoppas över.",
    other: "{count} filer i zip-filen hör inte till något och hoppas över.",
  },
  photosAttached: {
    one: "{count} kvitto- eller lådfoto som ett äldre Vitola lämnade löst behålls med sitt köp.",
    other: "{count} kvitto- eller lådfoton som ett äldre Vitola lämnade lösa behålls med sina köp.",
  },
  linkCleared: "{link} töms.",
  settingsLinkGone: "{link}: kopplingen behålls och visas som borta tills du kopplar taggen igen.",
  exported: "Exporterad {when}.",
  exportedBy: "Exporterad {when} av Vitola {version}.",
  anExport: "En export.",
  anExportBy: "En export av Vitola {version}.",
  sticksInStock: { one: "{count} cigarr i lager", other: "{count} cigarrer i lager" },
  yourSettings: "dina inställningar",
  notFoundTitle: "Hittas inte här, kontrollera dem",
  notFoundText:
    "De här sensorerna och entiteterna behålls som de var, men den här Home Assistant har ingen med det namnet. Välj rätt efteråt.",
  peopleTitle: "Personer från den andra Home Assistant",
  peopleText:
    "Recensioner och poster gjorda av användare som inte finns i den här Home Assistant visas som gjorda av en okänd person. Bocka för de som var du för att göra dem till dina.",
  personWasMe: { one: "Person {n} med {count} post var jag", other: "Person {n} med {count} poster var jag" },
  thePersonWasMe: { one: "Personen med {count} post var jag", other: "Personen med {count} poster var jag" },
  noUndo: "Inget sparas förrän du trycker på Återställ. Det går inte att ångra: för att gå tillbaka, börja om med ett tomt Vitola.",
  restoring: "Återställer…",
  restore: "Återställ",
  sending: "Skickar zip-filen… {pct}%",
  checking: "Kontrollerar varje post och foto…",
  refused: "Den här zip-filen kan inte återställas. Inget sparades.",
  pickAnother: "Välj en annan zip-fil",
  done: "Återställt. Allt från zip-filen finns nu i Vitola.",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
