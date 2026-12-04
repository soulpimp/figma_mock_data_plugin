# Publishing Checklist

Use this when submitting the plugin to the Figma Community.

Current submission status: [STATUS.md](STATUS.md).

## Prerequisites

- Figma desktop app installed.
- Two-factor authentication enabled on the Figma account you publish with.
  - Figma only offers its own 2FA for email/password accounts. If you sign in with Google SSO or SAML SSO, enable MFA with your identity provider instead.
  - If the publish modal still says 2FA is not enabled, confirm you are signed into the same account in the desktop app, sign out and back in, then contact Figma support if it persists.
- A Community profile.
- Authority to publish on behalf of the account, team, or organization.

## Before submitting

1. Run `npm install`, `npm run typecheck`, `npm test`, and `npm run build`.
2. Confirm `manifest.json` keeps the Figma-assigned plugin ID (`1710446413169005392`).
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
- **Tagline:** Realistic mock users, products, and tables in seconds.
- **Category:** Design tools
- **Description:**

  > Mock Data Generator fills your Figma files with realistic placeholder content, so your designs look like they use production data.
  >
  > Insert a user profile card, product card, or financial data table, or batch-generate a grid of cards. You can also populate existing frames, components, instances, and groups by layer name, add rows to a generated table, or paste a JSON array to map your own records onto selected layers.
  >
  > Choose from Avataaars, Bottts, Lorelei, and photo avatars, plus Picsum product photos. Text-only data works offline; images are requested only from DiceBear, Pravatar, and Picsum. No document content is sent to those services, and there is no account, analytics, or backend storage.
  >
  > The UI supports keyboard navigation and follows your Figma light or dark theme.
  >
  > Source, docs, and support: https://github.com/soulpimp/figma_mock_data_plugin

### Choose some images

Starting assets are included in `assets/`:

- **Icon:** `assets/icon-128.png` (128×128).
- **Thumbnail:** `assets/thumbnail.png` (1920×1080).
- **Carousel:** `assets/screenshot-light.png` and `assets/screenshot-dark.png`. Add more to show the batch, table, and custom-JSON flows.
- **Playground file:** optional, but recommended. Build one with the development plugin in `playground/` — see `playground/README.md`. It creates pre-named cards, a table, and sample JSON for testing every flow. Listing copy for the playground file is included there too.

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
