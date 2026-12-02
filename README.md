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

## Add production assets

- Place the supplied logo image and intro/outro clips in `public/branding/`. Pass their relative filenames to the [Branding component](src/components/Branding.tsx).
- Store episode-specific media in `public/episodes/<episode-id>/` and shared media in `public/assets/`. Reference public paths with Remotion's `staticFile()`.
- Keep the notices beside the bundled Tamil fonts. Both are distributed under SIL Open Font License 1.1. [Noto Sans Tamil source](https://github.com/google/fonts/tree/main/ofl/notosanstamil) · [Noto Serif Tamil source](https://github.com/google/fonts/tree/main/ofl/notoseriftamil)

The [architecture guide](docs/ARCHITECTURE.md) describes how to add a scene, composition and episode manually. The [roadmap](docs/ROADMAP.md) covers the release scope.

## Remotion license

Remotion's Free License covers individual commercial use and organizations or teams with up to three people. A qualifying family-operated channel can use it for monetized YouTube videos and local renders. Recheck eligibility if total headcount reaches four, including personnel at organizations that jointly operate the project where applicable. See the [Remotion Terms and Conditions](https://www.remotion.dev/docs/terms) and [License FAQ](https://www.remotion.dev/docs/license/faq).
