// The why lines of "Smoke these first" and "Running out" (SPEC §9b), shared by the
// Stats screen and the Stats card. Its texts are the `pace` area.

import type { Hass, RunningOut, SmokeFirst } from "./api";
import { spanText } from "./aging";
import { dateText, t } from "./format";

/** An average already on the user's scale: "92", "9.2", "4.6 ★". */
export function scoreOnScale(score: number, scale: number): string {
  const value = scale === 100 ? String(Math.round(score)) : String(Math.round(score * 10) / 10);
  return scale === 5 ? `${value} ★` : value;
}

export function firstWhy(hass: Hass, i: SmokeFirst): string {
  const left = t("pace.sticksLeft", { count: i.sticks });
  if (i.kind === "past") return `${t("pace.windowEnded", { date: dateText(hass, i.smoke_by) })} · ${left}`;
  if (i.kind === "closing") return `${t("pace.smokeBy", { date: dateText(hass, i.smoke_by) })} · ${left}`;
  return `${t("pace.restedBeyond", { rested: spanText(i.rested_days), usual: spanText(i.usual_days ?? 0) })} · ${left}`;
}

export function outWhy(i: RunningOut, scale: number): string {
  const left = t("pace.sticksLeft", { count: i.sticks });
  const how = i.days_left != null ? t("pace.atPace", { span: spanText(Math.max(1, i.days_left)) }) : t("pace.lowMark");
  return `${left}, ${how} · ${t("pace.youScore", { score: scoreOnScale(i.average_score, scale) })}`;
}
