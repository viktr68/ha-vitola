import type en from "../en/place.ts";
import type { Translated } from "../types.ts";

export default {
  name: "Nom *",
  namePlaceholder: "Terrasse",
  atHome: "À la maison",
  sensors: "Capteurs",
  sensorsText: "Lus pour l'heure de chaque dégustation ici.",
  sensorsIndoor: "En intérieur, seuls ces capteurs sont utilisés.",
  sensorsOutdoor: "En extérieur, ils passent avant l'entité météo définie dans les paramètres de Vitola.",
  location: "Localisation",
  locationText:
    "Facultatif. Si « Météo hors de la maison » est activé dans les paramètres de Vitola, les dégustations en extérieur ici reçoivent la météo d'Open-Meteo pour ces coordonnées. Dans une application de cartes, maintenez le doigt sur l'endroit pour les copier.",
  latitude: "Latitude",
  longitude: "Longitude",
  notes: "Remarques",
  usedBy: { one: "{count} avis concerne ce lieu", other: "{count} avis concernent ce lieu" },
  add: "Ajouter le lieu",
  needName: "Donnez-lui un nom.",
  deleteConfirm: "Supprimer {name} ?",
} satisfies Translated<typeof en>;

export const same: string[] = ["latitude", "longitude"];
