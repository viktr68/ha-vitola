import type en from "../en/box.ts";
import type { Translated } from "../types.ts";

export default {
  goneTitle: "Diese Kiste gibt es in Vitola nicht mehr",
  goneText: "Ihr Kauf wurde gelöscht, das Etikett führt also nirgendwohin.",
  code: "Code {code}",
  boxDate: "Kistendatum {date}",
  received: "erhalten {date}",
  noneLeft: "Keine Zigarren mehr aus dieser Kiste ({smoked} geraucht).",
  noneLeftGiven: "Keine Zigarren mehr aus dieser Kiste ({smoked} geraucht, {given} verschenkt).",
  pickAnother: "Wähle unten eine andere Zigarre dieser Sorte oder eine aus deinen Humidoren.",
  logSmoke: "Smoke aus dieser Kiste eintragen",
} satisfies Translated<typeof en>;

export const same: string[] = [];
