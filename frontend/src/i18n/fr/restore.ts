import type en from "../en/restore.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Restaurer depuis un zip Vitola",
  restored: "Restauré le {when}.",
  restoredFrom: "Restauré le {when} depuis un export du {exported}.",
  restoredBy: "Restauré le {when} par Vitola {version}.",
  restoredFromBy: "Restauré le {when} depuis un export du {exported} par Vitola {version}.",
  notEmpty:
    "La restauration ne se fait que dans un Vitola vide, pour ne rien écraser ici. Celui-ci contient déjà : {reasons}. Sur un nouveau Home Assistant, il est vide tant que vous n'ajoutez rien ; pour repartir de zéro, supprimez d'abord ces éléments.",
  pickText:
    "Récupérez un zip créé par Exporter : pour passer à un nouveau Home Assistant ou repartir de zéro. Vous voyez son contenu avant tout enregistrement, puis tout entre d'un coup, ou rien.",
  pickZip: "Choisir le zip",
  migrated: "Créé par un Vitola plus ancien (schéma {schema}) ; il est mis à jour au passage.",
  smokesClosed: {
    one: "{count} dégustation encore en cours à la création du zip sera enregistrée comme avis, terminée comme Vitola termine une dégustation oubliée.",
    other: "{count} dégustations encore en cours à la création du zip seront enregistrées comme avis, terminées comme Vitola termine une dégustation oubliée.",
  },
  photosDropped: {
    one: "{count} photo n'est pas dans le zip (un export sans photos ?) et est laissée de côté.",
    other: "{count} photos ne sont pas dans le zip (un export sans photos ?) et sont laissées de côté.",
  },
  thumbnailsMade: {
    one: "{count} miniature manquante sera recréée.",
    other: "{count} miniatures manquantes seront recréées.",
  },
  filesIgnored: {
    one: "{count} fichier du zip n'est rattaché à rien et est ignoré.",
    other: "{count} fichiers du zip ne sont rattachés à rien et sont ignorés.",
  },
  photosAttached: {
    one: "{count} photo de reçu ou de boîte non rattachée par un Vitola plus ancien sera conservée avec son achat.",
    other: "{count} photos de reçu ou de boîte non rattachées par un Vitola plus ancien seront conservées avec leurs achats.",
  },
  linkCleared: "Effacé : {link}.",
  settingsLinkGone: "{link} : le lien est conservé et apparaît comme introuvable jusqu'à ce que vous associiez de nouveau le tag.",
  exported: "Exporté le {when}.",
  exportedBy: "Exporté le {when} par Vitola {version}.",
  anExport: "Un export.",
  anExportBy: "Un export de Vitola {version}.",
  sticksInStock: { one: "{count} cigare en stock", other: "{count} cigares en stock" },
  yourSettings: "vos paramètres",
  notFoundTitle: "Introuvables ici, à vérifier",
  notFoundText:
    "Ces capteurs et entités sont conservés tels quels, mais ce Home Assistant n'en a aucun de ce nom. Choisissez les bons ensuite.",
  peopleTitle: "Personnes de l'autre Home Assistant",
  peopleText:
    "Les avis et éléments créés par des utilisateurs absents de ce Home Assistant apparaissent comme venant d'une personne inconnue. Cochez ceux qui étaient les vôtres pour les récupérer.",
  personWasMe: { one: "La personne {n}, avec {count} élément, c'était moi", other: "La personne {n}, avec {count} éléments, c'était moi" },
  thePersonWasMe: { one: "La personne avec {count} élément, c'était moi", other: "La personne avec {count} éléments, c'était moi" },
  noUndo: "Rien n'est enregistré tant que vous n'appuyez pas sur Restaurer. C'est irréversible : pour revenir en arrière, repartez d'un Vitola vide.",
  restoring: "Restauration…",
  restore: "Restaurer",
  sending: "Envoi du zip… {pct} %",
  checking: "Vérification de chaque élément et de chaque photo…",
  refused: "Ce zip ne peut pas être restauré. Rien n'a été enregistré.",
  pickAnother: "Choisir un autre zip",
  done: "Restauration terminée. Tout le contenu du zip est maintenant dans Vitola.",
} satisfies Translated<typeof en>;

export const same: string[] = [];
