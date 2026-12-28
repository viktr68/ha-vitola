import type en from "../en/settings.ts";
import type { Translated } from "../types.ts";

export default {
  scale100: "100 points",
  scale10: "10 points",
  scale5: "5 étoiles",
  importUndoConfirm: "Supprimer tout ce que cette importation a ajouté ?",
  importTitle: "Importer",
  importFrom: "Depuis My Humidor",
  importFromCsv: "Depuis un fichier CSV",
  importText:
    "Ajoute des cigares, du stock et des avis depuis un fichier CSV (un tableur, une autre application ou l'export de Vitola) ou une sauvegarde My Humidor. Rien de ce qui est déjà dans Vitola n'est écrasé.",
  importSourceCsv: "Fichier CSV",
  importSourceMyHumidor: "My Humidor",
  importCounts: "Références : {cigars}, cigares : {sticks}, avis : {reviews}",
  undone: "Annulée",
  undo: "Annuler",
  scoreTitle: "Note",
  scoreText: "Changer d'échelle convertit toutes les notes ; rien n'est perdu.",
  lengthTitle: "Longueur des cigares",
  lengthAuto: "Comme Home Assistant",
  lengthMm: "Millimètres",
  lengthInches: "Pouces",
  lengthText:
    "Change seulement l'affichage et la saisie de la longueur des cigares, pour tout le monde ; rien de ce qui est enregistré ne change. Le cepo et les températures restent tels quels.",
  restTitle: "Repos après livraison",
  restGoal: "Objectif de repos par défaut",
  restText:
    "Les nouveaux achats reçoivent cet objectif de repos, sauf si leur cigare a le sien. Chaque achat est affiché comme frais, au repos ou prêt, et Home Assistant reçoit un événement « Prêt à fumer » quand l'objectif est atteint.",
  smokeByTitle: "Période idéale",
  smokeWithin: "Durée de la période idéale par défaut, une fois prêt",
  smokeByText:
    "La période pendant laquelle fumer un cigare une fois prêt. Les nouveaux achats reçoivent cette durée, sauf si leur cigare a la sienne. Vers la fin, un achat affiche « À fumer bientôt », puis « Période dépassée », et Home Assistant reçoit un événement « Fin de période idéale proche ». Votre rythme et les Stats vous aident à les fumer à temps.",
  weatherHomeTitle: "Météo à la maison",
  weatherEntity: "Entité météo",
  weatherHomeText: "Utilisée pour les dégustations en extérieur à la maison : température, humidité, vent, rafales et temps qu'il faisait.",
  weatherAwayTitle: "Météo hors de la maison",
  weatherAwayCheck: "Rechercher la météo des dégustations en extérieur hors de la maison",
  weatherAwayText:
    "Envoie les coordonnées du lieu (arrondies à environ 1 km) et l'heure de la dégustation à Open-Meteo (open-meteo.com), un service météo gratuit, qui renvoie la température, l'humidité, le vent et le temps à cette heure. Uniquement pour les lieux hors de la maison avec coordonnées ; rien n'est envoyé tant que l'option est désactivée. Données météo : Open-Meteo.com, CC BY 4.0.",
  calendarTitle: "Calendrier",
  calendarCheck: "Afficher les dégustations dans le calendrier Vitola",
  calendarText:
    "Le calendrier Vitola indique toujours quand les achats sont prêts à fumer et quand l'humidification est à changer. Avec cette option, il affiche aussi chaque dégustation du journal, avec sa note. Toute personne ayant accès au calendrier les voit.",
  labelsTitle: "Étiquettes et tags",
  suppliesTitle: "Accessoires",
  suppliesText: "Sachets d'humidité, perles, gaz et le reste, comptés, avec une alerte quand le stock baisse.",
  open: "Ouvrir",
  labelsText: "Imprimez des étiquettes QR pour les caves, étagères et boîtes, et associez-leur les tags NFC de Home Assistant.",
  placesTitle: "Lieux",
  addPlace: "Ajouter un lieu",
  placeSensors: { one: "{count} capteur", other: "{count} capteurs" },
  placeHome: "maison",
  placeAway: "ailleurs",
  exportTitle: "Exporter",
  exportText: "Tout dans un zip (à conserver ou à transférer vers un autre Home Assistant), ou en tableurs.",
  exportZip: "Tout avec photos",
  exportNoPhotos: "Sans photos",
  exportStock: "Stock (CSV)",
  exportJournal: "Journal (CSV)",
  printList: "Imprimer la liste",
  flavorsTitle: "Vos arômes",
  flavorsText: "Ajoutés à la roue des arômes sous « Les vôtres ».",
  removeFlavor: "Retirer {tag}",
  flavorPlaceholder: "p. ex. étable",
} satisfies Translated<typeof en>;

export const same: string[] = ["scale100", "scale10", "importSourceMyHumidor", "exportStock", "exportJournal"];
