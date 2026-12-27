import type en from "../en/place.ts";
import type { Translated } from "../types.ts";

export default {
  name: "Naam *",
  namePlaceholder: "Terras",
  atHome: "Thuis",
  sensors: "Sensoren",
  sensorsText: "Worden uitgelezen voor de tijd van elke smoke hier.",
  sensorsIndoor: "Binnen worden alleen deze gebruikt.",
  sensorsOutdoor: "Buiten gaan deze voor op de weerentiteit uit de instellingen van Vitola.",
  location: "Locatie",
  locationText:
    "Optioneel. Staat “Weer buitenshuis” aan in de instellingen van Vitola, dan krijgen smokes in de buitenlucht hier het weer van Open-Meteo voor deze coördinaten. Houd in een kaarten-app de plek ingedrukt om ze te kopiëren.",
  latitude: "Breedtegraad",
  longitude: "Lengtegraad",
  notes: "Notities",
  usedBy: { one: "{count} beoordeling komt van hier", other: "{count} beoordelingen komen van hier" },
  add: "Voeg plek toe",
  needName: "Geef een naam op.",
  deleteConfirm: "{name} verwijderen?",
} satisfies Translated<typeof en>;

export const same: string[] = [];
