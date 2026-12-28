// "Share as image": a review (or a cigar) as one picture, made on this device (SPEC §8b).
// The preview is the very file that is shared or saved. Private details are off
// unless ticked, and the ticks are not remembered.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { THIRDS, type Hass, type Index, type Review } from "./api";
import { cigarName, conditionText, dateText, enumLabel, errorText, flavorLabel, round, sizeText, t } from "./format";
import type { Key } from "./i18n/index.ts";
import { photoUrl } from "./photos";
import { segmented } from "./segmented";
import { cardBlob, cardFileName, drawCard, type CardContent, type CardShape, type CardStyle } from "./share-card";
import { shared } from "./styles";

const SHAPES: CardShape[] = ["square", "story"];
const STYLES: CardStyle[] = ["light", "dark"];
const SHAPE_LABELS: Record<CardShape, Key> = { square: "share.shapeSquare", story: "share.shapeStory" };
const STYLE_LABELS: Record<CardStyle, Key> = { light: "share.styleLight", dark: "share.styleDark" };
const PREFS = "vitola.share";
/** HA condition names that don't read well as words. */
const WEATHER: Record<string, Key> = {
  partlycloudy: "share.weatherPartlycloudy",
  "clear-night": "share.weatherClearNight",
  "lightning-rainy": "share.weatherLightningRainy",
  "snowy-rainy": "share.weatherSnowyRainy",
  windy: "share.weatherWindy",
  "windy-variant": "share.weatherWindyVariant",
};

const bitmaps = new Map<string, Promise<ImageBitmap | HTMLImageElement>>();

/** A photo through the signed-path view: same origin, so the canvas stays readable. */
function loadPhoto(hass: Hass, id: string): Promise<ImageBitmap | HTMLImageElement> {
  let hit = bitmaps.get(id);
  if (!hit) {
    hit = photoUrl(hass, id, "full").then(async (url) => {
      const resp = await fetch(url, { credentials: "same-origin" });
      if (!resp.ok) throw new Error(resp.statusText);
      const blob = await resp.blob();
      if ("createImageBitmap" in window) return createImageBitmap(blob);
      const img = new Image();
      img.src = URL.createObjectURL(blob);
      await img.decode();
      return img;
    });
    hit.catch(() => bitmaps.delete(id));
    bitmaps.set(id, hit);
  }
  return hit;
}

/** Top flavors across the thirds, strongest first. */
export function topFlavors(reviews: Review[], n = 6): string[] {
  const sum = new Map<string, number>();
  for (const r of reviews) for (const t of THIRDS) for (const f of r.thirds[t]?.flavors ?? []) sum.set(f.tag, (sum.get(f.tag) ?? 0) + f.intensity);
  return [...sum.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, n).map(([tag]) => tag);
}

export class VitolaShareView extends LitElement {
  static properties = {
    hass: { attribute: false },
    index: { attribute: false },
    reviewId: { attribute: false },
    cigarId: { attribute: false },
    _shape: { state: true },
    _style: { state: true },
    _photo: { state: true },
    _place: { state: true },
    _conditions: { state: true },
    _smoker: { state: true },
    _url: { state: true },
    _file: { state: true },
    _busy: { state: true },
    _note: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  index!: Index;
  reviewId?: string;
  cigarId?: string;
  _shape: CardShape = "square";
  _style: CardStyle = "light";
  /** Photo id on the card; "" = none. Undefined until the default is picked. */
  _photo?: string;
  _place = false;
  _conditions = false;
  _smoker = false;
  _url = "";
  _file?: File;
  _busy = false;
  _note = "";
  _error = "";
  private _token = 0;
  private _canvas = document.createElement("canvas");
  private _drawn = "";

  connectedCallback() {
    super.connectedCallback();
    try {
      const prefs = JSON.parse(localStorage.getItem(PREFS) ?? "{}");
      if (SHAPES.includes(prefs.shape)) this._shape = prefs.shape;
      if (STYLES.includes(prefs.style)) this._style = prefs.style;
    } catch {
      /* no saved choice */
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._url) URL.revokeObjectURL(this._url);
    this._url = "";
    this._drawn = "";
  }

  private get review(): Review | undefined {
    return this.reviewId ? this.index.reviews.get(this.reviewId) : undefined;
  }

  private get cigar() {
    const id = this.review?.cigar_id ?? this.cigarId;
    return id ? this.index.cigars.get(id) : undefined;
  }

  /** Review photos first, then the cigar's. */
  private photoChoices(): string[] {
    const cigar = this.cigar;
    const ids = [...(this.review?.photo_ids ?? []), ...(cigar?.photo_ids ?? []), cigar?.band_photo_id];
    return [...new Set(ids.filter((x): x is string => !!x && this.index.photos.has(x)))];
  }

  /** The smoker's name, from their person entity (or the signed-in user); null when unknown. */
  private smokerName(r: Review): string | null {
    const id = r.smoked_by ?? r.created_by;
    if (!id) return null;
    const person = Object.values(this.hass.states).find(
      (s) => s.entity_id.startsWith("person.") && s.attributes.user_id === id,
    );
    if (person?.attributes.friendly_name) return String(person.attributes.friendly_name);
    return this.hass.user?.id === id ? this.hass.user.name : null;
  }

  private conditionsText(r: Review): string {
    const c = r.conditions ?? {};
    const named = c.condition ? WEATHER[String(c.condition.value)] : undefined;
    const weather = c.condition && (named ? t(named) : conditionText("condition", c.condition));
    return [weather, c.temperature && conditionText("temperature", c.temperature)]
      .filter(Boolean)
      .join(", ");
  }

  private scale(): { scale: string; score: (s: number | null) => string } {
    const scale = Number(this.index.settings.score_scale);
    return {
      scale: scale === 5 ? "★ / 5" : `/ ${scale}`,
      score: (s) => (s == null ? "" : String(round((s * scale) / 100, scale === 100 ? 0 : 1))),
    };
  }

  /** What goes on the card, from the current choices. Nothing else is read. */
  private content(photo: CardContent["photo"]): CardContent | null {
    const cigar = this.cigar;
    const { scale, score } = this.scale();
    const specs = cigar
      ? [sizeText(this.hass, this.index.settings, cigar), [enumLabel("shape", cigar.shape), cigar.box_pressed ? t("common.boxPressed") : ""].filter(Boolean).join(", ")]
          .filter(Boolean)
          .join(" · ")
      : "";
    const r = this.review;
    if (r) {
      const where = this._place && r.place_id ? this.index.places.get(r.place_id)?.name ?? "" : "";
      const who = this._smoker ? this.smokerName(r) : null;
      return {
        name: cigarName(cigar),
        specs,
        score: score(r.score),
        scale,
        scoreNote: "",
        meta: [
          [dateText(this.hass, r.started_at.slice(0, 10)), where].filter(Boolean).join(" · "),
          [this._conditions ? this.conditionsText(r) : "", who ? t("share.smokedBy", { name: who }) : ""].filter(Boolean).join(" · "),
        ].filter(Boolean),
        flavors: topFlavors([r]).map(flavorLabel),
        summary: r.summary.trim(),
        pairing: r.pairing_drink.trim(),
        photo,
      };
    }
    if (!cigar) return null;
    const reviews = this.index.reviewsOf(cigar.id);
    const average = this.index.averageScore(reviews);
    const scored = reviews.filter((x) => x.score != null).length;
    return {
      name: cigarName(cigar),
      specs,
      score: score(average),
      scale,
      scoreNote: scored ? t("share.averageOf", { count: scored }) : "",
      meta: [[cigar.wrapper, cigar.country_of_origin, cigar.strength ? t("share.strength", { strength: enumLabel("strength", cigar.strength) }) : ""].filter(Boolean).join(" · ")].filter(Boolean),
      flavors: topFlavors(reviews).map(flavorLabel),
      summary: "",
      pairing: "",
      photo,
    };
  }

  private _for = "";

  protected willUpdate() {
    // Another review or cigar starts over: private details off again, its own photo.
    const target = `${this.reviewId ?? ""}|${this.cigarId ?? ""}`;
    if (target !== this._for) {
      this._for = target;
      this._place = this._conditions = this._smoker = false;
      this._photo = undefined;
      this._note = "";
    }
    if (this._photo === undefined && this.index) this._photo = this.photoChoices()[0] ?? "";
  }

  protected updated() {
    const key = JSON.stringify([this.reviewId, this.cigarId, this._shape, this._style, this._photo, this._place, this._conditions, this._smoker, this.review?.updated_at, this.cigar?.updated_at, this.index.settings.score_scale]);
    if (key !== this._drawn) {
      this._drawn = key;
      this.redraw();
    }
  }

  private async redraw() {
    const token = ++this._token;
    this._busy = true;
    this._note = "";
    let photo: CardContent["photo"] = null;
    if (this._photo) {
      try {
        photo = await loadPhoto(this.hass, this._photo);
      } catch {
        this._note = t("share.photoFailed");
      }
    }
    if (token !== this._token) return;
    const content = this.content(photo);
    if (!content) return;
    try {
      drawCard(this._canvas, content, this._shape, this._style);
      const blob = await cardBlob(this._canvas);
      if (token !== this._token) return;
      const date = this.review?.started_at.slice(0, 10) ?? "";
      if (this._url) URL.revokeObjectURL(this._url);
      this._file = new File([blob], cardFileName(content.name, date), { type: blob.type });
      this._url = URL.createObjectURL(blob);
      this._error = "";
    } catch (err) {
      this._error = errorText(err);
    } finally {
      if (token === this._token) this._busy = false;
    }
  }

  private remember(change: Partial<{ shape: CardShape; style: CardStyle }>) {
    if (change.shape) this._shape = change.shape;
    if (change.style) this._style = change.style;
    localStorage.setItem(PREFS, JSON.stringify({ shape: this._shape, style: this._style }));
  }

  private get canShare(): boolean {
    try {
      return !!this._file && typeof navigator.share === "function" && !!navigator.canShare?.({ files: [this._file] });
    } catch {
      return false;
    }
  }

  private async share() {
    if (!this._file) return;
    try {
      await navigator.share({ files: [this._file] });
    } catch (err) {
      if ((err as DOMException)?.name !== "AbortError") this._error = t("share.shareFailed", { error: errorText(err) });
    }
  }

  render() {
    const r = this.review;
    if (!this.cigar) return html`<div class="card">${t(this.reviewId ? "share.reviewDeleted" : "share.cigarDeleted")}</div>`;
    const photos = this.photoChoices();
    const place = r?.place_id ? this.index.places.get(r.place_id) : undefined;
    const conditions = r ? this.conditionsText(r) : "";
    const smoker = r ? this.smokerName(r) : null;
    const tick = (on: boolean, set: (v: boolean) => void, text: string, detail: string) =>
      html`<label class="check"><input type="checkbox" .checked=${on} @change=${(e: Event) => set((e.target as HTMLInputElement).checked)} />
        <span>${text} <span class="muted">${detail}</span></span></label>`;
    return html`
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
      <div class="preview ${this._shape}">
        ${this._url ? html`<img src=${this._url} alt=${t("share.previewAlt")} />` : html`<div class="blank muted">${t("share.making")}</div>`}
      </div>
      ${this._note ? html`<p class="muted center">${this._note}</p>` : nothing}

      <div class="card">
        <div class="actions first">
          ${this.canShare ? html`<button class="primary" ?disabled=${this._busy} @click=${this.share}>${t("share.share")}</button>` : nothing}
          ${this._url && this._file
            ? html`<a class="button ${this.canShare ? "" : "primary"}" href=${this._url} download=${this._file.name}>${t("share.saveImage")}</a>`
            : nothing}
        </div>
        <p class="muted">
          ${t("share.madeHere")} ${/iPhone|iPad|iPod/.test(navigator.userAgent) ||
          (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
            ? t("share.holdToSave")
            : ""}
        </p>
      </div>

      <div class="card">
        <h3>${t("share.shape")}</h3>
        ${segmented(SHAPES, this._shape, (x) => x && this.remember({ shape: x }), { clearable: false, label: (x) => t(SHAPE_LABELS[x]) })}
        <h3>${t("share.style")}</h3>
        ${segmented(STYLES, this._style, (x) => x && this.remember({ style: x }), { clearable: false, label: (x) => t(STYLE_LABELS[x]) })}
        ${photos.length
          ? html`<h3>${t("share.photo")}</h3>
              <div class="photos">
                ${photos.map(
                  (id) => html`<button class="pick" aria-pressed=${this._photo === id ? "true" : "false"} aria-label=${t("share.usePhoto")} @click=${() => (this._photo = id)}>
                    <vitola-photo .hass=${this.hass} .photoId=${id}></vitola-photo>
                  </button>`,
                )}
                <button class="pick none" aria-pressed=${this._photo === "" ? "true" : "false"} @click=${() => (this._photo = "")}>${t("share.noPhoto")}</button>
              </div>`
          : nothing}
      </div>

      ${r
        ? html`<div class="card">
            <h3>${t("share.alsoShow")}</h3>
            <p class="muted">${t("share.alsoShowHelp")}</p>
            ${place ? tick(this._place, (v) => (this._place = v), t("share.where"), `(${place.name})`) : nothing}
            ${conditions ? tick(this._conditions, (v) => (this._conditions = v), t("share.weather"), `(${conditions})`) : nothing}
            ${smoker ? tick(this._smoker, (v) => (this._smoker = v), t("share.smoker"), `(${smoker})`) : nothing}
            ${!place && !conditions && !smoker ? html`<p class="muted">${t("share.nothingToAdd")}</p>` : nothing}
            <p class="muted">
              ${t("share.never")}
            </p>
          </div>`
        : nothing}
    `;
  }

  static styles = [
    shared,
    css`
      .preview {
        display: flex;
        justify-content: center;
        margin-bottom: 12px;
      }
      .preview img,
      .preview .blank {
        width: 100%;
        max-width: 420px;
        aspect-ratio: 1;
        border-radius: 12px;
        box-shadow: 0 1px 6px rgba(0, 0, 0, 0.25);
        display: block;
        /* Long-press on a phone offers to save or share the picture itself. */
        -webkit-touch-callout: default;
      }
      .preview.story img,
      .preview.story .blank {
        aspect-ratio: 9 / 16;
        max-width: 300px;
      }
      .preview .blank {
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--secondary-background-color);
      }
      .center {
        text-align: center;
      }
      .card h3:first-child {
        margin-top: 0;
      }
      .actions.first {
        margin-top: 0;
        justify-content: flex-start;
      }
      a.button {
        display: inline-flex;
        align-items: center;
        font-size: 14px;
        font-weight: 500;
        border-radius: 18px;
        padding: 8px 16px;
        min-height: 36px;
        box-sizing: border-box;
        border: 1px solid var(--divider-color);
        text-decoration: none;
        color: var(--primary-color);
      }
      a.button.primary {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        border-color: var(--primary-color);
      }
      .check {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 6px 0;
      }
      .check input {
        width: 20px;
        height: 20px;
        flex: none;
      }
      .photos {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .pick {
        width: 64px;
        height: 64px;
        padding: 0;
        border-radius: 10px;
        border: 2px solid transparent;
        overflow: hidden;
      }
      .pick vitola-photo {
        width: 100%;
        height: 100%;
        pointer-events: none;
      }
      .pick[aria-pressed="true"] {
        border-color: var(--primary-color);
      }
      .pick.none {
        width: auto;
        padding: 0 12px;
        border: 1px solid var(--divider-color);
        color: var(--primary-text-color);
      }
      .pick.none[aria-pressed="true"] {
        border: 2px solid var(--primary-color);
      }
    `,
  ];
}
define("vitola-share-view", VitolaShareView);
