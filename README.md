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

## Essential commands

```sh
npm run studio          # Remotion Studio preview
npm run compositions    # list registered compositions
npm run render -- <ID> <output>
npm run typecheck
npm test
npm run review:narration   # local narration cue reviewer
npm run transcribe         # transcription (offline prep by default; --execute for Groq)
npm run delivery:timing    # delivery timestamps and chapter candidates
npm run scaffold:episode -- <episode-id> "<title>" [--register]
```

## Documentation

Start with the [handoff](docs/KWK_HANDOFF.md) for current state, blockers and next steps. Read only the sections you need.

- [Architecture](docs/ARCHITECTURE.md) for source boundaries, engines, composition structure and mascot system design.
- [Production playbook](docs/PRODUCTION_PLAYBOOK.md) for episode intake, transcription, listening approval, artwork policy, mascot workflow, QA and publishing preparation.
- [Visual asset catalog](docs/VISUAL-ASSET-CATALOG.md) for Studio IDs, scenes, branding, mascot identity/provenance and asset attribution.
- [Episode registry](docs/EPISODE_REGISTRY.md) for per-episode approval, delivery and publication state.
- [Agent conventions](AGENTS.md) for development rules and approved artifact preservation.

Episode 003, Mascot Introduction, is production complete with a human-approved 1080p branded master. The episode uses canonical KWK-CH-001 v02/R2. The registry records the master checksum and publication status, and the catalog records the reusable mascot and its approval limitations. [EP03 registry](docs/EPISODE_REGISTRY.md#ep03-final-master-registry) · [Mascot catalog](docs/VISUAL-ASSET-CATALOG.md#mascot-kwk-ch-001)

## Remotion license

Remotion's Free License covers individual commercial use and organizations or teams with up to three people. A qualifying family-operated channel can use it for monetized YouTube videos and local renders. Recheck eligibility if total headcount reaches four, including personnel at organizations that jointly operate the project where applicable. See the [Remotion Terms and Conditions](https://www.remotion.dev/docs/terms) and [License FAQ](https://www.remotion.dev/docs/license/faq).
