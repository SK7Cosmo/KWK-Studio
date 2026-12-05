# KWK Studio

KWK Studio is a local Remotion video-production project for **Koffee with Kamala**, a Tamil YouTube channel with multiple content categories. Assemble narration-led videos in React and TypeScript, then preview and render them on your computer.

> Light-ah Sirippom, Deep-ah Yosippom!

## Setup

Install Node.js 24 or later and Git. From the project root, run the commands below for a new checkout. For existing installs, open Studio directly.

```sh
npm ci
npm exec -- remotion browser ensure
npm run studio
```

Studio prints a local preview URL. In Windows PowerShell, use `npm.cmd` if execution policy blocks `npm.ps1`. See the [production playbook](docs/PRODUCTION_PLAYBOOK.md#local-setup) for environment details and troubleshooting.

## Review narration cues

Run `npm run review:narration` to start the local reviewer for the original Pillayar Suzhi recording. See the [listening and export workflow](docs/PRODUCTION_PLAYBOOK.md#3-listening-approval-and-storyboard-timing) to review the cues or supply another episode's config.

## Development and production

- [Repository handoff](docs/KWK_HANDOFF.md) for the current baseline, verification status and workstreams.
- [Production playbook](docs/PRODUCTION_PLAYBOOK.md) for episode intake, preview, QA and release preparation.
- [Visual asset catalog](docs/VISUAL-ASSET-CATALOG.md) for Studio composition IDs, reusable artwork and render examples.
- [Episode registry](docs/EPISODE_REGISTRY.md) for Pillayar Suzhi, the channel introduction and publication status.
- [Agent conventions](AGENTS.md) for development and approved artifact preservation.

## Remotion license

Remotion's Free License covers individual commercial use and organizations or teams with up to three people. A qualifying family-operated channel can use it for monetized YouTube videos and local renders. Recheck eligibility if total headcount reaches four, including personnel at organizations that jointly operate the project where applicable. See the [Remotion Terms and Conditions](https://www.remotion.dev/docs/terms) and [License FAQ](https://www.remotion.dev/docs/license/faq).
