// A cigar drawn from the side, to scale (SPEC §9l). Pure geometry and an SVG string:
// no Lit, no DOM, no translations, so the panel, the print list and the tests share it.
//
// Everything is in millimetres. x runs from the foot (0) to the head (length); y = 0 is
// the cigar's axis. The radius at each x comes from the shape; the outline is sampled.

import shades from "../../custom_components/vitola/wrapper_shades.json" with { type: "json" };

/** The fields of a cigar the drawing reads. */
export interface CigarSize {
  shape?: string | null;
  length_mm?: number | null;
  ring_gauge?: number | null;
  box_pressed?: boolean | null;
  cap?: string | null;
  wrapper?: string | null;
  /** Picks where on the leaf strip it starts, so two cigars of one shade differ. */
  id?: string | null;
}

/** A cigar that has what a drawing needs. */
export type Drawable = CigarSize & { length_mm: number; ring_gauge: number };

/** The common frame: 8 inches. Every drawing in a view shares one frame, so sizes compare honestly. */
export const FRAME_MM = 203.2;
/** Room left of the foot and right of the head (a pigtail sticks out), in mm. */
export const VIEW_LEFT = 1.5;
export const VIEW_RIGHT = 6.5;

/** Anything longer or thicker is a typing mistake, not a cigar: it is not drawn. */
const MAX_LENGTH_MM = 610;
const MAX_RING = 150;

/** Ring gauge is in 64ths of an inch. */
export const diameterMm = (ring: number): number => (ring * 25.4) / 64;

/** True when the cigar has a usable length and ring gauge. Nothing is ever guessed. */
export function drawable(c: CigarSize | null | undefined): c is Drawable {
  const l = c?.length_mm;
  const r = c?.ring_gauge;
  return (
    typeof l === "number" && typeof r === "number" && Number.isFinite(l) && Number.isFinite(r) &&
    l > 0 && r > 0 && l <= MAX_LENGTH_MM && r <= MAX_RING
  );
}

/** The frame for cigars shown together: 8 inches, or the longest of them when longer. */
export function frameFor(cigars: (CigarSize | null | undefined)[]): number {
  return Math.max(FRAME_MM, ...cigars.filter(drawable).map((c) => c.length_mm));
}

export type Kind = "parejo" | "belicoso" | "torpedo" | "pyramid" | "figurado" | "perfecto" | "salomon" | "culebra" | "cheroot";

/** How a stored shape is drawn. Parejos (and unknown or missing shapes) are straight. */
export function kindOf(shape: string | null | undefined): Kind {
  switch (shape) {
    case "belicoso":
    case "torpedo":
    case "pyramid":
    case "figurado":
    case "perfecto":
    case "salomon":
    case "culebra":
    case "cheroot":
      return shape;
    default:
      return "parejo";
  }
}

/** Where the shape's parts are, in mm from the foot. */
export interface Profile {
  kind: Kind;
  length: number;
  /** Half the ring gauge's diameter: the widest the cigar gets. */
  radius: number;
  /** Where the head's rounding or taper begins. */
  headStart: number;
  /** Where the foot's taper ends (0 for an open foot). */
  footEnd: number;
  /** An open (cut) foot: drawn with its face showing. */
  openFoot: boolean;
  /** An open head (a cheroot): cut flat, no cap. */
  openHead: boolean;
  radiusAt(x: number): number;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
/** 0 → 1, flat at the start, steepest at the end: a taper leaves the body smoothly. */
const ease = (u: number) => 1 - Math.cos((clamp(u, 0, 1) * Math.PI) / 2);
/** A rounded end of length `len` and radius `r` (a superellipse; p = 2 is round, larger is squarer). */
const dome = (u: number, r: number, p: number) => r * Math.pow(Math.max(0, 1 - Math.pow(clamp(u, 0, 1), p)), 1 / p);

/** The shape's outline as a radius at each point along the cigar. */
export function profile(c: Drawable): Profile {
  const L = c.length_mm;
  const R = diameterMm(c.ring_gauge) / 2;
  const kind = kindOf(c.shape);
  const p = c.box_pressed ? 4.5 : 2;

  /** A head tapering over `T` to a rounded tip of radius `rt`, from a body radius `base`. */
  const taperedHead = (T: number, rt: number, shape: (u: number) => number = ease) => {
    const tip = Math.min(rt, T / 2);
    return {
      start: L - T,
      at: (x: number, base: number) => {
        if (x <= L - T) return base;
        if (x >= L - tip) return dome((x - (L - tip)) / tip, tip, 2);
        return base - (base - tip) * shape((x - (L - T)) / (T - tip));
      },
    };
  };

  switch (kind) {
    case "belicoso":
    case "torpedo":
    case "figurado": {
      const [t, tipShare] = { belicoso: [Math.min(1.9 * R, 0.25 * L), 0.34], torpedo: [Math.min(3.4 * R, 0.3 * L), 0.14], figurado: [Math.min(2.6 * R, 0.28 * L), 0.26] }[kind] as [number, number];
      const head = taperedHead(t, tipShare * R);
      return { kind, length: L, radius: R, headStart: head.start, footEnd: 0, openFoot: true, openHead: false, radiusAt: (x) => head.at(x, R) };
    }
    case "pyramid": {
      // Narrows almost evenly from a wide foot over most of its length.
      const head = taperedHead(0.62 * L, 0.2 * R, (u) => 0.8 * u + 0.2 * ease(u));
      return { kind, length: L, radius: R, headStart: head.start, footEnd: 0, openFoot: true, openHead: false, radiusAt: (x) => head.at(x, R) };
    }
    case "perfecto":
    case "salomon": {
      // Both ends taper; the body bulges to the full ring gauge between them.
      const perfecto = kind === "perfecto";
      const F = (perfecto ? 0.17 : 0.13) * L;
      const footR = (perfecto ? 0.3 : 0.14) * R;
      const head = taperedHead((perfecto ? 0.2 : 0.25) * L, (perfecto ? 0.15 : 0.1) * R);
      const peak = perfecto ? 0.5 : 0.38; // a salomon is fullest nearer its foot
      const body = (x: number) => {
        const u = clamp((x - F) / (head.start - F), 0, 1);
        const v = u < peak ? u / peak : (1 - u) / (1 - peak);
        return R * (0.9 + 0.1 * Math.sin((v * Math.PI) / 2));
      };
      const footAt = (x: number) => {
        const base = body(F);
        if (!perfecto && x < footR) return dome((footR - x) / footR, footR, 2); // a small closed nipple
        return footR + (base - footR) * (1 - ease((F - x) / F));
      };
      return {
        kind,
        length: L,
        radius: R,
        headStart: head.start,
        footEnd: F,
        openFoot: perfecto,
        openHead: false,
        radiusAt: (x) => (x < F ? footAt(x) : head.at(x, body(x))),
      };
    }
    case "cheroot": {
      // Open at both ends, a little narrower at the head.
      return { kind, length: L, radius: R, headStart: L, footEnd: 0, openFoot: true, openHead: true, radiusAt: (x) => R * (1 - 0.15 * clamp(x / L, 0, 1)) };
    }
    default: {
      // Parejo (and culebra): straight, a rounded head (squarer when box-pressed).
      const h = Math.min(0.62 * R, L / 4);
      return {
        kind,
        length: L,
        radius: R,
        headStart: L - h,
        footEnd: 0,
        openFoot: true,
        openHead: false,
        radiusAt: (x) => (x <= L - h ? R : dome((x - (L - h)) / h, R, p)),
      };
    }
  }
}

/** Points along the cigar, closer together at the ends, where the outline turns fastest. */
export function samplePoints(from: number, to: number, n = 140): number[] {
  const xs: number[] = [];
  for (let i = 0; i <= n; i++) xs.push(from + ((to - from) * (1 - Math.cos((Math.PI * i) / n))) / 2);
  return xs;
}

const f = (n: number) => (Math.round(n * 100) / 100).toString();

/** The outline between x0 and x1 (the whole cigar by default), as an SVG path, top edge then bottom. */
export function outlinePath(pr: Profile, x0 = 0, x1 = pr.length, scale = 1, points = samplePoints(x0, x1, x1 - x0 < pr.length / 3 ? 40 : 140)): string {
  const xs = [...points];
  const top = xs.map((x) => `${f(x)},${f(-pr.radiusAt(x) * scale)}`);
  const bottom = xs.reverse().map((x) => `${f(x)},${f(pr.radiusAt(x) * scale)}`);
  return `M${top.join("L")}L${bottom.join("L")}Z`;
}

/** A strip along the body between two fractions of the radius (a highlight or a shadow). */
function stripPath(pr: Profile, x0: number, x1: number, a: number, b: number, points = samplePoints(x0, x1, 100)): string {
  const xs = [...points];
  const one = xs.map((x) => `${f(x)},${f(pr.radiusAt(x) * a)}`);
  const two = xs.reverse().map((x) => `${f(x)},${f(pr.radiusAt(x) * b)}`);
  return `M${one.join("L")}L${two.join("L")}Z`;
}

/** A line along the body at a fraction of the radius. */
function linePath(pr: Profile, x0: number, x1: number, a: number): string {
  return "M" + samplePoints(x0, x1, 80).map((x) => `${f(x)},${f(pr.radiusAt(x) * a)}`).join("L");
}

/** Where the band sits: behind the head's taper or rounding, never a logo. Null when there is no room. */
export function bandSpan(pr: Profile): [number, number] | null {
  const D = 2 * pr.radius;
  const width = clamp(0.45 * D, 6, 13);
  const end =
    pr.kind === "parejo" || pr.kind === "culebra" || pr.kind === "cheroot"
      ? pr.length - Math.max(pr.length - pr.headStart + 0.9 * pr.radius, 14)
      : pr.kind === "pyramid"
        ? 0.72 * pr.length // on the taper, a quarter of the way from the head
        : pr.headStart - 3;
  const start = end - width;
  if (start < Math.max(pr.footEnd, 0.3 * pr.length)) return null;
  return [start, end];
}

// Wrapper shades, light to dark. Real tobacco colours: they read on light and dark themes alike.
export const SHADES = ["#7d8c4a", "#cfa66b", "#b07a44", "#8d5a2f", "#6c4126", "#4b2d1b", "#2f1d13"];
/** The leaf strip of each shade: <name>.webp, made by tools/leaf/make_leaves.py. */
export const LEAVES = ["candela", "claro", "colorado-claro", "colorado", "colorado-maduro", "maduro", "oscuro"];
/** What a strip shows, in mm. It repeats end to end without a seam. */
const LEAF_LENGTH = 210;
const LEAF_HEIGHT = 30;
/** The neutral middle, for a wrapper that names no shade. */
export const NEUTRAL_SHADE = shades.neutral;

// The words that tell a shade, in one list with the server, which needs them for what goes with a cigar
// (SPEC §13.3). First match wins, so longer phrases come first ("Connecticut Broadleaf" is dark).
const SHADE_WORDS: [RegExp, number][] = shades.words.map(({ shade, words }) => [new RegExp(`\\b(${words.join("|")})\\b`), shade]);

/** Where the wrapper text sits on the light→dark scale; `known` is false for the neutral guess. */
export function wrapperShade(wrapper: string | null | undefined): { index: number; known: boolean } {
  const text = (wrapper ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  for (const [re, index] of SHADE_WORDS) if (re.test(text)) return { index, known: true };
  return { index: NEUTRAL_SHADE, known: false };
}

/** A shade as a grey for print: lighter wrappers lighter, never as dark as the outline. */
export function printGrey(hex: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  const v = Math.round(255 - (255 - lum) * 0.55);
  const h = v.toString(16).padStart(2, "0");
  return `#${h}${h}${h}`;
}

export interface Tick {
  /** mm from the foot. */
  x: number;
  major: boolean;
  label: string;
}

/** The ruler under a drawing: inches (half-inch steps) or centimetres (1 cm steps, labelled every 5). */
export function rulerTicks(frame: number, inches: boolean): Tick[] {
  const ticks: Tick[] = [];
  const step = inches ? 25.4 / 2 : 10;
  for (let i = 0; i * step <= frame + 0.01; i++) {
    const x = i * step;
    if (inches) ticks.push({ x, major: i % 2 === 0, label: i % 2 === 0 && i > 0 ? `${i / 2}″` : "" });
    else ticks.push({ x, major: i % 5 === 0, label: i % 5 === 0 && i > 0 ? `${i} cm` : "" });
  }
  return ticks;
}

export interface SvgOptions {
  /** The common frame's length in mm (frameFor of everything shown together). */
  frame?: number;
  /** "theme": the panel (outline in currentColor); "print": greys and black for paper. */
  palette?: "theme" | "print";
  /** The size in words; with none the drawing is hidden from screen readers. */
  label?: string;
  /** Standing on its foot, in a box of its own (standingBox) instead of the frame; lit from the left. */
  standing?: boolean;
  /** Where the leaf strips are served; without it the wrapper is its flat colour. Never used in print. */
  leaf?: string;
}

/** Where a cigar starts on its leaf strip, in mm: always the same for one id. */
export function leafStart(id: string | null | undefined): number {
  let h = 0;
  for (const ch of id ?? "") h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h % LEAF_LENGTH;
}

/** As few points as the outline needs (within 0.03 mm), for the layers that repeat it. */
function keyPoints(pr: Profile, x0: number, x1: number): number[] {
  const xs = samplePoints(x0, x1);
  const keep = [xs[0]];
  let from = 0;
  for (let to = 2; to < xs.length; to++) {
    const [a, b] = [xs[from], xs[to]];
    const [ra, rb] = [pr.radiusAt(a), pr.radiusAt(b)];
    const fits = xs.slice(from + 1, to).every((x) => Math.abs(ra + ((rb - ra) * (x - a)) / (b - a) - pr.radiusAt(x)) <= 0.03);
    if (!fits) keep.push(xs[(from = to - 1)]);
  }
  return [...keep, xs[xs.length - 1]];
}

// The roundness, lit from above: layers over one another, each between two fractions of the radius, so the
// light fades without an edge. [from, to, opacity].
const SHADOWS: [number, number, number][] = [
  ...[0.1, 0.25, 0.38, 0.5, 0.61, 0.71, 0.8, 0.88, 0.95].map((a): [number, number, number] => [a, 1, 0.085]),
  ...[-0.74, -0.83, -0.9, -0.96].map((b): [number, number, number] => [-1, b, 0.08]),
];
const LIGHTS: [number, number, number][] = [0.3, 0.23, 0.16, 0.09].map((w) => [-0.45 - w, -0.45 + w, 0.035]);

let drawings = 0;

const ESC: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (s: string) => s.replace(/[&<>"']/g, (ch) => ESC[ch]);

/** The view box: the frame plus a little room, the cigar's height plus room for a pigtail or flag. */
export function viewBox(c: Drawable, frame: number): { x: number; y: number; width: number; height: number } {
  const R = diameterMm(c.ring_gauge) / 2;
  const above = R + 4;
  return { x: -VIEW_LEFT, y: -above, width: frame + VIEW_LEFT + VIEW_RIGHT, height: above + R + 1.5 };
}

/** The box a standing cigar is drawn in, in mm: its foot on the bottom edge, room for a pigtail or flag. */
export function standingBox(c: Drawable): { width: number; height: number } {
  return { width: diameterMm(c.ring_gauge) + 8, height: c.length_mm + VIEW_RIGHT + 0.1 };
}

/** Pixels per millimetre for cigars standing together: 1.1, or less when the longest would be over 280 px. */
export function standingScale(cigars: (CigarSize | null | undefined)[]): number {
  const longest = Math.max(0, ...cigars.filter(drawable).map((c) => c.length_mm));
  return longest * 1.1 > 280 ? 280 / longest : 1.1;
}

/** The whole drawing as an SVG element (a string). Empty when the cigar has no usable size. */
export function cigarSvg(c: CigarSize, o: SvgOptions = {}): string {
  if (!drawable(c)) return "";
  const print = o.palette === "print";
  const frame = Math.max(o.frame ?? FRAME_MM, c.length_mm);
  const pr = profile(c);
  const L = pr.length;
  const R = pr.radius;
  const shadeIndex = wrapperShade(c.wrapper).index;
  const shade = SHADES[shadeIndex];
  const fill = print ? printGrey(shade) : shade;
  const line = print ? "#000" : "currentColor";
  // The darkest wrappers need more of an edge to show on a dark theme.
  const lineOpacity = print ? 1 : shadeIndex >= 5 ? 0.6 : 0.45;
  const sw = clamp(0.06 * R, 0.25, 0.5);
  const vb = viewBox(c, frame);
  const parts: string[] = [];
  const path = (d: string, style: string) => parts.push(`<path d="${d}" style="${style}"/>`);

  const points = print ? undefined : keyPoints(pr, 0, L);
  const outline = outlinePath(pr, 0, L, 1, points);
  // Body: the wrapper's colour, and the leaf over it (the colour shows until the leaf has loaded).
  path(outline, `fill:${fill}`);
  if (o.leaf && !print) {
    const clip = `vitola-leaf-${++drawings}`;
    const href = esc(`${o.leaf}/${LEAVES[shadeIndex]}.webp`);
    const height = Math.max(LEAF_HEIGHT, 2 * R);
    const strips: string[] = [];
    for (let x = -leafStart(c.id); x < L; x += LEAF_LENGTH) {
      // A hair longer than its step, so no gap shows where one strip meets the next.
      strips.push(`<image href="${href}" x="${f(x)}" y="${f(-height / 2)}" width="${f(LEAF_LENGTH + 0.2)}" height="${f(height)}" preserveAspectRatio="none"/>`);
    }
    parts.push(`<clipPath id="${clip}"><path d="${outline}"/></clipPath><g clip-path="url(#${clip})">${strips.join("")}</g>`);
  }
  // Volume. On paper only a soft highlight on top and a shadow underneath; else after the band, over everything.
  const x0 = Math.min(0.6, L / 20);
  const x1 = pr.openHead ? L - 0.6 : L - 0.4;
  if (print) {
    path(stripPath(pr, x0, x1, -0.68, -0.28), "fill:#fff;fill-opacity:0.35");
    path(stripPath(pr, x0, x1, 0.5, 0.96), "fill:#000;fill-opacity:0.08");
  }

  if (pr.kind === "culebra") {
    // A braided hint: three strands winding along the body.
    const period = 5 * R;
    for (let k = 0; k < 3; k++) {
      const pts = samplePoints(0.5, pr.headStart, 120).map((x) => `${f(x)},${f(pr.radiusAt(x) * 0.92 * Math.sin((2 * Math.PI * x) / period + (2 * Math.PI * k) / 3))}`);
      path("M" + pts.join("L"), `fill:none;stroke:#000;stroke-opacity:0.28;stroke-width:${f(sw * 1.4)}`);
    }
  }
  if (c.box_pressed) {
    // Where the pressed faces meet: two faint lines along the body.
    for (const a of [-0.56, 0.56]) path(linePath(pr, Math.max(pr.footEnd, 0.8), pr.headStart, a), `fill:none;stroke:#000;stroke-opacity:0.3;stroke-width:${f(sw)}`);
  }

  const band = bandSpan(pr);
  if (band) {
    const [b0, b1] = band;
    const w = b1 - b0;
    if (print) {
      path(outlinePath(pr, b0, b1, 1.01), "fill:#fff;stroke:#000;stroke-width:0.3");
      path(outlinePath(pr, b0 + w * 0.32, b1 - w * 0.32, 1.01), "fill:#555");
    } else {
      // Gold, red, and a fine gold line near each edge of the red; a thin shadow where the band ends.
      path(outlinePath(pr, b0 - 0.35, b1 + 0.35), "fill:#000;fill-opacity:0.35");
      path(outlinePath(pr, b0, b1, 1.01), "fill:#dcb64f");
      path(outlinePath(pr, b0 + w * 0.16, b1 - w * 0.16, 1.01), "fill:#8f1f1f");
      for (const x of [b0 + w * 0.24, b1 - w * 0.29]) path(outlinePath(pr, x, x + w * 0.05, 1.01), "fill:#dcb64f");
    }
  }

  if (c.cap === "sweet_tip" && !pr.openHead) {
    path(outlinePath(pr, Math.max(L - Math.max(L - pr.headStart, 7), 0), L), `fill:${print ? "#ccc" : "#e0a83a"};fill-opacity:${print ? 0.9 : 0.6}`);
  }
  if (c.cap === "triple_cap" && !pr.openHead) {
    // Three faint seams across the shoulder.
    for (let i = 0; i < 3; i++) {
      const x = pr.headStart - i * clamp(0.16 * R, 0.9, 1.8) + 0.2;
      const r = pr.radiusAt(x);
      path(`M${f(x)},${f(-r)}Q${f(x + 0.3 * r)},0 ${f(x)},${f(r)}`, `fill:none;stroke:#000;stroke-opacity:0.38;stroke-width:${f(sw)}`);
    }
  }

  if (!print) {
    for (const [a, b, opacity] of SHADOWS) path(stripPath(pr, 0, L, a, b, points), `fill:#000;fill-opacity:${opacity}`);
    for (const [a, b, opacity] of LIGHTS) path(stripPath(pr, 0, L, a, b, points), `fill:#fff;fill-opacity:${opacity}`);
  }

  // The outline on top of everything, so the edge stays crisp.
  path(outline, `fill:none;stroke:${line};stroke-opacity:${lineOpacity};stroke-width:${f(sw)};stroke-linejoin:round`);
  if (pr.openFoot && !o.standing) {
    // The cut foot, its face just showing.
    const r = pr.radiusAt(0);
    parts.push(`<ellipse cx="0" cy="0" rx="${f(Math.min(0.16 * r, 1.4))}" ry="${f(r)}" style="fill:${fill};stroke:${line};stroke-opacity:${lineOpacity};stroke-width:${f(sw)}"/>`);
    const rx = Math.min(0.16 * r, 1.4);
    if (print) parts.push(`<ellipse cx="0" cy="0" rx="${f(rx)}" ry="${f(r)}" style="fill:#fff;fill-opacity:0.25"/>`);
    else {
      // The filler inside the wrapper, with a hint of its folds.
      parts.push(`<ellipse cx="0" cy="0" rx="${f(rx * 0.8)}" ry="${f(r * 0.9)}" style="fill:#8a6039"/>`);
      for (const q of [0.62, 0.34]) parts.push(`<ellipse cx="0" cy="0" rx="${f(rx * q)}" ry="${f(r * q)}" style="fill:none;stroke:#3b2115;stroke-opacity:0.5;stroke-width:0.35"/>`);
    }
  }
  if (pr.openHead) {
    const r = pr.radiusAt(L);
    parts.push(`<ellipse cx="${f(L)}" cy="0" rx="${f(Math.min(0.16 * r, 1.4))}" ry="${f(r)}" style="fill:${fill};stroke:${line};stroke-opacity:${lineOpacity};stroke-width:${f(sw)}"/>`);
  }

  const capColor = print ? printGrey(shade) : shade;
  const s = clamp(R / 9, 0.6, 1.2);
  /** A pigtail or flag: the wrapper's shade over a thin edge in the outline colour, so it shows on any background. */
  const capStroke = (d: string, width: number) => {
    path(d, `fill:none;stroke:${line};stroke-opacity:${lineOpacity};stroke-width:${f(width + 2 * sw)};stroke-linecap:round`);
    path(d, `fill:none;stroke:${capColor};stroke-width:${f(width)};stroke-linecap:round`);
  };
  if (c.cap === "pigtail" && !pr.openHead) {
    // A small curl twisted from the tip.
    const p = (dx: number, dy: number) => `${f(L + dx * s)},${f(dy * s)}`;
    capStroke(`M${f(L - 0.3)},0C${p(1.6, 0)} ${p(3, -1.8)} ${p(2.1, -3)}C${p(1.3, -4)} ${p(0.2, -2.6)} ${p(1.4, -1.7)}C${p(2.6, -0.9)} ${p(3.8, -1.8)} ${p(4.6, -3.2)}`, 0.8 * s);
  }
  if (c.cap === "flag" && !pr.openHead) {
    // A little strip of wrapper folded over the head, its end lifting.
    const xa = pr.headStart - 0.5 * R;
    capStroke(
      `M${f(xa)},${f(-pr.radiusAt(xa) - 0.2)}C${f(L - 0.3 * R)},${f(-R * 1.05)} ${f(L + 0.2)},${f(-0.75 * R)} ${f(L + 1.4 * s)},${f(-2.6 * s - 0.55 * R)}`,
      1.3 * s,
    );
  }

  const aria = o.label ? `role="img" aria-label="${esc(o.label)}"` : `aria-hidden="true"`;
  if (o.standing) {
    const box = standingBox(c);
    return `<svg xmlns="http://www.w3.org/2000/svg" class="cigar-svg" viewBox="${f(-box.width / 2)} ${f(0.1 - box.height)} ${f(box.width)} ${f(box.height)}" ${aria}><g transform="rotate(-90)">${parts.join("")}</g></svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" class="cigar-svg" viewBox="${f(vb.x)} ${f(vb.y)} ${f(vb.width)} ${f(vb.height)}" ${aria}>${parts.join("")}</svg>`;
}
