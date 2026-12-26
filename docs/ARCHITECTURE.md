# Architecture

KWK Studio is a local Remotion video application plus a separate local narration review app. Both use React and TypeScript. Video graphics use React, SVG and CSS, with Canvas available for effects that benefit from it. The project uses npm and a committed lockfile. See the [production playbook](PRODUCTION_PLAYBOOK.md#local-setup) for the required runtime and setup, and the [visual asset catalog](VISUAL-ASSET-CATALOG.md) for concrete assets, scene usage and Studio IDs.

## Source boundaries

| Path | Responsibility |
| --- | --- |
| [src/index.ts](../src/index.ts), [src/Root.tsx](../src/Root.tsx) | Remotion entry and explicit composition registration. |
| [src/compositions/](../src/compositions/) | Shared format, timing, typography and animation previews. |
| [src/components/](../src/components/), [src/utils/](../src/utils/) | Stage, optional branding, format configuration, frame interpolation, Tamil text helpers, branded assembly, delivery timing and transcription normalization. |
| [src/engines/](../src/engines/), [src/illustrations/](../src/illustrations/) | Reusable animation engines and shared programmatic assets. |
| [src/theme/](../src/theme/) | Layout and colour presets, animation styles and local Tamil fonts. |
| [src/scenes/](../src/scenes/) | Reserved for reusable scene components. Currently a placeholder. |
| [src/episodes/](../src/episodes/) | Episode-specific compositions, scenes, artwork, storyboard, transcript, review config, timing and approval records. New episodes start from the scaffold initializer. |
| [src/utils/episode-scaffold.ts](../src/utils/episode-scaffold.ts), [scripts/scaffold-episode.mjs](../scripts/scaffold-episode.mjs), [templates/episode-scaffold/](../templates/episode-scaffold/) | Portable episode scaffold, identifier validation, the `npm run scaffold:episode` initializer and the tokenized template. Node-only; never imported by compositions. |
| [scripts/review-narration.mjs](../scripts/review-narration.mjs), [src/narration-review/](../src/narration-review/) | Local Node HTTP server and browser cue editor, validation and export. |
| [src/utils/episode-assembly.ts](../src/utils/episode-assembly.ts), [src/utils/delivery-timing.ts](../src/utils/delivery-timing.ts), [src/utils/transcription.ts](../src/utils/transcription.ts) | Frame-exact branded assembly, body-to-delivery timestamp conversion with chapter candidates and provider-response normalization. [scripts/transcribe.mjs](../scripts/transcribe.mjs) and [scripts/delivery-timing.mjs](../scripts/delivery-timing.mjs) are the Node entry points. |
| [public/](../public/) | Tracked local media: shared branding and fonts, shared asset placeholders and per-episode media. Reference it with Remotion's `staticFile()` using paths relative to `public/`. |
| [tests/](../tests/), [remotion.config.ts](../remotion.config.ts), [tsconfig.json](../tsconfig.json) | Node regression suite, render defaults and TypeScript compiler settings. |
| [renders/](../renders/), `exports/`, `.cache/`, `out/` | Local review media, delivery media, tool and renderer data, and Remotion's default output. See [storage and troubleshooting](PRODUCTION_PLAYBOOK.md#storage-and-troubleshooting). |

## Composition hierarchy

- `src/index.ts` calls `registerRoot(Root)`. `Root` registers foundation, engine and mascot previews, the Pillayar Suzhi and Generations groups, and the Episode 003 staging and review compositions. [Studio and rendering catalog](VISUAL-ASSET-CATALOG.md#remotion-studio-and-local-rendering)
- [video.ts](../src/utils/video.ts) owns the format dimensions and default FPS. Compositions use explicit registration and calculate metadata where input props affect the cut. `Sequence` establishes a scene's frame zero. Read `useCurrentFrame()` within that scope and use `useVideoConfig().fps` with the [timing utilities](../src/utils/timing.ts). Use seeded variation when a visual needs variation.
- [Pillayar Suzhi's registration](../src/episodes/001-pillayar-suzhi/Episode.tsx) renders the production `PillayarSuzhiEpisode` through [NarratedCut](../src/episodes/001-pillayar-suzhi/NarratedCut.tsx). The [narrated previews](../src/episodes/001-pillayar-suzhi/visual-previews.tsx) reuse the cut and expanded scenes for review. The independent scene previews and silent transition reel preserve the KWK-04 visual review baseline.
- [visual-timing.ts](../src/episodes/001-pillayar-suzhi/visual-timing.ts) converts approved source ticks into frame bounds, floors speech starts, ceils speech ends and fits visual overlaps into the inter-scene pauses. It converts authored phrase cues to scene-local timing and sets the post-narration picture hold and outro dissolve. [timing.ts](../src/episodes/001-pillayar-suzhi/timing.ts) supplies branding files and durations, transition choices and legacy scene timing. The transition lookup still relies on matching cue and scene array order.
- The cut mounts one continuous `Html5Audio` sequence for the original narration. Official intro/outro use separate `OffthreadVideo` sequences with embedded audio. Production enables both clips and the corner marks by default. Missing or disabled clips adjust composition duration and can trigger S01/S12 logo fallbacks. [Branding.tsx](../src/components/Branding.tsx) renders optional files, while asset detection, placement, fallback and timing belong to the episode.
- New long-form production compositions use [BrandedEpisode](../src/components/BrandedEpisode.tsx), which wraps a complete content cut and its silent closing picture. [Production branding timing](../src/utils/production-branding.ts) supplies the official clips, closing hold and dissolve used by both episodes. Its frame arithmetic delegates to [episode assembly](../src/utils/episode-assembly.ts), which delivery timing also uses. `Generations-Episode` uses the wrapper by default. `Generations-Content` retains the source-relative review timeline.

## Configuration and reuse

- [KWK Topic Artwork Pack V1](../public/shared/artwork/topics/v1/manifest.json) owns stable IDs, locale names, hashes and presentation bounds for shared PNGs. [TopicArtwork](../src/illustrations/TopicArtwork.tsx) fits a manifest asset into a pixel box. Episodes own ordering, labels, cue timing and any staging movement. [Asset catalog](VISUAL-ASSET-CATALOG.md#kwk-topic-artwork-pack-v1)
- [Episode 003 staging](../src/episodes/003-mascot-intro/Episode003Staging.tsx) uses a continuous source-clock [mascot track](../src/episodes/003-mascot-intro/staging-timing.ts) in the branded assembly. [CoffeeCorner](../src/episodes/003-mascot-intro/CoffeeCorner.tsx) separates the room background, table layers, performance and screen-space cues. The [EP03 tabletop coordinates](../src/episodes/003-mascot-intro/tabletop.ts) anchor props and the performance to E02 across room framings and dedicated inserts. The episode owns the [clean room dressing](../src/episodes/003-mascot-intro/OpeningRoomBackdrop.tsx) and the [opening cut list](../src/episodes/003-mascot-intro/opening-shots.ts), prop selection, notebook, E07 route and Tamil invitation. The shared environment module supplies the plate compositor and contact shadow primitive. The [EP03 visual index](../src/episodes/003-mascot-intro/audio-sync/visual-cues.json) joins narration cue IDs to delivery frames for documentation. The original [rehearsal cue sheet](../src/episodes/003-mascot-intro/audio-sync/mascot-cues.json) feeds the historical previews and is transformed by staging-timing for the final mascot track. Use the [approved composition and cue authorities](../src/episodes/003-mascot-intro/KWK-11A-narration-and-direction.md#story-and-performance) when reconstructing the edit.
- [theme.ts](../src/theme/theme.ts) defines `parchment`, `neutral` and `cinematic`. `resolveTheme(preset, episodeOverrides)` returns a new theme with merged fractional safe area. Call it again with the resolved theme for scene overrides. [Stage.tsx](../src/components/Stage.tsx) applies the background, foreground and symmetric margins. [animationStyles.ts](../src/theme/animationStyles.ts) defines named style combinations and stroke/paper styles.
- [expanded-scenes.tsx](../src/episodes/001-pillayar-suzhi/expanded-scenes.tsx) owns the Pillayar Suzhi expansion palette. Its optional `theme` props reach the expanded scenes, the cut background and related preview inputs. The original scenes and royal artwork retain their authored treatments. Consult the [catalog](VISUAL-ASSET-CATALOG.md#canonical-pillayar-suzhi-episode) for supported keys and the [episode registry](EPISODE_REGISTRY.md#001-pillayar-suzhi) for preserved creative decisions.
- [tamilFonts.ts](../src/theme/tamilFonts.ts) loads the bundled Noto Sans and Serif Tamil fonts with `@remotion/fonts`. Use `lang="ta"` and inspect actual output for shaping and legibility. Leave the font notices with the fonts.
- For a new episode, add separate source/public directories and register its own composition group in `Root.tsx`. Use `npm run scaffold:episode -- <episode-id> <title> [--register]` to create the directories, reviewer config and a minimal `<Prefix>-S01` preview composition with a validated, collision-checked prefix. Start with shared engines, `Stage`, the branding component and format configuration. Keep source narration, storyboard, scene IDs, transition choices and visual accents in that episode. Extract whole scenes or shared timeline utilities when another episode demonstrates the interface.

## Reusable animation engines

The eight engines live in [src/engines/](../src/engines/). Import each component and its exported `*Props` type from the matching file. Durations, delays, staggers and reveal times are **seconds**, converted with the current composition FPS. Inside a `Sequence`, engine time starts at that sequence's local frame zero. The [catalog](VISUAL-ASSET-CATALOG.md#reusable-animation-engines) links scene usage and previews.

| Engine | Inputs and controls | Studio composition |
| --- | --- | --- |
| `StrokeDrawing` | `artwork` as `{viewBox, paths}` or compatible SVG markup. Paths accept `d`, `stroke`, `width`, `fill`. Set `mode`, `duration`, `delay`, `easing`, `preset`, `stroke`, `strokeWidth`, `fillDuration`, `tipColor`, `variation`, `seed`, `background`. | `StrokeDrawingPreview` |
| `KineticTypography` | `text` and `lang` (`ta`/`en`). Set `font`, `reveal` (`word`/`line`), `delay`, `duration`, `stagger`, `slide`, `emphasis`, `keywords`, `highlight`, `underline`, `questionMark`. Newlines define lines. | `TypographyPreview` |
| `ConceptDiagram` | `viewBox` and `nodes` with IDs, centre coordinates, text, optional sizes, language, reveal time or highlight. Add `links`, `groups` and independent `labels`. Set `duration`, `stagger`, `colors`. | `ConceptDiagramPreview` |
| `LayeredIllustration` | `width`, `height`, `layers` with IDs and SVG JSX `content`. Set each layer's `plane`, `origin`, `parallax`, `motion`, `reveal`. `motion`/`camera` take `{from, to, at, duration, easing}`. | `LayeredIllustrationPreview` |
| `AmbientEffects` | `viewBox` and `effects`. Each has `kind`, `x`, `y`, `color`, `duration` and optional `delay`, `size`, `intensity` (0–1), `seed`. Kinds: `steam`, `flame`, `glow`, `particles`, `drift`. | `AmbientEffectsPreview` |
| `ShapeAnimation` | `viewBox` and `shapes` (`circle`, `line`, connected `path`). Per shape: `motion` (`draw`/`expand`), `origin`, `at`, `duration`, `stroke`, `width`, `fill`, `highlightAt`. Shared `stagger`, `duration`, `stroke`, `highlight`. | `ShapeAnimationPreview` |
| `PaperAnimation` | `children`, `duration`, optional `delay`, `effect` (`notebook`, `pageTurn`, `scroll`), `preset`, `texture`, `colors`. Give the parent an explicit height. | `PaperAnimationPreview` |
| `Transition` | `from` and `to` as full-size scene content, `duration`, optional `delay`, `effect` (`crossfade`, `wipe`, `paper`, `ink`, `scale`, `slide`). Set `direction`, `easing`, `paperColor`, `seed`. | `TransitionPreview` |

The shared helpers in [timing.ts](../src/utils/timing.ts) use frames. Combine `progressAtFrame` with `secondsToFrames(seconds, fps)`. Use `staggerTiming` for overlapping entrances or `sequenceTiming` for back-to-back animations; each sequence item can set a pre-delay and a post-animation `hold`. `fadeAtFrame` takes entrance and optional exit timing. `mixTransform` interpolates x, y, rotation in degrees and uniform scale. `seededUnit(seed, index)` returns stable variation independent of sampling order.

### Styles

Use `resolveAnimationStyle(name, themeOverrides)` from [animationStyles.ts](../src/theme/animationStyles.ts) for a `{theme, stroke, paper}` combination. Pass `theme` to `Stage` and choose which engine defaults to carry into the scene. Each call resolves a fresh theme.

| Name | Treatment |
| --- | --- |
| `traditionalInk` | Warm parchment and dark ink |
| `pencilSketch` | Soft graphite and ruled sketchbook paper |
| `chalkboard` | Deep green and pale chalk |
| `goldenDevotional` | Plum and golden outlines |
| `parchment` | Warm manuscript surface |
| `layeredPaperCut` | Muted warm paper and green accents |
| `modernInfographic` | Cool neutrals and teal accents |

Stroke presets are `ink`, `pencil`, `chalk` and `gold`. Paper presets are `clean`, `parchment` and `sketchbook`. Stroke widths use SVG viewBox units. Pass CSS `style` for placement and sizing. Tamil uses the bundled Noto Sans Tamil and Noto Serif Tamil faces. Stage padding controls safe margins; keep important artwork within them.

### Preparing an SVG drawing

1. Give the artwork a `viewBox` with margin for the widest stroke and tip. Flatten transforms into path coordinates. Convert geometric shapes and text to paths when needed.
2. Put each continuous pen stroke in its own `<path>` with one move command, arranged in drawing order. Sequential paths share the draw duration equally regardless of geometric length. Reverse path direction in the editor when a stroke starts at the wrong end.
3. For markup input, use a flat `<svg>` with direct `<path>` children. The importer reads `viewBox`, `d` and optional per-path `stroke`, unitless `stroke-width` and `fill`. Groups, transforms, gradients, masks, inherited styles, filters and CSS are outside the contract. Convert compound outlines or cutouts to separate strokes, or use a static illustration layer for the complex fill.
4. Import a trusted local asset as markup or copy its path data into a typed module. Engine-level `stroke` and `strokeWidth` override per-path values and presets. Use closed paths with explicit fill colours for `fillDuration`, and leave time after drawing for the reveal.

### Combining engines

Mount a transition within a sequence covering the overlap. For scene lengths `a` and `b` frames and overlap `t`, the overlap starts at `a - t` and the combined length is `a + b - t`. Reserve enough local frames for the transition endpoint and any hold. The `Transition` component paints both children in the same timeline slot. For animated footage, preserve each child's intended local frame with a nested `Sequence` and `trimBefore` or an explicit source offset. Keep narration and audio crossfades on the episode timeline. For a transition with `from={null}`, the outgoing scene sits underneath.

### Limitations

- Connectors are straight and use axis-aligned node bounds. Leave space for links, and use separate labels on separate baselines for multiline copy.
- Paper turn is a CSS perspective approximation. Illustration masks are directional rectangles, and the camera uses uniform zoom with per-plane pan factors. Add bleed near viewport edges.
- Amber light and ambient drift use SVG gradients. Particle effects use 14 dots per emitter. Ink reveal uses a seeded irregular edge. Transitions assume opaque scene backgrounds.
- Typography reveals whole whitespace-delimited words or authored lines, with optional final `?` animation. Tamil shaping is handled by the font and browser.
- Previews use generic sample artwork authored for landscape. Episode scenes can place the same engines in portrait-safe layouts.

## Input and output flow

1. **Script and unchanged recording → transcript proposals.** The checked-in transcript is structured data. `npm run transcribe` normalizes Groq Whisper Large V3 output, preserves the raw response and provenance, and validates ordering, coverage and gaps; whisper.cpp is an explicit offline fallback. Keep recording time relative to the decoded source start. [Production playbook](PRODUCTION_PLAYBOOK.md#2-transcription-and-cue-proposals)
2. **Transcript, script cues and original audio → approved cue JSON.** The reviewer reads a supplied config, hashes the audio and validates scene IDs, duration and bounds with [cues.ts](../src/narration-review/cues.ts). An esbuild bundle runs the UI on localhost. Progress is browser-local and revision-keyed. A completed export records source SHA-256, approval timestamps, FPS and integer ticks per cue. Store the approved export with the episode.
3. **Approved cues and scene code → Remotion composition.** The episode consumes the cue JSON, chooses visuals from the storyboard, converts timing to frames and layers branding, scene transitions and narration. The reviewer and Studio are separate applications.
4. **Studio or CLI → rendered output and QA.** [remotion.config.ts](../remotion.config.ts) sets H.264, CRF 17, scale 1, AAC and one worker by default. `npm run delivery:timing` converts body timestamps into final-video timestamps and writes a report plus chapter candidates. Keep release encoder flags and evidence with the owning episode.

## Character direction implementation report

**KWK-ENG · production contract.** The owner approved the V5.1 framing rules. Individual episode choices still require listening and storyboard approval. Use the [production guide](production/KWK_CHARACTER_DIRECTION_GUIDE.md) before storyboarding, including when continuing an externally supplied episode. The [KWK-06 editorial example](production/examples/KWK-06.character-direction.ts) reserves the banking-scams story for Kamala alone. Its symbolic references require deliberate matching to the approved story.

| Owner | Decision and contract |
| --- | --- |
| Episode team | [New episode timing data](../templates/episode-scaffold/timing.ts) starts empty. [The storyboard](../templates/episode-scaffold/STORYBOARD.md) captures emotion, narrative focus, placement, timing, purpose, deliberate reading holds and review evidence. The episode's approved editorial map is the input. |
| Shared direction | [Compiler](../src/character/direction.ts) binds either a scene or referenced semantic beats on the existing narration clock. It detects cue, timing, hold, conflict and framing errors and returns a per-scene map and advisory findings. It assigns no default performance. |
| Approved Kamala sources | [Production contours](../src/character/kamala.ts) resolve IDs from the [original manifest](../public/shared/kamala/manifest.json). The runtime has no composition import. Reviewed portrait and upper-body perimeter paths and registration points were retained as production metadata, with further geometric fitting for the other crops. Only expressions and gestures can resolve. The approved [V5.1 reference](../src/compositions/KamalaAdaptiveShowcaseV51/index.tsx) retains its own source and appearance. |
| Framing | [Presentation](../src/character/presentation.ts) applies separate expression and gesture limits and horizontal bindi alignment. It bounds extended-arm sheets inside the viewport, preserves aspect ratio and reserves room for captions and diagrams. The production layer samples the registered PNG directly and masks the outside margin with a normalized SVG path. |
| Effects | [Artifact direction](../src/character/artifacts.ts) validates a scene anchor or targeting line and the local hold. [MascotAccessoryView](../src/mascot/MascotAccessoryView.tsx) supplies the existing cinematic and SVG marks with their envelopes. [ConceptDiagram](../src/engines/ConceptDiagram.tsx) supplies the directional link. Confetti runs behind the drawing. These imports render independent effects and mount no other character. |
| Frame sampling | [KamalaLayer](../src/character/KamalaLayer.tsx) sits inside an episode's scene Sequence. It uses the existing [seconds conversion](../src/utils/video.ts) and [progress curves](../src/utils/timing.ts). Safety areas and layout belong to the current viewport. [The scaffold preview](../templates/episode-scaffold/scenes.tsx) demonstrates mounting with a single local scene. |

### Integration evidence

- Rendered 44 Full HD Remotion QA samples from an isolated fixture. Visually checked all 27 allowed drawings on a contrasting set, the nine scene accessories and the diagram arrow. Inspected a clean absence and a settled entry with a heart. The absence, initial transparent frame and fully released frame matched the bare background. The held frame showed Kamala with the accessory. Inspected a generated episode preview with a companion gesture and stars. Local QA sheets are `renders/kwk-character-direction/Framing.png` and `renders/kwk-character-direction/Artifacts.png`.
- Tightened the raised-finger, elbow, bun and shoulder contours after viewing dark-background frames. Check the remaining fine crop fringes on the chosen set, especially near flyaway hair, individual fingertips and jewelry. Built-in protection is a conservative axis-aligned test. Include all moving artwork, subtitle bands and a reading buffer when defining the episode's protected areas. A normalized arrow or companion position does not automatically infer a Tamil line's geometry.
- [Layer tests](../tests/character-direction.test.ts) and [storyboard tests](../tests/character-storyboard.test.ts) cover the manifest, allowed roles, absent beats, editorial overrides, scene and phrase timing, layout, effects, safety, asset exclusions, rendering path and scaffold. Run `node --test tests/character-*.test.ts tests/scaffold.test.ts`. Focused TypeScript and the generated scaffold passed. The separate repository checks encounter the existing EP03 imports at two missing shared artwork manifest paths. The shared library expects the original public Kamala crops and manifest in any production checkout.

No additional Studio ID, character demonstration, episode registration or source artwork is required. Existing productions retain their original performer, timeline, branding and mix. Follow the [character review checklist](production/KWK_CHARACTER_DIRECTION_GUIDE.md#release-review) with actual episode audio and layout.

## Mascot system (KWK-CH-001)

The mascot is the silent animated co-host of Koffee with Kamala: an original anthropomorphic South Indian filter-coffee tumbler nested with a davara. The character name is deferred. KWK-10H selects the developer-supplied redesign as the canonical art direction recorded in the asset catalog. The runtime uses design keys `v02` for the redesign and `v01` for historical picture reproduction. Visual identity is developer-approved, but **G1 is not administratively closed**. A review-only hybrid 2.5D reconstruction now exists in `src/mascot/`; G2 is not opened. The [catalog](VISUAL-ASSET-CATALOG.md#mascot-kwk-ch-001) owns the canonical identity, reference provenance and prepared asset inventory. This section owns the system architecture.

### Boundaries

| Path | Owns | Does not own |
| --- | --- | --- |
| `src/mascot/` | Shared components, expression/pose records, performance helpers, registry resolver and previews. | Episode placement or narration timing. |
| `src/mascot/characters/<characterId>/` | Identity records and character-specific expression/pose defaults (future). | Binary assets. |
| `public/shared/mascot/characters/<characterId>/` | Approved binary assets and reference images. | Metadata or approval state. |
| `public/shared/mascot/v1`, `v2`, `v3` | Legacy prototype material, preserved unchanged. | Runtime use or canonical status. |
| `src/episodes/<episodeId>/` | Scene usage, cue mapping, episode costume accents and local approvals. | Character identity or reusable rig definitions. |
| `src/engines/` | Generic animation engines only. | Mascot-specific character logic. |

The mascot is a shared system, like `FilterCoffeeSet`, not an episode-local asset. A scene that uses a mascot records the mascot asset IDs; it does not copy mascot dimensions, hashes or approval state into the episode registry.

The approved production baseline pairs the v02 mascot and its frozen R2 face with the shared cue rig. The `cinematic-v1` artwork pack remains an explicit opt-in. Its manifest supplies palm registration, lens aperture and grip geometry, sprite dimensions and bulb layers. The body transform carries the arm mesh, hands, grip, aperture and clipped optical pass together. The bulb drives a local brass reflection through its emission envelope. `cinematicPolish` opts into the approved greeting transfer and discovery finish. [Canonical performance reference](VISUAL-ASSET-CATALOG.md#kwk-11b3c3-continuous-performance-review)

### Continuous performance direction

The [source-clock cue compiler](../src/mascot/mascot-production.ts) uses linked cues to preserve placement, facial geometry and the performance clock across narration boundaries. `mode` opts a run into directed secondary motion. The rig samples seeded posture, gaze and arm variation from that continuous clock. Mode changes blend over 0.85 seconds. Vanakkam and held props attenuate competing motion, while the walk owns foot placement. The renderer keeps the original facial controls, arm mesh, contact palms and live optics. [Capability reference](MASCOT_CAPABILITY_REFERENCE.md#kwk-11b3c3-continuous-performance)

The scene owns [camera cues](../src/mascot/mascot-camera.ts). Transform the world and mascot together, and render protected overlays in screen space. The track validator accepts an optional camera sequence and checks projected character and accessory bounds against each cue's protected rectangles. The [motion audit](../src/mascot/mascot-motion-audit.ts) measures local rig movement and world travel independently of framing.

KWK-11B.3C.3R1 closes dedicated mascot development. Use the approved reel as the picture regression reference. Episodes own narration, blocking and cue timing. Extend the shared rig incrementally when a specific episode cue needs a capability the baseline cannot express, and review the smallest viable change against that cue and the reference. Preserve the approved identity and established defaults. [Approval and accepted limits](../src/episodes/003-mascot-intro/KWK-11B3C2-integration-report.md#kwk-11b3c3r1-final-cinematic-polish)

### Modular hand and arm gestures · KWK-15B.1

`KWKCh001Mascot` accepts an optional `modularGesture` and `modularHandPack` on design `v02`. The [gesture registry and sampler](../src/mascot/mascot-gestures.ts) define an elbow guide, a wrist target, a hand asset key and a clockwise angle in the 1024 px reference space. A definition can mirror the arm coordinates or supply an independent pose for each side. The shared solver uses the elbow guide to choose the bend direction and brings targets into the canonical arm's reach. [The hand plate renderer](../src/mascot/ModularHand.tsx) applies the solved wrist transform to independently authored RGBA plates. A [versioned pack](../src/mascot/mascot-hand-plates.ts) supplies one locally cropped asset per pose and side. The plate takes a uniform scale and registers at its measured cuff and axis. Missing plates leave the corresponding gesture at canonical rest. A paired gesture requires both plates.

**Visual review status, 15 December 2026.** The owner accepted the revised batches 01–06 showcase, including the corrected shared rig. The opt-in [`handPosePack`](../src/mascot/mascot-hand-pose-pack.ts) combines those registrations with eight native RGBA plates from the master archive's `final-additions` directory. Final visual approval is pending for the consolidated V2 master. G13 samples the approved greeting clock. G14 uses the canonical rest plates.

| ID | Gesture | Authored coverage |
| --- | --- | --- |
| G01 | Thumbs-up | Both sides |
| G02 | Thumbs-down | Both sides |
| G03 | Two-hand heart | Owner-approved Gemini v2 plates registered from index and thumb contacts |
| G04 | Hand raise | Both sides using the shared palm |
| G05 | Index finger pointing | Both sides |
| G06 | Open palm | Both sides using the shared palm |
| G07 | Waving | Both sides with periodic wrist rotation |
| G08 | Shrug | Paired palms with a small lift |
| G09 | Clapping | Paired profile plates with registered palm contact and repeated opening |
| G10 | Finger counting | Dedicated plates for one through five on either side |
| G11 | Hand on chin | Either side, with measured index tips and a lower-face hold |
| G12 | Hands on hips | Paired palms angled toward the davara |
| G13 | Vanakkam | Approved cinematic greeting and bow |
| G14 | Neutral rest | Canonical rest plates |
| V01 | Point upward | Both sides, reuses G05's hand shape |
| V02 | Two open palms | Paired use of G06's hand shape |

`at` defaults to 0 seconds, `duration` to 3.4 seconds and `hold` to 55% of the duration. Entry and release split the remaining time evenly. `intensity` ranges from 0 to 1 and scales motion and the Vanakkam bow. The fully extended hand positions stay fixed for deliberate contacts. Intensity 0 selects rest. `side` selects L or R in reference space for one-hand gestures and defaults to L. Placement mirroring reflects the entire rendered character, including hands and props. G10 accepts `count` from 1 to 5 and defaults to 1. Invalid IDs or parameter values fall back to rest.

To add a gesture, select a pose key and author an elbow, wrist and angle in the registry. Use `mirrorArmPose` for symmetric arm endpoints or supply independent left and right poses. For a new hand shape, register the asset key and add the two cropped plates and their metadata to the pack. Validate both sides with `validArmPose`, add a review beat, and inspect entry, hold and release at full size. G05 and V01 use the same point plate and measured index tip with distinct authored wrist directions. G04, G06, G07, G08 and V02 share the palm pair. Count five uses its own plate pair. Modular pointing uses the authored wrist pose. Scene-targeted pointing remains available through the existing legacy `pointAt` path.

The prop controls one gesture window per mascot appearance and owns the legacy gesture channel while present. Expressions, placement and effects still use the existing APIs. A held accessory reserves its hand for any overlapping modular window. A paired gesture falls back to rest when either hand is occupied. A compatible one-hand gesture leaves the opposite prop grip and finger occlusion active. Current cue schemas and presets retain their legacy paths. The v01 design uses its existing gesture API.

The heart uses measured index tips and thumb pads. The clap uses the inward edges of the two palms. The rig translates paired wrists to register the landmarks and checks the planned opening range against the arm limits. The clap repeats its open and close phases within the shared cue envelope. Artwork with incompatible contact spacing requires revised plates. Both hands travel together on the same entrance and release clock. The approved heart's full-extension wrist and orientation come directly from its registered contacts. The relaxed hand follows the mesh's terminal edge with a short underlap at the join. The active hand retains its plate scale and authored cuff axis. The brief whole-plate dissolve keeps both silhouettes at size through the hand transfer.

The [modular arm sampler](../src/mascot/mascot-modular-arm.ts) fixes the shoulder pivot inside the davara and draws the lip over the local shoulder cap. It solves wrist reach from canonical arm measurements and interpolates joint angles and bounded segment lengths through entry and release. The texture follows the rounded elbow by arc length. It rotates unit cross-section axes, applies the source profile's transverse projection and aligns the terminal tangent with the cuff. When a plate provides `cuffWidth`, the arm tapers toward the registered width and feathers a sampled cuff highlight into the underlying arm texture. Calibrate each pose's plate scale by its visible palm and finger silhouette against the resting hand, then check the cuff separately. Extended fingers and folded fists have different bounds. The cinematic greeting, accessory and resting paths use their established arm rendering.

#### Owner artwork brief · KWK-CH-001 v02 Hand Poses v1

**Approved acceptance criteria, 15 December 2026.** Four- and five-digit stylized hands are acceptable across otherwise satisfactory supplied artwork. Each pose must read clearly, keep anatomically coherent thumbs and curled fingers, and match the approved mascot's brass finish, proportions and cuffs. The owner approved the revised Gemini v2 G03 heart artwork. Count five uses a dedicated five-digit silhouette.

Use the [approved KWK-10H reference](../public/branding/Mascot%20Reference.png), [v02 arm and relaxed hand plates](../public/shared/mascot/characters/KWK-CH-001/v02/) and the [approved cinematic review](VISUAL-ASSET-CATALOG.md#kwk-11b3c3-continuous-performance-review). Keep the antique brushed brass, warm highlights, soft edge shadows and compact mascot proportions. Match the arm at the cuff with the key light coming from the same character-space direction. Supply viewer-left and viewer-right plates separately so the thumb anatomy and lighting agree. Reserve any mirroring for the scene's established whole-character orientation transform.

| Priority | Asset | Owner-assisted generation or illustration specification |
| --- | --- | --- |
| Pilot | Heart pair | Make one assembled front-view reference of two separate hands. Curl each index through the knuckles to form the upper lobes. Meet index fingertips at the top notch and thumb pads at the bottom point. Tuck the remaining fingers naturally behind each palm with credible thickness. Deliver isolated L/R plates from the same setup and mark both contact points. Keep the outer palms hand-shaped and let the negative space between the fingers and thumbs form the heart. |
| Pilot | Index point | Show one extended index with a relaxed joint curve, a braced thumb and naturally folded remaining fingers. Choose a front three-quarter view that reads when the rig aims both outward and upward. Deliver L/R plates with a clean cuff and mark the index tip. |
| Pilot | Magnifier grip | Use the existing magnifier handle as a scale and orientation reference. Wrap the fingers around the shaft with the thumb opposing them. Provide L/R beauty plates, an aligned transparent foreground finger pass for each and one assembled contact reference showing where the handle meets the fingers. Mark the grip center and direction. The runtime will preserve the existing grip and optical path until a replacement passes review. |
| Next | Palm and count | Supply open palm L/R and keep the count silhouettes in a consistent plane. Each count needs the correct number of raised digits and physically plausible curled fingers. The palm pair also serves wave, presentation, hand raise and shrug. |
| Next | Thumb, profile, thinking and hips | Supply thumbs-up/down, profile clap, thinking and hips as L/R plates. Record palm contact for the clap. Show the thinking hand resting at the lower face edge. Give each profile a cuff and thumb placement consistent with its handedness and viewpoint. |

Generate or draw isolated wrists and hands in the same camera, scale and lighting. Deliver straight-alpha RGBA PNGs, one tightly cropped plate per side and pose, preferably at 2× reference scale, with padded transparent edges and a short visible wrist cuff. The two approved rest hands are about 86–92 reference pixels tall. Start the active cuff at about 24–30 reference pixels across to match the tapered arm mesh, then verify the seam separately for each side. Preserve the original paired or gripped references for comparisons. Keep each crop clean of background, prop pixels, watermarks and baked arm shadows. Record source and owner approval in the pack's provenance. Place approved derivatives under `public/shared/mascot/characters/KWK-CH-001/v02/hand-poses-v1/`. For each image record the path, width, height, wrist pivot in image pixels, cuff-to-hand direction vector and uniform reference-space scale. Measure any required landmarks on the final cropped PNG. Heart pairs carry `indexTip` and `thumbPad`, clap carries `palm`, and proposed gripping carries `grip` plus a handle axis and co-registered finger pass. The last two grip fields are intake requirements for a future runtime extension.

Review the pilot in a native-size still, in close-up and through motion in both orientations. Check finger articulation and count, matching brass highlights across the seam, cuff attachment at the widest elbow bend, hand-to-hand contact through entry and release, and handle occlusion before changing the grip. The later grip extension can apply one wrist transform to a base hand plate, prop and foreground fingers, with the existing cinematic aperture following the grip. Existing Vanakkam, the current magnifier grip and published scenes stay on their approved paths. The narration cue layer can opt into the approved pack. Regripping and complex hand–prop interactions remain deferred. [Review status and commands](VISUAL-ASSET-CATALOG.md#modular-gesture-review-kwk-15b1)

### Rendering and component architecture

The approved target is **hybrid 2.5D, vector-first and deterministic**:

- Raster PNG plates for brushed-brass body, davara, rim and base; independent SVG geometry for morphing facial features (raster iris/catchlight where it helps); raster/SVG hybrid limbs with separately swappable hands; davara front and back as separate layers on the same canvas; coffee and foam raster textures clipped to the rim ellipse; procedural seeded SVG steam, contact shadow, highlights and rim light.
- No 3D reconstruction, no per-expression image generation, no separate image per gesture and no new dependency in KWK-10C.
- All motion derives from `useCurrentFrame()`, `useVideoConfig().fps` and seeds. The scene owns camera motion; the mascot owns local placement and performance.

The planned component hierarchy is `Mascot` (registry lookup and placement) → `MascotAnchor` (ground/body transform hierarchy) → shadow, back layer, body (rim, coffee surface, face group, arms), legs, steam, accessories. Face parts (`Eyes`, `Eyelids`, `Eyebrows`, `Mouth`, `Cheeks`) are independently controlled. Expressions are parameter records (`eyeOpen`, `eyeSquint`, `pupilScale`, `browLift`, `browTilt`, `mouthOpen`, `mouthWidth`, `mouthCurve`, `cheekBlush`, optional tilt/stretch), interpolated between named presets rather than swapped images.

**Implemented in KWK-10C.3 (review-only, G2 not opened):** [`KWKCh001Mascot`](../src/mascot/KWKCh001Mascot.tsx) composes nine derived plates from [`mascot-registry.json`](../src/mascot/mascot-registry.json) in the reference's native 1024 × 1024 space, with pivots for shoulders, hands, hips, davara and ground. [`mascot-animation.ts`](../src/mascot/mascot-animation.ts) supplies pure frame-driven performance helpers (idle, blink, wave, davara offset, tapered steam); `MascotPreviews.tsx` registers `KWK-Mascot-Neutral` and `KWK-Mascot-RigDemo` at 1920 × 1080, 30 FPS. The davara front and back share canvas and anchor, hands are separate from arms, and the rest pose recomposes to the prepared neutral plate (mean alpha difference 0.005). This is a rig-feasibility reconstruction, not the complete expression engine of KWK-10D.

**Implemented in KWK-10D (review-only):** [`resolvePerformance`](../src/mascot/mascot-animation.ts) samples expression, gaze, gesture, timing and steam at the requested frame. The showcase eases cue-local gestures separately from the global blink and idle clocks. The runtime deforms the original arm and hand textures together through a shoulder-anchored mesh, translates the eye interiors under feathered masks and existing eyelids, and occludes the sliding tumbler at the davara's curved lip. The reunited vessel composite preserves the visible brass textures. [The catalog](VISUAL-ASSET-CATALOG.md#animation-showcase-kwk-10d) links the review media and commands.

**Implemented in KWK-10G, with the R1 vocabulary accepted for cinematic integration.** The eyes, irises, reflections and nose were baked into the base plate. Gaze already warped the eye interiors under feathered masks, while procedural eyelids shared an openness value. Separate brow patches translated and rotated, and the mouth either transformed a smile patch or used the same oval for every open pose. Cue transitions already interpolated those features. Surprise and Discovery selected the same `surprised` pose, Realization selected `happy` and Investigation selected `curious`.

[`mascot-acting.ts`](../src/mascot/mascot-acting.ts) samples a typed face pose in appearance-local time. Each brow has reference-pixel lift, angle in degrees and relative arch height. Upper aperture, lower-lid rise and signed slant are independent per eye. Mouth width, opening, curve, corner skew and roundness generate a continuous contour. R1 gives Thinking a higher aperture and a measured onset. Investigation makes one bounded gaze scan during the hold. Realization opens its eyes and lifts both brows before its smile develops. Surprise and Discovery settle after their initial peaks. The existing seeded blink closes the expressive lids over the gaze layer.

[`KWKCh001Mascot`](../src/mascot/KWKCh001Mascot.tsx) shares the reconstructed vessel, face anchors, iris and brow textures, blink clock and body rig. The opt-in acting pass masks the patch edges and shapes the original brow arches. The eye aperture is bounded by the artwork and reflections move with the warped iris texture. The mascot remains a silent companion and mouth poses express emotion.

**D2 cinematic integration.** The [showcase timeline](../src/mascot/mascot-master-showcase.ts) owns the original choreography, the labeled emotion per beat and the five added beats. Each facial envelope samples the same local frame clock as its chapter, with an optional appearance-relative `actingAt` offset. This lets realization precede the nod and lets investigation follow the appearance of the magnifier. The existing body cue sampler still controls gesture, placement and gaze. Both Studio registrations use the same cinematic renderer. The original defaults use the original timeline and facial rendering path. The [index generator](../scripts/mascot-master-index.mjs) derives timecodes from this timeline. [D2 review and render](VISUAL-ASSET-CATALOG.md#final-cinematic-integration-kwk-10g-d2)

### Canonical redesign (KWK-10H)

[`mascot-registry.json`](../src/mascot/mascot-registry.json) selects the default design and registers its visual anchors, arm pivots, grip contacts and finger occlusion shapes. [The v02 manifest](../public/shared/mascot/characters/KWK-CH-001/v02/manifest.json) records the original reference hash, extraction transform, masks, reconstruction flags and derivative hashes. The local preparation script extracts the brass components, reconstructs clean brass beneath the expression layers and fills the centre of the back davara for peekaboo. The tumbler, fixed nose and pottu, coffee and steam duck together behind the independently layered front lip.

[`MascotRedesignFace`](../src/mascot/MascotRedesignFace.tsx) combines the extracted brow plates with dark eye contours, independent parametric apertures and lids, clipped irises and pupils, and morphing red lips. The existing acting envelope drives this geometry. Legacy cue expression parameters map directly into the same face when the cue omits `acting`. The same body sampler, arm mesh, hand attachments, effect envelopes, appearance and placement clocks support both designs. The redesigned grips follow the calibrated hands through deformation and mirroring.

New `KWKCh001Mascot` and `MascotCueLayer` usages default to the visually approved V1.0 design `v02` and its R2 geometry. Historical review compositions retain their original design and facial finish. The approved Pillayar Suzhi and Generations compositions do not use this rig. The V1.0 master uses the D2 choreography with a dedicated title card under its own Studio ID. [Capability reference](MASCOT_CAPABILITY_REFERENCE.md)

KWK-10H-R1 adds an opt-in facial finish for focused review. It resamples the canonical lip and eyelid surfaces into texture bands and recovers iris detail from visible reference pixels. The existing face pose drives each surface. Mouth geometry computes the full upper and lower lip bounds before sliding or fitting the opening into the measured space between the nose and davara. The fit preserves horizontal spread, and the cavity uses shaded geometry because the reference has a closed mouth. [Facial realism review](VISUAL-ASSET-CATALOG.md#facial-realism-review-kwk-10h-r1)

KWK-10H-R2 keeps the accepted R1 eyelids, irises, cheek relief and fixed nose. The R2 renderer replaces only the lip strips and their deformation. The [traced reference landmarks](../src/mascot/mascot-mouth-reference.json) serve both local texture extraction and the geometry sampler. Each pose retains separate upper and lower volumes. The sampler fits the pose with a shared vertical translation and a shared cavity opening factor to preserve continuous lip contours within the nose and davara limits. The existing mouth pose, intensity and cue timing feed the R2 sampler without additional cue fields. [Canonical lip review](VISUAL-ASSET-CATALOG.md#canonical-lip-proportions-kwk-10h-r2)

The developer approved the R2 sheet for all 15 emotions on 9 December 2026. The asset manifest records the approved sheet hash and the R2 finish. The visual design and current capability set are frozen. Public-use and final cinematic decisions retain their own review records.

### Scene integration and choreography

**Implemented and visually approved in KWK-10E; handheld book deferred.** [`KWKCh001Mascot`](../src/mascot/KWKCh001Mascot.tsx) accepts a composition-normalized ground position, reference-space display scale, mirror orientation, opacity and optional safe margins. The ground layout reserves space for the moving silhouette and can reduce scale to fit either canvas. Scene-relative targets use normalized composition coordinates. Pointing selects the outward arm on the target side and limits its reach and elevation. Scene-relative effects and authored foreground layers have their own layout.

- The scene owns background and foreground slots, overall `zIndex`, lighting and the contact shadow. Grade and side light are applied to the mascot and held props. Scene-space effects are composited around that group. The front slot can cover the mascot and its shadow.
- [`mascot-scene.ts`](../src/mascot/mascot-scene.ts) samples scene-local appearance windows and declarative cue channels for expression, bounded gesture, gaze, point target, position, scale, speed and intensity. Cue time is relative to appearance start. Interrupted transitions sample from the last visible value. Unspecified expression, target and placement channels hold. A gesture releases before the next gesture cue, and authored performances default to restrained idle.
- [`mascot-accessories.ts`](../src/mascot/mascot-accessories.ts) defines the accessory track, envelope, palm contacts and finger masks. [`MascotAccessoryView.tsx`](../src/mascot/MascotAccessoryView.tsx) maps each kind to SVG art, color defaults and optional grip points. The prop's grip pivot follows the deformed palm contact and tangent, and the existing hand plate is composited above the prop through a finger mask using the same mesh. The grip follows the character transform when mirrored or scaled. Scene- and mascot-relative effects keep their own anchors.
- The book supports a scene anchor. The accessory type and runtime enforce that scope. The magnifier uses the shared grip and finger mask.
- The v02 registry links the versioned `cinematic-v1` review pack. It defines native plates and masks, source-to-plate crops, wrist and grip metadata, and a clear aperture for an optional clipped live scene or eye layer. The existing grip deformation and foreground finger occlusion are the integration points. The legacy SVG delivers a translucent lens fill. The new pack adds data only at intake, with runtime opt-in and live magnification deferred. [Pack contract](VISUAL-ASSET-CATALOG.md#kwk-11b3c1-cinematic-artwork-pack)
- Shoulder cross-sections rotate together around the socket, and raised shoulders tuck under a small area of the existing vessel. The [edge-corrected plate variants](VISUAL-ASSET-CATALOG.md#cinematic-integration-kwk-10e) preserve alpha and opaque interior color. The original plates retain their reconstruction provenance.

### Design space, anchors and layer order

- Proposed design-space viewBox `0 0 400 400`, ground anchor `(200, 360)`, inherited from KWK-10A because the reference is square. Master raster layers use the reference's native 1024 × 1024 canvas or 2× design space; never mix scales in one manifest. The KWK-10C.3 runtime registry uses the native 1024 × 1024 reference space only; the 400 × 400 space remains a proposal.
- Required anchors: `ground`, `bodyCenter`, `rimCenter`, `faceCenter`, `eyeL`, `eyeR`, `browL`, `browR`, `mouthAnchor`, `shoulderL`, `shoulderR`, `handL`, `handR`, `hipL`, `hipR`, `footL`, `footR`, `davaraCenter`, `accessoryNeck`.
- Every asset declares `canvas`, `anchorId`, `pivot`, `zOrder`, `sourceReferenceSha256` and `extractionTransform`. Davara front and back share canvas, anchor and transform. Hands are separate from arms. An asset without an anchor is not registered. Swapping a part must not move the face.
- Proposed layer order: shadow 0; davara back 10; back arm 20; tumbler body 30; rim 32; body highlight 34; base 40; body/davara occlusion shadow 44; coffee 50; foam 52; legs 55; feet 56; face shadow 60; face group 61–69; davara front 70; davara highlight 72; front arm 80; hand 81; steam 90; accessories 100. Legs sit behind the davara front so feet emerge below its rim; any different reference occlusion is a G2 decision.

### Mascot asset contract

- Component IDs follow `CC01-<CATEGORY>-<SLUG>-<NN>`; character ID `KWK-CH-001`, prefix `CC01`.
- The MVP inventory is 35 image assets (8 body/davara/coffee raster plates, 17 face assets, 10 limb/hand assets), plus 4 optional overlays and procedural steam, shadow and highlight.
- Raster parts are straight-alpha RGBA PNGs with recorded alpha extrema and zero-alpha percentage, no baked background/checkerboard/halo/fringe, shadow either separate or intentionally baked and documented, edges inspected at 200% on dark and light backgrounds, no text/logo/signature/provider watermark, and a shared canvas/anchor with recorded crop offsets.
- Resolution budgets: full-body raster 1024 × 1024; iris 128 × 128 (ceiling 192); hands 256 × 256; arms/legs 384 × 384; feet 256 × 192; coffee/foam 512 × 512; runtime PNG budget ≤ 12 MB (ceiling 16 MB). Avoid many blurred filters per frame and measure render time in KWK-10D.
- The future `src/mascot/mascot-registry.json` records identity, asset sets, assets, anchors, hashes, dimensions, alpha statistics, source reference, extraction transforms and G2 reviews. It must not duplicate episode metadata. Tests validate unique IDs/paths, hash and dimension matches, anchor and z-order presence, davara registration, hand/arm separation, deterministic rest pose and clear failures for broken links or duplicate paths.

### Reference-aligned extraction fallback

Independently produced parts may not align with the approved reference. The mandatory primary path registers the reference once with a recorded similarity transform, builds a reviewed alpha matte, authors part masks, extracts and in-paints hidden areas (marked `reconstructed`), registers every part to shared anchors and compares the recomposition with the reference. Acceptance: silhouette within the KWK-10A ±5% ratio tolerance, face-feature centres within ±2% of body height, identity colour ΔE2000 ≤ 5 under neutral light, no visible rest-pose seam and a human side-by-side at 540p and 1080p. Fallbacks: re-register from at least three landmarks; manual vector trace or repaint; rebuild a face part as SVG over the visible reference shape; re-render a low-resolution limb. If the davara front/back cannot be split, stop: the nesting is an identity anchor. A part that cannot be registered is a G2 failure, never "close enough".

The watermarked reference is never a runtime layer. Every derivative records `sourceReferenceSha256`, extraction transform, mask ID, reconstruction flag and its own hash. Do not feed the reference back into an external image generator; KWK-10C reconstructs locally.

### Approval gates and status

| Gate | Scope | Status |
| --- | --- | --- |
| G1 | Canonical character concept | Visual approval recorded; **administrative record open**. |
| G2 | Reconstruction fidelity | Not opened. |
| G3 | Expression and gesture quality | KWK-10D visually accepted for progression. Formal sign-off unrecorded. |
| G4 | Animation and personality | KWK-10D visually accepted for progression. Formal sign-off unrecorded. |
| G5 | Cinematic integration | Developer approved KWK-10E visuals on 8 December 2026 with the handheld book deferred. |
| G6 | Production readiness | KWK-10F implementation and rehearsal ready for human review. Decision pending. |

KWK-10A design and the KWK-10B.1 brief/rubric are complete. KWK-10B.3 locked the identity visually. KWK-10C.2 preparation is complete pending human review. KWK-10C.3 produced a review-only reconstruction with neutral and rig-demo previews; G2 has not been opened and no approval is claimed. A gate passes only with a named human reviewer, date and recorded decision; a waiver needs a written reason and approver. See the [handoff](KWK_HANDOFF.md#mascot-kwk-ch-001) for current blockers.

### Narration-aligned mascot cue layer

The production capability record lives under `production` in [mascot-registry.json](../src/mascot/mascot-registry.json). It records the G5 visual scope, formal gate state, compatibility rules, placement limits and fallbacks. [mascot-presets.ts](../src/mascot/mascot-presets.ts) supplies 11 named performances and suggested durations through the existing expression and gesture API. The shared rig and original asset registry retain their review-only status.

[mascot-production.ts](../src/mascot/mascot-production.ts) compiles a scene plan to frame windows shared by the CLI and [MascotCueLayer](../src/mascot/MascotCueLayer.tsx). The compiler adds the cue offset to the recording-relative scene start and rounds each boundary at the composition FPS. The single-plan layer uses scene-local time and gives each independent cue its own appearance. The track form mounts on the source clock. Adjacent cues with `continuation: true` share one performer, including across scene cuts. The track retains the idle and blink clock and blends from the preceding sampled face. Gaps and independent cues start new appearances.

An optional `gesture` and `gestureDuration` select a registered body move and its duration using the same cue sampler. The compiler retains the preset defaults for older plans and checks gesture, accessory, point-target, and timing compatibility. The optional `acting` object chooses a face pose and timing. When it omits the emotion it uses the preset's `emotion` mapping. A cue that omits `acting` keeps its preset performance parameters with the selected design's face. Invalid external IDs fail cue validation. Direct component sampling uses neutral for missing or invalid IDs. The existing scene gaze target adds a bounded offset to the pose's gaze. Preset gestures and accessories can play alongside the acting envelope. [Acting options and usage](PRODUCTION_PLAYBOOK.md#facial-acting-kwk-10g)

Normalized protected rectangles reserve artwork and caption space in each format. The compiler checks a conservative character and accessory envelope, including scene-effect motion. It rejects placements that would require automatic fitting. Theme insets can increase the registry margins, and the layer accepts a scene lighting grade. Authors review changing art, caption bounds, depth and reach in actual renders. The layer contributes only visuals. [Production playbook](PRODUCTION_PLAYBOOK.md#8-mascot-production-workflow)

The track samples `move` and appearance offsets on each visible frame against that scene's protected areas. The v02 walk anchors support feet in scene space and connects the shaft to the moving hip in rig space. Travel includes anticipation, alternating steps and a settle. The v02 Vanakkam interpolates toward dedicated wrist and elbow targets in body space. The joined palms share the bow transform, and the davara rim occludes their shoulder sockets. The body gestures use the existing frame-timed envelope and arm IK. An explicit `effect` cue reuses the accessory envelope with a scaled mascot anchor and validates the moving footprint over its cue window. [Scene sampling](../src/mascot/mascot-scene.ts) · [Rig motion](../src/mascot/mascot-animation.ts) · [Greeting pose](../src/mascot/MascotVanakkam.tsx)

### Narration-aligned choreography planning · KWK-15B.2

The [planning reference](../src/mascot/mascot-capabilities.ts) derives IDs from the acting, gesture, accessory and production registries. [Choreography review](../src/mascot/mascot-choreography.ts) joins plan rows to the recording-clock scene and semantic cue exports. It checks coverage, identifiers, time bounds and implementation evidence, then delegates to the existing track compiler for frame timing, placement and compatibility. The CLI emits JSON or a human-readable report. The review classifies repeated combinations and flags longer holds and effects for human inspection.

`MascotCueLayer plans={plans}` consumes the validated production plans at the source-clock origin. V2 `modularGesture` selects the canonical hand pack for one standalone appearance, replaces the legacy gesture and uses the existing symmetric formation/release envelope around the configured hold. Choose the reference-space `side` for one-handed gestures and `count` for G10. Aim the authored fixed gesture with placement and mirroring, or use legacy `pointAt` for dynamic targeting. Use `accessorySide` for an opposite-hand resting magnifier. The timed `effect` field includes heart, bulb and confetti alongside the earlier reaction graphics. Those effects use mascot-relative anchors and respect enter/exit timing. Confetti renders behind the character. Use its optional `backdrop` to select the cinematic palette, including teal pieces on a cream background.

The compiler rejects modular continuations, legacy gesture stacking, live-lens combinations with modular gestures, occupied grip conflicts and steps that overlap an active modular performance. Configure body motion in adjacent appearances or schedule the gesture after travel within one appearance. Existing plans retain their defaults. Footprints are conservative bounds. Human review checks expressive intent, actual occlusion, composition with changing artwork and sync to spoken words. [Workflow](PRODUCTION_PLAYBOOK.md#narration-aligned-choreography)

### Interior intro placement

[Episode assembly](../src/utils/episode-assembly.ts) accepts an optional integer `introAtSourceFrame` strictly inside the source. Content segments carry source offsets. Source frame mapping skips the intro, and reverse mapping returns `null` for the intro, silent hold and outro. Source ranges that cross the intro have two delivery slices. [BrandedEpisode](../src/components/BrandedEpisode.tsx) uses the same segments to trim the source clock for picture, captions and narration. Its separate silent closing picture supplies the existing hold and dissolve.

## Verification boundaries

`npm run typecheck`, `npm test` and `git diff --check` are the common checks; `npm run compositions` is required when registration or metadata changes. The [suite](../tests/) covers format and theme behaviour, deterministic animation and Tamil tokens, cue validation/editing/export, source audio checksum, 12 scenes and 29 nested beats, all four Pillayar Suzhi branding combinations, branded assembly compatibility, delivery timestamp conversion and chapter rules, mocked Groq/whisper.cpp normalization, and mascot preparation manifest integrity. At the 8 December 2026 baseline it runs 69 tests in 12 files and enumerates 50 compositions. Scene-level and release visual QA still relies on Studio, focused rendered frames and human review. Historical media QA helpers and raw transcript artifacts live in ignored directories and may need restoration in a fresh checkout.
