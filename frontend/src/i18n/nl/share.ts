import type en from "../en/share.ts";
import type { Translated } from "../types.ts";

export default {
  shapeSquare: "Vierkant",
  shapeStory: "Staand (story)",
  styleLight: "Licht",
  styleDark: "Donker",
  // Weather words that read better than HA's condition names
  weatherPartlycloudy: "Half bewolkt",
  weatherClearNight: "Heldere nacht",
  weatherLightningRainy: "Onweer",
  weatherSnowyRainy: "Natte sneeuw",
  weatherWindy: "Winderig",
  weatherWindyVariant: "Winderig, bewolkt",
  // On the picture
  smokedBy: "Gerookt door {name}",
  averageOf: "gemiddelde van {count}",
  strength: "Sterkte: {strength}",
  pairing: "Met {drink}",
  imageFailed: "Kon de afbeelding niet maken",
  // The screen
  photoFailed: "De foto kon niet worden geladen, dus de kaart is zonder foto opgemaakt.",
  shareFailed: "Delen lukte hier niet ({error}). Bewaar in plaats daarvan de afbeelding.",
  reviewDeleted: "Deze beoordeling is verwijderd.",
  cigarDeleted: "Deze sigaar is verwijderd.",
  previewAlt: "De afbeelding die wordt gedeeld",
  making: "Afbeelding maken…",
  share: "Deel…",
  saveImage: "Bewaar afbeelding",
  madeHere: "Op dit apparaat gemaakt; Vitola stuurt de afbeelding nergens heen.",
  holdToSave: "Je kunt de afbeelding hierboven ook ingedrukt houden om die in Foto's te bewaren.",
  shape: "Vorm",
  style: "Stijl",
  photo: "Foto",
  usePhoto: "Gebruik deze foto",
  noPhoto: "Geen foto",
  alsoShow: "Toon ook",
  alsoShowHelp: "Uit, tenzij je ze aanvinkt: deze afbeelding gaat de deur uit.",
  where: "Waar",
  weather: "Weer",
  smoker: "Wie hem heeft gerookt",
  nothingToAdd: "Verder is er niets toe te voegen voor deze smoke.",
  never: "Nooit op de kaart: coördinaten, namen van humidors, prijzen, winkels en andere notities dan de samenvatting.",
} satisfies Translated<typeof en>;

export const same: string[] = [];
