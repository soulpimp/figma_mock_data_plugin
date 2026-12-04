# Mock Data Generator

[![CI](https://github.com/soulpimp/figma_mock_data_plugin/actions/workflows/ci.yml/badge.svg)](https://github.com/soulpimp/figma_mock_data_plugin/actions/workflows/ci.yml)

A Figma plugin that inserts realistic mock user profiles, product cards, and data tables so you can design with content that looks like production data.

## Features

- **Single templates:** user card, product card, and data table components.
- **Batch generation:** create a wrapped grid of user or product cards.
- **Populate selected layers:** fill existing frames, components, instances, and groups by layer name.
- **Custom JSON:** apply an array of records to selected layers.
- **Avatar styles:** Avataaars, Bottts, Lorelei, and Pravatar photos.
- **Accessible UI:** native accordion, keyboard focus states, reduced-motion support, and light/dark themes.

## Requirements

- Node.js 18 or newer.
- The Figma desktop app for local plugin development and publishing.
- Internet access when you want placeholder images. Text-only data still works offline.

## Build

```bash
npm install
npm run build
```

Other useful commands:

```bash
npm run typecheck   # TypeScript checks
npm test            # pure-logic tests
npm run watch       # rebuild on source changes
```

See [TESTING.md](TESTING.md) for the automated checks and the manual Figma checklist.

Build output goes to `dist/`. The directory is intentionally gitignored, so run the build before importing the manifest from a fresh clone.

## Load the plugin in Figma

1. Open the Figma desktop app.
2. Go to **Plugins → Development → Import new plugin from manifest…**
3. Select `manifest.json`.
4. Run **Plugins → Development → Mock Data Generator**.

## Usage

### Single Template

Choose a user card, product card, or data table, then select **Insert Master Template**. Tables use the row count you enter. The generated node is placed at the center of the viewport and selected.

### Batch Generation

Choose a category and quantity, then select **Batch Generate New Items**. If a frame, component, or instance is selected, the plugin uses it as the card blueprint. Otherwise it builds the default card for the chosen category.

### Populate Selected Items

Select one or more layers and choose a category. The plugin matches layer names to record fields. For example, a text layer named `name` receives the generated name, and an image layer named `avatar` receives the avatar.

For user profiles, image layers use the DiceBear `avataaars` style. For products, they use Picsum photos.

### Add Rows to a Table

Select a generated data table, or a row inside it, then choose **Add Rows to Selected Table**. The plugin clones the last data row and fills it with financial transaction data.

### Custom JSON

Paste a JSON array, or select **Insert Sample**, then choose **Apply Custom JSON**. Records are applied to selected frames, components, instances, and groups in order.

Keys are matched against layer names. String values fill text layers, and `avatar`, `image`, `photo`, or `thumbnail` values that start with `http` are fetched as images.

> Custom JSON image URLs must use a host listed in the plugin's network allowlist. Other hosts are blocked by Figma.

## Network access

The manifest restricts requests to:

- `https://api.dicebear.com`
- `https://i.pravatar.cc`
- `https://picsum.photos`
- `https://fastly.picsum.photos` (Picsum's image redirect host)

These services are used only for placeholder avatars and product photos. The plugin does not send your document contents to them. See [PRIVACY.md](PRIVACY.md) for details.

## Privacy and security

- [Privacy policy](PRIVACY.md)
- [Security policy](SECURITY.md)

## Support

Open an issue at <https://github.com/soulpimp/figma_mock_data_plugin/issues>.

## Community assets

`assets/` includes starter listing artwork:

- `icon-128.png` — 128×128 plugin icon
- `thumbnail.png` — 1920×1080 thumbnail
- `screenshot-light.png` — 700×800 light-theme screenshot
- `screenshot-dark.png` — 700×800 dark-theme screenshot

The SVG sources are included if you want to make changes.

## Playground file

`playground/` contains a development-only plugin that generates the public Community playground file. Run it once in a fresh Figma file to create pre-named user cards, product cards, a data table, and sample JSON. See [playground/README.md](playground/README.md) for setup and publishing steps.

## Publishing notes

Current submission status: [STATUS.md](STATUS.md).

Before submitting to the Figma Community:

- Confirm `manifest.json` keeps the Figma-assigned plugin ID (`1710446413169005392`) so updates target the same listing.
- Run `npm run check` (typecheck, tests, build, and build verification).
- Test with the restricted network allowlist, offline, an empty selection, a wrong-type selection, a multi-page file, and mixed-font text.
- Upload an icon (128×128), thumbnail (1920×1080), carousel screenshots, a tagline, description, category, and support contact in the publish dialog.
- Complete the privacy policy and data-security disclosure.

## License

Released under the ISC License. See [LICENSE](LICENSE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
