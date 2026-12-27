# 0001 — Edit listings with Pages CMS

- **Status:** Implemented in the repository. This record was written from
  existing project evidence; it does not claim to reconstruct every historical
  discussion.
- **Change:** The Pages CMS pilot was merged in
  [commit 30077fc](https://github.com/kypnicholas/SIA_website/commit/30077fc3673ebd6c504a4adae7435a3c657e8cc4).
- **Scope:** Listing content and images for Cyprus Plotbook.

## Context

The earlier editing flow used a Google Sheets feed and a GitHub Actions sync to
produce `listings.json`. The current site reads that JSON in the browser.
Editors need a way to maintain the published listing fields and images.

## Decision and current flow

Pages CMS edits the top-level listing array in `listings.json` and manages
listing images using [`.pages.yml`](../../.pages.yml). A save creates a commit
on the selected GitHub branch. GitHub Pages publishes changes on `main` after
its deployment succeeds. The browser continues to read the published JSON.

For the current and previous data flows, see the
[architecture guide](../ARCHITECTURE.md). For editor steps, see the
[CMS guide](../CMS_GUIDE.md).

## Alternatives and tradeoffs

The previous Google Sheets sync is retained as historical configuration in
[the workflow file](../../.github/workflows/sync-listings.yaml). It was
recorded as disabled in GitHub on 14 December 2026. Verify its current state in
GitHub before making changes.

Pages CMS provides an editing interface for the GitHub-hosted data. A save to
`main` can become public after deployment. Unlike the old sync, a CMS save
does not run its contact-field removal or editorial merge. Editors must review
all fields and images as public information before saving. Keep listing IDs
stable so existing browser shortlists continue to work.

Re-enabling the old workflow could overwrite CMS edits. Review the data source,
privacy rules, and editorial merge before intentionally changing the editing
flow.

## Evidence

- [CMS configuration](../../.pages.yml) and [listing data](../../listings.json).
- [Listing and deployment architecture](../ARCHITECTURE.md).
- [Pages CMS editing guide](../CMS_GUIDE.md).
