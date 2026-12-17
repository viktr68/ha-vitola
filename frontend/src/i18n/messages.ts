// Texts the backend sends as keys: errors (translations/<lang>.json "exceptions",
// HA's own mechanism) and other messages (strings/<lang>.json). Both are copied from the
// integration's files at build time (backend.ts, generated), so there is one copy of each (SPEC §6c).

import { language, type Message } from "./index.ts";

const EXCEPTIONS: Record<string, Record<string, string>> = {};
const STRINGS: Record<string, Record<string, Record<string, string>>> = {};

/** Add backend texts for a language: exception messages, and strings/<lang>.json sections. */
export function registerBackend(lang: string, exceptions: Record<string, string>, strings: Record<string, Record<string, string>>): void {
  EXCEPTIONS[lang] = { ...EXCEPTIONS[lang], ...exceptions };
  STRINGS[lang] = { ...STRINGS[lang], ...strings };
}

function template(lang: string, key: string): string | undefined {
  const dot = key.indexOf(".");
  if (dot < 0) return EXCEPTIONS[lang]?.[key];
  return STRINGS[lang]?.[key.slice(0, dot)]?.[key.slice(dot + 1)];
}

const isMessage = (v: unknown): v is Message =>
  !!v && typeof v === "object" && typeof (v as Message).key === "string";

function value(v: unknown): string {
  if (v == null) return "";
  if (isMessage(v)) return messageText(v);
  if (typeof v === "object" && Array.isArray((v as { items?: unknown }).items)) {
    const list = v as { items: unknown[]; sep?: string };
    return list.items.map(value).join(list.sep ?? "; ");
  }
  return String(v);
}

/** A backend message in the current language (English when the language lacks it). */
export function messageText(m: Message): string {
  let text = template(language(), m.key) ?? template("en", m.key);
  if (text === undefined) return m.key;
  // HA drops a trailing period from exception messages; do the same.
  if (!m.key.includes(".")) text = text.replace(/\.$/, "");
  const params = m.params ?? {};
  return text.replace(/\{(\w+)\}/g, (whole, name: string) => (name in params ? value(params[name]) : whole));
}

/** A thrown error's text: a Vitola error in the current language, else its message. */
export function errorText(err: unknown): string {
  if (err && typeof err === "object") {
    const e = err as { translation_domain?: string; translation_key?: string; translation_placeholders?: Record<string, unknown>; message?: unknown };
    if (e.translation_domain === "vitola" && e.translation_key && template("en", e.translation_key) !== undefined) {
      return messageText({ key: e.translation_key, params: e.translation_placeholders });
    }
    if ("message" in e) return String(e.message);
  }
  return String(err);
}

/** A backend value that is either plain text (older data) or a message. */
export const textOf = (v: unknown): string => value(v);
