# Releasing Vitola

## Every release

1. Bump `version` in `custom_components/vitola/manifest.json` and add a section to `CHANGELOG.md`.
2. Rebuild the panel (`cd frontend && npm run build`) and commit the bundle with the source.
3. Run `pytest` and make sure CI is green on `main` (HACS action, hassfest, tests, panel bundle check).
4. Create a GitHub **release** (a tag alone is not enough for HACS) with the tag equal to the manifest version, e.g. `0.3.1`, no leading `v`. Paste that version's changelog section as the release notes. The `Release` workflow fails if the tag and manifest differ.

## First public release (once)

- [x] Repository owner: `viktr68` (manifest `codeowners`, `documentation`, `issue_tracker`; README My link and install steps).
- [x] License: MIT (`LICENSE`).
- [x] Name check for "Vitola" done (SPEC Q7).
- [x] Repository public, with a description, topics (`home-assistant`, `hacs`, `homeassistant-integration`, `cigar`, `humidor`) and issues turned on.
- [x] CI green on `main` with no `ignore` in the HACS action.
- [x] Release `0.3.0` published as above.
- [x] Installed through Settings → Marketplace → Add from link on a real Home Assistant (2026.11), set up, and the panel opens.

## Catalog PR (`hacs/default`)

The PR must come from the repository owner's account.

1. Fork `hacs/default`.
2. In the file `integration`, add `viktr68/ha-vitola` in alphabetical order.
3. Open the PR and fill in the template's checklist. Suggested text:

   > Adds Vitola, a cigar humidor and tasting journal. It tracks cigars, where each stick is (humidor, shelf, compartment) and a journal of smokes, reading humidor sensors and the weather from Home Assistant. It ships its own sidebar panel and keeps all data local.
   >
   > - Repository: https://github.com/viktr68/ha-vitola
   > - Release: https://github.com/viktr68/ha-vitola/releases/tag/0.3.0
   > - HACS action and hassfest: passing on `main`, no ignores.
   > - Brand images: shipped in `custom_components/vitola/brand/`.

Review can take months. Until it is merged, users install through the Marketplace's Add from link, as the README says.
