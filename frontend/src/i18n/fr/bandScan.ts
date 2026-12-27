import type en from "../en/bandScan.ts";
import type { Translated } from "../types.ts";

export default {
  yourEntity: "votre entité Tâche d'IA",
  uploadFailed: "Impossible d'envoyer la photo : {error}",
  readFailed: "Impossible de lire la bague : {error}",
  noAnswer: "pas de réponse à temps.",
  notice:
    "Scanner la bague envoie cette photo de bague à {entity}, le service d'IA configuré dans Home Assistant. Il peut s'agir d'un service cloud. Vitola ne l'envoie nulle part ailleurs et propose des valeurs que vous pouvez modifier avant d'enregistrer.",
  takeOrPick: "Prendre ou choisir une photo",
  notNow: "Pas maintenant",
  uploading: "Envoi de la photo…",
  reading: "Lecture de la bague…",
  scanBand: "Scanner la bague",
  scanHint: "Remplit ce qu'indique la bague",
  errorKept: "Le formulaire n'a pas changé ; la photo est conservée comme photo de la bague.",
  alreadyIn: "Déjà dans votre collection :",
  closeMatch: "(proche)",
  useThisCigar: "Utiliser ce cigare",
  orKeep: "Ou continuez à remplir un nouveau cigare ci-dessous.",
  fromScanHint: "Les champs marqués « scan » sont des suggestions. Vérifiez-les avant d'enregistrer.",
  // Settings
  title: "Scan de la bague",
  showToggle: "Afficher Scanner la bague lors de l'ajout d'un cigare",
  entity: "Entité Tâche d'IA",
  haDefault: "Celle par défaut de Home Assistant",
  missing: "{entity} (introuvable)",
  needsEntity:
    "Nécessite une entité Tâche d'IA qui accepte les images, configurée dans Home Assistant à partir d'une intégration d'IA (Paramètres → Appareils et services).",
  entityMissing: "L'entité Tâche d'IA choisie n'existe plus ou est indisponible. Choisissez-en une autre.",
  pickEntity: "Choisissez l'entité Tâche d'IA qui lit les bagues, ou définissez-en une par défaut dans Paramètres → Système → IA.",
  privacy:
    "Uniquement quand vous appuyez sur Scanner la bague : la photo part vers le service d'IA que vous avez configuré dans Home Assistant, qui peut être un service cloud, et celui-ci propose la marque, la gamme, le nom de vitole, la cape et le pays imprimés dessus. Vitola n'embarque aucune IA et n'envoie la photo nulle part ailleurs. Rien n'est enregistré tant que vous n'enregistrez pas le cigare.",
} satisfies Translated<typeof en>;

export const same: string[] = [];
