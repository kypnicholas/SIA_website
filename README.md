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
| Understand how the site and publishing fit together | [Architecture and diagrams](docs/ARCHITECTURE.md) |
| Add or update a listing | [Pages CMS editing guide](docs/CMS_GUIDE.md) |
| Understand the move to Pages CMS | [Listing editing decision](docs/decisions/0001-listing-editing.md) |
| Find all project guides | [Documentation index](docs/README.md) |

## Preview locally

Serve the repository root over HTTP. For example, with Python installed:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000). If you use VS Code's
Live Server, open the repository folder and serve `index.html`. This previews
the files in your local checkout; it does not connect the preview to the CMS
editor.

To run the listing regression test, install the development dependencies with
`npm install`, then run `npm test`. This test uses Node.js; the static site
itself does not need a Node build step. Check layout, images, and actual PDF
rendering in a browser as well.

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

The repository is public. Pages CMS saves directly to the chosen GitHub branch;
a save to `main` can be published by GitHub Pages. Only add approved public
information and images. See the [editing guide](docs/CMS_GUIDE.md) for the
publishing steps and the safeguards around the previous Google Sheets sync.

[PROJECT_MEMORY.md](PROJECT_MEMORY.md) gives project context for coding agents.
[AGENTS.md](AGENTS.md) contains repository-specific agent instructions.
