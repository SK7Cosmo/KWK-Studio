# KWK Studio

KWK Studio is a local Remotion project for **Koffee with Kamala**, a Tamil YouTube channel. Assemble voiceover-driven videos in React and TypeScript, then preview and render them on your computer.

> Light-ah Sirippom, Deep-ah Yosippom!

## Setup

Install [Node.js 24 LTS or later](https://nodejs.org/en/download) and [Git](https://git-scm.com/install/), then run these commands from the project root.

```sh
npm ci
npm exec -- remotion browser ensure
npm run studio
```

Studio prints the local preview URL. The first setup downloads Chrome Headless Shell for rendering. Remotion's Windows compositor package supplies FFmpeg and FFprobe. Use `npm exec -- remotion ffmpeg -version` to check the bundled binary. The fonts ship with the project. On Windows PowerShell, use `npm.cmd` in place of `npm` if script execution policy blocks `npm.ps1`.

## Review narration cues

```sh
npm run review:narration
```

Open [the local reviewer](http://127.0.0.1:4173/) with the server running. The default configuration loads the original Pillayar Suzhi MP3 and the twelve KWK-05B cue proposals. Select a scene, compare the script with the Tamil transcript, and use **Play scene**, **Listen to start**, or **Listen to end**. The player also supports normal playback and seeking.

Move either timestamp in 0.1-second or one-frame steps. Adjacent edges move together by default and preserve the proposed pause. Clear the checkbox to adjust the pause itself. Edits keep scenes in order, and changing an approved edge reopens each affected cue. Use **Approve cue after listening** for each scene. Progress is saved in the same browser profile at the same local URL. Once all scenes are approved, **Export approved JSON** downloads the cue sheet.

For another episode, copy the [episode review configuration](src/episodes/001-pillayar-suzhi/narration-review.json) and run `npm run review:narration -- path/to/narration-review.json`. Set the episode ID and title, repository-relative audio (MP3 or WAV) and transcript paths, optional script PDF, and one script cue for each scene ID. Use the [KWK-05B transcript](src/episodes/001-pillayar-suzhi/KWK-05B-transcript.json) as the input model. Its scene array sets the order and proposed speech edges, `segments` map text to scene IDs, and `timelineProposal.fps` sets the frame step. Changing an input file starts a separate review. If port 4173 is in use, add `--port <number>` after `--` and reuse that port to resume its saved progress.

The export records the source SHA-256, FPS, `ticksPerSecond`, and each scene's approved timestamps in seconds and exact integer ticks. Divide ticks by `ticksPerSecond` for seconds. The cue sheet records human listening approval independently of the machine transcript.

## Preview and render

| Composition | Canvas | Length | Preview |
| --- | --- | --- | --- |
| `LandscapePreview` | 1920 × 1080 | 3 s | Parchment layout with a drawing animation |
| `PortraitPreview` | 1080 × 1920 | 3 s | Cinematic layout with the same drawing animation |
| `TamilTypographyPreview` | 1920 × 1080 | 3 s | Three phrases in Noto Sans Tamil and Noto Serif Tamil |
| `AnimationTimingPreview` | 1920 × 1080 | 2 s | A marker that changes position, opacity and scale |

These foundation previews run at 30 FPS. See the [visual asset catalog](docs/VISUAL-ASSET-CATALOG.md) for every Studio composition, engine and episode scene, plus manual reuse examples. The [animation engine guide](docs/ANIMATION-ENGINES.md) covers timing and SVG preparation. The default render codec is H.264 and the default worker count is one.

```sh
npm run compositions
npm run render -- LandscapePreview renders/landscape-preview.mp4
npm run render -- PortraitPreview renders/portrait-preview.mp4
npm run render:test
npm run typecheck
npm test
```

`render:test` writes a two-second, 480 × 270 MP4 at `renders/timing-test.mp4`. To check a specific frame, run `npm exec -- remotion still src/index.ts TamilTypographyPreview renders/tamil-typography.png --frame=30`. Pass `--concurrency=2` to a render command when the machine has memory for a second worker. Generated files in `renders/` and Remotion's default `out/` directory are Git-ignored.

The KWK-01 verification run on Windows x64 with an Intel Core i5-13420H and 15.7 GiB RAM took 12.70 s for landscape, 12.44 s for portrait, and 9.13 s for the timing test. These are command wall times including bundling and encoding, using one worker. Available memory was about 0.43 GiB during inspection and 1.8–2.0 GiB in snapshots after the successful renders.

## Pillayar Suzhi production

The approved 1080p master is `exports/001-pillayar-suzhi/PillayarSuzhi-Final-1080p.mp4`. The Git-ignored export directory is local to the production workspace. The [episode guide](src/episodes/001-pillayar-suzhi/EPISODE.md) documents the canonical `PillayarSuzhiEpisode` composition and retained production inputs. The [production report](src/episodes/001-pillayar-suzhi/KWK-06A.md) records the delivery checksum, media checks and regeneration command.

## Add production assets

- Place the supplied logo image and intro/outro clips in `public/branding/`. Pass their relative filenames to the [Branding component](src/components/Branding.tsx).
- Store episode-specific media in `public/episodes/<episode-id>/` and shared media in `public/assets/`. Reference public paths with Remotion's `staticFile()`.
- Keep the notices beside the bundled Tamil fonts. Both are distributed under SIL Open Font License 1.1. [Noto Sans Tamil source](https://github.com/google/fonts/tree/main/ofl/notosanstamil) · [Noto Serif Tamil source](https://github.com/google/fonts/tree/main/ofl/notoseriftamil)

The [architecture guide](docs/ARCHITECTURE.md) describes how to add a scene, composition and episode manually. The [roadmap](docs/ROADMAP.md) covers the release scope.

## Remotion license

Remotion's Free License covers individual commercial use and organizations or teams with up to three people. A qualifying family-operated channel can use it for monetized YouTube videos and local renders. Recheck eligibility if total headcount reaches four, including personnel at organizations that jointly operate the project where applicable. See the [Remotion Terms and Conditions](https://www.remotion.dev/docs/terms) and [License FAQ](https://www.remotion.dev/docs/license/faq).
