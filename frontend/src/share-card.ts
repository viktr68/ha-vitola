// A review (or a cigar) as one image, drawn on a canvas in the browser (SPEC §8b).
// Nothing is rendered on a server and nothing is sent anywhere. The canvas only
// ever holds same-origin pixels, and toBlob writes no metadata (no EXIF, no text).

import { t } from "./i18n/index.ts";

export type CardShape = "square" | "story";
export type CardStyle = "light" | "dark";

/** Everything the card shows; anything empty is left out of the layout. */
export interface CardContent {
  /** "Padrón 1964 Anniversary Exclusivo" */
  name: string;
  /** "5.5″ × 50 ring · Robusto" */
  specs: string;
  /** "92", "9.2", "4.5"; empty when there is no score */
  score: string;
  /** "/100", "/10", "★" */
  scale: string;
  /** small line under the score, e.g. "average of 4" */
  scoreNote: string;
  /** date, and the optional place / conditions / smoker, already joined */
  meta: string[];
  flavors: string[];
  summary: string;
  pairing: string;
  photo: ImageBitmap | HTMLImageElement | null;
}

export const SIZES: Record<CardShape, { w: number; h: number }> = {
  square: { w: 1080, h: 1080 },
  story: { w: 1080, h: 1920 },
};

export const PALETTES: Record<CardStyle, { bg: string; ink: string; soft: string; accent: string; accentInk: string; chip: string}> = {
  light: { bg: "#f6f0e6", ink: "#2a1d14", soft: "#6d5848", accent: "#8a5226", accentInk: "#fff8ee", chip: "#e8dccb",},
  dark: { bg: "#17110e", ink: "#f4ead9", soft: "#c2ad95", accent: "#d39a5c", accentInk: "#1b130e", chip: "#2e231c",},
};

export const SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
export const SERIF = 'Georgia, "Times New Roman", "Noto Serif", serif';

export const font = (size: number, weight = 400, family = SANS) => `${weight} ${size}px ${family}`;

/**
 * Split text into lines no wider than `width`. Breaks only between words; a single
 * word wider than the line is left whole (the caller shrinks the font for those).
 */
export function wrapWords(measure: (s: string) => number, text: string, width: number): string[] {
  const lines: string[] = [];
  for (const para of text.split(/\n+/)) {
    const words = para.split(/\s+/).filter(Boolean);
    let line = "";
    for (const word of words) {
      const next = line ? `${line} ${word}` : word;
      if (line && measure(next) > width) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    }
    if (line) lines.push(line);
  }
  return lines;
}

/**
 * At most `max` lines; when there are more, the last kept line ends at a whole word
 * followed by "…" (never cut mid-word).
 */
export function clampLines(measure: (s: string) => number, lines: string[], max: number, width: number): string[] {
  if (lines.length <= max) return lines;
  const kept = lines.slice(0, max);
  const words = kept[max - 1].split(" ");
  // Take words off the end until the ellipsis fits (it usually fits straight away).
  while (words.length > 1 && measure(`${words.join(" ")}…`) > width) words.pop();
  kept[max - 1] = `${words.join(" ").replace(/[\s,;:.–—-]+$/, "")}…`;
  return kept;
}

/**
 * Wrap, then shrink within [min, max] px, then trim: the largest size at which the
 * text fits in `maxLines` lines with no word wider than the line.
 */
export function fitText(
  ctx: CanvasRenderingContext2D,
  text: string,
  width: number,
  maxLines: number,
  sizes: { max: number; min: number; weight?: number; family?: string },
): { size: number; lines: string[] } {
  const measure = (s: string) => ctx.measureText(s).width;
  for (let size = sizes.max; size >= sizes.min; size -= 2) {
    ctx.font = font(size, sizes.weight, sizes.family);
    const lines = wrapWords(measure, text, width);
    if (lines.length <= maxLines && lines.every((l) => measure(l) <= width)) return { size, lines };
  }
  ctx.font = font(sizes.min, sizes.weight, sizes.family);
  let lines = clampLines(measure, wrapWords(measure, text, width), maxLines, width);
  // A single word still too wide (a long compound name): cut it with an ellipsis as a last resort.
  lines = lines.map((l) => {
    if (measure(l) <= width) return l;
    let s = l;
    while (s.length > 1 && measure(`${s}…`) > width) s = s.slice(0, -1);
    return `${s}…`;
  });
  return { size: sizes.min, lines };
}

/** Draw the photo to fill the box, cropped from the centre. */
export function cover(ctx: CanvasRenderingContext2D, img: CanvasImageSource & { width: number; height: number }, x: number, y: number, w: number, h: number) {
  const scale = Math.max(w / img.width, h / img.height);
  const sw = w / scale;
  const sh = h / scale;
  ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, w, h);
}

export function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Draw the card on `canvas` (resized to the shape). */
export function drawCard(canvas: HTMLCanvasElement, c: CardContent, shape: CardShape, style: CardStyle): void {
  const { w, h } = SIZES[shape];
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  const p = PALETTES[style];
  const story = shape === "story";
  const pad = story ? 84 : 64;
  const inner = w - pad * 2;
  // A square card with a photo has the least room: fewer name lines and one row of flavors.
  const tight = !story && !!c.photo;

  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, w, h);
  ctx.textBaseline = "alphabetic";

  // Photo: full width at the top, fading into the background.
  let y = pad;
  if (c.photo) {
    const ph = story ? 820 : 360;
    cover(ctx, c.photo, 0, 0, w, ph);
    const fade = ctx.createLinearGradient(0, ph - 160, 0, ph);
    fade.addColorStop(0, hexA(p.bg, 0));
    fade.addColorStop(1, p.bg);
    ctx.fillStyle = fade;
    ctx.fillRect(0, ph - 160, w, 160);
    y = ph + (story ? 20 : 4);
  } else if (story) {
    y = 220;
  }

  // Footer: the Vitola mark, bottom left. Reserve its space first.
  const footer = story ? 120 : 84;
  const bottom = h - footer;

  // Score badge on the right of the name.
  const badge = c.score ? (story ? 210 : 176) : 0;
  const nameWidth = inner - (badge ? badge + 28 : 0);
  const nameFit = fitText(ctx, c.name, nameWidth, story ? 4 : tight ? 2 : 3, {
    max: story ? 88 : c.photo ? 64 : 76,
    min: story ? 48 : 38,
    weight: 600,
    family: SERIF,
  });
  const nameTop = y;
  ctx.fillStyle = p.ink;
  ctx.font = font(nameFit.size, 600, SERIF);
  const nameLead = Math.round(nameFit.size * 1.14);
  for (const line of nameFit.lines) {
    y += nameLead;
    ctx.fillText(line, pad, y - Math.round(nameFit.size * 0.22));
  }
  y += 6;

  let badgeBottom = 0;
  if (badge) {
    const bx = w - pad - badge;
    const by = nameTop + 4;
    const bh = story ? 190 : 160;
    ctx.fillStyle = p.accent;
    roundRect(ctx, bx, by, badge, bh, 28);
    ctx.fill();
    ctx.fillStyle = p.accentInk;
    ctx.textAlign = "center";
    const scoreFit = fitText(ctx, c.score, badge - 24, 1, { max: story ? 104 : 88, min: 40, weight: 700 });
    ctx.font = font(scoreFit.size, 700);
    ctx.fillText(c.score, bx + badge / 2, by + bh * 0.6);
    ctx.font = font(story ? 30 : 26, 500);
    ctx.fillText(c.scale, bx + badge / 2, by + bh * 0.6 + (story ? 50 : 42));
    ctx.textAlign = "left";
    if (c.scoreNote) {
      ctx.fillStyle = p.soft;
      ctx.textAlign = "center";
      ctx.font = font(story ? 26 : 22, 400);
      ctx.fillText(c.scoreNote, bx + badge / 2, by + bh + (story ? 38 : 32));
      ctx.textAlign = "left";
    }
    badgeBottom = by + bh + (c.scoreNote ? (story ? 50 : 42) : 0);
  }

  const small = story ? 34 : 28;
  const textLine = (text: string, size: number, color: string, weight = 400, maxLines = 1) => {
    if (!text) return;
    const width = y + size < badgeBottom ? nameWidth : inner;
    const fit = fitText(ctx, text, width, maxLines, { max: size, min: Math.round(size * 0.8), weight });
    ctx.fillStyle = color;
    ctx.font = font(fit.size, weight);
    for (const l of fit.lines) {
      y += Math.round(fit.size * 1.3);
      ctx.fillText(l, pad, y);
    }
  };
  textLine(c.specs, small, p.soft, 400, 2);
  for (const m of c.meta) textLine(m, small, p.soft, 400, 1);
  y = Math.max(y, badgeBottom);
  y += story ? 28 : 18;

  // Flavor chips, at most two rows.
  if (c.flavors.length) {
    const size = story ? 32 : 26;
    const ch = Math.round(size * 1.7);
    const gap = 12;
    ctx.font = font(size, 500);
    let x = pad;
    let row = 0;
    for (const tag of c.flavors) {
      const tw = Math.min(ctx.measureText(tag).width + size * 1.2, inner);
      if (x > pad && x + tw > pad + inner) {
        row++;
        x = pad;
        if (row >= (tight ? 1 : 2)) break;
      }
      ctx.fillStyle = p.chip;
      roundRect(ctx, x, y + row * (ch + gap), tw, ch, ch / 2);
      ctx.fill();
      ctx.fillStyle = p.ink;
      ctx.fillText(tag, x + size * 0.6, y + row * (ch + gap) + ch * 0.68, tw - size * 1.2);
      x += tw + gap;
    }
    y += (Math.min(row, tight ? 0 : 1) + 1) * (ch + gap) + (story ? 20 : 10);
  }

  // Pairing sits just above the footer; the summary fills what is left between.
  const pairSize = story ? 32 : 26;
  const pairingHeight = c.pairing ? Math.round(pairSize * 1.4) + 12 : 0;
  if (c.summary) {
    const size = story ? 42 : 32;
    const lead = 1.38;
    const room = bottom - pairingHeight - y - 10;
    ctx.font = font(size, 400, SERIF);
    const maxLines = Math.max(0, Math.floor(room / (size * lead)));
    if (maxLines > 0) {
      const fit = fitText(ctx, c.summary, inner, maxLines, { max: size, min: size, family: SERIF });
      ctx.fillStyle = p.ink;
      ctx.font = font(fit.size, 400, SERIF);
      for (const l of fit.lines) {
        y += Math.round(fit.size * lead);
        ctx.fillText(l, pad, y);
      }
    }
  }
  if (c.pairing) {
    y = bottom - 12;
    const fit = fitText(ctx, t("share.pairing", { drink: c.pairing }), inner, 1, { max: pairSize, min: Math.round(pairSize * 0.8), weight: 500 });
    ctx.fillStyle = p.soft;
    ctx.font = font(fit.size, 500);
    ctx.fillText(fit.lines[0], pad, y);
  }

  // The mark: a thin rule and the word Vitola.
  ctx.fillStyle = p.accent;
  ctx.fillRect(pad, h - footer + (story ? 34 : 24), 56, 4);
  ctx.font = font(story ? 34 : 28, 600, SERIF);
  ctx.fillStyle = p.soft;
  ctx.textAlign = "right";
  ctx.fillText("Vitola", w - pad, h - (story ? 52 : 34));
  ctx.textAlign = "left";
}

export function hexA(hex: string, alpha: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}

/** The canvas as a JPEG: canvas encoders write no EXIF or text chunks. */
export const cardBlob = (canvas: HTMLCanvasElement): Promise<Blob> =>
  new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error(t("share.imageFailed")))), "image/jpeg", 0.92),
  );

/** "vitola-padron-1964-exclusivo-2026-12-16.jpg": plain ASCII, so every share target takes it. */
export function cardFileName(name: string, date: string): string {
  const slug = name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 61)
    .replace(/-[^-]*$|-$/, (m, at, all) => (all.length > 60 ? "" : m));
  return `vitola-${[slug, date].filter(Boolean).join("-")}.jpg`;
}
