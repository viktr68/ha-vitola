import type en from "../en/share.ts";
import type { Translated } from "../types.ts";

export default {
  shapeSquare: "Quadrat",
  shapeStory: "Hoch (Story)",
  styleLight: "Hell",
  styleDark: "Dunkel",
  // Weather words that read better than HA's condition names
  weatherPartlycloudy: "Teilweise bewölkt",
  weatherClearNight: "Klare Nacht",
  weatherLightningRainy: "Gewitter",
  weatherSnowyRainy: "Schneeregen",
  weatherWindy: "Windig",
  weatherWindyVariant: "Windig, bewölkt",
  // On the picture
  smokedBy: "Geraucht von {name}",
  averageOf: "Durchschnitt aus {count}",
  strength: "Stärke: {strength}",
  pairing: "Dazu: {drink}",
  imageFailed: "Das Bild konnte nicht erstellt werden",
  // The screen
  photoFailed: "Das Foto konnte nicht geladen werden, daher wird die Karte ohne es gestaltet.",
  shareFailed: "Teilen hat hier nicht funktioniert ({error}). Speichere stattdessen das Bild.",
  reviewDeleted: "Diese Bewertung wurde gelöscht.",
  cigarDeleted: "Diese Zigarre wurde gelöscht.",
  previewAlt: "Das Bild, das geteilt wird",
  making: "Bild wird erstellt…",
  share: "Teilen…",
  saveImage: "Bild speichern",
  madeHere: "Auf diesem Gerät erstellt; Vitola sendet es nirgendwohin.",
  holdToSave: "Du kannst das Bild oben auch gedrückt halten, um es in Fotos zu speichern.",
  shape: "Bildformat",
  style: "Stil",
  photo: "Foto",
  usePhoto: "Dieses Foto verwenden",
  noPhoto: "Kein Foto",
  alsoShow: "Auch zeigen",
  alsoShowHelp: "Aus, solange du sie nicht anhakst: Dieses Bild verlässt dein Zuhause.",
  where: "Wo",
  weather: "Wetter",
  smoker: "Wer sie geraucht hat",
  nothingToAdd: "Für diesen Smoke gibt es sonst nichts hinzuzufügen.",
  never: "Nie auf der Karte: Koordinaten, Humidornamen, Preise, Händler und Notizen außer der Zusammenfassung.",
} satisfies Translated<typeof en>;

export const same: string[] = [];
