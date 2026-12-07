# Engine architecture

KWK Studio is a local Remotion application and a separate local narration review app. Both use React and TypeScript. Video graphics use React, SVG and CSS, with Canvas available for effects that benefit from it. The project uses npm and a committed lockfile. See the [playbook](PRODUCTION_PLAYBOOK.md) for the required runtime and setup.

## Source boundaries

| Path | Responsibility |
| --- | --- |
| [src/index.ts](../src/index.ts), [src/Root.tsx](../src/Root.tsx) | Remotion entry and explicit composition registration |
| [src/compositions/](../src/compositions/) | Shared format, timing, typography and animation previews |
| [src/components/](../src/components/), [src/utils/](../src/utils/) | Stage, optional branding, format configuration, frame interpolation and Tamil text helpers |
| [src/engines/](../src/engines/), [src/illustrations/](../src/illustrations/) | Reusable animation and shared programmatic assets. See the [catalog](VISUAL-ASSET-CATALOG.md#reusable-animation-engines) for engine interfaces and previews. |
| [src/theme/](../src/theme/) | Layout/color presets, animation styles and local Tamil fonts |
| [src/scenes/](../src/scenes/) | Reserved for reusable scene components. Currently a placeholder. |
| [src/episodes/](../src/episodes/) | Episode-specific compositions, scenes, artwork, storyboard, transcript, review config, timing and approval records. New episodes start from the [scaffold initializer](PRODUCTION_PLAYBOOK.md#1-episode-intake). |
| [src/utils/episode-scaffold.ts](../src/utils/episode-scaffold.ts), [scripts/scaffold-episode.mjs](../scripts/scaffold-episode.mjs), [templates/episode-scaffold/](../templates/episode-scaffold/) | Portable episode scaffold and identifier validation, the `npm run scaffold:episode` initializer, and the tokenized episode template. Node-only; never imported by compositions. |
| [scripts/review-narration.mjs](../scripts/review-narration.mjs), [src/narration-review/](../src/narration-review/) | Local Node HTTP server and browser cue editor, validation and export |
| [public/](../public/) | Tracked local media. Shared branding and fonts, shared asset placeholders and per-episode media. Reference these with Remotion's `staticFile()`, using paths relative to `public/`. |
| [tests/](../tests/), [remotion.config.ts](../remotion.config.ts), [tsconfig.json](../tsconfig.json) | Node regression suite, render defaults and TypeScript compiler settings |
| [renders/](../renders/), `exports/`, `.cache/`, `out/` | Local review media, delivery media, tool and renderer data, and Remotion's default output. See [storage and troubleshooting](PRODUCTION_PLAYBOOK.md#storage-and-troubleshooting). |

## Composition hierarchy

- `src/index.ts` calls `registerRoot(Root)`. `Root` registers four foundation previews, eight engine previews, one combined engine showcase, and the Pillayar Suzhi and Generations groups. The [catalog](VISUAL-ASSET-CATALOG.md#remotion-studio-and-local-rendering) lists the renderable IDs.
- [video.ts](../src/utils/video.ts) owns the format dimensions and default FPS. Compositions use explicit registration and calculate metadata where input props affect the cut. `Sequence` establishes a scene's frame zero. Read `useCurrentFrame()` within that scope and use `useVideoConfig().fps` with the [timing utilities](../src/utils/timing.ts). Use seeded variation when a visual needs variation.
- [Pillayar Suzhi's registration](../src/episodes/001-pillayar-suzhi/Episode.tsx) renders the production `PillayarSuzhiEpisode` through [NarratedCut](../src/episodes/001-pillayar-suzhi/NarratedCut.tsx). The [narrated previews](../src/episodes/001-pillayar-suzhi/visual-previews.tsx) reuse the cut and expanded scenes for review. The independent scene previews and silent transition reel preserve the KWK-04 visual review baseline.
- [visual-timing.ts](../src/episodes/001-pillayar-suzhi/visual-timing.ts) converts approved source ticks into frame bounds, floors speech starts, ceils speech ends and fits visual overlaps into the inter-scene pauses. It converts authored phrase cues to scene-local timing and sets the post-narration picture hold and outro dissolve. [timing.ts](../src/episodes/001-pillayar-suzhi/timing.ts) supplies branding files and durations, the transition choices and the legacy scene timing. The transition lookup still relies on matching cue and scene array order.
- The cut mounts one continuous `Html5Audio` sequence for the original narration. Official intro/outro use separate `OffthreadVideo` sequences with embedded audio. Production enables both clips and the corner marks by default. Missing or disabled clips adjust composition duration and can trigger S01/S12 logo fallbacks. [Branding.tsx](../src/components/Branding.tsx) renders optional files, while asset detection, placement, fallback and timing belong to the episode.
- New long-form production compositions use [BrandedEpisode](../src/components/BrandedEpisode.tsx), which wraps a complete content cut and its silent closing picture. [Production branding timing](../src/utils/production-branding.ts) supplies the official clips, closing hold and dissolve used by both episodes. `Generations-Episode` uses the wrapper by default. `Generations-Content` retains the source-relative review timeline.

## Configuration and reuse

- [theme.ts](../src/theme/theme.ts) defines `parchment`, `neutral` and `cinematic`. `resolveTheme(preset, episodeOverrides)` returns a new theme with merged fractional safe area. Call it again with the resolved theme for scene overrides. [Stage.tsx](../src/components/Stage.tsx) applies the background, foreground and symmetric margins. [animationStyles.ts](../src/theme/animationStyles.ts) defines named style combinations and stroke/paper styles.
- [expanded-scenes.tsx](../src/episodes/001-pillayar-suzhi/expanded-scenes.tsx) owns the Pillayar Suzhi expansion palette. Its optional `theme` props reach the expanded scenes, the cut background and related preview inputs. The original scenes and royal artwork retain their authored treatments. Consult the [catalog](VISUAL-ASSET-CATALOG.md#canonical-pillayar-suzhi-episode) for supported keys and the [episode registry](EPISODE_REGISTRY.md#001-pillayar-suzhi) for preserved creative decisions.
- [tamilFonts.ts](../src/theme/tamilFonts.ts) loads the bundled Noto Sans and Serif Tamil fonts with `@remotion/fonts`. Use `lang="ta"` and inspect actual output for shaping and legibility. Leave the font notices with the fonts.
- For a new episode, add separate source/public directories and register its own composition group in `Root.tsx`. Use `npm run scaffold:episode -- <episode-id> <title> [--register]` to create the directories, reviewer config and a minimal `<Prefix>-S01` preview composition with a validated, collision-checked prefix. Start with shared engines, `Stage`, the branding component and format configuration. Keep source narration, storyboard, scene IDs, transition choices, and visual accents in that episode. Extract whole scenes or shared timeline utilities when another episode demonstrates the interface.

## Input and output flow

1. **Script and unchanged recording → transcript proposals.** The checked-in transcript is structured data. Transcription and source-duration measurements use optional local tools outside npm. Keep recording time relative to the decoded source start. [Production playbook](PRODUCTION_PLAYBOOK.md#2-transcription-and-cue-proposals)
2. **Transcript, script cues and original audio → approved cue JSON.** The reviewer reads a supplied config, hashes the audio and validates scene IDs, duration and bounds with [cues.ts](../src/narration-review/cues.ts). An esbuild bundle runs the UI on localhost. Progress is browser-local and revision-keyed. A completed export records source SHA-256, approval timestamps, FPS and integer ticks per cue. Store the approved export with the episode.
3. **Approved cues and scene code → Remotion composition.** The episode consumes the cue JSON, chooses the visuals from the storyboard, converts timing to frames and layers branding, scene transitions and narration. The reviewer and Studio are separate applications.
4. **Studio or CLI → rendered output and QA.** [remotion.config.ts](../remotion.config.ts) sets H.264, CRF 17, scale 1, AAC and one worker by default. The Remotion browser and local compositor handle rendering. Keep release encoder flags and evidence with the owning episode.

## Verification boundaries

The [suite](../tests/) covers format and theme behavior, deterministic animation and Tamil tokens, cue validation/editing/export, source audio checksum, 12 scenes and 29 nested beats, and all four Pillayar Suzhi branding combinations. Scene-level and release visual QA still relies on Studio, focused rendered frames and human review. Historical media QA helpers and raw transcript artifacts live in ignored directories and may require restoration in a fresh checkout. Current priorities for portable QA, scaffolding and wider reuse live in the [engine roadmap](ENGINE_ROADMAP.md).
