# CLAUDE.md — Vitola

**Vitola: cigar humidor & tasting journal for Home Assistant.** A public HA integration (domain `vitola`) with its own sidebar panel, meant for the HA Marketplace catalog.

- **The spec is [`SPEC.md`](SPEC.md)** — scope, data model, phases, open questions. Change the spec before changing direction in code.
- **The maintainer decides; Claude proposes and builds.** Push back honestly. One clarifying question max, then proceed.
- **This is a public product, not the maintainer's house config.** Nothing specific to the maintainer's house (entity ids, area names, IPs, people) goes in this repo. His house setup lives in `../Home Assistant/` (its own CLAUDE.md, STATUS.md); the Vitola section on his dashboard is built there, not here.
- **Catalog-ready from the first commit:** `hacs.json`, `manifest.json` (`domain`, `name`, `version`, `documentation`, `issue_tracker`, `codeowners`), `brand/icon.png`, CI with `hacs/action` + `hassfest` + pytest, GitHub releases with tag == manifest `version`.
- **Photos never under `www/`** (`/local` has no auth). Serve through an auth-required view with signed paths. One exception (SPEC §13.6): the guest page serves the thumbnails of the cigars on its menu through its own view, only while its link lives.
- **No scraping** of retailers or review sites in the public build. External lookups (Open-Meteo, person location) are off until the user turns them on.
- Never put secrets or tokens in this repo. Commit or push only when the maintainer asks.
- Machine-specific notes (test install target, credentials paths) live in `CLAUDE.local.md`, which is git-ignored. Never commit them.
