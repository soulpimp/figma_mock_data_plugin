# Release Status

**Last updated:** 2026-12-04

## Plugin

- **Name:** Mock Data Generator
- **Figma plugin ID:** `1710446413169005392`
- **Status:** Submitted to Figma Community review on 2026-12-04
- **Branch:** `main`
- **Pull request:** [#1](https://github.com/soulpimp/figma_mock_data_plugin/pull/1) (merged as `6193ffc`)
- **Latest fix:** [#2](https://github.com/soulpimp/figma_mock_data_plugin/pull/2) (merged as `a1cbf94`)
- **Build:** `npm run build` produces `dist/code.js` and `dist/ui.html`
- **Local gate:** `npm run check` runs typecheck, tests, build, and build verification
- **CI:** `.github/workflows/ci.yml` runs the same checks on Node 22 and 24

## Listing assets

- Icon: `assets/icon-128.png`
- Thumbnail: `assets/thumbnail.png`
- Screenshots: `assets/screenshot-light.png`, `assets/screenshot-dark.png`
- Listing copy: `PUBLISHING.md`
- Privacy policy: `PRIVACY.md`
- Playground builder: `playground/README.md`

## While in review

- Watch the Figma account email for approval or requested changes.
- Keep the manifest ID unchanged so updates target the same listing.
- Push fixes from the same manifest in the desktop app.
- If the playground URL was not included, add it when publishing the next update.

## Before launch

- [x] Run the existing `playground/` builder in Figma and publish the resulting file.
- [ ] Add the published playground URL to the listing if it is not already there.
- [ ] Run the restricted-network smoke test in `TESTING.md`.
- [ ] Confirm the listing screenshots and description match the submitted build.
- [ ] After approval, install from the Community listing and run one generation of each template.

## Next update

- [ ] Rebuild from `main` (`a1cbf94`) and publish a plugin update so the variant property lookup fix ships; the build currently in review predates it.
- [ ] Confirm the update targets plugin ID `1710446413169005392` and does not create a new listing.

## Notes

- No backend, analytics, accounts, or stored user data.
- Network access is limited to DiceBear, Pravatar, and Picsum for images.
