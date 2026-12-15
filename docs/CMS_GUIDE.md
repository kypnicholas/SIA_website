# Editing listings with Pages CMS

For diagrams of the current and previous workflows, see [Listing and deployment architecture](ARCHITECTURE.md).

Pages CMS edits `listings.json` in GitHub. The website reads that file in the browser. On 14 December 2026 the site's GitHub Pages source was `main` / `(root)`; a CMS save on `main` starts a Pages deployment and can become public when it completes.

## Edit a listing

1. Sign in at https://app.pagescms.org/ and open the `SIA_website` project.
2. Select `main` in the branch selector. Open **Listings**, expand a listing, make the change, and choose **Save**.
3. Check **pages build and deployment** on the repository's GitHub Actions page for a successful run. Refresh the website and check the change.

Saves create GitHub commits. Drafts that have not been saved stay in the editor's browser. The repository and listings are public: only enter approved public information, including in notes, descriptions and images. Do not enter owner identities, private contact details or unpublished listings. Edits and deletions can remain in Git history.

## Add or update records

- Keep existing listing references such as `plot-001` unchanged so visitors' saved shortlists continue working. Use a unique `plot-` reference followed by digits for each new listing; the form does not check uniqueness.
- Enter a whole euro price as digits, for example `112970`, and the land area with its unit, for example `1200 m²`. Complete required fields and verify property details independently.
- Select or upload an image in `listing_images/`. Test that it displays after publishing. Status choices are Available, Pending and Sold.
- Review listing details, maps, filters, shortlists and PDF export when changing data or the form. Image loading, layout and PDF rendering require a browser check.

## Invite an editor

In Pages CMS, open **Collaborators**, choose **Invite collaborator**, and send an invitation to their email address. They sign in with that address and do not need a GitHub account. On the free plan, collaborators can edit the content and media exposed by the configuration across branches. A save to `main` can go live automatically. Restricting branches and permissions requires hosted Pro. Remove access from **Collaborators** when it is no longer needed. Check current provider terms and available controls before inviting people.

## Files and legacy sync

- `.pages.yml` defines the listing fields, basic input validation and media paths. `listings.json` stores the public listings. `scripts.js` fetches the JSON; no CMS API is needed by the website.
- `.github/workflows/sync-listings.yaml` is the old Google Sheets sync. It was disabled in GitHub on 14 December 2026 but still contains its schedule and a condition allowing runs on `main`. Do not re-enable it: it can overwrite CMS edits. If intentionally restoring it, review the data source, editorial merge and all privacy rules first.
- `listing-editorial.json` was an input to that old sync. Pages CMS does not read or merge it; edit the approved published text directly in the CMS instead.
- The old sync stripped certain contact fields before publishing. Pages CMS saves directly, so that filter is not applied. The editor must keep all sensitive data out of public content and history.

## Local checks

To preview the site from an up-to-date clone, serve its root directory with `python -m http.server 8000 --bind 127.0.0.1`, then visit http://localhost:8000. With Node.js and the development dependencies installed, `npm test` runs the existing listing regression test. A local clone must be updated separately after CMS edits.
