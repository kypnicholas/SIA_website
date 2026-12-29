# Cyprus Plotbook

Cyprus Plotbook is a static website for browsing publicly approved land and plot
listings in Cyprus. Visitors can filter listings, view photos and maps, save a
shortlist in their browser, and export a printable PDF.

The site uses HTML, CSS, and browser JavaScript. Listing content lives in
`listings.json` and can be edited with Pages CMS. GitHub Pages publishes the
site from the repository. See the [live website](https://kypnicholas.github.io/SIA_website/).

## Start here

| I want to… | Read |
| --- | --- |
| Understand what happens after a save | [Current publishing diagram](docs/ARCHITECTURE.md#current-workflow-pages-cms) |
| Add or update a listing | [Pages CMS editing guide](docs/CMS_GUIDE.md) |
| Find a saved edit that is missing online | [Save succeeded, site unchanged](docs/CMS_GUIDE.md#save-succeeded-site-unchanged) |
| Preview a code change or run tests | [Developer checks](#preview-locally) |
| Understand the move to Pages CMS | [Listing editing decision](docs/decisions/0001-listing-editing.md) |
| Find all project guides | [Documentation index](docs/README.md) |

## Preview locally

Serve the repository root over HTTP. For example, with Python installed:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000). If you use VS Code's
Live Server, open the repository folder and serve `index.html`. This previews
the files in your checkout. Search for a reference from [listings.json](listings.json),
open the matching listing, then clear the search. Expect the full list to
return. Local changes stay on your machine.

The static site needs no Node build. For the [listing regression test](tests/listings.test.mjs),
use Node.js and npm from the repository root.

```sh
npm install --no-package-lock
npm test
```

Expect the listing test to pass. It uses a simulated browser environment and
mocks PDF generation. Check layout, images, shortlist persistence and an
actual PDF download in a browser. Keep local dependencies out of commits.

## Main files

| Path | Purpose |
| --- | --- |
| `index.html`, `styles.css` | Page structure and styling |
| `scripts.js`, `navigation.js` | Listing interactions and navigation |
| `listings.json`, `listing_images/` | Public listing data and photos |
| `.pages.yml` | Pages CMS fields and media settings |
| `docs/` | Editing, architecture, and decision guides |
| `_config.yml` | GitHub Pages/Jekyll exclusions |

## Publishing and public content

**Every branch of this repository is public.** Review text and images before
saving in Pages CMS. A save commits to the selected branch. A change on
`main` can reach the website through GitHub Pages. Follow the
[editor checks](docs/CMS_GUIDE.md#edit-a-listing) before and after a save.

The [Jekyll configuration](_config.yml) lists `docs/`, `AGENTS.md` and
`PROJECT_MEMORY.md` as exclusions. The root `README.md` is outside that list.
The [Pages build for 083a7eb](https://github.com/kypnicholas/SIA_website/actions/runs/52094815170/job/161081822715)
included this README in the upload and logged the exclusions above.
Check the build output for the revision being published. A local HTTP server
serves checkout files directly and cannot verify Jekyll exclusions.

[PROJECT_MEMORY.md](PROJECT_MEMORY.md) gives project context for coding agents.
[AGENTS.md](AGENTS.md) contains repository-specific agent instructions.
