import type en from "../en/share.ts";
import type { Translated } from "../types.ts";

export default {
  shapeSquare: "Carré",
  shapeStory: "Vertical (story)",
  styleLight: "Clair",
  styleDark: "Sombre",
  // Weather words that read better than HA's condition names
  weatherPartlycloudy: "Éclaircies",
  weatherClearNight: "Nuit dégagée",
  weatherLightningRainy: "Orage",
  weatherSnowyRainy: "Neige fondue",
  weatherWindy: "Venteux",
  weatherWindyVariant: "Venteux, nuageux",
  // On the picture
  smokedBy: "Fumé par {name}",
  averageOf: "moyenne de {count}",
  strength: "Force : {strength}",
  pairing: "Accord : {drink}",
  imageFailed: "Impossible de créer l'image",
  // The screen
  photoFailed: "La photo n'a pas pu être chargée ; la carte est composée sans elle.",
  shareFailed: "Le partage n'a pas fonctionné ici ({error}). Enregistrez plutôt l'image.",
  reviewDeleted: "Cet avis a été supprimé.",
  cigarDeleted: "Ce cigare a été supprimé.",
  previewAlt: "L'image qui sera partagée",
  making: "Création de l'image…",
  share: "Partager…",
  saveImage: "Enregistrer l'image",
  madeHere: "Créée sur cet appareil ; Vitola ne l'envoie nulle part.",
  holdToSave: "Vous pouvez aussi maintenir le doigt sur l'image ci-dessus pour l'enregistrer dans Photos.",
  shape: "Format",
  style: "Style",
  photo: "Photo",
  usePhoto: "Utiliser cette photo",
  noPhoto: "Sans photo",
  alsoShow: "Afficher aussi",
  alsoShowHelp: "Désactivé sauf si vous cochez : cette image sort de chez vous.",
  where: "Où",
  weather: "Météo",
  smoker: "Qui l'a fumé",
  nothingToAdd: "Rien d'autre à ajouter pour cette dégustation.",
  never: "Jamais sur la carte : coordonnées, noms des caves, prix, boutiques, ni remarques autres que le résumé.",
} satisfies Translated<typeof en>;

export const same: string[] = ["style", "photo"];
