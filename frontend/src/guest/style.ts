// The frame's look (SPEC §13.6), shared with it: a menu card on a dark table. Floats and flex boxes only,
// no `gap`, `clamp` or grid, for the browsers in older TVs. Sizes are in rem, and the large layout sets the rem.

export const FRAME_CSS = `
:root { --ink: #f3e9d8; --soft: #bfae95; --line: #4a3b2c; --paper: #1b140e; --card: #261c14; --gold: #d8b25a; --on-gold: #1b140e; }
html.phone { font-size: 16px; }
html.large { font-size: 16px; }
@media (min-width: 1281px) { html.large { font-size: 1.25vw; } }
@media (prefers-color-scheme: light) {
  html.phone { --ink: #2a1e13; --soft: #6d5a45; --line: #d9cbb5; --paper: #faf5ec; --card: #fffdf8; --gold: #8a6212; --on-gold: #fff; }
}
* { box-sizing: border-box; }
html { background: var(--paper); color: var(--ink); -webkit-text-size-adjust: 100%; }
body { margin: 0; font: 1rem/1.4 Georgia, "Times New Roman", serif; }
html.choosing, html.choosing body { overflow: hidden; }
h1, h2, h3, p, ul { margin: 0; padding: 0; font-weight: 400; }
button, select { font: inherit; color: inherit; border-radius: 1.5rem; border: 1px solid var(--line); background: var(--card); min-height: 2.75rem; padding: .5rem 1.1rem; cursor: pointer; }
button:focus-visible, select:focus-visible { outline: 3px solid var(--gold); outline-offset: 2px; }
.alone { padding: 20vh 1.5rem 0; text-align: center; color: var(--soft); }
.alone h1 { color: var(--ink); margin-bottom: 1rem; }
.short { font: 700 6rem/1.2 system-ui, sans-serif; letter-spacing: .08em; color: var(--gold); margin: 1rem 0 2rem; }
.phone .short { font-size: 3.5rem; }
header { text-align: center; padding: 2rem 1rem 1rem; }
h1 { font-size: 1.7rem; line-height: 1.25; letter-spacing: .06em; }
.stale { color: var(--soft); font-style: italic; margin-top: .5rem; }
.entries { list-style: none; }
.entry { display: flex; padding: 1rem 0; border-bottom: 1px solid var(--line); }
.entry .text { flex: 1; min-width: 0; }
.entry.gone { opacity: .5; }
.out, .hint, .why { color: var(--soft); font-style: italic; }
.why { color: var(--gold); }
.picture { flex: none; width: 4.5rem; height: 4.5rem; margin-right: 1rem; object-fit: cover; border-radius: .4rem; background: var(--card); }
.picture.none { display: none; }
.menu { padding: 0 1.1rem 6rem; max-width: 44rem; margin: 0 auto; }
.help, .surprise, .chip[aria-pressed="true"] { background: var(--gold); border-color: var(--gold); color: var(--on-gold); }
.phone .help { position: fixed; left: 1.1rem; right: 1.1rem; bottom: 1rem; bottom: calc(1rem + env(safe-area-inset-bottom)); width: calc(100% - 2.2rem); box-shadow: 0 .3rem 1.2rem rgba(0, 0, 0, .35); }

.large .menu { max-width: none; margin: 0 19rem 0 0; padding: 0 1rem 2rem 2.5rem; }
.large header { padding: 2rem 0 1rem; text-align: left; }
.large h1 { font-size: 2.2rem; }
.large .entries { display: flex; flex-wrap: wrap; }
.large .menu .entry { width: 50%; padding-right: 2rem; }
@media (max-width: 1000px) { .large .menu .entry { width: 100%; } }
.large .picture { width: 6rem; height: 6rem; }
.large .help { position: fixed; right: 2rem; top: 2.2rem; width: 15rem; }
.scan { position: fixed; right: 2rem; bottom: 2rem; width: 15rem; text-align: center; }
.scan .qr { background: #fff; border-radius: .6rem; overflow: hidden; margin-bottom: .7rem; }
.scan svg { display: block; width: 100%; height: auto; }

.shade { position: fixed; top: 0; right: 0; bottom: 0; left: 0; background: rgba(0, 0, 0, .6); }
.picker { position: fixed; right: 0; bottom: 0; left: 0; max-height: 92vh; overflow: auto; -webkit-overflow-scrolling: touch; background: var(--paper); border-top: 1px solid var(--line); border-radius: 1.2rem 1.2rem 0 0; padding: 1.2rem 1.1rem 2rem; }
.large .picker { left: 50%; right: auto; bottom: auto; top: 6vh; max-height: 88vh; width: 40rem; max-width: 94vw; margin-left: -20rem; border: 1px solid var(--line); border-radius: 1.2rem; padding: 1.6rem 2rem; }
@media (max-width: 680px) { .large .picker { left: 3vw; margin-left: 0; } }
.top { display: flex; align-items: center; justify-content: space-between; }
h2 { font-size: 1.4rem; outline: none; }
h3 { font-size: 1.05rem; margin: 1.1rem 0 .5rem; }
.chips { display: flex; flex-wrap: wrap; margin: 0 -.25rem; }
.chip { margin: .25rem; }
select { width: 100%; border-radius: .7rem; }
.surprise { width: 100%; margin: 1.4rem 0 .6rem; }
.results .entry { width: 100%; }
@media (prefers-reduced-motion: reduce) { * { scroll-behavior: auto !important; } }
`;
