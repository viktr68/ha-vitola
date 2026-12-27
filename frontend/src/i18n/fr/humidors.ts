import type en from "../en/humidors.ts";
import type { Translated } from "../types.ts";

export default {
  emptyTitle: "Commencez par une cave",
  emptyText: "Ajoutez votre cave à cigares, associez ses capteurs d'humidité et de température, puis ajoutez les cigares qu'elle contient.",
  add: "Ajouter une cave",
  summary: { one: "{sticks} cigares dans {count} cave", other: "{sticks} cigares dans {count} caves" },
  printList: "Imprimer",
  supplies: "Accessoires",
  suppliesLow: { one: "Accessoires ({count} à racheter)", other: "Accessoires ({count} à racheter)" },
  pick: "Que fumer ?",
  filterLabel: "Afficher",
  all: "Tout",
  ready: "Prêts à fumer",
  readyCount: "Prêts à fumer ({count})",
  sortLabel: "Trier",
  sortAria: "Trier les caves",
  reorder: "Réorganiser",
  reorderHelp: "Placez les caves dans l'ordre où vous voulez les voir.",
  moveUp: "Monter {name}",
  moveDown: "Descendre {name}",
  up: "Monter",
  down: "Descendre",
  byRating: "Par note",
  unrated: { one: "{count} cigare en stock n'a pas de note publiée.", other: "{count} cigares en stock n'ont pas de note publiée." },
  readyEmpty:
    "Rien n'a encore atteint son objectif de repos. Définissez un objectif sur un achat (ou une valeur par défaut sur le cigare ou dans Paramètres) pour le voir ici une fois prêt.",
  readySince: "prêt depuis le {date}",
  goneTitle: "Cette cave n'est plus dans Vitola",
  goneText: "Elle a été supprimée : l'étiquette ou le tag ne mène plus nulle part.",
  archived: "Cave archivée",
  allHumidors: "Toutes les caves",
  missingShelf:
    "{humidor} n'a plus d'étagère « {shelf} » ; elle a été renommée ou retirée. Voici la cave entière.",
  labels: "Étiquettes",
  sticksStat: "cigares",
  humidityStat: "humidité · {min}–{max} %",
  temperatureStat: "température",
  climate: "Climat",
  noShelf: "Sans étagère",
  shelf: "Étagère",
  emptyShelf: "Vide",
  addHere: "Ajouter des cigares ici",
} satisfies Translated<typeof en>;

export const same: string[] = [];
