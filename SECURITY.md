# Security Policy

## Supported versions

Security fixes are applied to the latest code on `main` and to the current Figma Community release.

## Reporting a vulnerability

Please do not open a public issue for a security problem.

Use GitHub's private vulnerability reporting:

<https://github.com/soulpimp/figma_mock_data_plugin/security/advisories/new>

Include:

- A description of the issue and its impact.
- Steps to reproduce it.
- The plugin version, Figma desktop version, and operating system.
- Any relevant logs or a minimal proof of concept.

Do not include real customer data, access tokens, or other secrets.

## Scope

In scope:

- The plugin source in `src/`.
- The manifest and network-access configuration.
- The build pipeline in `build.js`.
- Published plugin bundles.

Out of scope:

- Vulnerabilities in Figma itself.
- Vulnerabilities in third-party image services (DiceBear, Pravatar, Picsum).
- Issues that require a modified local build.

## Handling

I will acknowledge a report as soon as practical, investigate it, and publish a fix and advisory when appropriate. Please allow time for a fix before disclosing the issue publicly.
