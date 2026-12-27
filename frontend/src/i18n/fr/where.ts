import type en from "../en/where.ts";
import type { Translated } from "../types.ts";

export default {
  settingsTitle: "Lieu d'après ma position",
  settingsCheck: "Proposer le lieu où je fume d'après ma position",
  settingsText:
    "Quand vous commencez ou ajoutez une dégustation, Vitola lit dans l'historique de Home Assistant où se trouvait votre personne à ce moment-là et propose le lieu enregistré où vous étiez (à moins de 300 m), ou un lieu de la maison si vous étiez chez vous. Il faut une personne associée à votre utilisateur, avec un téléphone qui transmet sa position. Rien ne quitte votre Home Assistant, et seul le lieu que vous gardez est enregistré.",
  fromLocation: "D'après votre position",
  useMyLocation: "Utiliser ma position",
  noLocation: "Home Assistant ne connaît pas votre position pour l'instant.",
} satisfies Translated<typeof en>;

export const same: string[] = [];
