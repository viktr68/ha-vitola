import type en from "../en/print.ts";
import type { Translated } from "../types.ts";

export default {
  // Styles
  groupingLocation: "Par emplacement",
  groupingBrand: "Par marque",
  groupingMenu: "Carte",
  helpLocation: "Par cave, étagère et compartiment : une liste pour la porte de la cave.",
  helpBrand: "Tous les cigares par marque, où qu'ils soient : la liste complète du collectionneur.",
  helpMenu: "Marque, cigare, dimensions, force et votre note, à présenter à un invité. Ni prix, ni quantités, ni emplacements.",
  titleLocation: "Contenu de la cave",
  titleBrand: "Collection",
  titleMenu: "Carte des cigares",
  // Columns
  colCigar: "Cigare",
  colSize: "Dimensions",
  colWrapper: "Cape",
  colStrength: "Force",
  colCount: "Nombre",
  colLocation: "Emplacement",
  colDateIn: "En cave depuis",
  colRested: "Repos",
  colPrice: "Par cigare",
  colScore: "Ma note",
  // The options screen
  style: "Style",
  humidors: "Caves",
  columns: "Colonnes",
  thumbnails: "Miniatures",
  prices: "Prix (par cigare, et la valeur dans les totaux)",
  heading: "En-tête",
  title: "Titre",
  dateLine: "Date du jour sous le titre",
  print: "Imprimer",
  shareFile: "Partager le fichier…",
  saveFile: "Enregistrer le fichier",
  appIos:
    "L'application Home Assistant ne peut pas imprimer. Partagez ou enregistrez le fichier et ouvrez-le dans Safari (ou Fichiers) pour l'imprimer ou l'enregistrer en PDF ; ou ouvrez Vitola dans le navigateur de votre téléphone et imprimez depuis là.",
  appAndroid:
    "L'application Home Assistant ne peut pas imprimer. Enregistrez le fichier et ouvrez-le dans Chrome pour l'imprimer ou l'enregistrer en PDF ; ou ouvrez Vitola dans le navigateur de votre téléphone et imprimez depuis là.",
  browserHint: "La fenêtre d'impression du navigateur permet aussi d'enregistrer en PDF ; choisissez-y A4 ou Lettre.",
  madeHere: "Créé sur cet appareil ; Vitola ne l'envoie nulle part.",
  preview: "Aperçu avant impression",
  // The document
  noShelf: "Sans étagère",
  otherBrand: "Autre",
  cigarKinds: { one: "{count} référence", other: "{count} références" },
  noPrices: "Aucun prix",
  unpriced: { one: "{count} cigare sans prix", other: "{count} cigares sans prix" },
  empty: "Rien en stock.",
  restedYears: { one: "{count} an", other: "{count} ans" },
  restedMonths: { one: "{count} mois", other: "{count} mois" },
  restedWeeks: { one: "{count} semaine", other: "{count} semaines" },
  restedDays: { one: "{count} jour", other: "{count} jours" },
} satisfies Translated<typeof en>;

export const same: string[] = ["titleBrand", "style"];
