# Editing listings with Pages CMS

[Start here](../README.md) · [Current publishing diagram](ARCHITECTURE.md#current-workflow-pages-cms) · [Find a missing edit](#save-succeeded-site-unchanged)

Pages CMS writes to [listings.json](../listings.json) on the branch you select.
Visitors see the version published by GitHub Pages. The recorded publishing
source on 14 December 2026 was `main` at the repository root.

## Edit a listing

1. Sign in to [Pages CMS](https://app.pagescms.org/) and open `SIA_website`. Check the selected branch. Choose `main` only for an approved change ready to publish.
2. Open **Listings**, expand the record and confirm its reference before editing. Keep the existing reference even if the title changes.
3. **Before saving or uploading**, review every field, including notes, descriptions, map coordinates and photo alt text. Check the image, its filename and embedded metadata. Use only material approved for public release. Keep owner identities, private contact details and unpublished listings out of the CMS and repository.
4. Choose **Save** once. Check the commit on the selected branch. A save on another branch still creates public history, even if the website stays unchanged.
5. For a change on `main`, find the matching **pages build and deployment** run in [GitHub Actions](https://github.com/kypnicholas/SIA_website/actions). After deployment, open the [live site](https://kypnicholas.github.io/SIA_website/), clear filters and search for the reference. Confirm the corrected fields and photo.

The old contact-field filter does not run on CMS saves. Deleting content later cannot guarantee its removal from Git history.

## Add or update records

- Keep existing listing references such as `plot-001` unchanged so visitors' saved shortlists continue working. Use a unique `plot-` reference followed by digits for each new listing. The form does not check uniqueness.
- Enter a whole euro price as digits, for example `112970`, and the land area with its unit, for example `1200 m²`. Complete required fields and verify property details independently.
- Select or upload an image in `listing_images/`. Test that it displays after publishing. Status choices are Available, Pending and Sold.
- Review listing details, maps, filters, shortlists and PDF export when changing data or the form. Image loading, layout and PDF rendering require a browser check.

## Save succeeded, site unchanged

Check these in order before saving again. If you only have CMS access, ask a repository maintainer to check the commit and deployment with you.

| Check | What to do |
| --- | --- |
| Branch and commit | Find the save on the branch selected in Pages CMS. If it is on another branch, have a maintainer review the change before bringing it into `main`. If no commit exists, check the CMS save error or permissions before retrying. |
| Saved JSON | On that branch, open `listings.json` at the saved commit. Find the reference once and compare the changed fields. Check for a newer edit to the same record on `main`. |
| Deployment | Match the commit on `main` to the Actions run, including any merge commit. Wait for both build and deployment. For a failure, share the run link with the maintainer. A green run for an older revision does not cover this edit. |
| Published data | Compare the [published JSON](https://kypnicholas.github.io/SIA_website/listings.json) with the intended record. If the file is stale, ask the maintainer to confirm the Pages source and latest deployed commit. If the file is current, clear filters and shortlist-only mode, then reload the live site. |
| Missing or unexpected photo | Check that the image was committed on the same branch. Match the `image` value to the relative `listing_images/` path, filename, extension and capitalisation. Inspect the intended file because the page can display a fallback image. |

### Correct a bad save

For a normal editing mistake, ask a repository maintainer to compare the affected commit with the last approved version. If later changes overlap, restore just the affected fields or image in a reviewed correction. Otherwise, a reviewed revert of the isolated change may be appropriate. Preserve the listing reference and unrelated edits. After the correction reaches `main`, repeat the deployment and live checks above.

If private information may have been published, stop editing and alert the repository owner privately. Do not copy the content into a public issue or screenshot. Removing it from the visible page alone does not remove earlier copies. Never restart the old Sheets sync to recover a listing.

## Invite an editor

Before inviting someone, check the current Pages CMS plan and which branches, listings and media the person will be able to edit. A save on `main` can become public automatically. If that access is appropriate, open **Collaborators**, choose **Invite collaborator** and use the approved email address. Remove access from **Collaborators** when it is no longer needed.

## Files and legacy sync

- `.pages.yml` defines the listing fields, basic input validation and media paths. `listings.json` stores the public listings. `scripts.js` fetches the JSON directly without a CMS API.
- The [legacy Google Sheets workflow](../.github/workflows/sync-listings.yaml) still declares scheduled and manual triggers. It was disabled on 14 December 2026 and GitHub reported `disabled_manually` on 29 December 2026. Verify the current state in Actions. Re-enabling it could overwrite CMS edits and requires a separate migration decision.
- `listing-editorial.json` was an input to that old sync. Pages CMS does not read or merge it; edit the approved published text directly in the CMS instead.
- The [editing decision](decisions/0001-listing-editing.md) explains how the move to Pages CMS changed the review process.

## Local checks

Follow the [developer preview and regression checks](../README.md#preview-locally) from a checkout containing the intended commit. A local preview cannot confirm what GitHub Pages published.
