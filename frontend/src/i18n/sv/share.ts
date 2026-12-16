import type en from "../en/share.ts";
import type { Translated } from "../types.ts";

export default {
  shapeSquare: "Kvadrat",
  shapeStory: "Hög (story)",
  styleLight: "Ljus",
  styleDark: "Mörk",
  // Weather words that read better than HA's condition names
  weatherPartlycloudy: "Halvklart",
  weatherClearNight: "Klar natt",
  weatherLightningRainy: "Åska",
  weatherSnowyRainy: "Snöblandat regn",
  weatherWindy: "Blåsigt",
  weatherWindyVariant: "Blåsigt och molnigt",
  // On the picture
  smokedBy: "Rökt av {name}",
  averageOf: "snitt av {count}",
  strength: "Styrka: {strength}",
  pairing: "Med {drink}",
  imageFailed: "Det gick inte att skapa bilden",
  // The screen
  photoFailed: "Fotot kunde inte laddas, så kortet görs utan det.",
  shareFailed: "Det gick inte att dela här ({error}). Spara bilden i stället.",
  reviewDeleted: "Den här recensionen har tagits bort.",
  cigarDeleted: "Den här cigarren har tagits bort.",
  previewAlt: "Bilden som delas",
  making: "Skapar bilden…",
  share: "Dela…",
  saveImage: "Spara bild",
  madeHere: "Skapad på den här enheten; Vitola skickar den ingenstans.",
  holdToSave: "Du kan också hålla fingret på bilden ovan för att spara den i Bilder.",
  shape: "Form",
  style: "Stil",
  photo: "Foto",
  usePhoto: "Använd det här fotot",
  noPhoto: "Inget foto",
  alsoShow: "Visa också",
  alsoShowHelp: "Av om du inte kryssar i dem: den här bilden lämnar ditt hem.",
  where: "Var",
  weather: "Väder",
  smoker: "Vem som rökte den",
  nothingToAdd: "Inget mer att lägga till för den här rökningen.",
  never: "Aldrig på kortet: koordinater, humidornamn, priser, butiker och andra anteckningar än sammanfattningen.",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
