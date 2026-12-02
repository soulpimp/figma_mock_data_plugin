# Privacy Policy

_Last updated: 2026-12-02_

Mock Data Generator runs inside Figma and creates mock content in the file you have open.

## Data the plugin processes

The plugin reads the layers you select so it can match layer names to generated records. That includes layer names, text content, component properties, and image fills. This processing happens locally in the plugin.

The plugin does not require an account and does not include analytics, telemetry, advertising, or tracking.

## Network requests

When you generate avatars or product images, the plugin requests images from:

- DiceBear (`api.dicebear.com`)
- Pravatar (`i.pravatar.cc`)
- Lorem Picsum (`picsum.photos`, which redirects to `fastly.picsum.photos`)

These requests include a generated seed, the requested image size, and the avatar style. They do not include your Figma file, layer contents, or account information.

If you paste an image URL into the Custom JSON form, the plugin requests that URL directly. The URL must use a host in the plugin's network allowlist.

## Data retention

The plugin has no backend and does not store your data. Generated content exists only in your Figma document. Third-party image providers may keep standard server logs under their own privacy policies.

## Third-party services

- DiceBear: <https://www.dicebear.com/>
- Pravatar: <https://i.pravatar.cc/>
- Lorem Picsum: <https://picsum.photos/>

Review their policies before using the plugin in sensitive work.

## Contact

For privacy questions, open an issue at <https://github.com/soulpimp/figma_mock_data_plugin/issues>.

## Changes

Updates to this policy are published in this repository.
