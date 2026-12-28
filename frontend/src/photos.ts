// Photos: shown through signed paths (the views need auth; <img> can't send a header),
// added straight from the phone camera or library.

import { define } from "./define";
import { LitElement, html, css, nothing } from "lit";
import { api, type Hass } from "./api";
import { errorText, t } from "./format";
import { shared } from "./styles";

const SIGN_FOR = 24 * 3600; // seconds a signed path is valid
const REUSE_FOR = 12 * 3600 * 1000; // ms we reuse one before asking again
const signed = new Map<string, { at: number; url: Promise<string> }>();

export function photoUrl(hass: Hass, id: string, size: "thumb" | "full"): Promise<string> {
  const path = `/api/vitola/photos/${id}${size === "thumb" ? "/thumb" : ""}`;
  const hit = signed.get(path);
  if (hit && Date.now() - hit.at < REUSE_FOR) return hit.url;
  const url = hass
    .callWS<{ path: string }>({ type: "auth/sign_path", path, expires: SIGN_FOR })
    .then((r) => r.path);
  url.catch(() => signed.delete(path));
  signed.set(path, { at: Date.now(), url });
  return url;
}

// The server reads JPEG, PNG, WebP and HEIC/HEIF. AVIF, and anything over
// 15 MB (HA refuses bodies over 16 MB), is turned into JPEG here first when
// the browser can decode it. Chrome can't decode HEIC and macOS often gives
// .heic files no type, so a photo the browser can't convert is sent as it is.
const CONVERT = /image\/avif/i;
const MAX_BYTES = 15 * 1024 * 1024;

/** Big or unusual images are re-encoded in the browser first. */
export async function prepare(file: File): Promise<Blob> {
  if (!CONVERT.test(file.type) && file.size <= MAX_BYTES) return file;
  try {
    return await toJpeg(file);
  } catch {
    return file;
  }
}

async function toJpeg(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 3000 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error(t("photos.couldNotRead")))), "image/jpeg", 0.9),
  );
}

// A photo asks for its signed path only when it is about to be seen: a page can list
// thousands of cigars, and each path is a request. One observer serves every photo.
const NEAR = "600px";
const near = new WeakMap<Element, () => void>();
let observer: IntersectionObserver | undefined;

function whenNear(el: Element, seen: () => void) {
  if (typeof IntersectionObserver === "undefined") return seen();
  // scrollMargin reaches past a scrolling container too; a browser without it ignores it.
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer!.unobserve(entry.target);
        near.get(entry.target)?.();
      }
    },
    { rootMargin: NEAR, scrollMargin: NEAR } as IntersectionObserverInit,
  );
  near.set(el, seen);
  observer.observe(el);
}

/** One photo; tap to see it full size. */
export class VitolaPhoto extends LitElement {
  static properties = {
    hass: { attribute: false },
    photoId: { attribute: false },
    size: {},
    _src: { state: true },
    _full: { state: true },
    _near: { state: true },
  };
  hass!: Hass;
  photoId!: string;
  /** What to show before a tap: the 480 px thumbnail, or the full photo for a large slot. */
  size: "thumb" | "full" = "thumb";
  _src = "";
  _full = "";
  /** On screen or close to it, at least once. */
  _near = false;
  private _loaded = "";

  connectedCallback() {
    super.connectedCallback();
    if (!this._near) whenNear(this, () => (this._near = true));
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    observer?.unobserve(this);
  }

  protected willUpdate() {
    if (this._near && this.photoId && this._loaded !== this.photoId) {
      this._loaded = this.photoId;
      this._src = "";
      photoUrl(this.hass, this.photoId, this.size)
        .then((u) => (this._src = u))
        .catch(() => undefined);
    }
  }

  private async open() {
    this._full = await photoUrl(this.hass, this.photoId, "full");
  }

  render() {
    return html`
      ${this._src
        ? html`<img src=${this._src} alt="" loading="lazy" @click=${this.open} />`
        : html`<div class="blank"></div>`}
      ${this._full
        ? html`<div class="lightbox" @click=${() => (this._full = "")}><img src=${this._full} alt="" /></div>`
        : nothing}
    `;
  }

  static styles = css`
    :host {
      display: block;
    }
    img,
    .blank {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: var(--vitola-photo-radius, 8px);
      display: block;
      cursor: zoom-in;
      background: var(--secondary-background-color);
    }
    .lightbox {
      position: fixed;
      inset: 0;
      z-index: 10;
      background: rgba(0, 0, 0, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: zoom-out;
    }
    .lightbox img {
      max-width: 100vw;
      max-height: 100vh;
      width: auto;
      height: auto;
      object-fit: contain;
      border-radius: 0;
      background: none;
    }
  `;
}
define("vitola-photo", VitolaPhoto);

/**
 * A large photo across the top of a card; swipe sideways for the rest.
 * Whatever is put in the `corner` slot sits on the photo's lower right corner.
 */
export class VitolaHero extends LitElement {
  static properties = {
    hass: { attribute: false },
    photoIds: { attribute: false },
    _at: { state: true },
  };
  hass!: Hass;
  photoIds: string[] = [];
  _at = 0;

  private get strip(): HTMLElement | null {
    return this.renderRoot.querySelector(".strip");
  }

  private scrolled() {
    const strip = this.strip;
    if (strip?.clientWidth) this._at = Math.round(Math.abs(strip.scrollLeft) / strip.clientWidth);
  }

  private step(by: number) {
    const strip = this.strip;
    strip?.scrollBy({ left: by * strip.clientWidth, behavior: "smooth" });
  }

  render() {
    const ids = this.photoIds;
    if (!ids.length) return nothing;
    const many = ids.length > 1;
    return html`
      <div class="strip" @scroll=${this.scrolled}>
        ${ids.map((id) => html`<vitola-photo size="full" .hass=${this.hass} .photoId=${id}></vitola-photo>`)}
      </div>
      ${many
        ? html`<span class="count" aria-hidden="true">${this._at + 1} / ${ids.length}</span>
            ${this._at > 0
              ? html`<button class="step back" aria-label=${t("photos.previous")} @click=${() => this.step(-1)}>‹</button>`
              : nothing}
            ${this._at < ids.length - 1
              ? html`<button class="step on" aria-label=${t("photos.next")} @click=${() => this.step(1)}>›</button>`
              : nothing}`
        : nothing}
      <div class="corner"><slot name="corner"></slot></div>
    `;
  }

  static styles = css`
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      --vitola-photo-radius: 0;
    }
    .strip {
      display: flex;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scrollbar-width: none;
      aspect-ratio: 4 / 3;
      max-height: min(60vh, 440px);
      width: 100%;
    }
    .strip::-webkit-scrollbar {
      display: none;
    }
    vitola-photo {
      flex: 0 0 100%;
      height: 100%;
      scroll-snap-align: start;
    }
    .count,
    .step {
      position: absolute;
      background: rgba(0, 0, 0, 0.6);
      color: #fff;
    }
    .count {
      top: 10px;
      right: 10px;
      font-size: 12px;
      line-height: 20px;
      padding: 0 8px;
      border-radius: 10px;
      pointer-events: none;
    }
    .step {
      display: none;
      top: 50%;
      transform: translateY(-50%);
      width: 36px;
      height: 36px;
      padding: 0;
      border: none;
      border-radius: 50%;
      font: inherit;
      font-size: 22px;
      line-height: 1;
      cursor: pointer;
    }
    .back {
      left: 10px;
    }
    .on {
      right: 10px;
    }
    /* Arrows only where there is a pointer to hover with; a phone swipes. */
    @media (hover: hover) {
      .step {
        display: block;
      }
    }
    .corner {
      position: absolute;
      right: 12px;
      bottom: 12px;
    }
  `;
}
define("vitola-hero", VitolaHero);

/** A grid of photos; read-only, or with add and remove when `editable`. */
export class VitolaPhotos extends LitElement {
  static properties = {
    hass: { attribute: false },
    photoIds: { attribute: false },
    kind: {},
    editable: { type: Boolean },
    max: { type: Number },
    addLabel: {},
    _busy: { state: true },
    _error: { state: true },
  };
  hass!: Hass;
  photoIds: string[] = [];
  kind = "smoke";
  editable = false;
  /** At most this many photos; 0 = no limit. */
  max = 0;
  /** The add button's text; empty means "Add photo". */
  addLabel = "";
  _busy = 0;
  _error = "";

  private emit(ids: string[]) {
    this.photoIds = ids;
    this.dispatchEvent(new CustomEvent("photos-changed", { detail: ids }));
  }

  private async picked(e: Event) {
    const input = e.target as HTMLInputElement;
    let files = [...(input.files ?? [])];
    if (this.max) files = files.slice(0, Math.max(0, this.max - this.photoIds.length));
    input.value = "";
    this._error = "";
    for (const file of files) {
      this._busy++;
      try {
        const photo = await api.upload(this.hass, await prepare(file), this.kind, file.name);
        this.emit([...this.photoIds, photo.id]);
      } catch (err) {
        this._error = errorText(err);
      } finally {
        this._busy--;
      }
    }
  }

  render() {
    if (!this.editable && !this.photoIds.length) return nothing;
    return html`
      <div class="grid">
        ${this.photoIds.map(
          (id) => html`<div class="cell">
            <vitola-photo .hass=${this.hass} .photoId=${id}></vitola-photo>
            ${this.editable
              ? html`<button class="remove" aria-label=${t("photos.removePhoto")} @click=${() => this.emit(this.photoIds.filter((p) => p !== id))}>✕</button>`
              : nothing}
          </div>`,
        )}
        ${this._busy ? html`<div class="cell busy muted">${t("photos.uploading")}</div>` : nothing}
        ${this.editable && !(this.max && this.photoIds.length + this._busy >= this.max)
          ? html`<label class="cell add">
              <input type="file" accept="image/*" ?multiple=${this.max !== 1} @change=${this.picked} />
              <svg viewBox="0 0 24 24"><path d="M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z" /></svg>
              <span>${this.addLabel || t("photos.addPhoto")}</span>
            </label>`
          : nothing}
      </div>
      ${this._error ? html`<div class="error-box">${this._error}</div>` : nothing}
    `;
  }

  static styles = [
    shared,
    css`
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
        gap: 8px;
      }
      .cell {
        position: relative;
        aspect-ratio: 1;
      }
      vitola-photo {
        height: 100%;
      }
      .remove {
        position: absolute;
        top: 4px;
        right: 4px;
        min-height: 0;
        width: 28px;
        height: 28px;
        padding: 0;
        border-radius: 50%;
        border: none;
        background: rgba(0, 0, 0, 0.6);
        color: #fff;
      }
      .add,
      .busy {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        border: 1px dashed var(--divider-color);
        border-radius: 8px;
        color: var(--primary-color);
        font-size: 13px;
        cursor: pointer;
      }
      .add input {
        display: none;
      }
      .add svg {
        width: 28px;
        height: 28px;
        fill: currentColor;
      }
    `,
  ];
}
define("vitola-photos", VitolaPhotos);
