import type en from "../en/labels.ts";
import type { Translated } from "../types.ts";

export default {
  sizeSmall: "Petite 40×25 mm",
  sizeMedium: "Moyenne 60×35 mm",
  sizeLarge: "Grande 90×50 mm",
  styleApp: "Application Home Assistant",
  styleWeb: "Adresse web",
  tagsError: "Impossible de lire les tags de Home Assistant : {error}",
  printTitle: "Étiquettes Vitola",
  copyFailed: "Copie impossible ; sélectionnez le lien et copiez-le à la main.",
  qrTitle: "Étiquettes QR",
  qrText:
    "Collez une étiquette sur une cave, une étagère ou une boîte. La scanner avec un téléphone ouvre cet emplacement dans Vitola ; votre stock n'est jamais modifié. Une étiquette ne contient qu'un lien (ni mot de passe, ni jeton), et l'ouvrir demande toujours votre connexion à Home Assistant.",
  codeOpens: "Le code ouvre",
  appText:
    "L'application Home Assistant du téléphone, chez vous ou ailleurs. Fonctionne sur iPhone et Android partout où l'application est configurée (avec plusieurs serveurs, elle demande lequel). Un téléphone sans l'application ne peut pas l'ouvrir.",
  address: "Adresse",
  webText:
    "S'ouvre dans n'importe quel navigateur ou appareil photo, mais seulement là où l'adresse fonctionne : une adresse interne à votre domicile, uniquement chez vous. Utilisez l'URL externe (ou l'application) pour les étiquettes scannées ailleurs.",
  size: "Taille",
  whatToLabel: "Quoi étiqueter",
  none: "Rien",
  all: "Tout",
  addHumidorFirst: "Ajoutez d'abord une cave.",
  count: { one: "{count} étiquette", other: "{count} étiquettes" },
  print: "Imprimer",
  previewText:
    "Touchez une étiquette pour la voir en grand, l'enregistrer comme image ou copier son lien. Imprimer utilise la fenêtre d'impression du navigateur ; découpez le long des pointillés.",
  theHumidor: "La cave",
  shelf: "Étagère : {shelf}",
  box: "Boîte : {name}",
  cigar: "Cigare : {name}",
  deletedWord: "supprimé",
  deleted: "(supprimé)",
  thisCodeOpens: "Ce code ouvre :",
  saveImage: "Enregistrer l'image",
  copied: "Copié",
  copyLink: "Copier le lien",
  nfcWrite: "Le lien peut aussi être écrit sur un tag NFC avec n'importe quelle application d'écriture NFC.",
  nfcTitle: "Tags NFC",
  noTagIntegration:
    "L'intégration Tag de Home Assistant n'est pas chargée ici : les tags NFC ne peuvent pas être associés. Elle fait partie de la configuration par défaut de Home Assistant.",
  nfcText:
    "Écrivez un tag avec l'application Home Assistant (Paramètres → Tags → Ajouter un tag → Écrire), puis associez-le ici. Quand il est scanné, Vitola déclenche « Tag scanné » sur son événement Activité (pour les automatisations) et, si vous laissez l'option activée, envoie au téléphone qui l'a scanné une notification qui ouvre la page. Un scan seul n'ouvre jamais de page : cela dépend du téléphone, voir le README.",
  loadingTags: "Chargement des tags…",
  noTags: "Aucun tag pour l'instant.",
  notLinked: "Non associé",
  notify: "Envoyer au téléphone qui le scanne une notification qui ouvre la page",
} satisfies Translated<typeof en>;

export const same: string[] = [];
