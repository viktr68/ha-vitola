import type en from "../en/place.ts";
import type { Translated } from "../types.ts";

export default {
  name: "Name *",
  namePlaceholder: "Terrasse",
  atHome: "Zu Hause",
  sensors: "Sensoren",
  sensorsText: "Werden für die Zeit jedes Smokes hier ausgelesen.",
  sensorsIndoor: "Drinnen werden nur diese verwendet.",
  sensorsOutdoor: "Draußen haben diese Vorrang vor der Wetter-Entität aus den Vitola-Einstellungen.",
  location: "Standort",
  locationText:
    "Optional. Ist „Wetter unterwegs“ in den Vitola-Einstellungen eingeschaltet, bekommen Smokes draußen hier das Wetter von Open-Meteo für diese Koordinaten. Halte in einer Karten-App die Stelle gedrückt, um sie zu kopieren.",
  latitude: "Breitengrad",
  longitude: "Längengrad",
  notes: "Notizen",
  usedBy: { one: "{count} Bewertung stammt von hier", other: "{count} Bewertungen stammen von hier" },
  add: "Ort hinzufügen",
  needName: "Gib einen Namen an.",
  deleteConfirm: "{name} löschen?",
} satisfies Translated<typeof en>;

export const same: string[] = ["name"];
