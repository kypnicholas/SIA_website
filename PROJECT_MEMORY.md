# Project Memory — SIA_website

> Updated 2026-12-14 for the Pages CMS migration merged in `30077fc3673ebd6c504a4adae7435a3c657e8cc4`. External service settings may change; verify them and current source when needed.

## Purpose and audience

A public, static property-listings website for Cyprus plots, designed to display publicly approved listings while avoiding disclosure of private owner contact information. This GitHub repository is **public**; its agent documentation must be public-safe.

## Implementation

- Main page: [`index.html`](index.html); listing functionality and shortlist/PDF interactions: [`scripts.js`](scripts.js); styles: [`styles.css`](styles.css).
- Public listing feed: [`listings.json`](listings.json), consumed by browser JavaScript. Listing image assets live in `listing_images/`; branding/site images are in `website_images/`.
- Informational and legal presentation is in [`disclaimer.html`](disclaimer.html); do not treat its content as legal advice.
- Favorites/shortlisting use browser local storage. The frontend uses browser-side PDF libraries for exporting printable listings (see `scripts.js`).
- The Node test script runs `tests/listings.test.mjs` using the `linkedom` development dependency. Browser layout, image loading and actual PDF rendering still need browser checks.

## Data refresh

- Pages CMS uses [`.pages.yml`](.pages.yml) to edit the top-level array in `listings.json` and manage `listing_images/`. A save commits to the selected GitHub branch; on `main`, GitHub Pages builds and publishes the change. The user confirmed a CMS edit reached the live site.
- [`.github/workflows/sync-listings.yaml`](.github/workflows/sync-listings.yaml) is the legacy Sheets sync. It was disabled in GitHub on 2026-12-14, but the file retains its schedule, manual trigger and `main` job condition. Re-enabling it can overwrite CMS edits. Its old feed processing removed `contactEmail`, `contactPhone`, `ownerEmail` and `ownerPhone` and merged `listing-editorial.json`; CMS writes directly and does not apply that filter or merge.
- See [docs/CMS_GUIDE.md](docs/CMS_GUIDE.md) for editor instructions and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the current and former data flows. Preserve listing IDs and the existing JSON contract; public data must be reviewed before saving.

## Publishing and local checks

- GitHub Pages was confirmed to publish from `main` / `(root)`; its deployment after the migration succeeded. [`_config.yml`](_config.yml) excludes root AI agent/memory files and repository-only folders, including `docs/`, from the generated site; verify exclusions in the build artifact when changing them.
- Serve the root with `python -m http.server 8000` and inspect listing rendering, filters, shortlist storage, PDF export, images, and disclaimers.
- Confirm Pages build status after memory commits and inspect the live website for regressions and unwanted document exposure.

## Guardrails and open questions

- Never put owner identities, emails, numbers, internal URLs, secrets or unapproved listings into public source-controlled memory.
- The published JSON is not a place to preserve removed contact fields.
- Verify current GitHub Pages site origin and settings when modifying publishing; a successful build alone does not prove every published path is excluded.

## Memory maintenance

Treat this as a durable, concise navigation map rather than a work diary. Verify any claim against the relevant source files before acting. Propose changes for approval when implementation contracts, architecture or deployment behavior change. Never copy secrets, private user data or runtime records into this file.
