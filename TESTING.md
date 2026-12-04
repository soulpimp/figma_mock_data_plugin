# Testing

## Automated checks

Run the full local gate before opening a pull request or publishing:

```bash
npm run check
```

That runs, in order:

```bash
npm run typecheck
npm test
npm run build
npm run verify:build
```

`npm run verify:build` checks that the manifest still points at `dist/code.js` and `dist/ui.html`, that the plugin ID is numeric, that network access is declared, and that the built UI has no external `ui.js` or `ui.css` references.

The same checks run in GitHub Actions via `.github/workflows/ci.yml` on Node 22 and 24.

`npm test` builds `test/core.test.ts` with esbuild and runs it with Node's built-in test runner. It covers:

- Custom JSON parsing and validation messages.
- Layer-name matching, including case-insensitive and substring matches.
- Empty JSON keys being ignored.
- Avatar URL selection for Pravatar, Picsum, and DiceBear.

## Manual Figma checklist

Automated tests cannot cover the Figma canvas. Run this checklist in the desktop app before a release.

### Setup

- Import `manifest.json` with **Plugins → Development → Import new plugin from manifest…**
- Use a fresh file and a multi-page file.
- Confirm the plugin appears under **Plugins → Development**.

### Single templates

- Insert a user card with each avatar style: Avataaars, Bottts, Lorelei, and Pravatar.
- Insert a product card and confirm the image uses Picsum.
- Insert a data table with 1, 5, and 20 rows.
- Confirm the table header and rows have matching heights and column alignment.

### Batch generation

- Generate 6 user profiles and 6 products.
- Select a frame, a component, and an instance as the blueprint and regenerate.
- Select a text layer or rectangle and confirm the plugin creates the default card instead of using it as a blueprint.
- Confirm the grid wraps and hugs its contents.

### Populate selected items

- Select multiple frames, components, instances, and groups.
- Confirm text layers named `name`, `role`, `email`, etc. are populated.
- Confirm image layers named `avatar` or `image` receive images.
- Try an empty selection and a wrong-type selection.
- Confirm the success notification is accurate.

### Custom JSON

- Apply the sample two-record array to two selected frames.
- Apply one record to three selected frames and confirm the partial-application message.
- Apply records with image URLs in `avatar`, `image`, `photo`, and `thumbnail`.
- Apply records whose keys match no layer names.
- Apply a record with an empty key (`{"": "x"}`) and confirm no layers are overwritten.
- Confirm invalid JSON, non-array roots, empty arrays, and non-object items show the expected inline errors.
- Confirm a blocked image host falls back to a placeholder with a warning.

### Tables

- Select a generated data table and add rows.
- Select a row inside the table and add rows.
- Select an unrelated frame named “table” and confirm the plugin handles it gracefully.

### Network and offline

- Run with the restricted allowlist and confirm DiceBear, Pravatar, and Picsum images load.
- Confirm Picsum works through its `fastly.picsum.photos` redirect.
- Disable networking and confirm the plugin still creates text content and reports image fallbacks.
- Paste a custom JSON image URL from a host outside the allowlist and confirm it is blocked.

### Dynamic pages

- Open a multi-page file.
- Run the plugin and confirm Figma does not show a “Loading n pages for plugin…” notification.
- Confirm only the current page is read or modified.

### Fonts and text

- Populate a text layer with a mixed font.
- Populate a text layer using a font that is not Inter.
- Confirm no font-loading errors appear in the Figma console.

### UI and accessibility

- Check light and dark themes.
- Navigate the accordion and forms with the keyboard.
- Confirm focus rings are visible.
- Enable reduced motion and confirm animations are minimized.
- Check the plugin at 200% zoom.

### Publish smoke test

- Run `npm run check` from a clean checkout.
- Import the manifest and repeat the single-template, batch, table, and custom-JSON flows.
- Confirm there are no console errors and no developer-facing error messages.

## Recording results

For each release, note:

- Figma desktop version and operating system.
- Plugin commit SHA.
- Any failed checks and the observed behavior.
- Whether the failure blocks publishing.
