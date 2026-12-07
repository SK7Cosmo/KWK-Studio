# KWK Studio visual asset catalog

Use this catalog to choose an engine, find a scene to adapt, or render a local clip. The source TypeScript defines the APIs. See the [animation engine guide](ANIMATION-ENGINES.md) for SVG preparation and timing fundamentals and the [engine architecture](ENGINE_ARCHITECTURE.md) for extension points. The [episode registry](EPISODE_REGISTRY.md) records creative approvals.

## Contents

- [Reusable animation engines](#reusable-animation-engines)
  - [SVG stroke drawing](#svg-stroke-drawing)
  - [Handwriting and kinetic typography](#handwriting-and-kinetic-typography)
  - [Concept diagrams](#concept-diagrams)
  - [Layered illustrations](#layered-illustrations)
  - [Ambient effects](#ambient-effects)
  - [Shape animations](#shape-animations)
  - [Paper animations](#paper-animations)
  - [Scene transitions](#scene-transitions)
- [Choose assets for a new episode](#choose-assets-for-a-new-episode)
- [Start a new episode](#start-a-new-episode)
- [Pillayar Suzhi scene catalog](#pillayar-suzhi-scene-catalog)
- [Generations scene catalog](#generations-scene-catalog)
- [Reusable filter coffee artwork](#reusable-filter-coffee-artwork)
- [Asset directory inventory and attribution](#asset-directory-inventory-and-attribution)
- [Remotion Studio and local rendering](#remotion-studio-and-local-rendering)
- [Manual reuse examples](#manual-reuse-examples)
- [Maintain the catalog](#maintain-the-catalog)

## Reusable animation engines

All examples are self-contained components for a file directly under `src/`. Mount an example within a Remotion composition with a sized canvas. Times are in seconds and start at the containing `Sequence`'s local frame zero. Each engine with a `style` prop accepts React CSS properties for sizing and placement. SVG coordinates and stroke widths use the engine's viewBox units. For named styles and safe margins, use [animationStyles.ts](../src/theme/animationStyles.ts), [theme.ts](../src/theme/theme.ts) and [Stage.tsx](../src/components/Stage.tsx).

### SVG stroke drawing

[src/engines/StrokeDrawing.tsx](../src/engines/StrokeDrawing.tsx) progressively draws open or closed paths. It accepts `artwork` as `{ viewBox, paths }` or flat SVG markup. Typed paths take a required `d` plus optional `stroke`, `width` and `fill`. The markup importer reads `d`, `stroke`, unitless `stroke-width` and `fill` from direct path children.

- **Required** `artwork` and `duration`.
- **Defaults** `delay=0`, `mode="sequential"`, `preset="ink"`, `easing="linear"`, `variation=false` and `seed=1`. The other mode is `simultaneous`. Presets are `ink`, `pencil`, `chalk` and `gold`. Easing can be `linear`, `outCubic`, `inOutCubic` or a function.
- **Optional controls** `stroke` and `strokeWidth` override path and preset values. `fillDuration` starts a fill after drawing, using the path's explicit `fill`. `tipColor` adds a moving dot. `background` sets the SVG background.
- **Reuse** Draw a route, underline a title, or reveal a line study. Try `preset="chalk"` on dark green, or `mode="simultaneous"` for multiple decorative contours.
- **Limits** Sequential mode allocates equal time per path. Flatten transforms and use one move command per path for markup. Importing nested groups, text, CSS styles, filters, gradients or masks is outside the importer contract. The scene supplies any pen order.

```tsx
import { StrokeDrawing } from "./engines/StrokeDrawing";

export function Example() {
  return <StrokeDrawing artwork={{ viewBox: "0 0 240 120", paths: [{ d: "M20 85Q84 10 210 50" }] }}
    duration={1.4} preset="ink" />;
}
```

Studio **StrokeDrawingPreview** · `npm run render -- StrokeDrawingPreview renders/stroke-drawing.mp4`

### Handwriting and kinetic typography

[src/engines/KineticTypography.tsx](../src/engines/KineticTypography.tsx) reveals whole words or lines, with optional keyword emphasis and a separately animated final question mark. Input is a plain string, with newline breaks. Use [SVG stroke drawing](#svg-stroke-drawing) for traced pen paths and the [Pillayar Suzhi mark](../src/episodes/001-pillayar-suzhi/artwork/PillayarSuzhiMark.tsx) for that episode's filled handwriting silhouette.

- **Required** `text` and `lang` (`ta` or `en`).
- **Defaults** `font="sans"`, `reveal="word"`, `delay=0`, `duration=0.45` per reveal, `stagger=0.2`, `slide=25` CSS pixels, `emphasis=1.1` initial scale for keywords, `keywords=[]`, `highlight="#A34F35"`, underline off and `questionMark=false`. `font="serif"` selects the bundled serif face for Tamil. English uses Arial. Base text size is 64 px with line-height 1.5, overridable via `style`.
- **Reuse** Swap `text` to change greetings or quotes. For a question, try `keywords={["ஏன்"]}`, `underline`, and `questionMark` with the trailing `?` in the string.
- **Limits** Word mode works on whitespace-delimited runs. The browser shapes Tamil. Reveals operate on displayed text runs, while writing individual glyph strokes requires authored paths.

```tsx
import { KineticTypography } from "./engines/KineticTypography";

export function Example() {
  return <KineticTypography lang="ta" text="நல்ல தொடக்கம்" font="serif" reveal="line"
    duration={0.65} style={{ fontSize: 52 }} />;
}
```

Studio **TypographyPreview** · `npm run render -- TypographyPreview renders/kinetic-typography.mp4`

### Concept diagrams

[src/engines/ConceptDiagram.tsx](../src/engines/ConceptDiagram.tsx) renders data-driven SVG cards, straight links, groups and unboxed labels. Labels and cards accept Tamil or English.

- **Required** `viewBox` and `nodes`, which can be empty for a label-only layout. Each node needs `id`, center `x` and `y`, and `text`. Optional fields are `lang`, `width=170`, `height=88`, `size=32`, `at` (array index × stagger by default) and `highlight` (off by default).
- **Defaults** `links=[]`, `groups=[]`, `labels=[]`, `stagger=0.22` and `duration=0.45`. Links use node IDs `from` and `to`, optional `arrow`, and `at` defaulting to the later linked node's reveal. Groups take `id`, top-left `x` and `y`, `width`, `height`, optional `label`, `lang`, and `at=0`. Independent labels use `id`, `x`, `y`, `text`, optional `lang`, `size=24`, and `at=0`.
- **Palette** `colors` partially overrides `text="#142D39"`, `fill="#FFF"`, `line="#597D89"`, `accent="#116A70"` and `group="#DCEBEE"`.
- **Reuse** Build a word breakdown or compare two explanations. Adjust node coordinates and `highlight` to guide attention. S06 uses unboxed labels and adds its emphasis ring in the scene.
- **Limits** Layout is authored by coordinate. Links are straight, use rectangular node edges and skip missing or coincident nodes. Plan line breaks as separate labels.

```tsx
import { ConceptDiagram } from "./engines/ConceptDiagram";

export function Example() {
  return <ConceptDiagram viewBox="0 0 560 180" nodes={[
    { id: "start", x: 140, y: 90, text: "தொடக்கம்", lang: "ta" },
    { id: "grow", x: 420, y: 90, text: "வளர்ச்சி", lang: "ta", highlight: true },
  ]} links={[{ from: "start", to: "grow", arrow: true }]} colors={{ accent: "#7D4A2D" }} />;
}
```

Studio **ConceptDiagramPreview** · `npm run render -- ConceptDiagramPreview renders/concept-diagram.mp4`

### Layered illustrations

[src/engines/LayeredIllustration.tsx](../src/engines/LayeredIllustration.tsx) sorts layered SVG JSX and animates transforms, reveals and camera parallax.

- **Required** SVG canvas `width` and `height`, and `layers` with an `id` and SVG-compatible React `content` per layer.
- **Layer defaults** `plane="middle"`, `origin` at canvas center, and `parallax` of 0.55, 1 or 1.25 for background, middle or foreground. Without `motion`, the layer stays at its initial transform. Optional `reveal` requires `duration`. It defaults to `at=0`, `fromOpacity=0`, `toOpacity=1`, and can clip in the `up`, `down`, `left` or `right` direction.
- **Motion** Layer `motion` and optional `camera` accept required `duration`, optional `from` and `to` transforms, `at=0` and `easing="inOutCubic"`. Each transform has optional `x`, `y`, `rotation` in degrees (all default to 0), and uniform `scale` (defaults to 1). Without `camera`, the camera stays fixed.
- **Reuse** Arrange skies, furniture and foreground props in separate planes. Try a slow zoom from `scale: 1` to `1.08`, or use a layer `reveal` to introduce a paper-cut leaf.
- **Limits** Depth changes camera pan. Camera zoom and rotation apply uniformly. Directional masks are rectangles. Give artwork bleed when it moves beyond the canvas edge.

```tsx
import { LayeredIllustration } from "./engines/LayeredIllustration";

export function Example() {
  return <LayeredIllustration width={480} height={270} layers={[
    { id: "wall", plane: "background", content: <rect width={480} height={270} fill="#e3c59b" /> },
    { id: "sun", plane: "foreground", content: <circle cx={310} cy={105} r={40} fill="#f8df92" />,
      reveal: { duration: 0.7 } },
  ]} camera={{ to: { x: 12, scale: 1.04 }, duration: 2 }} />;
}
```

Studio **LayeredIllustrationPreview** · `npm run render -- LayeredIllustrationPreview renders/layered-illustration.mp4`

### Ambient effects

[src/engines/AmbientEffects.tsx](../src/engines/AmbientEffects.tsx) draws deterministic SVG emitters in five styles. `steam` curls three strands, `flame` flickers a filled flame, `glow` pulses a radial gradient, `particles` drifts specks, and `drift` moves an elliptical glow.

- **Required** `viewBox` and an `effects` array. Each emitter takes `kind`, `x`, `y`, `color` and `duration`.
- **Defaults per emitter** `delay=0`, `intensity=1` (clamped to 0–1), `size=80`, and `seed=1`. Intensity has a built-in fade envelope. Use distinct seeds for independent motion.
- **Reuse** Add steam to a cup, warm a lamp, or make gold dust subtle with a low particle intensity. Change `color` and `size` to match the local art.
- **Limits** Particle emitters use 14 dots each. Emission geometry and motion are built in. Use matching viewBoxes when registering an effect over artwork.

```tsx
import { AmbientEffects } from "./engines/AmbientEffects";

export function Example() {
  return <AmbientEffects viewBox="0 0 480 270" effects={[
    { kind: "steam", x: 340, y: 175, color: "#fff4ce", duration: 3, size: 95, intensity: 0.65, seed: 7 },
  ]} />;
}
```

Studio **AmbientEffectsPreview** · `npm run render -- AmbientEffectsPreview renders/ambient-effects.mp4`

### Shape animations

[src/engines/ShapeAnimation.tsx](../src/engines/ShapeAnimation.tsx) draws or expands typed SVG shapes. Use `circle` with `cx/cy/r`, `line` with `x1/y1/x2/y2`, or `path` with an SVG `d`. Each shape needs a stable `id`.

- **Required** `viewBox` and `shapes`.
- **Defaults** `stagger=0.45`, `duration=0.75`, `stroke="#38251D"` and `highlight="#A34F35"`.
- **Per shape** `motion="draw"` by default or `"expand"`, `at` defaults to index × stagger, `duration` and `stroke` inherit, `width=5`, and `fill="none"`. `origin` for expansion defaults to the center for circles or `[0, 0]` otherwise. `highlightAt` switches color and increases width by 35% at the cue. Easing is built in.
- **Reuse** Trace roots, build a simple diagram in stages, or reveal a circular emphasis. Use `motion="expand"` and a custom `origin` for an expanding outline.
- **Limits** Draw mode introduces fill at the end. Expansion uses scale and opacity. The S08–S10 trace uses its own filled outline masks to preserve the reference geometry.

```tsx
import { ShapeAnimation } from "./engines/ShapeAnimation";

export function Example() {
  return <ShapeAnimation viewBox="0 0 480 270" shapes={[
    { id: "ring", kind: "circle", cx: 150, cy: 135, r: 45, motion: "expand" },
    { id: "branch", kind: "path", d: "M210 150Q275 94 410 113", highlightAt: 1.3 },
  ]} />;
}
```

Studio **ShapeAnimationPreview** · `npm run render -- ShapeAnimationPreview renders/shape-animation.mp4`

### Paper animations

[src/engines/PaperAnimation.tsx](../src/engines/PaperAnimation.tsx) wraps React children in an animated paper surface. Effects are the lateral `notebook`, perspective `pageTurn`, and vertical `scroll`.

- **Required** `children` and `duration`.
- **Defaults** `delay=0`, `preset="clean"`, `effect="notebook"`, `texture=true`. `colors` can override `surface`, `ink`, `edge` and `ruling`. Each defaults to its selected palette in the [source](../src/engines/PaperAnimation.tsx). The other presets are `parchment` and `sketchbook`. The sketchbook has visible ruling.
- **Reuse** Set `preset="sketchbook"` for a handwritten quote, `effect="pageTurn"` for a chapter change, or `effect="scroll"` for a vertical opening.
- **Limits** Give the wrapper and children a sized layout. The perspective turn rotates one flat surface. Grain and ruling are CSS backgrounds and are disabled together with `texture={false}`.

```tsx
import { PaperAnimation } from "./engines/PaperAnimation";
import { tamilFonts } from "./theme/tamilFonts";

export function Example() {
  return <PaperAnimation preset="parchment" effect="pageTurn" duration={0.8}
    colors={{ surface: "#f5dfb8" }} style={{ width: 640, height: 340 }}>
    <p lang="ta" style={{ padding: 48, fontSize: 42, fontFamily: tamilFonts.serif }}>இன்னொரு விளக்கம்</p>
  </PaperAnimation>;
}
```

Studio **PaperAnimationPreview** · `npm run render -- PaperAnimationPreview renders/paper-animation.mp4`

### Scene transitions

[src/engines/Transition.tsx](../src/engines/Transition.tsx) composites two full-size React nodes. It implements `crossfade`, `wipe`, `paper`, `ink`, `scale` and `slide`.

- **Required** `from`, `to`, `duration` and `effect`. As in the main episode, pass `from={null}` when the outgoing scene already sits underneath.
- **Defaults** `delay=0`, `direction="right"` (also `left`, `up`, `down`), `easing="inOutCubic"`, `paperColor="#D5AB78"`, `seed=1`, and `inkRoughness=34`. `crossfade` ignores direction. `seed` and `inkRoughness` control the irregular ink edge.
- **Reuse** Crossfade between scenes with related framing, use `paper` between notebook sections, or set `inkRoughness={8}` for a subtle ink edge.
- **Limits** The caller owns the sequence overlap, child local frames, and audio. Use opaque scene backgrounds for the layered visual effects. The endpoint needs a frame within the overlap.

```tsx
import { AbsoluteFill } from "remotion";
import { Transition } from "./engines/Transition";

export function Example() {
  return <Transition effect="ink" duration={0.65} inkRoughness={8}
    from={<AbsoluteFill style={{ background: "#f3ddaf" }} />}
    to={<AbsoluteFill style={{ background: "#422c26" }} />} />;
}
```

Studio **TransitionPreview** · `npm run render -- TransitionPreview renders/transition.mp4`

## Choose assets for a new episode

| Need | Reuse | Episode-owned inputs |
| --- | --- | --- |
| Layout and typography | [Stage](../src/components/Stage.tsx), [theme presets](../src/theme/theme.ts), [Tamil fonts](../src/theme/tamilFonts.ts), `KineticTypography` | Palette, language-marked copy, framing and type scale. The brown-and-gold Pillayar Suzhi expansion treatment stays in its episode. |
| Animated illustration | `StrokeDrawing`, `LayeredIllustration`, `ShapeAnimation`, `PaperAnimation`, `AmbientEffects` and the shared SVGs in [src/illustrations/](../src/illustrations/) | Authored or approved artwork, paths and cues. The S04 portrait, S05 reference and S02/S08–S10 mark trace are Pillayar Suzhi dependencies. |
| Concept sequence and handoffs | `ConceptDiagram` and `Transition` | Text, scene order, overlap and reveal timing. Use the new episode's approved narration cues. |
| Channel identity | [Branding](../src/components/Branding.tsx) and the supplied [marks and clips](../public/branding/) | Which assets appear, cue timing and safe placement. Use the approved channel identity consistently. |
| Long-form production branding | [BrandedEpisode](../src/components/BrandedEpisode.tsx) and [shared branding timing](../src/utils/production-branding.ts) | Supply `contentFrames`, the episode as `children`, and a silent `closingPicture`. Registers both official clips on the production timeline with their embedded audio. |

Start with the shared components and confirm the relevant prop examples against source. Treat Pillayar Suzhi compositions as production references. Use a separate episode folder and composition ID for a new cut.

## Start a new episode

Use the scaffold initializer for a new episode folder with a validated, collision-checked composition ID.

```powershell
npm run scaffold:episode -- 002-generations "Generations"
npm run scaffold:episode -- 002-generations "Generations" --register
```

The command creates `src/episodes/002-generations/` (reviewer config, storyboard, timing, `EPISODE.md` and a placeholder scene) and `public/episodes/002-generations/`. The registered preview composition is `Generations-S01`, an independently adjustable 1920 × 1080, 30 FPS placeholder that reuses `Stage` and the shared `parchment` preset.

```powershell
npm run render -- Generations-S01 renders/002-generations/Generations-S01-540p.mp4 --scale=0.5
```

The scaffold refuses existing episode IDs, reused episode numbers and composition prefixes already registered under `src/`. Pass `--composition-prefix <Prefix>` to override the title-derived prefix. The [production playbook](PRODUCTION_PLAYBOOK.md#1-episode-intake) records the full intake workflow and the `--register` boundary.

## Pillayar Suzhi scene catalog

The [scene registry](../src/episodes/001-pillayar-suzhi/previews.tsx) maps the original preview IDs to components. Each individual preview is unbranded and accepts a `seconds` input. The [narrated cut](../src/episodes/001-pillayar-suzhi/NarratedCut.tsx) adds the approved expansions and uses [visual timing](../src/episodes/001-pillayar-suzhi/visual-timing.ts) for picture overlaps and phrase cues. The render commands below identify the independent scene previews by their exact Studio IDs.

### S01 · Welcome over coffee

- **Implementation and art** `Welcome` in [scenes.tsx](../src/episodes/001-pillayar-suzhi/scenes.tsx). [Coffee.tsx](../src/episodes/001-pillayar-suzhi/artwork/Coffee.tsx) supplies the room and table. [FilterCoffeeSet.tsx](../src/illustrations/FilterCoffeeSet.tsx) supplies the brass tumbler, davara and steam.
- **Visual and engines** `LayeredIllustration` pans the morning room and the new coffee set. The cup uses tapered brass profiles, reflected light, froth and frame-driven SVG vapor. `KineticTypography` introduces the greeting and thanks.
- **Transitions and reuse** In the narrated cut, S01 begins on a cut after the intro and exits via paper to S02. Adjust the [coffee set options](#reusable-filter-coffee-artwork) or replace the Tamil greeting for another opener. For a preparation shot, author the pouring motion around the reusable cup.
- **Studio/render** `npm run render -- PillayarSuzhi-S01 renders/S01.mp4`

### S02 · Notebook and handwriting

- **Implementation and art** `Notebook` in [scenes.tsx](../src/episodes/001-pillayar-suzhi/scenes.tsx), [Paper.tsx](../src/episodes/001-pillayar-suzhi/artwork/Paper.tsx) for the pen and grain, and [PillayarSuzhiMark.tsx](../src/episodes/001-pillayar-suzhi/artwork/PillayarSuzhiMark.tsx) for the SVG trace of [pillayar-suzhi-reference.jpg](../public/episodes/001-pillayar-suzhi/pillayar-suzhi-reference.jpg).
- **Visual and engines** `PaperAnimation` opens a ruled page. `StrokeDrawing` draws the title underline. Section masks write the mark below the Tamil title in the accepted artistic order.
- **Transitions and reuse** Enter via paper, exit via crossfade. Change page `colors`, the title, the scene's `pen` cues or the trace's `ink`. For another topic, use the notebook with new authored paths.
- **Studio/render** `npm run render -- PillayarSuzhi-S02 renders/S02.mp4`

### S03 · The two questions

- **Implementation and art** `Questions` in [scenes.tsx](../src/episodes/001-pillayar-suzhi/scenes.tsx), including the SVG guide arcs and `questionInk` path. There is no raster reference.
- **Visual and engines** `KineticTypography` reveals and emphasizes Tamil questions and their question marks. `StrokeDrawing` adds a warm ink underline.
- **Transitions and reuse** Enter via crossfade, exit via ink. Change `text`, `keywords`, `highlight`, stagger or the underline path for a topic hook.
- **Studio/render** `npm run render -- PillayarSuzhi-S03 renders/S03.mp4`

### S04 · Royal Golden Ganesha

- **Implementation and art** [RoyalGoldenBlessings.tsx](../src/episodes/001-pillayar-suzhi/RoyalGoldenBlessings.tsx) and SVG masks in [RoyalGoldenGanesha.tsx](../src/episodes/001-pillayar-suzhi/artwork/RoyalGoldenGanesha.tsx), registered over the supplied [ganesha-golden.jpg](../public/episodes/001-pillayar-suzhi/ganesha-golden.jpg).
- **Visual and engines** The scene starts dim, lights the outer rim and face, sweeps across ornaments and shows the full image with a gentle push-in. `AmbientEffects` adds glow and particles. `KineticTypography` introduces the Tamil caption.
- **Transitions and reuse** Enter via ink, exit via crossfade. The scene defines fractional cues, light positions, strengths and zoom. To light another image, align new masks to that artwork and adapt the compositing and cue pattern.
- **Studio/render** `npm run render -- PillayarSuzhi-S04 renders/kwk04/PillayarSuzhi-S04-royal-golden-1080p.mp4`

### S05 · Ganesha and Om

- **Implementation and art** `Resemblance` in [scenes.tsx](../src/episodes/001-pillayar-suzhi/scenes.tsx). [Ganesha.tsx](../src/episodes/001-pillayar-suzhi/artwork/Ganesha.tsx) contains the authored SVG face line study. The [revised reference PNG](../public/episodes/001-pillayar-suzhi/ganesha-om-reference.png) guides the trunk direction and comparison curves. Om is the bundled font's Tamil `ௐ` glyph (U+0BD0).
- **Visual and engines** `StrokeDrawing` reveals the face with its trunk curling toward the viewer's left. Animated SVG guides echo the curves of the face and Om. Captions use the local Tamil fonts.
- **Transitions and reuse** Crossfade in and out. Adapt the path drawing, caption and guide placements to compare two forms. The episode frames the resemblance as the speaker's observation.
- **Studio/render** `npm run render -- PillayarSuzhi-S05 renders/S05.mp4` or `npm exec -- remotion still src/index.ts PillayarSuzhi-S05 renders/kwk04/PillayarSuzhi-S05-left-trunk-1080p.png --frame=94`

### S06 · A-U-M diagram

- **Implementation and art** `Aum` in [scenes.tsx](../src/episodes/001-pillayar-suzhi/scenes.tsx). The tracks and ring are inline SVG.
- **Visual and engines** `ConceptDiagram` reveals three Tamil sound labels and plus signs. The scene animates a separate ring around the middle sound and fades in the Om caption.
- **Transitions and reuse** Enter via crossfade, exit via paper. Change the `labels` array, colors, SVG ring and emphasis cue to explain a sequence or combination of ideas.
- **Studio/render** `npm run render -- PillayarSuzhi-S06 renders/S06.mp4`

### S07 · Another interpretation

- **Implementation and art** `PageTurn` in [scenes.tsx](../src/episodes/001-pillayar-suzhi/scenes.tsx), with inline SVG corner rules and ornament. The stock paper surface and grain are programmatic.
- **Visual and engines** `PaperAnimation` turns a parchment page while the Tamil heading fades in.
- **Transitions and reuse** Enter via paper, exit via crossfade. Change page `colors`, turn duration, border and caption to introduce a new chapter.
- **Studio/render** `npm run render -- PillayarSuzhi-S07 renders/S07.mp4`

### S08 · The circle

- **Implementation and art** `Forms` with `step={0}` in [scenes.tsx](../src/episodes/001-pillayar-suzhi/scenes.tsx). It uses the shared [PillayarSuzhiMark.tsx](../src/episodes/001-pillayar-suzhi/artwork/PillayarSuzhiMark.tsx) trace of [pillayar-suzhi-reference.jpg](../public/episodes/001-pillayar-suzhi/pillayar-suzhi-reference.jpg).
- **Visual and engines** The loop's mask closes on the shared drafting field. `KineticTypography` captions the narrator's interpretation of the circle without beginning or end.
- **Transitions and reuse** Crossfade in and out, with the same symbol placement into S09. Recolor the active portion via `emphasis` or apply the common-viewBox technique to another staged diagram.
- **Studio/render** `npm run render -- PillayarSuzhi-S08 renders/S08.mp4`

### S09 · The expanding curve

- **Implementation and art** `Forms` with `step={1}` in [scenes.tsx](../src/episodes/001-pillayar-suzhi/scenes.tsx) and the [shared mark](../src/episodes/001-pillayar-suzhi/artwork/PillayarSuzhiMark.tsx) traced from [pillayar-suzhi-reference.jpg](../public/episodes/001-pillayar-suzhi/pillayar-suzhi-reference.jpg).
- **Visual and engines** The loop holds while the outer curve grows into its lower bend. The SVG silhouette retains the same coordinates. `KineticTypography` describes the action expanding through divine grace.
- **Transitions and reuse** Crossfade from S08 to S09 and on to S10. Use the same layout, change the active mask, color and caption, and retain the earlier portion for continuity in another explanation.
- **Studio/render** `npm run render -- PillayarSuzhi-S09 renders/S09.mp4`

### S10 · The straight extension and completed mark

- **Implementation and art** `Forms` with `step={2}` in [scenes.tsx](../src/episodes/001-pillayar-suzhi/scenes.tsx) and the [shared mark](../src/episodes/001-pillayar-suzhi/artwork/PillayarSuzhiMark.tsx) traced from [pillayar-suzhi-reference.jpg](../public/episodes/001-pillayar-suzhi/pillayar-suzhi-reference.jpg).
- **Visual and engines** The connected horizontal extension draws out. The two lower bars then complete the silhouette. `KineticTypography` captions uninterrupted continuation and the scene recaps the three concepts. The bars carry no separate interpretation in the script.
- **Transitions and reuse** Crossfade in and out. Tune extension, bar and recap cues in `Forms`. Future multi-part art can update an SVG mask and then recap while keeping the completed form on screen.
- **Studio/render** `npm run render -- PillayarSuzhi-S10 renders/S10.mp4`

### S11 · From seed to plant

- **Implementation and art** `Effort` in [scenes.tsx](../src/episodes/001-pillayar-suzhi/scenes.tsx), and [Growth.tsx](../src/episodes/001-pillayar-suzhi/artwork/Growth.tsx) for the programmatic landscape, seed, roots, stem and leaves.
- **Visual and engines** `ShapeAnimation` traces roots and stem, `LayeredIllustration` reveals and scales the leaves, `AmbientEffects` lights the scene, and `KineticTypography` presents the message about continuing effort.
- **Transitions and reuse** Crossfade in and out. `Growth` takes `seconds` for ambient duration and `beat` for root, stem and leaf cues. Adjust the path and leaf data in a new illustration variant for other growth stories.
- **Studio/render** `npm run render -- PillayarSuzhi-S11 renders/S11.mp4`

### S12 · Farewell and engagement

- **Implementation and art** `Closing` and `Engagement` in [scenes.tsx](../src/episodes/001-pillayar-suzhi/scenes.tsx), the evening room and table in [Coffee.tsx](../src/episodes/001-pillayar-suzhi/artwork/Coffee.tsx), the brass cup and davara in [FilterCoffeeSet.tsx](../src/illustrations/FilterCoffeeSet.tsx), and inline Like and Subscribe icons.
- **Visual and engines** `LayeredIllustration` moves the evening setting and the coffee set. The set sits on the right with softened highlights and slower steam. `KineticTypography` reveals farewell text. Frame-driven opacity and translation bring in the engagement icons and labels.
- **Transitions and reuse** Enter via crossfade, exit via crossfade to the optional branding outro. Change the farewell, call-to-action labels and their entrance cues for a future episode. Adjust the set's scale, placement and lighting independently of the text.
- **Studio/render** `npm run render -- PillayarSuzhi-S12 renders/S12.mp4`

## Generations scene catalog

Episode 02 (`002-generations`) uses the shared `cinematic` theme at 1920 × 1080, with the supplied [narration.mp3](../public/episodes/002-generations/narration.mp3) at source speed and zero offset. [Scene cues](../src/episodes/002-generations/audio-sync/cue-scenes.json) own frame rate and approved scene boundaries. [Visual cues](../src/episodes/002-generations/audio-sync/visual-cues.json) anchor the picture beats.

### S01 · Time Machine opening

- **Implementation** [S01Opening.tsx](../src/episodes/002-generations/scenes/S01Opening.tsx) composes eight overlapping beat `Sequence`s inside one full-bleed `<svg>` and mounts the narration with `<Audio>`. A local `Beat` wrapper fades each overlay in and out inside its own window for the crossfades.
- **Structural contract** Every visual layer is SVG, so each `Sequence` sets `layout="none"`. Otherwise Remotion wraps the children in an `AbsoluteFill` `<div>`, which invalidates the SVG subtree and leaves only the stage background.
- **Beats** Workshop and hero reveal, the Pillayar Suzhi callback, mechanical activation over the control-panel plate, letter-writing nostalgia, the WhatsApp blue-tick exchange, the bilingual generations title, the technology/tradition/culture montage, and a departure vortex with a reverse clock and a year selector landing on 1928.
- **Components and art** [components/](../src/episodes/002-generations/components/) holds the beat components. Raster plates come from the [time-machine artwork](../public/episodes/002-generations/artwork/time-machine/): `gen-tm-02-workshop.png` (opaque workshop), `gen-tm-03-hero.png` (RGBA hero cutout) and `gen-tm-04-control-panel.png` (opaque panel). The callback reuses the EP01 [pillayar-suzhi-reference.jpg](../public/episodes/001-pillayar-suzhi/pillayar-suzhi-reference.jpg). Load raster paths with `staticFile()`.
- **Studio/render** `npm run render -- Generations-S01 renders/002-generations/Generations-S01-preview.mp4`

### S02–S04 · Analog generations

| Studio ID | Scene source and visuals |
| --- | --- |
| `Generations-S02` | [S02SilentGeneration.tsx](../src/episodes/002-generations/scenes/S02SilentGeneration.tsx) combines Tamil village, trade and courtyard plates with isolated farmer, potter, tool and elder layers, then uses editable newspaper and letter artwork with a period radio. |
| `Generations-S03` | [S03BabyBoomers.tsx](../src/episodes/002-generations/scenes/S03BabyBoomers.tsx) stages town and family plates, three animated career cards, an editable telegram, a period radio and a CRT screen over the family television plate. |
| `Generations-S04` | [S04GenerationX.tsx](../src/episodes/002-generations/scenes/S04GenerationX.tsx) stages the living room and editable CRT, preserves the original VCR-to-mobile technology pan, and uses campus, office and workshop artwork with animated milestone cards. |

- [SceneCanvas](../src/episodes/002-generations/components/SceneCanvas.tsx) hosts the full-bleed SVG and trims narration to each isolated scene's source frame interval. The integration cut switches off scene-local audio via `withAudio`.
- [GenerationTitle](../src/episodes/002-generations/components/GenerationTitle.tsx) supplies title and badge layouts. The title's optional `yearPlate` controls the year card background and defaults to `accentDeep`. [PeriodFigure](../src/episodes/002-generations/components/PeriodFigure.tsx) supplies posed faceless SVG figures. [TimeMachineTransition](../src/episodes/002-generations/components/TimeMachineTransition.tsx) reuses the portal and year selector for short cohort handoffs.
- [AnalogArtwork.tsx](../src/episodes/002-generations/components/AnalogArtwork.tsx) supplies the episode’s `ArtworkShot`, `ArtworkBox` and `PlateScreen`. Select `village`, `town` or `home` grades. `ArtworkShot` takes a registered `assetId`, `camera` options from `SceneCanvas` (`seconds`, `focusX`, `focusY`, `zoomFrom`, `zoomTo`, `easing`), a `fallback` and optional SVG overlays that follow the camera. Marked plates retain their full bounds. `ArtworkBox` fits fixed SVG coordinates and supports a fallback for an absent image. `PlateScreen` clips editable SVG overlays to the specified screen polygon.
- [Analog cue starts](../src/episodes/002-generations/audio-sync/analog-cues.ts) convert the refined editorial picture cues to local frames. The [storyboard](../src/episodes/002-generations/STORYBOARD.md#remotion-review) lists the focused analog render commands.

### S05–S10 · Digital Era and conclusion

| Studio ID | Scene source and visuals |
| --- | --- |
| `Generations-S05` | [S05Millennials.tsx](../src/episodes/002-generations/scenes/S05Millennials.tsx) stages period home, rooftop and startup plates with editable CRT, dial-up, keypad handset and satellite television. |
| `Generations-S06` | [S06GenerationZ.tsx](../src/episodes/002-generations/scenes/S06GenerationZ.tsx) combines lifestyle, study and office plates with editable phone, social, study, banking, UPI and overseas work graphics. |
| `Generations-S07` | [S07GenerationAlpha.tsx](../src/episodes/002-generations/scenes/S07GenerationAlpha.tsx) uses home and lab plates with touch learning, streaming, AI, an isolated VR headset and a controllable robotic arm. |
| `Generations-S08` | [S08ReturnToPresent.tsx](../src/episodes/002-generations/scenes/S08ReturnToPresent.tsx) returns through the workshop portal and console, then holds on the Beta family with editable cohort dates and future question. |
| `Generations-S09` | [S09Reflection.tsx](../src/episodes/002-generations/scenes/S09Reflection.tsx) keeps the courtyard family in view over notebook, tablet, choice, kolam and habit motifs. |
| `Generations-S10` | [S10Closing.tsx](../src/episodes/002-generations/scenes/S10Closing.tsx) returns to the workshop for the Tamil prompts, engagement graphics, teaser and optional official circular mark over the farewell. |
| `Generations-Content` | S01–S10 at their original source offsets with one continuous narration track and the approved farewell hold. [Canonical content timing](../src/episodes/002-generations/timing.ts) |
| `Generations-Episode` | Branded production cut with the same content and both official clips. [Composition](../src/episodes/002-generations/Episode.tsx) · [Shared branding timing](../src/utils/production-branding.ts) |

The [KWK-02F.1 production workflow](../src/episodes/002-generations/KWK-02F-FINAL-PRODUCTION-REPORT.md#production-workflow) records the branded render command and join checks.

- [DigitalScene](../src/episodes/002-generations/components/DigitalScene.tsx) stages contained original plates and named cue sequences. The foreground graphics move independently of the plates. A registered plate that fails to load falls back to vector scenery. [Digital cue windows](../src/episodes/002-generations/audio-sync/digital-cues.ts) derive scene-local frames and primary artwork from the cue and mapping files.
- [DigitalDevices](../src/episodes/002-generations/components/DigitalDevices.tsx) provides SVG CRT, handset, phone, tablet, laptop and TV shells that accept editable SVG screen contents. Screen tiles and tap rings are also reusable inside the episode. The return reuses the opening's workshop, control panel, portal and year selector.
- [Artwork registry](../src/episodes/002-generations/artwork/artwork-registry.json) records source, usage, marks and limitations for all 46 master-pack originals under [Episode 02 public artwork](../public/episodes/002-generations/artwork/README.md). The 12 Digital Era plates are used with their original bounds. The [cue-to-asset map](../src/episodes/002-generations/audio-sync/cue-artwork-map.json) records the actual picture, raster assets and repository dependencies per cue.
- The S05–S10 previews accept `withAudio: false` and a `theme` object with optional `background`, `surface`, `accent` and `foreground` colors. The full cut takes those same theme overrides keyed by scene ID. S10 and the full cut accept `showClosingMark: false`. For example, use `{"theme":{"S10":{"accent":"#91e6e1"}},"showClosingMark":false}` in the full cut's Studio inputs. [Diagnostic still command](../src/episodes/002-generations/STORYBOARD.md#remotion-review)

## Reusable filter coffee artwork

[src/illustrations/FilterCoffeeSet.tsx](../src/illustrations/FilterCoffeeSet.tsx) exports `FilterCoffeeSet`, `FilterCoffeeSetProps` and `FilterCoffeePalette`. The component is a native SVG group. Mount it inside an SVG or as SVG content in `LayeredIllustration`. The position anchors the underside of the davara. Leave vertical space above the tumbler for steam and horizontal space for the soft tabletop shadow. At scale 1 the davara is about 300 SVG units wide.

| Property | Default | How to use it |
| --- | --- | --- |
| `material` | `"polishedBrass"` | Use `"agedBrass"` for muted golden tones or `"copper"` for a warmer reddish finish. |
| `palette` | Material palette | Supply any subset of `darkMetal`, `midMetal`, `gold`, `lightMetal`, `specular`, `coffee`, `crema`, `foam`, `steam` and `shadow`. |
| `coffeeLevel`, `froth` | `0.83`, `0.5` | Values from 0 to 1. A level of 0 leaves the tumbler empty and suppresses steam. Froth controls the foam ribbons and bubble density. |
| `steamIntensity`, `steamOpacity`, `steamSpeed` | `0.75`, `0.66`, `1` | Intensity controls visible strands. Opacity controls their transparency. Speed is a nonnegative multiplier for their frame-driven motion. |
| `highlightIntensity`, `shadowIntensity` | `0.78`, `0.76` | Values from 0 to 1. Tune the specular accents and the contact shadows for the scene lighting. |
| `position`, `scale` | `[0, 0]`, `1` | Set the anchor in parent SVG units and apply uniform scaling to the artwork, steam and shadow. |
| `duration` | `4` seconds | Sets the steam lifetime and caps the reveal duration. The coffee set holds after its reveal. |
| `reveal`, `revealDuration` | `"none"`, `0.65` seconds | Use `"fade"` for opacity only or `"settle"` for a fade and slight downward motion. Timing starts at the local frame zero. |

```tsx
import { FilterCoffeeSet } from "./illustrations/FilterCoffeeSet";

export function Example() {
  return <svg viewBox="0 0 960 540" width="100%" height="100%">
    <FilterCoffeeSet position={[620, 425]} />
  </svg>;
}
```

For a long, quiet entrance on muted brass, pass these props inside the same SVG.

```tsx
import { FilterCoffeeSet } from "./illustrations/FilterCoffeeSet";

export function Example() {
  return <svg viewBox="0 0 960 540" width="100%" height="100%">
    <FilterCoffeeSet position={[620, 425]} material="agedBrass" palette={{ steam: "#fff5de" }}
      coffeeLevel={0.7} froth={0.35} highlightIntensity={0.6} steamIntensity={0.5}
      steamOpacity={0.48} steamSpeed={0.7} duration={6} reveal="settle" revealDuration={0.9} />
  </svg>;
}
```

In Studio choose **PillayarSuzhi-S01** for the morning table or **PillayarSuzhi-S12** for the evening sign-off. For a future episode, add the group to your own scene's SVG and adjust its position and scale for the composition's safe area. Leave the surrounding layout and narration to the scene.

```sh
npm exec -- remotion still src/index.ts PillayarSuzhi-S01 renders/kwk04a/PillayarSuzhi-S01-filter-coffee-1080p.png --frame=90
npm exec -- remotion still src/index.ts PillayarSuzhi-S12 renders/kwk04a/PillayarSuzhi-S12-filter-coffee-1080p.png --frame=90
```

## Asset directory inventory and attribution

| Location | Contents and format | Reuse and attribution |
| --- | --- | --- |
| [public/branding/](../public/branding/) | `logo.png`, `logo-circular.png`, `watermark.png`, `intro.mp4`, `outro.mp4`. PNG branding and MP4 clips. | Shared channel branding supplied by the developer. [Branding.tsx](../src/components/Branding.tsx) handles optional images and video. The repository has no separate license record for the branding media or any embedded audio. |
| [public/fonts/](../public/fonts/) | `NotoSansTamil.ttf` and `NotoSerifTamil.ttf`, with `OFL-NotoSansTamil.txt` and `OFL-NotoSerifTamil.txt`. | Shared Tamil fonts. The [Sans notice](../public/fonts/OFL-NotoSansTamil.txt) and [Serif notice](../public/fonts/OFL-NotoSerifTamil.txt) credit The Noto Project Authors and specify SIL Open Font License 1.1. Load them via [tamilFonts.ts](../src/theme/tamilFonts.ts). |
| [public/episodes/001-pillayar-suzhi/](../public/episodes/001-pillayar-suzhi/) | [ganesha-golden.jpg](../public/episodes/001-pillayar-suzhi/ganesha-golden.jpg) is the S04 raster source. [pillayar-suzhi-reference.jpg](../public/episodes/001-pillayar-suzhi/pillayar-suzhi-reference.jpg) is the raster reference for the traced mark. [ganesha-om-reference.png](../public/episodes/001-pillayar-suzhi/ganesha-om-reference.png) is S05 visual guidance only. The [narration script PDF](../public/episodes/001-pillayar-suzhi/Koffee%20with%20Kamala%20-%20Pillaiyar%20Suzhi%20Script.pdf) is episode copy. | Episode-specific, developer-supplied. The repository records no creator credit or license grant for the reference images. The Pillayar Suzhi trace reproduces the reference geometry and inherits that attribution and publication-rights question. |
| [src/episodes/001-pillayar-suzhi/artwork/](../src/episodes/001-pillayar-suzhi/artwork/) | TSX-authored SVG. The Ganesha face is a line study, the Pillayar Suzhi mark is a trace, and `Coffee`, `Growth`, the pen and `PaperGrain` are programmatically authored illustrations. The royal artwork component overlays SVG masks on the JPEG. | Episode-owned implementations that can serve as templates. The Ganesha line study's contextual credit is recorded in the [storyboard](../src/episodes/001-pillayar-suzhi/STORYBOARD.md). Check the underlying reference rights before repurposing source-based artwork. |
| [public/episodes/002-generations/](../public/episodes/002-generations/) | `narration.mp3` and `artwork/time-machine/` with `gen-tm-02-workshop.png` (opaque 1672 × 941), `gen-tm-03-hero.png` (RGBA 1536 × 1024 hero cutout) and `gen-tm-04-control-panel.png` (opaque 1672 × 941), plus `manifest.json` and a references folder. | Episode-specific, developer-supplied. No creator credit or license record is stored; confirm rights before reuse. The [manifest](../public/episodes/002-generations/artwork/time-machine/manifest.json) records intended usage. |
| [Episode 02 master-pack artwork](../public/episodes/002-generations/artwork/master-packs/) | 46 original PNGs under `S02` through `S09`, including setting plates, isolated layers and technical references. | Episode-specific, developer-supplied. The [registry](../src/episodes/002-generations/artwork/artwork-registry.json) records reported provenance and the 18 visibly marked Gemini files. Production acceptance is pending. |
| [src/episodes/002-generations/components/](../src/episodes/002-generations/components/) | TSX/SVG beat components plus `CinematicBackdrop`, which pans and zooms a raster plate full bleed. | Episode-owned implementations. `CinematicBackdrop` is generic enough to promote to `src/components/` if another episode needs it. |
| [public/assets/illustrations/](../public/assets/illustrations/) and [src/illustrations/](../src/illustrations/) | The shared public illustration directory is empty except for its placeholder. [OrbitStudy.tsx](../src/illustrations/OrbitStudy.tsx) and [FilterCoffeeSet.tsx](../src/illustrations/FilterCoffeeSet.tsx) draw shared SVG illustrations in code. | Reusable. The current visual SVGs live in TSX paths and primitives. |
| [public/assets/textures/](../public/assets/textures/) | Empty except for its placeholder. Episode grain comes from [Paper.tsx](../src/episodes/001-pillayar-suzhi/artwork/Paper.tsx), with CSS paper textures in [PaperAnimation.tsx](../src/engines/PaperAnimation.tsx). | The directory is for future reusable texture files. |
| [public/assets/audio/](../public/assets/audio/) and the [episode media directory](../public/episodes/001-pillayar-suzhi/) | The shared audio directory contains its placeholder. The episode directory contains the supplied [narration MP3](../public/episodes/001-pillayar-suzhi/Pillayar%20Suzhi%20Voice.mp3). The intro and outro MP4s supply their own audio. | The original recording is the source for [KWK-05B transcription and timing review](../src/episodes/001-pillayar-suzhi/KWK-05B.md). See [episode audio setup](../src/episodes/001-pillayar-suzhi/EPISODE.md#narration-and-artwork-review) for the composition inputs. |
| [renders/](../renders/) | Git-ignored generated output. The local KWK-04 set under `renders/kwk04/` contains `PillayarSuzhi-S04-royal-golden-1080p.mp4`, `PillayarSuzhi-S04-royal-golden-midway-1080p.png`, `PillayarSuzhi-S04-royal-golden-complete-1080p.png` and `PillayarSuzhi-StrokeApproval-1080p.mp4`. | Review artifacts. They can be absent in a fresh checkout. Keep the working images and scenes in the source directories. |
| [src/components/](../src/components/) and [src/utils/](../src/utils/) | Shared stage, branding, frame timing, Tamil text helpers and video-format configuration. | Reusable in future episodes. |
| [src/engines/](../src/engines/) | Eight reusable frame-driven engines, including [Transition.tsx](../src/engines/Transition.tsx). | Engine-level controls are shared. The episode [selects the effects](../src/episodes/001-pillayar-suzhi/timing.ts) and [fits the overlaps to the approved pauses](../src/episodes/001-pillayar-suzhi/visual-timing.ts). |
| [src/theme/](../src/theme/) | Shared [theme presets](../src/theme/theme.ts), [animation palettes](../src/theme/animationStyles.ts) and font loader. | Shared defaults with per-scene overrides. |

Creative approval records the developer's acceptance of the visual treatment. Publication clearance for the supplied raster artwork and branding media is a separate check. When adding an asset, record its provider, creator, source and known license or clearance in the owning episode's documentation.

## Local narration cue review

Run `npm run review:narration` for the standalone [narration reviewer](../src/narration-review/main.tsx). The [episode input](../src/episodes/001-pillayar-suzhi/narration-review.json) links the original recording, transcript and original script cues. The [KWK-05B transcript](../src/episodes/001-pillayar-suzhi/KWK-05B-transcript.json) is the source for proposed speech intervals and review FPS. The reviewer uses the repository's Noto Sans Tamil font. The [playbook](PRODUCTION_PLAYBOOK.md#3-listening-approval-and-storyboard-timing) covers playback, edits, approval, JSON export and configuration for other episodes.

## Remotion Studio and local rendering

Run from the repository root. The [playbook](PRODUCTION_PLAYBOOK.md#local-setup) covers setup. The [render config](../remotion.config.ts) sets H.264, CRF 17, native scale, one worker and AAC when there is audio. Worked examples use historical paths. Use a fresh filename to preserve approved renders or retained evidence.

```sh
npm run studio
npm run compositions
npm run render -- StrokeDrawingPreview renders/stroke-drawing.mp4
npm run render -- PillayarSuzhi-S11 renders/S11.mp4
```

1. Open the local URL printed by Studio. Select a composition in the left sidebar and scrub the timeline to inspect animation.
2. Expand **PillayarSuzhi** for S01–S12 and the stroke approval preview. In the composition inputs, adjust `seconds` on individual scene previews. Select **PillayarSuzhiEpisode** for the full narrated cut and its branding inputs. The format previews take `preset` and an optional `theme` override.
3. Edit component props and cue data in source for engine previews and artwork. The previews use the shared engine APIs directly. The episode cut uses [visual-timing.ts](../src/episodes/001-pillayar-suzhi/visual-timing.ts) and the [approved cue export](../public/episodes/001-pillayar-suzhi/narration-cues.approved.json). See the [episode editing guide](../src/episodes/001-pillayar-suzhi/EPISODE.md).
4. Render an animation with the exact composition ID and an output path. The examples write into `renders/`. Add `--scale=0.5` for a smaller preview, or `--frames=0-59` to sample the first sixty frames of a sufficiently long composition.

These are all **48 registered compositions**. The main registry is [Root.tsx](../src/Root.tsx).

| Group | Registered composition IDs | Use |
| --- | --- | --- |
| Reusable engine previews | `StrokeDrawingPreview`, `TypographyPreview`, `ConceptDiagramPreview`, `LayeredIllustrationPreview`, `AmbientEffectsPreview`, `ShapeAnimationPreview`, `PaperAnimationPreview`, `TransitionPreview` | Individual engine demos. Edit [EnginePreviews.tsx](../src/compositions/EnginePreviews.tsx) or [EffectsPreviews.tsx](../src/compositions/EffectsPreviews.tsx) for sample data. |
| Episode scene previews | `PillayarSuzhi-S01`, `PillayarSuzhi-S02`, `PillayarSuzhi-S03`, `PillayarSuzhi-S04`, `PillayarSuzhi-S05`, `PillayarSuzhi-S06`, `PillayarSuzhi-S07`, `PillayarSuzhi-S08`, `PillayarSuzhi-S09`, `PillayarSuzhi-S10`, `PillayarSuzhi-S11`, `PillayarSuzhi-S12` | Independent scene renders. Use the per-scene commands above. |
| Generations episode | `Generations-S01`, `Generations-S02`, `Generations-S03`, `Generations-S04`, `Generations-S05`, `Generations-S06`, `Generations-S07`, `Generations-S08`, `Generations-S09`, `Generations-S10`, `Generations-Content`, `Generations-Episode` | Episode 02's ten individual scenes, complete content review and branded production cut. See the [Generations scene catalog](#generations-scene-catalog). |
| Narrated expansion previews | `PillayarSuzhiExpanded-S01`, `PillayarSuzhiExpanded-S05`, `PillayarSuzhiExpanded-S06`, `PillayarSuzhiExpanded-S08`, `PillayarSuzhiExpanded-S09`, `PillayarSuzhiExpanded-S10`, `PillayarSuzhiExpanded-S12`, `PillayarSuzhiExpansionShowcase` | Seven independent scenes and a continuous 12-scene review showcase. Open **PillayarSuzhiNarrationReview** in Studio. |
| Complete episode | `PillayarSuzhiEpisode` | Canonical narrated cut with the twelve approved scenes, 29 named nested sequences, and independently optional branding clips. The [episode editing guide](../src/episodes/001-pillayar-suzhi/EPISODE.md#local-rendering) lists the full and focused preview commands. |
| Landscape and portrait previews | `LandscapePreview`, `PortraitPreview` | The same orbit illustration in two layouts. See [FormatPreview.tsx](../src/compositions/FormatPreview.tsx) and [video.ts](../src/utils/video.ts). |
| Creative approval previews | `PillayarSuzhiStrokeApproval`, `PillayarSuzhiTransitionPreview` | Handwriting and staged reveals, and the silent KWK-04 transition reel. Use the commands below. |
| Other Studio compositions | `AnimationShowcase`, `TamilTypographyPreview`, `AnimationTimingPreview` | Combined engine demos, font legibility and deterministic movement. |

```sh
npm run render -- PillayarSuzhiStrokeApproval renders/kwk04/PillayarSuzhi-StrokeApproval-1080p.mp4
npm run render:pillayar-preview
npm run render -- AnimationShowcase renders/animation-showcase.mp4
```

Use `npm run render:test` for the timing smoke-test clip. For the Windows temporary-directory workaround when the path contains `!`, see [Render locally](ANIMATION-ENGINES.md#render-locally).

### Canonical Pillayar Suzhi episode

The [narrated cut](../src/episodes/001-pillayar-suzhi/NarratedCut.tsx) serves production and the expansion showcase. The [production registration](../src/episodes/001-pillayar-suzhi/Episode.tsx) enables `includeIntro`, `includeOutro` and `includeMarks` by default. Each video switch can be turned off independently, and the cut adjusts if a clip is absent. The official videos retain their embedded audio. The production cut uses the complete original narration at source speed, with its frame range determined by [visual timing](../src/episodes/001-pillayar-suzhi/visual-timing.ts). The optional `theme` accepts the expansion color overrides listed below. For example, set `{"includeOutro":false,"theme":{"paper":"#f8e8ca","ink":"#613e31"}}` in the production inputs.

Use the [episode preview commands](../src/episodes/001-pillayar-suzhi/EPISODE.md#local-rendering) to render a full 540p review file or the two 1080p branding handoffs. The generated files live under `renders/kwk05d/`. The [KWK-05D report](../src/episodes/001-pillayar-suzhi/KWK-05D.md) records the verified outputs and four branding modes.

The [KWK-06A production report](../src/episodes/001-pillayar-suzhi/KWK-06A.md) gives the local 1080p export command and delivery checks for the developer-approved master. The production MP4 lives under the Git-ignored `exports/` directory. The developer intentionally skipped KWK-05E and approved the narration at source speed and source gain with the two official clips retaining their embedded audio. See the [KWK-07 archival report](../src/episodes/001-pillayar-suzhi/KWK-07.md) for retained assets and the [cleanup plan](../src/episodes/001-pillayar-suzhi/KWK-07-CleanupPlan.md) for review regeneration commands.

### Narration-driven expansion previews

The [approved cue export](../public/episodes/001-pillayar-suzhi/narration-cues.approved.json) sets the twelve scene intervals. [Visual timing](../src/episodes/001-pillayar-suzhi/visual-timing.ts) defines timing conversion, transitions, picture tails and editable phrase cues. [Expanded scenes](../src/episodes/001-pillayar-suzhi/expanded-scenes.tsx) use 29 named Studio sequences over the shared artwork and registered scene IDs in [visual-previews.tsx](../src/episodes/001-pillayar-suzhi/visual-previews.tsx).

| Preview scene | Choreography and reuse |
| --- | --- |
| S01 | Greeting and channel, introductory video, thank-you with the existing engagement icons, and a ruled notebook edge for the topic. Uses `Coffee`, `FilterCoffeeSet`, `PaperAnimation` and Tamil typography. |
| S05 | Single-character question, face and ௐ, viewer-right then viewer-left ears, trunk curl and the settled comparison. The same study paths drive outline and emphasis. |
| S06 | Three named sounds, individual letters, combined sound, middle position and the Ukāram interpretation. Uses `ConceptDiagram`, the existing Tamil glyph and the shared mark on episode-brown. |
| S08–S10 | One drafting field holds the same SVG registration. The loop closes, the curve grows from its join and the extension and lower bars complete the mark. S10 gives each recap term its own emphasis. |
| S12 | Evening coffee returns for reflection, Like, Subscribe, the open next-topic tease and farewell. The farewell holds through the recording tail. |
| S02, S03, S04, S07, S11 | The showcase includes the notebook, two questions, gold portrait, page turn and growth landscape in the approved cue windows. |

The review compositions default to narration at source speed. Set `narration` to `false` to mute the voice. The showcase also takes `includeIntro`, `includeOutro` and `includeMarks`. Both video switches default to `false`, and the supplied corner marks default to `true`. The optional `theme` object overrides `brown`, `deepBrown`, `cream`, `gold`, `paper`, `paperEdge`, `ink` and `accentInk` in the expansion treatments. For example, use `{"theme":{"paper":"#f8e8ca","ink":"#613e31"}}` in the S08 preview inputs. The cue sheet fixes the durations of these narrated previews. The original scene previews still take `seconds`.

```powershell
npm run studio
npm run render -- PillayarSuzhiExpanded-S06 renders/kwk05c2/PillayarSuzhiExpanded-S06-540p.mp4 --scale=0.5
npm run render -- PillayarSuzhiExpansionShowcase renders/kwk05c2/PillayarSuzhiExpansionShowcase-540p.mp4 --scale=0.5
```

See the [KWK-05C.2 review report](../src/episodes/001-pillayar-suzhi/KWK-05C.2.md) for the approved expansion's review outputs and phrase timing notes.

## Manual reuse examples

### Change colours, duration and Tamil text

In the scene that owns the artwork, change its props and leave shared presets intact. In this example, the stroke starts at 0.35 s and draws over 1.5 s. The Tamil line appears as the drawing finishes. Allow room for longer words and keep `lang="ta"`.

```tsx
import { PaperAnimation } from "./engines/PaperAnimation";
import { StrokeDrawing } from "./engines/StrokeDrawing";
import { KineticTypography } from "./engines/KineticTypography";

export function Example() {
  return <PaperAnimation effect="notebook" preset="sketchbook" duration={0.35}
    colors={{ surface: "#fff0ce", ruling: "#7f604344" }} style={{ width: 720, height: 440 }}>
    <StrokeDrawing artwork={{ viewBox: "0 0 240 120", paths: [{ d: "M25 75Q120 24 213 58" }] }}
      duration={1.5} delay={0.35} stroke="#7a4134" strokeWidth={4} style={{ height: "65%" }} />
    <KineticTypography lang="ta" text="முயற்சி தொடரட்டும்" reveal="line" delay={1.25} duration={0.55}
      font="serif" style={{ textAlign: "center", fontSize: 45 }} />
  </PaperAnimation>;
}
```

Use `seconds` to set a standalone scene's length and the engine's `duration`, `delay` or cue data to retime the motion within it. Change the episode duration only through its timeline entry. Keep a hold after the last cue.

### Draw a new SVG and give it a golden reveal

Export flat paths with a viewBox, copy their `d` values into `artwork.paths` in the intended order, and provide margin for strokes. For a fresh illustration, combine a gold stroke preset with a low-intensity glow on the same viewBox.

```tsx
import { AbsoluteFill } from "remotion";
import { AmbientEffects } from "./engines/AmbientEffects";
import { StrokeDrawing } from "./engines/StrokeDrawing";

export function Example() {
  const viewBox = "0 0 360 200";
  return <AbsoluteFill style={{ background: "#24141d" }}>
    <AmbientEffects viewBox={viewBox} effects={[
      { kind: "glow", x: 180, y: 105, color: "#e7a663", duration: 3.5, size: 145, intensity: 0.28 },
    ]} />
    <StrokeDrawing artwork={{ viewBox, paths: [{ d: "M65 155Q180 24 295 155" }] }}
      preset="gold" delay={0.3} duration={1.8} />
  </AbsoluteFill>;
}
```

For a raster reveal, adapt the two-part pattern in [RoyalGoldenBlessings.tsx](../src/episodes/001-pillayar-suzhi/RoyalGoldenBlessings.tsx) and [RoyalGoldenGanesha.tsx](../src/episodes/001-pillayar-suzhi/artwork/RoyalGoldenGanesha.tsx). Use an authorized image and calculate its aspect ratio. Redraw the reveal masks to match that image's contours and place glow centers in its SVG coordinate space. Set cue fractions in the scene so they scale with the shot length. The current masks are aligned specifically to the Ganesha JPEG.

### Create a conceptual diagram

Start with the [two-node example](#concept-diagrams). Assign stable IDs, put node centers into the viewBox, and connect them with `links`. Add `lang="ta"` to Tamil nodes and a different `colors.accent` for emphasis. For an unboxed layout like A-U-M, set `nodes={[]}` and use `labels` with explicit positions and `at` times.

### Reuse the seed-growing illustration

```tsx
import { AbsoluteFill } from "remotion";
import { Growth } from "./episodes/001-pillayar-suzhi/artwork/Growth";

export function Example() {
  return <AbsoluteFill>
    <Growth seconds={6} beat={1.1} />
  </AbsoluteFill>;
}
```

Keep the positionable wrapper and frame the subject on the right, as in S11. Increase `beat` to slow the root and leaf cues, and adjust `seconds` to match the ambient hold. For a new variant, edit the root path data and leaf entries in your scene's illustration. Check the last leaf cue after changing `beat`.

### Apply a transition between two scenes

Place the outgoing scene underneath, start the incoming sequence at the outgoing length minus the overlap, and use the local frame of the incoming sequence for the transition. Here two three-second scenes overlap by half a second, so the composition should run 5.5 s. The last overlap frame reaches full opacity.

```tsx
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { Transition } from "./engines/Transition";
import { secondsToFrames } from "./utils/video";

export function Example() {
  const { fps } = useVideoConfig();
  const length = secondsToFrames(3, fps);
  const overlap = Math.max(1, secondsToFrames(0.5, fps));
  return <>
    <Sequence from={0} durationInFrames={length}>
      <AbsoluteFill style={{ background: "#f3ddaf" }} />
    </Sequence>
    <Sequence from={length - overlap} durationInFrames={length}>
      <Transition effect="crossfade" duration={(overlap - 1) / fps} from={null}
        to={<AbsoluteFill style={{ background: "#423329" }} />} />
    </Sequence>
  </>;
}
```

Handle sound and narration on the timeline. For a transition with two animated children inside the same overlap sequence, keep the outgoing child's elapsed time with `trimBefore` as documented in [Combine engines](ANIMATION-ENGINES.md#combine-engines).

### Adapt landscape artwork to portrait

Use [FormatPreview.tsx](../src/compositions/FormatPreview.tsx) as a layout example. It selects a row or column from the actual canvas dimensions. This registration uses the repository's portrait configuration.

```tsx
import { Composition } from "remotion";
import { FormatPreview } from "./compositions/FormatPreview";
import { videoConfig } from "./utils/video";

export function PortraitRegistration() {
  return <Composition id="CatalogPortraitExample" component={FormatPreview}
    defaultProps={{ preset: "cinematic" }} {...videoConfig("portrait", 3)} />;
}
```

Keep the SVG viewBox and adapt the surrounding layout. Reposition text and subjects to the portrait safe area, and use letterboxing or a redrawn background as appropriate. The landscape episode scenes have authored positions and need a layout pass for portrait use.

## Maintain the catalog

[AGENTS.md](../AGENTS.md) requires this catalog to stay current. The developer can update it directly in a text editor.

1. Add, update or remove the matching entry when changing an engine, scene, asset, episode, composition ID, command or supported parameter. Record the exact repository path and scope of reuse. Update examples to match the exported prop types and add any known attribution.
2. Update the Studio inventory when a registration changes. Derive timing, transition overlap and composition lengths from the scene registry and episode configuration. Keep mutable timings in their source files and link to them here.
3. Check that linked paths exist. Compare IDs with `npm run compositions`, commands with [package.json](../package.json), and example props with actual interfaces. Temporarily place edited examples under `src/` to type-check if needed. Remove scratch files after verifying.
4. Before closing the change, run `npm run typecheck`, `npm test` and `git diff --check`. Confirm that the catalog matches the changed functionality. Inspect a local test render when visual behavior changes.
