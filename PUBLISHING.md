# Publishing Checklist

Use this when submitting the plugin to the Figma Community.

## Prerequisites

- Figma desktop app installed.
- Two-factor authentication enabled on your Figma account.
- A Community profile.
- Authority to publish on behalf of the account, team, or organization.

## Before submitting

1. Run `npm install`, `npm run typecheck`, `npm test`, and `npm run build`.
2. Replace the placeholder `id` in `manifest.json` with the numeric ID Figma assigns. The current value is not a Figma plugin ID.
3. Confirm the restricted network list includes `https://fastly.picsum.photos`, which Picsum uses for image redirects.
4. Test with the restricted network list:
   - Empty selection.
   - Wrong-type selection.
   - Frame, component, and instance selections.
   - Multi-page file.
   - Mixed-font text layers.
   - Offline mode.
   - Light and dark UI themes.
5. Confirm failed image requests produce a visible notification instead of failing silently.

## Publish flow

In Figma desktop: **Plugins → Manage plugins → Publish**.

### Describe your resource

- **Name:** Mock Data Generator
- **Tagline:** Generate realistic mock users, products, and tables in seconds.
- **Category:** Design tools
- **Description:**

  > Mock Data Generator fills your Figma files with realistic placeholder content. Insert a user profile card, product card, or financial data table, or batch-generate a grid of cards. You can also populate existing layers by name or apply your own JSON records.
  >
  > Includes Avataaars, Bottts, Lorelei, and photo avatars, plus Picsum product photos. Generated data stays in your Figma file. The plugin only contacts DiceBear, Pravatar, and Picsum for placeholder images.
  >
  > Source and documentation: https://github.com/soulpimp/figma_mock_data_plugin

### Choose some images

Starting assets are included in `assets/`:

- **Icon:** `assets/icon-128.png` (128×128).
- **Thumbnail:** `assets/thumbnail.png` (1920×1080).
- **Carousel:** `assets/screenshot-light.png` and `assets/screenshot-dark.png`. Add more to show the batch, table, and custom-JSON flows.
- **Playground file:** optional, but recommended.

The editable SVG sources are `assets/icon.svg` and `assets/thumbnail.svg` if you want to adjust the artwork.

### Data security

Complete the disclosure form. Suggested points:

- The plugin reads selected layer names and text locally to match records.
- No document content is sent to third parties.
- Image requests include only generated seeds, dimensions, and avatar style.
- No analytics, accounts, or backend storage.

### Final details

- **Support contact:** https://github.com/soulpimp/figma_mock_data_plugin/issues
- **Privacy policy:** https://github.com/soulpimp/figma_mock_data_plugin/blob/main/PRIVACY.md
- **Network access:** Restricted. Review the four allowed domains.
- **Pricing:** Free.
- **Contributors:** add anyone who should be credited.

## Review guidelines checklist

- Plugin is complete and does not crash on empty or wrong selections.
- Description and screenshots match the actual behavior.
- No developer error messages are shown to users.
- Network access is limited and explained.
- Offline behavior is communicated.
- No ads, remote code, or non-Figma APIs.
- Third-party licenses and attributions are present.

## After publishing

Keep the Figma-assigned plugin ID in `manifest.json` so updates target the same listing. Publish updates from the desktop app with the same manifest.
