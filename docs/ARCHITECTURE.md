# Listing and deployment architecture

The website shows property listings. This guide explains where their data is edited, how it gets to the website and what changed when the project moved to Pages CMS. It describes the settings verified on 14 December 2026; check GitHub settings if they change later.

## At a glance

Pages CMS saves approved listing data and images to the selected GitHub branch.
GitHub Pages publishes `main`, and the visitor's browser loads the static site
and `listings.json`. Visitors use the website without connecting to Pages CMS.

The [current workflow diagram](#current-workflow-pages-cms) shows the full
publishing path. The [listing editing decision](decisions/0001-listing-editing.md)
explains the move from Google Sheets and its tradeoffs.

## The pieces

| Piece | Purpose |
| --- | --- |
| Pages CMS | A website with forms for editing the listings. Its configuration is `.pages.yml`. |
| GitHub repository | Stores the site's files and their change history. `main` is the branch used for the live site. |
| `listings.json` | The public file containing the listings as an array of records. |
| `listing_images/` | Image files referenced by listings. |
| GitHub Pages | Builds and publishes the website from the repository. |
| Visitor's browser | Downloads the published site; `scripts.js` then requests `listings.json` and displays the listings. |

## Current workflow: Pages CMS

```mermaid
flowchart TD
    editor[Editor changes a listing in Pages CMS] --> save[Save to selected GitHub branch]
    config[.pages.yml defines fields and image locations] -. guides the form .-> editor
    save -->|main| repo[GitHub: listings.json and listing_images]
    repo --> deploy[GitHub Pages builds and deploys]
    deploy --> site[Published website and listings.json]
    site --> browser[Visitor's browser loads the site]
    browser --> fetch[scripts.js fetches listings.json]
    fetch --> listings[Listings appear on the website]
    save -->|another branch| draft[Changes stay on that branch until brought into main]
```

1. An editor opens Pages CMS, selects the branch, changes a listing and clicks **Save**. Pages CMS creates a Git commit to that branch. The current setup keeps the listings together in one JSON file.
2. The site's publishing source was confirmed as `main` and `/ (root)`. A save to `main` can trigger the GitHub Pages build and deployment. The change becomes live when that deployment succeeds. Check **pages build and deployment** in GitHub Actions.
3. A visitor opens the site. The browser runs `scripts.js`, which fetches the published `listings.json` and renders its records. Pages CMS is not contacted when a visitor views the site.

Your local clone is separate from GitHub. After confirming that local changes are safe to update, use `git pull --ff-only` in the clone to get commits made in Pages CMS. A CMS save on `main` is a public repository change and may go live without a separate approval step. Content and Git history must contain only approved public data.

## Previous workflow: Google Sheets

```mermaid
flowchart TD
    editor[Editor changes the Google Sheet] --> feed[Google Apps Script provides a JSON feed]
    feed --> sync[GitHub Actions sync: daily schedule or manual run]
    editorial[listing-editorial.json: reviewed public copy] --> sync
    sync --> filter[Validate array and remove contact fields]
    filter --> repo[Commit updated listings.json to GitHub]
    repo --> publish[GitHub Pages publishing]
    publish --> browser[Browser fetches listings.json and renders listings]
```

The sync workflow fetched the feed using a repository secret. It checked that the response was an array, removed `contactEmail`, `contactPhone`, `ownerEmail` and `ownerPhone`, merged reviewed public copy by listing ID from `listing-editorial.json`, and committed a changed `listings.json`. It was configured for a daily midnight UTC schedule and manual runs. The exact publication timing depended on the GitHub Pages deployment.

**This is historical:** the Google Sheets sync workflow was disabled in GitHub on 14 December 2026. Its file still exists with its schedule and a condition that permits `main`, so re-enabling it could overwrite CMS edits. Pages CMS writes directly and does not run the old sync's contact-field removal or editorial merge. Only enter approved public information in the CMS; the repository and Git history are public.

## What changed

| | Before: Google Sheets | Now: Pages CMS |
| --- | --- | --- |
| Editing interface | Google Sheet | Pages CMS form |
| How listing data reaches GitHub | Sync workflow fetches the feed and writes the JSON | CMS save commits the JSON directly to the chosen branch |
| Public editorial text | Merged into the feed by the sync from `listing-editorial.json` | Edited directly in the listing fields; the editorial file is no longer merged |
| Contact-field filter | The old sync removed four named contact fields | No sync filter runs; keep private details out of the CMS and repository |
| What the browser reads | Published `listings.json` | Published `listings.json` |

See the [CMS editing guide](CMS_GUIDE.md) for steps to edit and verify a listing or invite a collaborator.
