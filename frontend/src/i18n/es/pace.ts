import type en from "../en/pace.ts";
import type { Translated } from "../types.ts";

export default {
  left: "Alcanza para aproximadamente {span} a tu ritmo",
  none: "No has fumado de tus humidores en los últimos 12 meses, así que aún no hay ritmo",
  smokeFirstTitle: "Fuma estos primero",
  smokeFirstEmpty: "Nada está cerca del final de su ventana ni lleva mucho más reposo del que acostumbras.",
  runningOutTitle: "Por agotarse",
  runningOutEmpty: "Nada de lo que puntúas alto está por agotarse.",
  sticksLeft: { one: "queda {count}", other: "quedan {count}" },
  windowEnded: "La ventana terminó el {date}",
  smokeBy: "Fumar antes del {date}",
  restedBeyond: "{rested} de reposo; sueles fumarlo con {usual}",
  atPace: "aproximadamente {span} a tu ritmo",
  lowMark: "en su marca de pocas existencias",
  youScore: "le das {score}",
  more: { one: "{count} más", other: "{count} más" },
} satisfies Translated<typeof en>;

/** Keys whose Spanish is intentionally the same as the English. */
export const same: string[] = [];
