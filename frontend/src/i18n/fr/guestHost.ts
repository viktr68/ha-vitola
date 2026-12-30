// The guest page as the host sees it (SPEC §13.6): starting it, running it, and the settings.

import type en from "../en/guestHost.ts";
import type { Translated } from "../types.ts";

export default {
  title: "Page des invités",
  intro:
    "Les cigares de ce soir sur un téléviseur et sur les téléphones de vos invités. Ils scannent le code et voient la carte, avec une aide au choix : sans application, compte ni connexion. Ils ne voient jamais les quantités, les prix, les emplacements, les remarques ni les personnes.",
  humidors: "Caves",
  hours: "Se termine d'elle-même après",
  hoursN: "{hours} heures",
  minSticks: "Laisser de côté les cigares dont il reste moins de",
  showScore: "Notre note",
  showScoreText: "Votre moyenne et les notes publiées, à côté de chaque cigare.",
  offMenu: "Pas sur la carte des invités",
  offMenuHint:
    "Pour écarter un cigare de la carte, modifiez-le et cochez « Pas sur la carte des invités ».",
  address: "Où le lien fonctionne",
  atHome: "Seulement à la maison",
  anywhere: "De partout",
  wifi:
    "Vos invités doivent être sur un Wi-Fi qui atteint Home Assistant. Beaucoup de réseaux invités l'empêchent ; essayez d'abord le lien sur le vôtre.",
  anywhereText:
    "Jusqu'à sa fin, la page est accessible depuis Internet, sans connexion, à toute personne qui a le lien.",
  start: "Démarrer la page des invités",
  startAgain: "Redémarrer avec un nouveau code",
  confirmAgain: "Redémarrer ? Le lien de vos invités ne fonctionnera plus.",
  running: "La page des invités est en cours",
  endsAt: "Fin : {time}",
  scan: "Vos invités scannent le code ou ouvrent le lien.",
  openLarge: "Ouvrir la grande vue",
  end: "Terminer la page des invités",
  confirmEnd: "Terminer la page des invités ? Le lien cessera aussitôt de fonctionner.",
  tvTitle: "Afficher sur un téléviseur",
  tvText:
    "Ouvrez cette adresse dans le navigateur du téléviseur. Un code s'affiche ; saisissez-le ici.",
  tvCode: "Code affiché sur le téléviseur",
  letIn: "Afficher la carte",
  letInDone: "C'est fait. Le téléviseur affichera la carte dans quelques secondes.",
  remoteCheck: "Autoriser la page des invités sur l'URL externe",
  remoteText:
    "Désactivé, le lien ne fonctionne qu'à la maison. Activé, la personne qui démarre une page des invités peut choisir que le lien fonctionne depuis Internet : toute personne qui l'a voit alors la carte sans connexion, jusqu'à la fin de la page. Seul un administrateur peut changer ce réglage.",
  proxyText:
    "Si vous accédez à Home Assistant par votre propre proxy ou tunnel, vérifiez qu'il transmet l'adresse du visiteur. Sinon, tout le monde semble être à la maison et le lien fonctionne depuis Internet même si ce réglage est désactivé.",
  noRemote:
    "Aucune URL externe n'est définie dans Home Assistant ; il n'y a donc encore rien à utiliser.",
} satisfies Translated<typeof en>;

/** Keys whose French is intentionally the same as the English. */
export const same: string[] = [];
