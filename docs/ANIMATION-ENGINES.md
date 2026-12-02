# Animation engines

Use these React components inside a Remotion scene. Import each component and its exported `*Props` type from the matching file in `src/engines/`. Engine durations, delays, staggers, and reveal times are **seconds**. They are converted using the current composition FPS. Inside a `Sequence`, engine time starts at that sequence’s local frame zero. Trim or extend the sequence to edit the scene, and retime the engine props if you want its motion to finish at a different point in the cut.

The [visual asset catalog](VISUAL-ASSET-CATALOG.md#reusable-animation-engines) gives examples and defaults for every engine and links to the scenes that use them.

## Interfaces and previews

All previews are 1920 × 1080 at 30 FPS. Open `npm run studio` and select the listed composition in the sidebar. Each engine preview is 3.6 seconds. `AnimationShowcase` plays all eight in the order below in 28.8 seconds.

| Engine | Inputs and controls | Studio composition |
| --- | --- | --- |
| `StrokeDrawing` | `artwork` takes `{viewBox, paths}` or compatible SVG markup. Paths accept `d`, `stroke`, `width` and `fill`. Set `mode`, `duration`, `delay`, `easing`, `preset`, `stroke`, `strokeWidth`, `fillDuration`, `tipColor`, `variation`, `seed`, and `background`. The SVG fits its box with aspect ratio preserved. | `StrokeDrawingPreview` |
| `KineticTypography` | Pass `text` and `lang` (`ta` or `en`). Set `font`, `reveal` (`word` or `line`), `delay`, `duration`, `stagger`, `slide` (pixels), `emphasis` (scale), `keywords`, `highlight`, `underline`, and `questionMark`. Newlines define lines. | `TypographyPreview` |
| `ConceptDiagram` | Pass a `viewBox` and `nodes` with IDs, center coordinates, text, and optional sizes, language, reveal time or highlight. Add `links` by node ID with optional arrows, `groups` with rectangular bounds, and independent `labels`. Set `duration`, `stagger`, or `colors`. | `ConceptDiagramPreview` |
| `LayeredIllustration` | Pass `width`, `height`, and `layers` with IDs and SVG JSX `content`. Set each layer’s `plane`, transform `origin`, `parallax`, `motion` and `reveal`. `motion` and `camera` take `{from, to, at, duration, easing}`. `reveal` can interpolate opacity or use a directional rectangular clip. | `LayeredIllustrationPreview` |
| `AmbientEffects` | Pass a `viewBox` and `effects`. Each effect has `kind`, `x`, `y`, `color`, `duration` and optional `delay`, `size`, `intensity` (0–1), or `seed`. Kinds are `steam`, `flame`, `glow`, `particles`, and `drift`. | `AmbientEffectsPreview` |
| `ShapeAnimation` | Pass a `viewBox` and `shapes` (`circle`, `line`, or a connected `path`). Per shape set `motion` (`draw` or `expand`), `origin`, `at`, `duration`, `stroke`, `width`, `fill`, and `highlightAt`. Set shared `stagger`, `duration`, `stroke`, and `highlight`. | `ShapeAnimationPreview` |
| `PaperAnimation` | Pass `children`, `duration`, and optional `delay`, `effect` (`notebook`, `pageTurn`, or `scroll`), `preset`, `texture`, and `colors`. Give the parent a box with an explicit height. | `PaperAnimationPreview` |
| `Transition` | Pass `from` and `to` as full-size scene content, with `duration`, optional `delay`, and an `effect` (`crossfade`, `wipe`, `paper`, `ink`, `scale`, or `slide`). Set `direction`, `easing`, `paperColor`, or `seed`. Crossfade is direction-independent. | `TransitionPreview` |

The shared helpers in `src/utils/timing.ts` use frames. Combine `progressAtFrame` with `secondsToFrames(seconds, fps)`. Use `staggerTiming` for overlapping entrances or `sequenceTiming` for back-to-back animations. Each sequence item can set a pre-delay and a post-animation `hold`. `fadeAtFrame` takes an entrance and optional exit timing. `mixTransform` interpolates x, y, rotation in degrees, and uniform scale. `seededUnit(seed, index)` returns a stable variation independent of the order in which frames are sampled.

## Styles

Use `resolveAnimationStyle(name, themeOverrides)` from `src/theme/animationStyles.ts` for a `{theme, stroke, paper}` combination. Pass `theme` to `Stage` and choose which engine defaults to carry into the scene. Each call resolves a fresh theme.

| Name | Treatment |
| --- | --- |
| `traditionalInk` | Warm parchment and dark ink |
| `pencilSketch` | Soft graphite and ruled sketchbook paper |
| `chalkboard` | Deep green and pale chalk |
| `goldenDevotional` | Plum and golden outlines |
| `parchment` | Warm manuscript surface |
| `layeredPaperCut` | Muted warm paper and green accents |
| `modernInfographic` | Cool neutrals and teal accents |

Stroke presets are `ink`, `pencil`, `chalk`, and `gold`. Paper presets are `clean`, `parchment`, and `sketchbook`. Stroke widths use SVG viewBox units. Pass CSS `style` for placement and sizing. Tamil uses the bundled Noto Sans Tamil and Noto Serif Tamil faces. Stage padding controls safe margins. Keep important artwork within them.

## Prepare an SVG drawing

1. Give the artwork a `viewBox` with margin for the widest stroke and tip. Flatten transforms into path coordinates. Convert geometric shapes and text to paths when the artwork needs them.
2. Put each continuous pen stroke in its own `<path>` with one move command. Arrange the paths in drawing order. Each sequential path gets an equal share of the draw duration, regardless of geometric length. Reverse path direction in the editor when a stroke starts at the wrong end.
3. Use a flat `<svg>` with direct `<path>` children for markup input. The importer reads `viewBox`, `d`, and optional per-path `stroke`, unitless `stroke-width`, and `fill`. Export fills and stroke colors as literal attributes. Groups, transforms, gradients, masks, inherited styles, filters, and CSS are outside the importer’s contract. Convert compound outlines or cutouts to separate strokes, or use a static illustration layer for the complex fill.
4. Import a trusted local asset as markup or copy its path data into a typed module. Pass the markup string or structured object to `artwork`. Engine-level `stroke` and `strokeWidth` override per-path values and presets. Use closed paths with explicit fill colors for `fillDuration`, and leave time after drawing for that reveal.

## Combine engines

Use a positioned panel for overlays and let the scene own the authoring data. This draws on a sketchbook page and reveals the caption after the first stroke.

```tsx
const artwork = {
  viewBox: "0 0 240 120",
  paths: [{ d: "M20 85Q84 10 155 50" }, { d: "M156 50L219 30" }],
};

<PaperAnimation preset="sketchbook" effect="notebook" duration={0.65} style={{ height: 430 }}>
  <StrokeDrawing artwork={artwork} delay={0.65} duration={1.4} preset="pencil"
    style={{ height: "70%" }} />
  <KineticTypography lang="ta" text="நல்ல தொடக்கம்" reveal="line" delay={1.35}
    style={{ textAlign: "center", fontSize: 52 }} />
</PaperAnimation>
```

Create a data-driven letter sequence with the same diagram engine used for comparison panels. Use two `groups` and position nodes independently to compare concepts side by side.

```tsx
<ConceptDiagram viewBox="0 0 800 260"
  nodes={[
    { id: "a", text: "A", x: 155, y: 130 },
    { id: "u", text: "உ", lang: "ta", x: 400, y: 130, highlight: true },
    { id: "m", text: "M", x: 645, y: 130 },
  ]}
  links={[{ from: "a", to: "u", arrow: true }, { from: "u", to: "m", arrow: true }]} />
```

Mount a transition within a sequence covering the overlap. For scene lengths `a` and `b` frames and overlap `t`, the overlap starts at `a - t`, and the combined length is `a + b - t`. Reserve enough local frames for the transition’s endpoint and any hold. The `Transition` component paints its two children in the same timeline slot. For animated footage, preserve each child’s intended local frame with a nested `Sequence` and `trimBefore` or an explicit source offset. Placing both complete scenes and adding a third transition slot would lengthen the edit. Keep narration and any crossfade of audio in the episode timeline.

## Limitations

- Connectors are straight and use axis-aligned node bounds. Leave space for links and place additional labels on separate baselines for multiline copy.
- Paper turn is a CSS perspective approximation. Illustration masks are directional rectangles, and the camera uses a uniform zoom with per-plane pan factors. Add bleed to artwork near the viewport edges.
- Amber light and ambient drift use SVG gradients. Particle effects use 14 dots per emitter. Ink reveal uses a seeded irregular edge. Transitions are designed for opaque scene backgrounds.
- Typography reveals whole whitespace-delimited words or authored lines, with optional final `?` animation. Give long words and emphasized terms room to scale. The font and browser handle Tamil shaping.
- The previews use generic sample artwork and copy. Their layout is authored for landscape. Episode scenes can place the same engines inside portrait-safe layouts.

## Render locally

```sh
npm run compositions
npm run studio
npm run render -- AnimationShowcase renders/animation-showcase.mp4 --scale=0.25 --concurrency=1
npm run render -- StrokeDrawingPreview renders/stroke-full-hd.mp4 --concurrency=1
npm exec -- remotion still src/index.ts TypographyPreview renders/typography.png --frame=75
npm run typecheck
npm test
```

Replace the composition ID with any ID in the table to render its preview. For troubleshooting on Windows, if Webpack rejects a temporary path containing `!`, bundle to a local directory with `npm exec -- remotion bundle src/index.ts --out-dir=.cache/remotion-bundle`. Then pass the bundle’s absolute path as the entry to `remotion compositions`, `render`, or `still`.
