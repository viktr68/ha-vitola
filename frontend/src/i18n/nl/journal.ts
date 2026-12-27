import type en from "../en/journal.ts";
import type { Translated } from "../types.ts";

export default {
  emptyTitle: "Nog geen smokes",
  emptyText: "Noteer een smoke met een sigaar uit je humidor, of een die je ergens anders hebt gerookt.",
  logSmoke: "Noteer smoke",
  search: "Zoek sigaren, notities, drankjes",
  allPlaces: "Alle plekken",
  anyScore: "Elke score",
  newest: "Nieuwste",
  best: "Beste",
  favorites: "Favorieten",
  smokes: { one: "{count} smoke", other: "{count} smokes" },
  average: "gemiddeld {score}",
  withLabel: "Met",
  withAnyone: "Met wie dan ook",
} satisfies Translated<typeof en>;

export const same: string[] = ["smokes"];
