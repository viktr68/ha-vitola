import type en from "../en/bandScan.ts";
import type { Translated } from "../types.ts";

export default {
  yourEntity: "din AI Task-entitet",
  uploadFailed: "Kunde inte ladda upp fotot: {error}",
  readFailed: "Kunde inte läsa cigarrbandet: {error}",
  noAnswer: "inget svar i tid.",
  notice:
    "Skanna cigarrband skickar det här fotot av cigarrbandet till {entity}, AI-tjänsten som är inställd i Home Assistant. Det kan vara en molntjänst. Vitola själv skickar det ingen annanstans, och fyller i förslag som du kan ändra innan du sparar.",
  takeOrPick: "Ta eller välj ett foto",
  notNow: "Inte nu",
  uploading: "Laddar upp fotot…",
  reading: "Läser cigarrbandet…",
  scanBand: "Skanna cigarrband",
  scanHint: "Fyller i det som står på cigarrbandet",
  errorKept: "Formuläret är som det var; fotot sparas som bild på cigarrbandet.",
  alreadyIn: "Finns redan i din samling:",
  closeMatch: "(nära träff)",
  useThisCigar: "Använd den här cigarren",
  orKeep: "Eller fortsätt fylla i en ny cigarr nedan.",
  fromScanHint: "Fält märkta ”från skanning” är förslag. Kontrollera dem innan du sparar.",
  title: "Skanna cigarrband",
  showToggle: "Visa Skanna cigarrband när du lägger till en ny cigarr",
  entity: "AI Task-entitet",
  haDefault: "Home Assistants standard",
  missing: "{entity} (saknas)",
  needsEntity:
    "Kräver en AI Task-entitet som tar emot bilder, inställd i Home Assistant från en AI-integration (Inställningar → Enheter och tjänster).",
  entityMissing: "Den valda AI Task-entiteten finns inte längre eller är otillgänglig. Välj en annan.",
  pickEntity: "Välj vilken AI Task-entitet som läser cigarrband, eller ange en föredragen i Inställningar → System → AI.",
  privacy:
    "Bara när du trycker på Skanna cigarrband: fotot av cigarrbandet går till AI-tjänsten du har ställt in i Home Assistant, som kan vara en molntjänst, och den föreslår märke, serie, vitolanamn, täckblad och land som står tryckt på det. Vitola självt har ingen AI och skickar fotot ingen annanstans. Inget sparas förrän du sparar cigarren.",
} satisfies Translated<typeof en>;

/** Keys whose Swedish is intentionally the same as the English. */
export const same: string[] = [];
