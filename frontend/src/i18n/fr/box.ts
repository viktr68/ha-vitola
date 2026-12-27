import type en from "../en/box.ts";
import type { Translated } from "../types.ts";

export default {
  goneTitle: "Cette boîte n'est plus dans Vitola",
  goneText: "Son achat a été supprimé : l'étiquette ne mène plus nulle part.",
  code: "code {code}",
  boxDate: "boîte datée du {date}",
  received: "reçue le {date}",
  noneLeft: "Plus aucun cigare de cette boîte (fumés : {smoked}).",
  noneLeftGiven: "Plus aucun cigare de cette boîte (fumés : {smoked}, offerts : {given}).",
  pickAnother: "Choisissez ci-dessous un autre exemplaire de ce cigare, ou un cigare de vos caves.",
  logSmoke: "Ajouter une dégustation de cette boîte",
} satisfies Translated<typeof en>;

export const same: string[] = ["code"];
