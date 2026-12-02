# Architecture

`src/index.ts` registers `Root.tsx`. The root declares each composition's ID and passes its dimensions, FPS and duration from `videoConfig()` in `src/utils/video.ts`. Compositions arrange scenes on the timeline. Scenes can combine shared components, illustrations and animation engines.

| Path | Contents |
| --- | --- |
| `src/compositions/` | Preview layouts and future reusable composition entry points |
| `src/components/` | Shared frame layout and optional branding |
| `src/illustrations/` | Programmatic SVG or Canvas artwork |
| `src/scenes/` | Reusable scene components |
| `src/engines/` | Reusable frame-driven drawing, typography and motion |
| `src/episodes/<id>/` | Episode-specific layout, scene order, approved copy and timings |
| `src/theme/` | Parchment, neutral and cinematic presets plus the local Tamil font loader |
| `public/` | Media loaded locally with `staticFile()` |

`Stage` applies background, foreground and safe-area padding. Margins are fractions of the active canvas width and height and apply symmetrically. Resolve an episode preset with `const episodeTheme = resolveTheme("parchment", episodeOverrides)`, then call `resolveTheme(episodeTheme, sceneOverrides)` for a scene. Each call merges the safe-area fields. The frame helpers convert time to frames and interpolate values. `FormatPreview` shows how the same SVG can be placed on both canvas sizes.

## Add a scene and composition

1. Create a React scene in `src/scenes/` for reusable work or in an episode folder for episode-specific content. Use `Stage` and the resolved theme for a full-frame scene. Import `tamilFonts` for Tamil text and add `lang="ta"` where appropriate.
2. Read `useCurrentFrame()` inside the scene. Use `useVideoConfig().fps` and `secondsToFrames()` for timings. When a scene is inside a `Sequence`, frame zero is the start of that sequence.
3. Add a composition component in `src/compositions/` or the episode folder. Use Remotion's `Sequence` to place scenes at explicit frame offsets. Add `<Composition id="YourComposition" component={YourComponent} {...videoConfig("landscape", 10)} />` to `Root.tsx`. Change the format or duration to match the planned edit.
4. Run `npm run studio`, scrub the new composition, then use `npm run render -- YourComposition renders/your-composition.mp4`. A quick render can use `--scale=0.25 --frames=0-59` if the composition has at least 60 frames.

## Add an episode

1. Create matching `src/episodes/<episode-id>/` and `public/episodes/<episode-id>/` folders. Place your narration and episode artwork in the public folder.
2. Build the scene order around the recorded narration, with frame counts for each segment. Reference the audio with Remotion's `Audio` from `@remotion/media` (install the exact same Remotion version if adding that package) or `Html5Audio` from `remotion`. Set the registered duration to cover the full edit, including any intro or outro.
3. If supplied, place existing branding media in `public/branding/` and pass `assets={{ logo: "logo.png", intro: "intro.mp4", outro: "outro.mp4" }}` to `Branding`. Include only filenames you have. Use `part="logo"` as an overlay with a sized style, or place `part="intro"` and `part="outro"` in their own timed sequences.
4. Register the episode composition and review its release scope in the [roadmap](ROADMAP.md).

## Development completion checklist

- Update the [visual asset catalog](VISUAL-ASSET-CATALOG.md#maintain-the-catalog) for changes to engines, scenes, artwork, references, episodes, composition IDs, render commands or customization parameters.
- Verify the catalog paths, Studio IDs, command syntax and example props. Keep per-episode timings in the episode configuration.
- Run `npm run typecheck`, `npm test` and `git diff --check`. Inspect a local test render when the change affects visuals.
