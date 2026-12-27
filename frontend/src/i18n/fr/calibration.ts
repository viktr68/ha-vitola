import type en from "../en/calibration.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Étalonnage",
  humidity: "Humidité",
  temperature: "Température",
  notCorrected: "{what} : non corrigée.",
  corrected: "{what} : corrigée de {offset} depuis le {date}.",
  correctedAlways: "{what} : corrigée de {offset}.",
  appCorrects:
    "Si l'application de votre capteur le corrige déjà (SwitchBot, par exemple), laissez 0 ici, sinon vous le corrigerez deux fois.",
  bovedaBetter:
    "Un sachet Boveda proche de votre cible est une meilleure référence que le sel (75 %) : l'erreur d'un capteur bon marché varie selon le taux mesuré.",
  calibrate: "Étalonner",
  which: "Quoi étalonner",
  test: "Test",
  kindSalt: "Sel (75 %)",
  kindBoveda: "Boveda {percent} %",
  kindReference: "Hygromètre de référence",
  kindManual: "Saisir un décalage",
  kindThermometer: "Thermomètre de référence",
  kindTemperature: "Température",
  howSalt:
    "Placez le capteur dans un sachet ou une boîte hermétique avec un peu de sel humide (du sel avec quelques gouttes d'eau, non dissous) pendant 24 heures. Appuyez ensuite sur Lire maintenant.",
  howBoveda: "Placez le capteur dans un sachet hermétique avec un Boveda {percent} % neuf pendant 24 heures. Appuyez ensuite sur Lire maintenant.",
  howReference: "Placez le capteur à côté de votre hygromètre de référence pendant 2 heures. Saisissez ce qu'indique la référence, puis appuyez sur Lire maintenant.",
  howThermometer: "Placez le capteur à côté d'un thermomètre de référence pendant 2 heures. Saisissez ce qu'indique le thermomètre, puis appuyez sur Lire maintenant.",
  howManual: "Saisissez la valeur à ajouter à chaque mesure ; un nombre négatif retranche.",
  duringTest: "Pendant le test, le capteur mesure le test et non la cave : l'alerte d'humidité peut se déclencher.",
  reference: "La référence indique",
  readNow: "Lire maintenant",
  reading: "Lecture…",
  readHistory: {
    one: "Le capteur a mesuré {value}, sa moyenne sur la dernière minute.",
    other: "Le capteur a mesuré {value}, sa moyenne sur les {count} dernières minutes.",
  },
  readCurrent: "Le capteur mesure {value} en ce moment (pas d'historique pour faire une moyenne).",
  noReading: "Le capteur ne donne aucune mesure pour l'instant.",
  offset: "Décalage",
  offsetHelp: "Ajouté à chaque mesure à partir de maintenant. Valeur proposée : référence − mesure ; vous pouvez la modifier.",
  farOff:
    "Le capteur s'écarte de {offset} de la référence. Est-il défectueux, ou encore dans le sachet de test ? Enregistrer quand même ce décalage ?",
  save: "Enregistrer l'étalonnage",
  history: "Étalonnages",
  entry: "{date} · {kind} · {offset}",
  entryNumbers: "référence {reference}, mesure {reading}",
  removeLatest: "Supprimer",
  confirmRemove: "Supprimer l'étalonnage du {date} ? Le précédent s'applique de nouveau à partir de cette date.",
  reminder: "Me rappeler d'étalonner",
  reminderEvery: "Tous les (mois)",
  reminderHelp: "Ajoute « Étalonner l'hygromètre » au calendrier Vitola.",
} satisfies Translated<typeof en>;

export const same: string[] = ["test", "entry"];
