import type en from "../en/access.ts";
import type { Translated } from "../types.ts";

export default {
  note: "Vous pouvez tout consulter et ajouter vos propres dégustations. Un administrateur vous a mis en lecture seule pour le reste.",
  form: "Un administrateur vous a mis en lecture seule : rien n'est modifiable ici. Vous pouvez toujours ajouter vos propres dégustations.",
  settingsTitle: "Qui peut modifier",
  settingsText:
    "Par défaut, tout le monde peut modifier. Un utilisateur en lecture seule voit tout et ajoute ses propres dégustations (le cigare fumé sort bien du stock), mais ne peut modifier ni les caves, ni les cigares, ni les achats, ni la liste d'envies, ni les paramètres.",
  readOnly: "Lecture seule",
  admin: "Administrateur · peut toujours modifier",
  readOnlyAria: "{name} est en lecture seule",
} satisfies Translated<typeof en>;

export const same: string[] = [];
