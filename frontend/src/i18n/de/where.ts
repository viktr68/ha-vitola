import type en from "../en/where.ts";
import type { Translated } from "../types.ts";

export default {
  settingsTitle: "Ort aus meinem Standort",
  settingsCheck: "Anhand meines Standorts vorschlagen, wo ich rauche",
  settingsText:
    "Wenn du einen Smoke startest oder einträgst, liest Vitola aus dem Verlauf von Home Assistant, wo deine Person zu dieser Zeit war, und schlägt den gespeicherten Ort vor, an dem du warst (im Umkreis von 300 m), oder einen Ort zu Hause, wenn du zu Hause warst. Dafür braucht es eine mit deinem Benutzer verknüpfte Person mit einem Handy, das seinen Standort meldet. Nichts verlässt dein Home Assistant, und nur der Ort, den du behältst, wird gespeichert.",
  fromLocation: "Aus deinem Standort",
  useMyLocation: "Meinen Standort verwenden",
  noLocation: "Home Assistant hat gerade keinen Standort für dich.",
} satisfies Translated<typeof en>;

export const same: string[] = [];
