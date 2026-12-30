// Builds what Home Assistant serves (SPEC §6c): the panel and the card bundle with English inside, and
// languages/<bundle>-<code>.js for every other language, fetched only by users of that language.
// `--watch` rebuilds the two bundles as their source changes; restart it after changing a language file.
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { build, context } from "esbuild";
import { CARD_AREAS, CARD_SECTIONS, CODES, identifier } from "./src/i18n/languages.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const outdir = fileURLToPath(new URL("../custom_components/vitola/frontend/", import.meta.url));
const watch = process.argv.includes("--watch");
const options = { bundle: true, format: "esm", target: "es2022", minify: !watch, logLevel: "info" };

/** The card areas a language has: a partial one ("en-GB") only has files where it differs from English. */
const cardAreas = (lang) => CARD_AREAS.filter((area) => existsSync(`${here}src/i18n/${lang}/${area}.ts`));

/** A language file's source: its default export is the texts (store.ts, `Texts`). */
const SOURCES = {
  panel: (lang) => `
    import { ${identifier(lang)} as areas } from "./src/i18n/${lang}/index.ts";
    import * as backend from "./src/i18n/backend/${lang}.ts";
    const { exceptions, ...strings } = backend;
    export default { areas, exceptions, strings };`,
  card: (lang) => `
    ${cardAreas(lang).map((area) => `import area_${area} from "./src/i18n/${lang}/${area}.ts";`).join("\n")}
    import { exceptions, ${CARD_SECTIONS.join(", ")} } from "./src/i18n/backend/${lang}.ts";
    export default { areas: { ${cardAreas(lang).map((area) => `${area}: area_${area}`).join(", ")} }, exceptions, strings: { ${CARD_SECTIONS.join(", ")} } };`,
};

const hashes = {};
await Promise.all(
  Object.entries(SOURCES).flatMap(([bundle, source]) =>
    CODES.map(async (lang) => {
      const name = `${bundle}-${lang}`;
      const outfile = `${outdir}languages/${name}.js`;
      await build({
        ...options,
        stdin: { contents: source(lang), resolveDir: here, sourcefile: `${name}.ts`, loader: "ts" },
        outfile,
      });
      hashes[name] = createHash("sha256").update(readFileSync(outfile)).digest("hex").slice(0, 12);
    }),
  ),
);
// A language that was removed leaves no file behind.
for (const file of readdirSync(`${outdir}languages`)) if (!(file.replace(/\.js$/, "") in hashes)) rmSync(`${outdir}languages/${file}`);

// The guest page's bundle (SPEC §13.6): one plain script that guest.py writes into the page, every language inside,
// for the browsers in older TVs too.
const guest = {
  ...options,
  entryPoints: [`${here}src/vitola-guest.ts`],
  outdir,
  format: "iife",
  target: ["chrome60", "safari11", "firefox60"],
  // Safari before 14.1 has it but for a corner nothing here comes near; esbuild can't translate it.
  supported: { destructuring: true },
  define: { globalThis: "window" },
};
const bundles = {
  ...options,
  entryPoints: [`${here}src/vitola-panel.ts`, `${here}src/vitola-card.ts`],
  outdir,
  // In a fixed order, so the same source always builds the same bundle.
  define: { __LANGUAGE_FILES__: JSON.stringify(Object.fromEntries(Object.entries(hashes).sort())) },
};
if (watch) for (const one of [bundles, guest]) await (await context(one)).watch();
else await Promise.all([build(bundles), build(guest)]);
