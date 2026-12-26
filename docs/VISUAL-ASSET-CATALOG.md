# KWK Studio visual asset catalog

Use this catalog to choose an engine, find a scene to adapt, render a local clip or check an asset's provenance. Source TypeScript defines the APIs; the [architecture guide](ARCHITECTURE.md) covers engine prop contracts, timing, SVG preparation and extension points. The [episode registry](EPISODE_REGISTRY.md) records creative approvals and publication state.

## Contents

- [Reusable animation engines](#reusable-animation-engines)
- [Choose assets for a new episode](#choose-assets-for-a-new-episode)
- [Start a new episode](#start-a-new-episode)
- [Episode scene index](#episode-scene-index)
- [Reusable filter coffee artwork](#reusable-filter-coffee-artwork)
- [Branding and visual styles](#branding-and-visual-styles)
- [Mascot (KWK-CH-001)](#mascot-kwk-ch-001)
- [Asset directory inventory and attribution](#asset-directory-inventory-and-attribution)
- [Local narration cue review](#local-narration-cue-review)
- [Remotion Studio and local rendering](#remotion-studio-and-local-rendering)
- [Maintain the catalog](#maintain-the-catalog)

## Reusable animation engines

All eight engines live in [src/engines/](../src/engines/) and are frame-driven. Times are seconds from the containing `Sequence`'s local frame zero. Previews are 1920 × 1080 at 30 FPS and 3.6 seconds; `AnimationShowcase` plays all eight in 28.8 seconds. See [Architecture](ARCHITECTURE.md#reusable-animation-engines) for every prop, default and limitation.

| Engine | Use | Required inputs | Studio ID |
| --- | --- | --- | --- |
| `StrokeDrawing` | Progressive path drawing | `artwork`, `duration` | `StrokeDrawingPreview` |
| `KineticTypography` | Word/line reveals with emphasis | `text`, `lang` | `TypographyPreview` |
| `ConceptDiagram` | Data-driven cards, links, groups, labels | `viewBox`, `nodes` | `ConceptDiagramPreview` |
| `LayeredIllustration` | Parallax layers, reveals, camera | `width`, `height`, `layers` | `LayeredIllustrationPreview` |
| `AmbientEffects` | Steam, flame, glow, particles, drift | `viewBox`, `effects` | `AmbientEffectsPreview` |
| `ShapeAnimation` | Draw/expand circles, lines, paths | `viewBox`, `shapes` | `ShapeAnimationPreview` |
| `PaperAnimation` | Notebook, page-turn, scroll surfaces | `children`, `duration` | `PaperAnimationPreview` |
| `Transition` | Crossfade, wipe, paper, ink, scale, slide | `from`, `to`, `duration`, `effect` | `TransitionPreview` |

Named styles: `traditionalInk`, `pencilSketch`, `chalkboard`, `goldenDevotional`, `parchment`, `layeredPaperCut`, `modernInfographic`. Stroke presets `ink`/`pencil`/`chalk`/`gold`; paper presets `clean`/`parchment`/`sketchbook`.

## Choose assets for a new episode

| Need | Reuse | Episode-owned inputs |
| --- | --- | --- |
| Layout and typography | [Stage](../src/components/Stage.tsx), [theme presets](../src/theme/theme.ts), [Tamil fonts](../src/theme/tamilFonts.ts), `KineticTypography` | Palette, language-marked copy, framing, type scale. The Pillayar Suzhi brown-and-gold treatment stays in its episode. |
| Animated illustration | `StrokeDrawing`, `LayeredIllustration`, `ShapeAnimation`, `PaperAnimation`, `AmbientEffects`, shared SVGs in [src/illustrations/](../src/illustrations/) | Authored/approved artwork, paths and cues. Episode 01's portrait, reference and mark trace are its dependencies. |
| Concept sequence and handoffs | `ConceptDiagram`, `Transition` | Text, scene order, overlap and reveal timing from approved cues. |
| Channel identity | [Branding](../src/components/Branding.tsx), supplied [marks and clips](../public/branding/) | Which assets appear, cue timing, safe placement. |
| Long-form production branding | [BrandedEpisode](../src/components/BrandedEpisode.tsx), [production branding timing](../src/utils/production-branding.ts) | `contentFrames`, the episode as `children`, a silent `closingPicture`. |

Start with shared components and confirm props against source. Treat Pillayar Suzhi compositions as production references. Use a separate episode folder and composition ID for a new cut.

## Start a new episode

Agree on the episode crux and obtain human approval of the rough narrative flow before generating episode-specific artwork. Then use the shared inventory above to plan what to reuse and source. [Pre-production workflow](PRODUCTION_PLAYBOOK.md#episode-production-workflow)

```powershell
npm run scaffold:episode -- 002-generations "Generations"
npm run scaffold:episode -- 002-generations "Generations" --register
```

Creates `src/episodes/002-generations/` (reviewer config, storyboard, timing, `EPISODE.md`, placeholder scene) and `public/episodes/002-generations/`. The registered preview is `Generations-S01`, an adjustable 1920 × 1080, 30 FPS placeholder using `Stage` and the shared `parchment` preset. Existing IDs, reused episode numbers and registered prefixes are refused; `--composition-prefix <Prefix>` overrides the title-derived prefix. [Full intake workflow](PRODUCTION_PLAYBOOK.md#1-episode-intake)

```powershell
npm run render -- Generations-S01 renders/002-generations/Generations-S01-540p.mp4 --scale=0.5
```

## Episode scene index

The episode guides and storyboards own full scene prose, timing and approval records. This index is for finding the source and the renderable ID.

### Pillayar Suzhi scene catalog

The [scene registry](../src/episodes/001-pillayar-suzhi/previews.tsx) maps preview IDs to components. Individual previews are unbranded and take `seconds`. The [narrated cut](../src/episodes/001-pillayar-suzhi/NarratedCut.tsx) adds approved expansions and uses [visual timing](../src/episodes/001-pillayar-suzhi/visual-timing.ts). Render commands use exact Studio IDs.

| Scene | Source and artwork | Engines / reuse | Studio ID |
| --- | --- | --- | --- |
| S01 Welcome over coffee | `Welcome` in [scenes.tsx](../src/episodes/001-pillayar-suzhi/scenes.tsx); [Coffee.tsx](../src/episodes/001-pillayar-suzhi/artwork/Coffee.tsx); [FilterCoffeeSet.tsx](../src/illustrations/FilterCoffeeSet.tsx) | `LayeredIllustration`, `KineticTypography`. Morning room; paper exit to S02. Replace greeting or coffee options for another opener. | `PillayarSuzhi-S01` |
| S02 Notebook and handwriting | `Notebook`; [Paper.tsx](../src/episodes/001-pillayar-suzhi/artwork/Paper.tsx); [PillayarSuzhiMark.tsx](../src/episodes/001-pillayar-suzhi/artwork/PillayarSuzhiMark.tsx) | `PaperAnimation`, `StrokeDrawing`. Accepted artistic stroke order; reuse page with new paths. | `PillayarSuzhi-S02` |
| S03 The two questions | `Questions` in scenes.tsx; SVG guide arcs and `questionInk` | `KineticTypography`, `StrokeDrawing`. Change text, keywords, highlight or underline for a hook. | `PillayarSuzhi-S03` |
| S04 Royal Golden Ganesha | [RoyalGoldenBlessings.tsx](../src/episodes/001-pillayar-suzhi/RoyalGoldenBlessings.tsx); masks in [RoyalGoldenGanesha.tsx](../src/episodes/001-pillayar-suzhi/artwork/RoyalGoldenGanesha.tsx); [ganesha-golden.jpg](../public/episodes/001-pillayar-suzhi/ganesha-golden.jpg) | Masked raster reveal, `AmbientEffects`, `KineticTypography`. Masks are aligned to this JPEG; redraw for another image. | `PillayarSuzhi-S04` |
| S05 Ganesha and Om | `Resemblance`; [Ganesha.tsx](../src/episodes/001-pillayar-suzhi/artwork/Ganesha.tsx); [ganesha-om-reference.png](../public/episodes/001-pillayar-suzhi/ganesha-om-reference.png) | `StrokeDrawing` with trunk curling to viewer's left; Om is the font's `ௐ` (U+0BD0). | `PillayarSuzhi-S05` |
| S06 A-U-M diagram | `Aum` in scenes.tsx; inline SVG tracks/ring | `ConceptDiagram`; separate emphasis ring and Om caption. Change labels/colors for another sequence. | `PillayarSuzhi-S06` |
| S07 Another interpretation | `PageTurn` in scenes.tsx; inline SVG rules/ornament | `PaperAnimation` parchment turn; change colors, duration, border, caption. | `PillayarSuzhi-S07` |
| S08 The circle | `Forms step={0}`; shared mark trace of [pillayar-suzhi-reference.jpg](../public/episodes/001-pillayar-suzhi/pillayar-suzhi-reference.jpg) | Drafting-field mask closes; `KineticTypography`. Crossfade into S09. | `PillayarSuzhi-S08` |
| S09 The expanding curve | `Forms step={1}`; shared mark trace | Loop holds as outer curve grows; same coordinates. Recolor active mask for another explanation. | `PillayarSuzhi-S09` |
| S10 Extension and completed mark | `Forms step={2}`; shared mark trace | Extension draws, lower bars complete, recap. Bars have no separate script meaning. | `PillayarSuzhi-S10` |
| S11 From seed to plant | `Effort`; [Growth.tsx](../src/episodes/001-pillayar-suzhi/artwork/Growth.tsx) | `ShapeAnimation`, `LayeredIllustration`, `AmbientEffects`, `KineticTypography`. `Growth` takes `seconds` and `beat`. | `PillayarSuzhi-S11` |
| S12 Farewell and engagement | `Closing`, `Engagement`; [Coffee.tsx](../src/episodes/001-pillayar-suzhi/artwork/Coffee.tsx); `FilterCoffeeSet`; inline icons | `LayeredIllustration`, `KineticTypography`. Evening set on the right, slower steam; adjust independently of text. | `PillayarSuzhi-S12` |

Example: `npm run render -- PillayarSuzhi-S11 renders/S11.mp4`. For S04 and S05 stills, see the [episode guide](../src/episodes/001-pillayar-suzhi/EPISODE.md#local-rendering).

### Generations scene catalog

Episode 02 (`002-generations`) uses the `cinematic` theme at 1920 × 1080 with [narration.mp3](../public/episodes/002-generations/narration.mp3) at source speed and zero offset. [Scene cues](../src/episodes/002-generations/audio-sync/cue-scenes.json) own FPS and approved boundaries; [visual cues](../src/episodes/002-generations/audio-sync/visual-cues.json) anchor picture beats.

- **S01 Time Machine opening:** [S01Opening.tsx](../src/episodes/002-generations/scenes/S01Opening.tsx) composes eight overlapping beat `Sequence`s inside one full-bleed `<svg>`, with narration via `<Audio>` and a local `Beat` wrapper for crossfades. Every visual layer is SVG, so each `Sequence` sets `layout="none"`; otherwise Remotion's `AbsoluteFill` wrapper invalidates the SVG subtree. Beats: workshop/hero, Pillayar Suzhi callback, mechanical activation, letter nostalgia, WhatsApp ticks, bilingual title, technology/tradition/culture montage, departure vortex with reverse clock and 1928 landing. Plates: `gen-tm-02-workshop.png`, `gen-tm-03-hero.png` (RGBA), `gen-tm-04-control-panel.png` from [time-machine artwork](../public/episodes/002-generations/artwork/time-machine/). Render `Generations-S01`.
- **S02–S04 analog:** `Generations-S02` [S02SilentGeneration.tsx](../src/episodes/002-generations/scenes/S02SilentGeneration.tsx) village/trade/courtyard plates, isolated farmer/potter/tool/elder layers, editable newspaper, letter, radio. `Generations-S03` [S03BabyBoomers.tsx](../src/episodes/002-generations/scenes/S03BabyBoomers.tsx) town/family plates, career cards, telegram, radio, CRT. `Generations-S04` [S04GenerationX.tsx](../src/episodes/002-generations/scenes/S04GenerationX.tsx) living room, editable CRT, VCR-to-mobile pan, campus/office/workshop art, milestone cards.
- **S05–S10 digital:** `Generations-S05` [S05Millennials.tsx](../src/episodes/002-generations/scenes/S05Millennials.tsx) home/rooftop/startup plates with CRT, dial-up, keypad, satellite TV. `Generations-S06` [S06GenerationZ.tsx](../src/episodes/002-generations/scenes/S06GenerationZ.tsx) lifestyle/study/office plates with phone, social, banking, UPI, overseas work. `Generations-S07` [S07GenerationAlpha.tsx](../src/episodes/002-generations/scenes/S07GenerationAlpha.tsx) home/lab plates, touch learning, streaming, AI, VR headset, robotic arm. `Generations-S08` [S08ReturnToPresent.tsx](../src/episodes/002-generations/scenes/S08ReturnToPresent.tsx) returns through the portal, holds on the Beta family. `Generations-S09` [S09Reflection.tsx](../src/episodes/002-generations/scenes/S09Reflection.tsx) courtyard family with notebook/tablet/kolam motifs. `Generations-S10` [S10Closing.tsx](../src/episodes/002-generations/scenes/S10Closing.tsx) workshop, Tamil prompts, engagement, teaser, optional circular mark. `Generations-Content` assembles S01–S10 with continuous narration and the farewell hold ([timing](../src/episodes/002-generations/timing.ts)); `Generations-Episode` is the branded cut ([composition](../src/episodes/002-generations/Episode.tsx)).
- **Shared components:** [SceneCanvas](../src/episodes/002-generations/components/SceneCanvas.tsx) hosts full-bleed SVG and trims narration per scene; the integration cut disables scene audio via `withAudio`. [GenerationTitle](../src/episodes/002-generations/components/GenerationTitle.tsx) (optional `yearPlate`, default `accentDeep`), [PeriodFigure](../src/episodes/002-generations/components/PeriodFigure.tsx) and [TimeMachineTransition](../src/episodes/002-generations/components/TimeMachineTransition.tsx) provide titles, figures and cohort handoffs. [AnalogArtwork.tsx](../src/episodes/002-generations/components/AnalogArtwork.tsx) supplies `ArtworkShot` (registered `assetId`, camera options, fallback, camera-following overlays), `ArtworkBox` and `PlateScreen` with `village`/`town`/`home` grades. [DigitalScene](../src/episodes/002-generations/components/DigitalScene.tsx) stages plates and cue sequences with vector fallbacks; [DigitalDevices.tsx](../src/episodes/002-generations/components/DigitalDevices.tsx) provides CRT, handset, phone, tablet, laptop and TV shells with editable screens.
- **Cue and artwork sources:** [Analog cue starts](../src/episodes/002-generations/audio-sync/analog-cues.ts), [digital cue windows](../src/episodes/002-generations/audio-sync/digital-cues.ts), [visual cues](../src/episodes/002-generations/audio-sync/visual-cues.json), [artwork registry](../src/episodes/002-generations/artwork/artwork-registry.json) (46 master-pack originals), [cue-to-asset map](../src/episodes/002-generations/audio-sync/cue-artwork-map.json). The [storyboard](../src/episodes/002-generations/STORYBOARD.md#remotion-review) lists focused render commands.
- **Props:** S05–S10 previews accept `withAudio: false` and a `theme` with optional `background`, `surface`, `accent`, `foreground`; the full cut takes theme overrides by scene ID. S10 and the full cut accept `showClosingMark: false`. Example: `{"theme":{"S10":{"accent":"#91e6e1"}},"showClosingMark":false}`.

### Production character direction

[Guide and episode workflow](production/KWK_CHARACTER_DIRECTION_GUIDE.md) · [production contours and IDs](../src/character/kamala.ts) · [original Kamala manifest](../public/shared/kamala/manifest.json) · [framing](../src/character/presentation.ts) · [scene and phrase decisions](../src/character/direction.ts) · [artifact adapter](../src/character/artifacts.ts) · [KamalaLayer](../src/character/KamalaLayer.tsx).

Use E01–E15 for medium expressions and G01–G12 for smaller upper-body gestures. The registry approves only those supplied PNGs and their original sheet coordinates. The existing V5.1 image limits apply at Full HD. The [guide](production/KWK_CHARACTER_DIRECTION_GUIDE.md#stage-to-v51) covers normalized staging, scale, foreground edges and reading areas. The layer reuses the existing scene accessories, confetti, effects and diagram arrow. New scenes mount a compiled track inside their Sequence. The layer has no standalone Studio ID. Review the same episode ID and its approved source clock.

## Mascot Introduction staging

**KWK-EP03-CinematicStaging** renders EP03 with the authored Tamil room dressing and the supplied E02 tabletop. The approved opening shows the peek, hospitality and face reveal before the official intro, followed by the v02/R2 walk and Vanakkam. The episode-local tabletop coordinates register the copper davara, the notebook that opens into E07 and the folded naming card. The [imagination sequence](../src/episodes/003-mascot-intro/ImaginationJourney.tsx) highlights each of the six PNGs in its own grid position and retains the Tamil labels through the accumulation. The [naming panel](../src/episodes/003-mascot-intro/NamingInvitation.tsx) and [signature slogan](../src/episodes/003-mascot-intro/CoffeeCorner.tsx) build in two spoken steps. [Composition](../src/episodes/003-mascot-intro/Episode003Staging.tsx) · [Performance cues](../src/episodes/003-mascot-intro/staging-timing.ts) · [Table coordinates](../src/episodes/003-mascot-intro/tabletop.ts) · [Branded assembly](../src/episodes/003-mascot-intro/review-timing.ts)

The focused R2 opening is approved and retained in its existing review directory. [R2 approval and files](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#kwk-12d3a-r2-revised-opening-and-reveal)

Render a gathered-journey still with `npm exec -- remotion still src/index.ts KWK-EP03-CinematicStaging renders/kwk12e-repro/six-topics.png --frame=2550`. Use the [remaining-performance review command](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#kwk-12d3b-remaining-performance-review) for the excerpt after the locked opening and reveal.

Use the same composition with the default `grade: "cool"` and the complete registered range for delivery. E01 remains registered for provenance and historical comparison. [Reproduction render command](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#reproduce-the-full-hd-render)

[TamilCoffeeRoom](../src/illustrations/TamilCoffeeRoom.tsx) exposes `light` for the shot's window and tabletop illumination, `quiet` for reduced room detail behind type, and `coffee` for the live prop layer. `coffeeDetail` increases coffee and steam detail for the insert, and `steamOffset` is a frame offset that preserves phase across opening cuts. Episode-local transforms own the camera.

The KWK-12C review and KWK-12D.1 artwork briefs document earlier iterations. The final implementation uses the authored R2 room and approved D.3B staging. [Final artwork and capability use](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#final-artwork-and-capability-use) · [Historical creative direction](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#kwk-12d1-creative-enhancement-direction)

**KWK-11B-CinematicReview** is the longer montage with the canonical v02 R2 performer, filter coffee set, review tabletop, and official branding clips. The Studio composition accepts an optional `introAtSourceFrame` input prop and uses the active [source-clock configuration](../src/episodes/003-mascot-intro/review-timing.ts). The original exported video retains the first hand and walk treatments. [Original review and timecodes](../src/episodes/003-mascot-intro/KWK-11B-implementation-and-review.md#cinematic-review)

**KWK-11B2-CinematicReview** renders the fixed reveal and personality excerpt from the [source-clock configuration](../src/episodes/003-mascot-intro/review-timing.ts) and [active cue sheet](../src/episodes/003-mascot-intro/audio-sync/mascot-cues.json). It takes no input props. The **KWK-11B1-CinematicReview** Studio ID uses the same live excerpt, and the archived KWK-11B.1 MP4 records the previous motion. [KWK-11B.1 export and stills](../src/episodes/003-mascot-intro/KWK-11B1-correction-report.md) · [KWK-11B.2 render commands and timecodes](../src/episodes/003-mascot-intro/KWK-11B1-correction-report.md#kwk-11b2-final-performance-review)

The v02 greeting uses a [dedicated bilateral pose](../src/mascot/MascotVanakkam.tsx) over the canonical plates. The user-supplied Gemini image records posture, proportions and wrist alignment as reference-only provenance. Its original watermark stays on the reference image. The greeting is drawn in the rig and the reference image is excluded from the runtime. Optional dots, question mark, sparkles and exclamation use the existing [accessory renderer](../src/mascot/MascotAccessoryView.tsx) and cue validation. [Posture reference](../public/branding/mascot_assets/mascot_vanakkam_reference.png) · [Gesture and staging options](MASCOT_CAPABILITY_REFERENCE.md#kwk-11b2-body-gestures-and-staging)

### KWK-11B.3C.1 cinematic artwork pack

`cinematic-v1` is registered for review under the canonical v02 design. It contains joined and independent Vanakkam hands, a question mark, exclamation mark, heart, book, 12 confetti sprites, three brass thought spheres, a magnifier frame and aperture, and three bulb layers. The glass overlay and emission mask are diagnostic. The manifest owns source hashes, alpha bounds, crop transforms, pivots, contacts and compositing order. The book has two candidate supports with held use deferred. Current Studio compositions keep their existing accessory and greeting implementations. [Shared manifest](../public/shared/mascot/characters/KWK-CH-001/v02/cinematic-v1/manifest.json) · [Artwork intake report](../src/episodes/003-mascot-intro/KWK-11B3C1-asset-intake-report.md)

Use the local approved originals in `artwork-inbox/kwk11b3c/`. Regenerate stills in `renders/kwk11b3c1/` and verify the derivative pixels with Pillow and NumPy.

```powershell
python scripts/prepare-mascot-cinematic.py
python scripts/prepare-mascot-cinematic.py --verify
```

### KWK-11B.3C.2 cinematic integration review

`KWK-Mascot-CinematicV1Review` is the silent Full HD internal review. The [review composition](../src/mascot/MascotCinematicV1Review.tsx) owns its shot windows. Use `artworkPack="cinematic-v1"` on `KWKCh001Mascot` with the v02 design. The [arm rig](../src/mascot/KWKCh001Mascot.tsx) uses the canonical brass textures for the reach. [Cinematic artwork rendering](../src/mascot/MascotCinematicArtwork.tsx) uses the registered palm, lens, glass, and accessory crops. Existing composition defaults keep their established performances.

| Input | Review usage |
| --- | --- |
| `artworkPack` | On v02, selects the opt-in greeting and cinematic accessories. |
| `kind: "magnifier", anchor: { space: "hand", side: "L" }, inspect: true` | Raises the lens to the corresponding eye. The same geometry supports `"R"` and both stage orientations. Use the default 296 reference-pixel long axis for the authored inspection. |
| `kind: "confetti", backdrop: "cream"` | Gold and teal on cream. Use `"teal"` for gold and cream. `"coffee"` and `"episode"` also use gold and cream. |
| Review `backdrop` prop | `"varied"` is the default. Use `"cream"`, `"coffee"`, `"teal"` or `"episode"` for a fixed palette comparison. |
| `kind: "book", anchor: { space: "scene", position: { x: .71, y: .62 } }` | Standalone storytelling shot. The manifest retains the two proposed support points for a future grip review. |

```powershell
npm run render -- KWK-Mascot-CinematicV1Review renders/kwk11b3c2/KWK-Mascot-CinematicV1Review.mp4 --muted
npx remotion still src/index.ts KWK-Mascot-CinematicV1Review renders/kwk11b3c2/bulb-teal-lit.png --frame=880 --props='{"backdrop":"teal"}'
```

[Integration and rendered evidence](../src/episodes/003-mascot-intro/KWK-11B3C2-integration-report.md) · [Capability reference](MASCOT_CAPABILITY_REFERENCE.md#kwk-11b3c2-cinematic-v1-review)

### KWK-11B.3C.3 continuous performance review

`KWK-Mascot-PerformanceReview` is the canonical human-approved KWK-11B.3C.3R1 performance reference. Preserve the [approved silent MP4](../renders/kwk11b3c3r1/KWK-Mascot-PerformanceReview-R1-Final.mp4). It runs 65.000 seconds at 1920 × 1080 and 30 fps. The [capability registry](../src/mascot/mascot-registry.json) records the exact approved file and SHA-256. The [review composition](../src/mascot/MascotPerformanceReview.tsx) supplies the room, glint and educational diagram. The [review cues](../src/mascot/mascot-performance-review.ts) own duration, timing, camera and protected layout. Keep the [v02 assets and cinematic-v1 pack](../public/shared/mascot/characters/KWK-CH-001/v02/) with the shared [cue layer](../src/mascot/MascotCueLayer.tsx), [camera sampler](../src/mascot/mascot-camera.ts) and [motion audit](../src/mascot/mascot-motion-audit.ts).

From the retained checkout, install dependencies with `npm ci` if needed. The verification used Node 26.3.0, npm 11.16.0 and Remotion 4.0.548 with local Chromium. On Windows, use a workspace-local temp path and allow local Chromium loopback. Write the reproduction beside the approved file.

```powershell
$out = 'renders/kwk11b3c3r1'
New-Item -ItemType Directory -Force $out | Out-Null
$env:TEMP = (New-Item -ItemType Directory -Force .cache/kwk-remotion-temp).FullName
$env:TMP = $env:TEMP
npm run render -- KWK-Mascot-PerformanceReview "$out/reproduction-check.mp4" --muted --concurrency=6
npm run mascot:qa -- --performance-review
```

The review defaults to `cinematicPolish: true`. This opts the existing v02 cinematic pack into the refined Vanakkam handoff and coordinated discovery lighting. Pass `--props='{"cinematicPolish":false}'` to render the earlier performance for comparison. Other cue layers and mascot compositions opt in explicitly.

[Modes and cue fields](MASCOT_CAPABILITY_REFERENCE.md#kwk-11b3c3-continuous-performance) · [Final polish evidence](../src/episodes/003-mascot-intro/KWK-11B3C2-integration-report.md#kwk-11b3c3r1-final-cinematic-polish)

### Banking KYC visual kit and review

EP04 resolves the twenty original Gemini PNGs (A01–A20) through `assets` in the [asset registry](../src/episodes/004-banking-kyc/artwork/artwork-registry.json), with paths, dimensions and hashes. The episode-owned [BankingVisualKit and smartphone](../src/episodes/004-banking-kyc/artwork/ARTWORK-PRODUCTION-MANIFEST.md#bankingvisualkit) provide six distinct SAMPLE specimens, supporting documents, physical checks and digital KYC simulations. Studio ID `KWK-EP04-BankingVisualShowcase` uses the review clock in [showcase source](../src/episodes/004-banking-kyc/BankingVisualShowcase.tsx). [Showcase render and still commands](../src/episodes/004-banking-kyc/artwork/ARTWORK-PRODUCTION-MANIFEST.md#kwk-14b-review-outputs) · [Showcase approval](../src/episodes/004-banking-kyc/EPISODE.md#kwk-14b-visual-review-gate)

Studio ID `KWK-EP04-BankingKYC` is the branded Full HD production composition. [BankingEpisode](../src/episodes/004-banking-kyc/BankingEpisode.tsx) stages the branch, OVD gallery, discovery landscapes, physical desk, digital examples and sign-off. [BankingStory](../src/episodes/004-banking-kyc/BankingStory.tsx) owns the coffee-to-bank opening shots, title reveal and human-story shot framing. [BankingMascot](../src/episodes/004-banking-kyc/BankingMascot.tsx) owns the source-clock expressions, gestures, gaze and accessories over the approved rig. The [episode timing](../src/episodes/004-banking-kyc/episode-timing.ts) controls duration, cue starts and the interior intro. This composition takes no props. [Mascot direction](../src/episodes/004-banking-kyc/STORYBOARD.md#kwk-14c2-mascot-direction) · [Episode command and human creative approval gate](../src/episodes/004-banking-kyc/EPISODE.md#kwk-14c2-human-creative-approval-gate)

KWK-14C.4 restores the original A06 gallery and A13 tabletop framing. The Gemini source marks are preserved. The selected deliverable is the existing branded KWK-14C.2 encode. [Production master and verification](../src/episodes/004-banking-kyc/EPISODE.md#kwk-14c4-production-closure) · [Superseded Cloudflare experiment](../src/episodes/004-banking-kyc/artwork/ARTWORK-PRODUCTION-MANIFEST.md#kwk-14c3-cloudflare-artwork-replacement)

### Everyday AI artwork intake (EP05)

EP05 has 31 owner-supplied cinematic PNG plates in `public/episodes/005-everyday-ai/artwork/` for its six domestic AI scenarios. [Intake manifest](../src/episodes/005-everyday-ai/artwork/intake-manifest.json) records paths, dimensions and hashes. The [artwork coverage and provenance record](../src/episodes/005-everyday-ai/artwork/ARTWORK-PRODUCTION-MANIFEST.md) links the two source batches and documents final-version lineage questions. [Proposed scene and mascot staging](../src/episodes/005-everyday-ai/STORYBOARD.md) reuses existing phone, branding, animation and mascot capabilities where appropriate. Planning only. No Studio ID or render command is registered for EP05 yet.

### Everyday AI production pilot (EP05-02)

[Episode visual kit](../src/episodes/005-everyday-ai/EverydayAI.tsx) and [AI demonstration layouts](../src/episodes/005-everyday-ai/AIDemonstration.tsx) reuse A01–A31, local Tamil fonts, official branding and canonical mascot V2. Studio IDs: KWK-EP05-Pilot, KWK-EP05-D01 through KWK-EP05-D06 (default props id and sample=true), KWK-EP05-D03-Narrated, KWK-EP05-D06-Narrated, and KWK-EP05-Pointing (the source-clock S04b mascot performance). The narrated samples use original audio for fraction and birthday phrase cues. [Canonical timeline](../src/episodes/005-everyday-ai/timeline.ts) and [scene manifest](../src/episodes/005-everyday-ai/scene-manifest.json) own timing.

Example local render: `npm run render -- KWK-EP05-Pilot renders/ep05-02/KWK-EP05-Pilot.mp4`. For a layout review replace the ID with the corresponding sample ID and choose its output MP4. Full HD / 30 FPS. No live service or new artwork required. [Pilot review gate](../src/episodes/005-everyday-ai/EPISODE.md#kwk-ep05-02--production-pilot-and-owner-visual-review).
### Everyday AI pilot revision V2

The episode-local [cinematic revisions](../src/episodes/005-everyday-ai/PilotVisualsV2.tsx) use original A01–A31 and the canonical v02 mascot. [Reusable demonstration shell, prompt interaction and audio](../src/episodes/005-everyday-ai/PilotDemoV2.tsx) support whole-word Tamil entry, processing, confirmation and result exploration. The interaction timing and typing cue marks are defined in [timeline.ts](../src/episodes/005-everyday-ai/timeline.ts). D01 V2 adds recipe option cards, a selected result and staged recipe instructions. The four approved WAVs are in `public/episodes/005-everyday-ai/audio-v2/`, with source hashes and gain recorded in the [episode guide](../src/episodes/005-everyday-ai/EPISODE.md#kwk-ep05-pilot-revision-v2). The V1 IDs and all five other demonstration layouts remain available.

Studio IDs `KWK-EP05-D01-V2` (24-second demonstration) and `KWK-EP05-Pilot-V2` (branded pilot), Full HD / 30 FPS. `EverydayAIPilot` defaults to revision 1, and the V2 composition uses `{"revision":2}`. `DemoShell` accepts a title and children. `PromptInteraction` accepts prompt lines, elapsed time, typing end, submitted/processing state, and optional input artwork. `DemoAudio` accepts interaction timing with duration, typing cue marks, submission and answer times, and optional episode audio music filename. Mount it inside a narration-free sequence.

```powershell
npm run render -- KWK-EP05-D01-V2 renders/ep05-v2/KWK-EP05-AI-Demo-Preview-V2.mp4
npm run render -- KWK-EP05-Pilot-V2 renders/ep05-v2/KWK-EP05-Pilot-Review-V2.mp4
```

### EP05 story-driven choreography review

Studio IDs `KWK-EP05-Pilot-Choreography` (6,594 frames) and `KWK-EP05-ChoreographyReview` (21,726 frames), Full HD / 30 FPS, opt in with `revision: 3` and the latter with `full: true`. The [story plan](../src/episodes/005-everyday-ai/mascot-plan.json) and [choreography staging](../src/episodes/005-everyday-ai/PilotVisualsV2.tsx) preserve the source-clock spans and existing demonstration layouts. Previous pilot IDs use the [baseline plan](../src/episodes/005-everyday-ai/mascot-plan-pilot-baseline.json). The new review adds protected picture margins and approved V2 gestures, timed cinematic artifacts, and independent `knowledge-book.png` artwork. A full-length review composition supplies provisional existing downstream scenes for cue inspection. [Choreography direction, hold audit and still validation](../src/episodes/005-everyday-ai/STORYBOARD.md#story-driven-mascot-v2-choreography-review).

```powershell
npm exec -- remotion still src/index.ts KWK-EP05-ChoreographyReview renders/ep05-choreography/S10e-example.png --frame=21477 --scale=0.5
```

### EP05 visual storytelling rework

The owner-approved [visual rework plan](../src/episodes/005-everyday-ai/VISUAL_REWORK_PLAN.md) is implemented in the episode-owned [story picture system](../src/episodes/005-everyday-ai/StoryVisuals.tsx), wired through [PilotVisualsV2](../src/episodes/005-everyday-ai/PilotVisualsV2.tsx). `Stage` accepts an artwork ID plus a named plate motion (`push`, `pull`, `left`, `right`, `rise`, `settle`, `still`), a shade side and an optional grade; `CrossPlate`, `PlateTimeline` and `CyclePlate` own motivated in-shot transitions; `Caption`, `Chip`, `Panel`, `CountValue` and `Meter` are the shared information surfaces. Scene entries are selected by shot ID through `storyScene(id)`.

No Studio ID changes. `KWK-EP05-ChoreographyReview` remains the 21,726-frame Full HD / 30 FPS full review (opt in with `{"revision":3,"full":true}`); `KWK-EP05-Pilot-Choreography` keeps its 6,594-frame pilot cut. The source clock, narration, demonstration content and mascot plan are unchanged. S04-S10 use the new scenes; S01-S03 keep the reviewed V2 picture. Full-length review render:

```powershell
npm run render -- KWK-EP05-ChoreographyReview renders/ep05-rework/KWK-EP05-VisualRework.mp4
```

## KWK Topic Artwork Pack V1

The [manifest](../public/shared/artwork/topics/v1/manifest.json) records six approved topic illustrations, their ChatGPT Image Generation provenance, palette, source hashes, paths and proportional display windows. The PNGs are original bytes. [TopicArtwork](../src/illustrations/TopicArtwork.tsx) accepts `asset`, `width` and `height` in pixels. Select the asset by ID in `topicArtworkPack.assets`; use its Tamil name in a separate `lang="ta"` element. The component limits scaling to native resolution.

## KWK Koffee Corner Environment Pack V1

The [environment manifest](../public/shared/artwork/environments/koffee-corner/v1/manifest.json) records the six PNGs, presentation windows, alpha measurements, source hashes and provenance. [CinematicEnvironment](../src/illustrations/CinematicEnvironment.tsx) accepts `grade` (`cool` or `original`), `camera` (`x`, `y`, `zoom`, optional `slide` in composition pixels where applicable), `backgroundDrift`, `tabletopOnly`, and layer content via `midground`, `performance`, `foreground` and `atmosphere`. `roomFraming` provides wide, medium and close presets. `EnvironmentArtwork` uses a proportional manifest window and `EnvironmentBackdrop` handles the E01 room and E07 imagination plates. `TableContact` adds a contact shadow anchored to the table plane. E01 retains its visible Gemini mark.

[EP03 staging](../src/episodes/003-mascot-intro/Episode003Staging.tsx) uses E02, E03, E06 and E07 for the tabletop, dressing and imagination sequence. The R2 set uses authored TamilCoffeeRoom architecture with EP03 dressing. E01 remains in the source pack and the historical comparison. Render `KWK-EP03-CinematicStaging` at the registered size. Default `grade` is `cool`. For a matched original-grade still, use `--props='{ "grade": "original" }'` at the same frame. [Final artwork and capability use](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#final-artwork-and-capability-use) · [Reproduction command](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#reproduce-the-full-hd-render)

## Reusable Tamil coffee room

[TamilCoffeeRoom](../src/illustrations/TamilCoffeeRoom.tsx) draws a 1920 × 1080 SVG room with a window, niche, textured tabletop and optional `FilterCoffeeSet` on the ground line. Set `architectureOnly` to omit the SVG table, cloth and coffee when compositing E02. Set `coffee={false}` to omit only the coffee, `quiet` to soften the architectural detail and `light` from 0 to 1 to vary the window-light pool. Camera transforms and performer placement belong to the caller.

## Reusable filter coffee artwork

[src/illustrations/FilterCoffeeSet.tsx](../src/illustrations/FilterCoffeeSet.tsx) exports `FilterCoffeeSet`, `FilterCoffeeSetProps` and `FilterCoffeePalette`. It is a native SVG group; mount it inside an SVG or as SVG content in `LayeredIllustration`. Position anchors the davara underside. Leave vertical space for steam and horizontal space for the tabletop shadow. At scale 1 the davara is about 300 SVG units wide.

| Property | Default | Use |
| --- | --- | --- |
| `material` | `"polishedBrass"` | `"agedBrass"` muted gold, `"copper"` warm red. |
| `palette` | Material palette | Any subset of `darkMetal`, `midMetal`, `gold`, `lightMetal`, `specular`, `coffee`, `crema`, `foam`, `steam`, `shadow`. |
| `coffeeLevel`, `froth` | `0.83`, `0.5` | 0–1. Level 0 empties the tumbler and suppresses steam; froth controls foam ribbons/bubbles. |
| `steamIntensity`, `steamOpacity`, `steamSpeed` | `0.75`, `0.66`, `1` | Strand visibility, transparency, nonnegative motion multiplier. |
| `highlightIntensity`, `shadowIntensity` | `0.78`, `0.76` | 0–1 specular accents and contact shadows. |
| `position`, `scale` | `[0, 0]`, `1` | Anchor in parent SVG units; uniform scale for art, steam, shadow. |
| `duration` | `4` seconds | Steam lifetime and reveal cap; the set holds after reveal. |
| `reveal`, `revealDuration` | `"none"`, `0.65` seconds | `"fade"` or `"settle"` from local frame zero. |

```tsx
<svg viewBox="0 0 960 540" width="100%" height="100%">
  <FilterCoffeeSet position={[620, 425]} material="agedBrass" coffeeLevel={0.7} froth={0.35}
    steamIntensity={0.5} duration={6} reveal="settle" revealDuration={0.9} />
</svg>
```

In Studio, `PillayarSuzhi-S01` shows the morning table and `PillayarSuzhi-S12` the evening sign-off. In a new episode, add the group to the scene SVG and tune position/scale for the safe area; the scene owns layout and narration.

## Branding and visual styles

- **Channel branding:** [public/branding/](../public/branding/) holds `logo.png`, `logo-circular.png`, `watermark.png`, `intro.mp4`, `outro.mp4`, supplied by the developer. [Branding.tsx](../src/components/Branding.tsx) renders optional images/video; the episode owns placement, fallback and timing. No separate licence record exists for this media or its embedded audio.
- **Theme presets:** `parchment`, `neutral`, `cinematic` in [theme.ts](../src/theme/theme.ts); `resolveTheme(preset, overrides)` merges without mutating. Pillayar Suzhi's brown-and-gold expansion palette is episode-local. A whole-episode palette contract is a P1 engine proposal.
- **Animation styles:** the seven named styles above, plus stroke and paper presets.
- **Tamil type:** bundled Noto Sans/Serif Tamil with OFL notices. Tag DOM text `lang="ta"`, inspect real renders, and never bake Tamil into generated artwork.

## Mascot (KWK-CH-001)

The silent animated co-host of Koffee with Kamala. The name is deferred; `KWK-CH-001` and `CC01` are working identifiers. [Architecture](ARCHITECTURE.md#mascot-system-kwk-ch-001) owns the component, registry and extraction design. Full evidence: [identity record](KWK-10B3-canonical-mascot-identity.md), [G1 approval record](KWK-10B3-G1-approval-record.md), [component plan](KWK-10C-component-asset-plan.md).

### Canonical identity 1.0.0

**Visual identity approved by the developer; G1 administrative record NOT closed; review-only runtime reconstruction implemented (KWK-10C.3), G2 not opened.**

An original anthropomorphic **South Indian filter-coffee tumbler nested with a davara**, warm golden brushed brass, expressive brown eyes, gentle smile, two curved arms with rounded hands, two short legs with rounded metallic feet, visible coffee and foam, elegant curling steam. The developer selected **Filter Coffee Classic**, then **Faithful Recreation**, then accepted the standalone master reference. No further redesign is authorized.

Permanent anchors (a change creates a new identity version and needs new approval): (1) object metaphor, not a Western mug/paper cup/tea cup/chai glass; (2) compact rounded silhouette with wide davara base and taller face-bearing tumbler; (3) exactly two large eyes, two upper and two lower lids, two brows, one flexible mouth, soft cheeks; (4) two arms with hands and two short legs with feet, no extra/missing limbs; (5) warm brushed brass, cream, coffee brown material family, not ceramic/glass/terracotta/plastic; (6) brass-gold/amber/cream/coffee palette family that episode accents surround but never replace; (7) two or three tapered curling steam strands clearing the face; (8) warm, curious, attentive, gently playful, encouraging, silent personality.

The davara is an identity companion, separately layered front and back; merging it into the tumbler or replacing the nesting with a handle is a permanent-anchor change. Performance may squash/stretch around the ground anchor (rest silhouette ±5%), tilt, sway, bounce, breathe, rotate arms, swap hand shapes, rotate legs, blink and morph expressions, vary steam, and offset the davara slightly.

Prohibited: different object metaphor/beverage, eye/face/limb count, material family, face structure, steam signature, age drift, baked text/logo/watermark, unapproved religious or caste markers, copying a real person or copyrighted character. An episode may change lighting/grade/vignette/contact shadow, costume or approved prop, placement/scale/camera/depth/background/occlusion, approved pose/gesture/expression and steam intensity, but not the identity anchors. `identityVersion` is `1.0.0`; the `v01` reference directory is the asset generation. Permanent-anchor changes increment MAJOR, compatible refinements MINOR, corrected drawings PATCH.

Provisional measurements (not approved anchors): saturation subject bbox 544 × 575 at `(243, 312)`, silhouette aspect ≈ 0.946, horizontal centre ≈ `x=0.503`, ground line ≈ `y=886` (0.865 normalized), body height ≈ 56% of canvas. The 10C.2 remeasurement at saturation > 0.30 gave 545 × 575 at `(243, 312)`, within 1 px. Proposed design space `0 0 400 400`, ground anchor near `(200, 360)`; exact anchors are authored in KWK-10C and approved at G2.

### Reference provenance and approval

| Field | Record |
| --- | --- |
| Original / canonical copy | `public/branding/KWK Mascot Reference.png` (unchanged) / `public/shared/mascot/characters/KWK-CH-001/v01/reference/KWK-CH-001-master-reference-v01.png` |
| Metadata | `KWK-CH-001-master-reference-v01.json` beside the copy |
| Format / size | 1024 × 1024 PNG, 8-bit RGBA, fully opaque, 1,457,446 bytes |
| SHA-256 | `eee109bd1986b408215186e8b5863f97cb71a9f9001563d8e29ee07cf25128e4` |
| Provider / history | Gemini (developer-stated). C2PA action chain only: Google Generative AI → SynthID → ingredient → visible watermark → PNG. No prompt, seed, model version, settings or date. |
| Watermark | Present per C2PA, preserved, never removed/cropped/concealed. Runtime derivatives must not contain it. |
| Rights | **Unresolved.** Creator, owner, licence and permitted uses unrecorded. Do not assume the developer owns the generated image. |
| Approval | Visual identity approved; G1 record unsigned. Evidence is the developer's KWK-10B.3 instruction; no signed score sheet or approval artifact was supplied. Reviewer name and date are unrecorded. |

**G1 closure checklist:** 1 of 10 satisfied. Open: named reviewer; date; completed rubric or signed rationale; visual-appeal floor or written override; Tamil cultural note or written `needs-review`; rights/provenance (creator, owner, licence, permitted uses); watermark disposition; no unresolved critical defect; signed `approved` decision. Selected concept and reference hash are recorded. The rubric treats a watermark as an automatic fail unless the developer determines a provider mark on a reference-only master is not a concept defect or supplies another master. No scores, cultural clearance or licensing were invented. G1 allows reference intake, identity documentation, provenance, preparation planning and review; it does not allow a production-readiness claim, runtime assets depending on unresolved rights, or KWK-10C implementation. The 10C.2 preparation proceeded on the developer's explicit instruction; no approval is implied.

**Legacy prototypes** — The V1 sprites and sheets, V2 pose pack and V3 partial layers were retired from the runtime tree during the canonical freeze. The earlier files and the KWK-10B.1 hash ledger remain in Git history.

### Component preparation (KWK-10C.2)

**Preparation complete, pending human review; G1 open; G2 not opened.** No semantic role, anchor or z-order is assigned to these candidate plates. KWK-10C.3 has since produced a review-only runtime reconstruction from the neutral plate and the clean body (below); no G2 approval is implied.

Three developer-supplied 1024 × 1024 opaque RGBA sheets were prepared: [`mascot-v1-body-clean.png`](../public/shared/mascot/characters/KWK-CH-001/v01/source/mascot-v1-body-clean.png) `1bc2a0d2…`, [`mascot-v1-vessel-components.png`](../public/shared/mascot/characters/KWK-CH-001/v01/source/mascot-v1-vessel-components.png) `938857ec…`, [`mascot-v1-rig-details.png`](../public/shared/mascot/characters/KWK-CH-001/v01/source/mascot-v1-rig-details.png) `219ce548…` (full hashes in the manifest). Origin, prompt, provider, model and rights are unrecorded. They are not the canonical reference and this was not reference-aligned extraction. No image generation ran. Byte-identical copies are in `v01/source/`; originals remain in [public/branding/mascot_assets/](../public/branding/mascot_assets/).

Method: Lab-distance matte from a quadratic 24 px-border background with saturation boost (`lo=3.0`, `hi=10.0`, `satBoost=0.15`, `close=2`, `feather=0.5`); 8-connected regions at alpha > 0.02 seeded by core boxes at alpha > 0.5; full 1024 × 1024 RGBA plates in source coordinates, source RGB preserved; no colour decontamination; source soft edge/shadow stay in the plate alpha. Faint regions outside surveyed parts are residual marks. IDs are provisional `CC01-PREP-<SHEET>-<NN>`.

**Prepared inventory:** 15 plates under [`v01/prep/parts/`](../public/shared/mascot/characters/KWK-CH-001/v01/prep/parts/) (1 body, 4 vessel, 10 rig), **1,562,622 bytes**. Core bbox is `[x, y, width, height]` at alpha > 0.5.

| Asset ID | Sheet | Core bbox | Core px | Bytes |
| --- | --- | --- | ---: | ---: |
| `CC01-PREP-BODY-01` | body-clean | 275, 307, 475, 471 | 168,049 | 285,275 |
| `CC01-PREP-VESSEL-01` | vessel-components | 106, 104, 299, 312 | 70,036 | 124,377 |
| `CC01-PREP-VESSEL-02` | vessel-components | 590, 171, 355, 226 | 59,281 | 108,636 |
| `CC01-PREP-VESSEL-03` | vessel-components | 74, 690, 364, 229 | 49,706 | 95,777 |
| `CC01-PREP-VESSEL-04` | vessel-components | 597, 689, 342, 153 | 41,203 | 102,866 |
| `CC01-PREP-RIG-01` | rig-details | 242, 306, 547, 581 | 200,466 | 372,477 |
| `CC01-PREP-RIG-02` | rig-details | 65, 311, 219, 179 | 38,731 | 78,894 |
| `CC01-PREP-RIG-03` | rig-details | 309, 92, 201, 173 | 34,560 | 75,772 |
| `CC01-PREP-RIG-04` | rig-details | 65, 92, 201, 173 | 34,512 | 72,742 |
| `CC01-PREP-RIG-05` | rig-details | 734, 341, 241, 132 | 31,320 | 66,442 |
| `CC01-PREP-RIG-06` | rig-details | 84, 556, 142, 373 | 27,052 | 72,896 |
| `CC01-PREP-RIG-07` | rig-details | 829, 792, 147, 172 | 13,450 | 37,912 |
| `CC01-PREP-RIG-08` | rig-details | 633, 792, 128, 179 | 12,957 | 36,143 |
| `CC01-PREP-RIG-09` | rig-details | 815, 131, 145, 66 | 4,357 | 16,405 |
| `CC01-PREP-RIG-10` | rig-details | 586, 131, 146, 66 | 4,336 | 16,008 |

Full hashes, full/soft bboxes, alpha statistics, colour means, shape neighbours and residual marks are in the manifest. Shape-similarity hints (normalized alpha NCC, not semantic): RIG-09/10 0.991 mirrored, RIG-03/04 0.982 mirrored, RIG-07/08 0.874 mirrored, BODY-01/VESSEL-01 0.803.

**Recomposition:** all 762,288 core pixels covered exactly once (body 164,754; vessel 212,848; rig 384,686); uncovered 0, overlap 0, core max channel difference 0. Edge max difference 11/16/16 (body/vessel/rig); background mean difference 1.493/0.298/0.661 from the fitted background versus the sheet's subtle gradient, not part errors. Indicative silhouette IoU after box normalization: 0.661 body, 0.180 vessel, 0.439 rig; the last two are parts layouts, not identity scores. Previews are Git-ignored under `renders/kwk10c2/prepare/`.

**Manifest/validation:** [`v01/prep/manifest.json`](../public/shared/mascot/characters/KWK-CH-001/v01/prep/manifest.json), schema `kwk-mascot-component-prep/1`, records reference/source hashes, matte parameters, per-part hashes/dimensions/alpha/colour/shape neighbours, residual marks, recomposition metrics and pipeline hashes. [`tests/mascot-components.test.ts`](../tests/mascot-components.test.ts) has six tests for IDs/paths/containment, PNG IHDR (1024 × 1024, 8-bit RGBA), hashes/sizes/source hashes, anchor/z-order fields, per-sheet sequence, exact coverage/zero overlap/residual marks, and davara/hand invariants. `npm run typecheck` passed; `npm test` passed 60 tests in 11 files; `git diff --check` passed. Reproduce with `python renders/kwk10c2/prepare.py` and `node --test tests/mascot-components.test.ts`; Pillow and NumPy are local, not repository dependencies. Scripts stay in Git-ignored `renders/kwk10c2/` and their hashes are in the manifest.

**Open reconstruction tasks:** G1 closure; human review of all 15 plates (assign roles, then anchors and z-order); decide whether RIG-02–05 are rig parts or detail panels; separate/accept baked shadows and decontaminate edge colour if needed; confirm davara front/back split and occlusion; decide whether to continue with these sheets or use reference-aligned extraction. KWK-10C.3 implemented the runtime reconstruction below; G2 remains the decision point.

### Runtime reconstruction (KWK-10C.3)

**Implemented · review-only · G2 not opened.** The first working Remotion implementation of KWK-CH-001 lives in [src/mascot/](../src/mascot/) and is registered as **KWK-Mascot-Neutral** and **KWK-Mascot-RigDemo** (1920 × 1080, 30 FPS; 6 s and 12 s). It is a hybrid 2.5D component: layered raster plates at reference-space anchors plus procedural eyelids, steam and contact shadow.

| Item | Record |
| --- | --- |
| Registry | [`src/mascot/mascot-registry.json`](../src/mascot/mascot-registry.json), schema `kwk-mascot-registry/1`, status `review-only`, G2 `not-opened` |
| Design space | 1024 × 1024 canonical-reference pixels; the 400 × 400 KWK-10A space stays a proposal and is not mixed in |
| Anchors | 19 required anchors, pixel + normalized (`ground` 512,886 · `rimCenter` 512,332 · `faceCenter` 509,480 · `eyeL` 441,472 · `eyeR` 577,470 · `davaraCenter` 512,721) |
| Runtime layers | 9 derived RGBA plates, 449,492 bytes total, under [`v01/reconstruction/`](../public/shared/mascot/characters/KWK-CH-001/v01/reconstruction/): base/tumbler, davara back, davara front, two arms, two hands, two legs |
| Layer order | davara back 10 → tumbler base 30 → legs 55 → davara front 70 → arms 80 → hands 81 → steam 90; shadow 0 |
| Source authority | `CC01-PREP-RIG-01` neutral complete plate (measured ΔE ≈ 2.8 against the reference); `CC01-PREP-BODY-01` tone-matched fill only where the davara front hides the tumbler |
| Rest-pose recomposition | mean alpha difference 0.005; mean RGB difference 0.107/255; p99 RGB difference 3.78 on opaque pixels |
| Rendered check | Neutral still mapped back to reference space: mean ΔE 1.57/1.59, median 0.64, p95 8.13/8.23 on the subject (light/dark backgrounds) |
| Facial integration | Eyes, brows, mouth and contours come from the neutral plate; the rectangular RIG-02–05 crops are not used. Procedural eyelids blink over the eyes; no rectangular texture seam is introduced |
| Davara | Front/back are a horizontal rim partition of the neutral plate at y=721 sharing canvas and `davaraCenter`; the front layer can offset during the bounce |
| Limbs | Arms, hands and legs are binary mask partitions of the neutral plate with shoulder/hand/hip pivots; independently rotatable, no new artwork required |
| Motion | Frame-driven idle bob/sway/squash, seeded blink schedule, right-arm wave with hand wiggle, davara settle and procedural tapered steam; no wall clock, CSS animation or unseeded randomness |

Known limitations for G2: the tone-matched fill behind the davara front differs from the neutral plate by a ΔE proxy of ~13 and is only visible during a davara offset; the davara split is a horizontal rim partition rather than an independently authored front/back drawing; vessel plates 01–04 and rig plates 02–10 remain semantically unassigned; eyelid anchors are authored estimates from the neutral plate's eye and brow positions; rights remain unresolved.

Review media (Git-ignored): `renders/kwk10c3/KWK-Mascot-Neutral-light.png`, `KWK-Mascot-Neutral-dark.png`, `KWK-Mascot-RigDemo-wave.png`, `KWK-Mascot-RigDemo-wave-light.png`, `KWK-Mascot-RigDemo-blink.png`, `KWK-Mascot-RigDemo-davara.png`, `KWK-Mascot-RigDemo-540p.mp4` (12 s, 960 × 540) and `compare-reference.png` (reference | reconstruction | error panel). Reproduce the derivation with `python renders/kwk10c3/derive.py`; render with `npx remotion still src/index.ts KWK-Mascot-Neutral renders/kwk10c3/KWK-Mascot-Neutral-light.png --frame=30` and `npx remotion render src/index.ts KWK-Mascot-RigDemo renders/kwk10c3/KWK-Mascot-RigDemo-540p.mp4 --scale=0.5`. The derivation pipeline is local Pillow/NumPy, not a repository dependency; its hash is recorded in the registry.

### Animation showcase (KWK-10D)

**Verified implementation · review-only · pending human G3/G4 review.** [MascotPreviews.tsx](../src/mascot/MascotPreviews.tsx) owns the duration and cue list for `KWK-Mascot-AnimationShowcase` at 1920 × 1080, 30 FPS. The `background` prop accepts `auto` (default, light and dark cues), `light` or `dark`.

[The registry](../src/mascot/mascot-registry.json) records the animation API and derivatives under [v01/animation/](../public/shared/mascot/characters/KWK-CH-001/v01/animation/): two brows, mouth, repaired face cover and a registered vessel composite. [The runtime](../src/mascot/KWKCh001Mascot.tsx) preserves the existing brass pixels, omits the hidden clean-body fill, masks the sinking tumbler at the curved davara lip, and deforms the existing arm and hand plates on a shared mesh. [The performance helpers](../src/mascot/mascot-animation.ts) ease six expressions, gaze and six gestures and drive the curling steam and entrance/exit.

Review files are in `renders/kwk10d/`: `KWK-Mascot-AnimationShowcase-540p.mp4`, `KWK-Mascot-AnimationShowcase-contact.png` and full-resolution PNGs in `review-stills/`. Render with `npm run render -- KWK-Mascot-AnimationShowcase renders/kwk10d/KWK-Mascot-AnimationShowcase-540p.mp4 --scale=0.5 --muted`. Example still: `npx remotion still src/index.ts KWK-Mascot-AnimationShowcase renders/kwk10d/wave-dark.png --frame=816`.

### Cinematic integration (KWK-10E)

**G5 approved with the handheld book deferred.** [`MascotCinematicPreviews.tsx`](../src/mascot/MascotCinematicPreviews.tsx) owns shot timing, palette, foreground art and cue examples for the silent compositions. Production readiness is tracked at G6.

| Studio ID | Format | Review media |
| --- | --- | --- |
| `KWK-Mascot-CinematicShowcase` | 1920 × 1080 at 30 FPS | Blue curiosity and realization, teal filter-coffee explanation with a [held magnifier](../renders/kwk10e/KWK-Mascot-CinematicLesson-G5.mp4), and plum celebration with a foreground tray. |
| `KWK-Mascot-PortraitPreview` | 1080 × 1920 at 30 FPS | [Full-resolution portrait preview](../renders/kwk10e/KWK-Mascot-PortraitPreview-1080x1920.mp4). Curiosity and realization adapted to the portrait safe area. |
| `KWK-Mascot-HeldPropPreview` | 1920 × 1080 at 30 FPS | Mirrored lesson grip followed by the approved magnifier interaction with rotation, scale and independent pointing. |

The [earlier landscape reel](../renders/kwk10e/KWK-Mascot-CinematicShowcase-540p.mp4) and [contact sheet](../renders/kwk10e/KWK-Mascot-G5-contact.png) document the pre-correction showcase. The [final lesson excerpt](../renders/kwk10e/KWK-Mascot-CinematicLesson-G5.mp4) contains the replacement. Earlier grip experiments in `renders/kwk10e1/` are historical review evidence.

```powershell
npm run render -- KWK-Mascot-CinematicShowcase renders/kwk10e/KWK-Mascot-CinematicShowcase-G5-540p.mp4 --scale=0.5 --muted
npm run render -- KWK-Mascot-CinematicShowcase renders/kwk10e/KWK-Mascot-CinematicLesson-G5.mp4 --frames=165-344 --scale=0.5 --muted
npm run render -- KWK-Mascot-PortraitPreview renders/kwk10e/KWK-Mascot-PortraitPreview-1080x1920.mp4 --muted
npx remotion still src/index.ts KWK-Mascot-AnimationShowcase renders/kwk10e/wave-dark.png --frame=816
npm run render -- KWK-Mascot-HeldPropPreview renders/kwk10e/KWK-Mascot-Magnifier-G5.mp4 --muted
```

The [scene API](../src/mascot/mascot-scene.ts) accepts a normalized ground position, reference display scale, orientation, opacity and optional safe margins. Set `appearance` to control the time window and entrance/exit offsets, `lighting` for grade and shadow, and `foreground`, `background` or `zIndex` for occlusion. A point cue aims the outward-facing arm within its reach. A scene-relative effect uses composition pixels for size and normalized composition coordinates for position. Mascot-relative and hand-anchored effects use reference pixels.

The [accessory library](../src/mascot/MascotAccessoryView.tsx) includes the glowing bulb, question mark, sparkles, thought bubble, book, magnifying glass, heart, exclamation mark and confetti. Each accessory has an ID, anchor, color, opacity, size, layer and appearance window. For the approved magnifier grip, use a `hand` anchor with no layer override. Its artwork pivots at the palm contact, with fingers drawn over the handle. Optional hand offsets are relative to the palm in reference pixels. [The cue examples](../src/mascot/MascotCinematicPreviews.tsx) show time-based expression, gesture, target, placement and intensity controls. For example:

```tsx
<KWKCh001Mascot
  placement={{ position: { x: 0.34, y: 0.86 }, scale: 0.76 }}
  appearance={{ duration: 4, enter: { duration: 0.4 }, exit: { duration: 0.35 } }}
  cues={[{ at: 0.65, expression: "happy", gesture: "point", gestureDuration: 1.6,
    gazeTarget: { x: 0.68, y: 0.46 }, pointTarget: { x: 0.68, y: 0.58 }, intensity: 0.85 }]}
  accessories={[{ id: "magnifier", kind: "magnifier", at: 0.3, duration: 3, size: 205,
    anchor: { space: "hand", side: "L" } }]}
/>
```

The handheld book is **deferred and unapproved**. Use `kind: "book"` with a `scene` anchor for the retained standalone illustration. Old hand-anchored book cues are skipped by the accessory runtime.

The eight [edge-corrected PNGs](../public/shared/mascot/characters/KWK-CH-001/v01/edge-corrected/) are full-canvas variants of their corresponding registered asset IDs. Correction keeps the original alpha and interior brass. Candidate edge pixels use the nearest solid interior within 12 reference pixels, sampled from a 3-pixel erosion of the opaque mask. RGB replacement is weighted by coverage and by reduced warm chroma plus excess brightness. The [registry](../src/mascot/mascot-registry.json) records the source asset IDs by filename and the variant hashes.

### Production rehearsal (KWK-10F)

**Technical rehearsal complete. G6 human approval pending.** Both silent review compositions use synthetic phrase timing, the existing mascot rig, programmatic accessories and the shared `FilterCoffeeSet` illustration. Curiosity and realization use a question mark and bulb. Investigation progresses from a passive magnifier hold to opposite-hand pointing. The final appearance uses the prop-free explanation fallback after technical validation rejects the deferred book request.

| Studio ID | Format | Local review evidence |
| --- | --- | --- |
| `KWK-Mascot-RehearsalLandscape` | 1920 × 1080 at 30 FPS | [Contact sheet](../renders/kwk10f/Landscape-contact.png) · [Magnifier motion](../renders/kwk10f/Landscape-magnifier.mp4) |
| `KWK-Mascot-RehearsalPortrait` | 1080 × 1920 at 30 FPS | [Contact sheet](../renders/kwk10f/Portrait-contact.png) · [Magnifier motion](../renders/kwk10f/Portrait-magnifier.mp4) |

[The rehearsal plan](../src/mascot/mascot-rehearsal.ts) owns timing and layout. [The capability registry](../src/mascot/mascot-registry.json) records compatible gestures and accessories, placement limits and approval status. [The presets](../src/mascot/mascot-presets.ts) provide recommended appearance and gesture durations. [The cue layer](../src/mascot/MascotCueLayer.tsx) supports scene-local timing, normalized position and gaze, optional point target, orientation, scale, intensity, delayed gesture and compatible accessory overrides. Use the [cue example](PRODUCTION_PLAYBOOK.md#from-narration-to-a-mascot-cue) for protected rectangles, format and theme insets.

```powershell
npm run mascot:qa -- --rehearsal
npm exec -- remotion still src/index.ts KWK-Mascot-RehearsalLandscape renders/kwk10f/Landscape-137.png --frame=137 --scale=0.5
npm run render -- KWK-Mascot-RehearsalLandscape renders/kwk10f/Landscape-magnifier.mp4 --frames=97-203 --scale=0.5 --muted
npm run render -- KWK-Mascot-RehearsalPortrait renders/kwk10f/Portrait-magnifier.mp4 --frames=97-203 --scale=0.5 --muted
```

For the two contact sheets, sample composition frames 20, 62, 111, 137, 193 and 247 and pass the stills in that order to [mascot-contact-sheet.py](../scripts/mascot-contact-sheet.py). The sampled poses cover the question, realization, magnifier contact before, during and after the point, and the prop-free fallback.

Technical verification covered both frame plans, 85 tests and 56 registered compositions. Both motion excerpts are silent, 107 frames at 30 FPS. The agent inspected the contact sheets and sampled motion in both formats. The portrait artwork was moved closer to the pointing pose in one targeted correction. The handle maintained visible hand contact in the sampled motion, and neither the mascot nor the accessories covered the caption or artwork. Cultural sign-off and human G6 review remain pending. [Technical QA report](../renders/kwk10f/technical-qa.json)

### Master mascot reference showcase (KWK-10R)

**Internal reference · review only.** [MascotMasterShowcase.tsx](../src/mascot/MascotMasterShowcase.tsx) owns the sequence, chapter timing and cue layout for `KWK-Mascot-MasterShowcase`. It plays the official KWK intro and outro silently and uses the current brass rig, registered presets, existing accessory renderer and shared filter-coffee illustration. Extend the chapter beats when a capability is accepted.

| Chapter | Demonstrated coverage |
| --- | --- |
| Character & presence | Canonical neutral appearance under light; **Observation** and **Greeting** presets; warm and happy expressions; idle sway, procedural steam, seeded blink and wave. |
| Expression & gaze | **Curiosity**, **Thinking**, **Realization** and **Surprise** presets. Curious, thinking, happy and surprised expressions; think and nod; question mark, thought bubble, bulb and exclamation mark. Eyes track upper-left, upper-right and lower-right scene targets, then release. |
| Scene interaction | **Investigation** and **Explanation** presets; passive magnifier hold, then targeted pointing with the opposite hand. Targets move between the tumbler and davara. Mirrored placement, position and scale changes, grip contact and finger occlusion, graded lighting and a contact shadow. |
| Movement & depth | Offset entrance, peekaboo with davara-lip masking, **Discovery** and **Celebration** presets, sparkles, excited expression, bounce, rear confetti and foreground tray occlusion. |
| Closing performance | **Farewell** preset, warm wave with heart, davara settle and offset/scale/fade exit against a dark stage. |

Compared with the [capability registry](../src/mascot/mascot-registry.json) and [preset definitions](../src/mascot/mascot-presets.ts), the reel covers all 6 expressions, all 7 gesture states including rest, all 7 approved floating effects, the held magnifier and all 11 presets. It uses normal and mirrored orientation, multiple ground positions and scales, light and dark stages and three cinematic palettes. The handheld book and experimental grips remain deferred. The standalone book is available as scene illustration and is omitted here. Look-through-lens poses, optical magnification, regripping and object manipulation are unsupported. G1–G4 records, human G6 review and rights clearance remain open.

**Reproduce in PowerShell** from the repository root. The workspace-local temporary directory supports a clean checkout on Windows. Remotion needs local Chromium loopback access.

```powershell
New-Item -ItemType Directory -Force .cache/kwk-remotion-temp,renders/kwk10r | Out-Null
$env:TEMP = (Resolve-Path .cache/kwk-remotion-temp).Path
$env:TMP = $env:TEMP
npm run render -- KWK-Mascot-MasterShowcase renders/kwk10r/KWK-Mascot-MasterShowcase-1080p.mp4 --codec=h264 --crf=17 --scale=1 --muted --concurrency=4
```

**Verified master.** FFprobe decoded 2,100 H.264 frames at 1920 × 1080 and 30 FPS, for 70.000 seconds with a single video stream. [Master MP4](../renders/kwk10r/KWK-Mascot-MasterShowcase-1080p.mp4) · [SHA-256 sidecar](../renders/kwk10r/KWK-Mascot-MasterShowcase-1080p.mp4.sha256) · [Metadata and contact frames](../renders/kwk10r/KWK-Mascot-MasterShowcase-verification.json)

One targeted layout pass cleared the thought bubble from the rim, aligned the pointing targets with the illustration, and made foreground and background occlusion visible. Visual review of the rendered master confirmed the held lens follows the palm through the two point targets and the placement change. The davara lip masks the peek, the tray overlaps the feet, and confetti passes behind the mascot. [19-frame contact sheet](../renders/kwk10r/KWK-Mascot-MasterShowcase-contact.png) · [Magnifier motion](../renders/kwk10r/KWK-Mascot-MasterShowcase-magnifier-review.mp4) · [Movement and depth](../renders/kwk10r/KWK-Mascot-MasterShowcase-movement-review.mp4) · [Farewell and exit](../renders/kwk10r/KWK-Mascot-MasterShowcase-farewell-exit-review.mp4)

Typecheck, all 85 regression tests and `git diff --check` passed. Studio enumerated 57 compositions. `PillayarSuzhiEpisode` stayed at 6,677 frames, `Generations-Content` at 12,455 and `Generations-Episode` at 12,536.

### Facial expression review (KWK-10G)

**Initial human contact-sheet review passed provisionally.** The face-only renders use the original vessel and textured brow and eye layers with the [acting sampler](../src/mascot/mascot-acting.ts) and opt-in face renderer in [KWKCh001Mascot.tsx](../src/mascot/KWKCh001Mascot.tsx). They use a fixed camera, neutral body posture and consistent lighting. [Review timing and order](../src/mascot/mascot-expression-review.ts) · [Cue options and vocabulary](PRODUCTION_PLAYBOOK.md#facial-acting-kwk-10g)

| Studio ID | Format | Local review media |
| --- | --- | --- |
| `KWK-Mascot-ExpressionContact` | 2200 × 1300 PNG | [Labeled contact sheet](../renders/kwk10g/KWK-Mascot-ExpressionContact.png) |
| `KWK-Mascot-ExpressionBlind` | 960 × 540, 30 FPS | [Silent unlabeled reel](../renders/kwk10g/KWK-Mascot-ExpressionBlind.mp4) · [Separate answer key](../renders/kwk10g/KWK-Mascot-ExpressionBlind-answer-key.txt) |
| `KWK-Mascot-ExpressionComparison` | 1440 × 448, 30 FPS | [Silent synchronized comparison](../renders/kwk10g/KWK-Mascot-ExpressionComparison.mp4) |

Render the current source to the R1 review folder from the repository root in PowerShell. The table above links the original renders retained as the comparison baseline.

```powershell
New-Item -ItemType Directory -Force .cache/kwk-remotion-temp,renders/kwk10g-r1 | Out-Null
$env:TEMP = (Resolve-Path .cache/kwk-remotion-temp).Path
$env:TMP = $env:TEMP
npm exec -- remotion still src/index.ts KWK-Mascot-ExpressionContact renders/kwk10g-r1/KWK-Mascot-ExpressionContact.png --frame=0
npm run render -- KWK-Mascot-ExpressionBlind renders/kwk10g-r1/KWK-Mascot-ExpressionBlind.mp4 --codec=h264 --crf=18 --muted --concurrency=3
npm run render -- KWK-Mascot-ExpressionComparison renders/kwk10g-r1/KWK-Mascot-ExpressionComparison.mp4 --codec=h264 --crf=18 --muted --concurrency=3
```

The comparison synchronizes Surprise, Discovery and Realization, then Curiosity, Thinking, Investigation and Confusion. In each group, watch the onset, hold and return to neutral. For the recognition check, watch the blind reel and record guesses before opening the answer key or contact sheet. The existing Full HD master remains the approved visual reference. The next master render with acting is gated on the face-only human decision.

Technical verification covered 92 tests, 60 Studio registrations, both rehearsal formats and one byte-identical legacy neutral frame before and after. FFprobe decoded 1,035 frames for the blind reel and 216 for the comparison, with one video stream per file. The contact sheet and sampled frames from both encoded clips were visually inspected.

#### Targeted refinement (KWK-10G-R1)

**Ready for final human expression review.** The before/after clip pairs frames at the same local times from the original and revised comparison renders. Thinking opens the eyelids and looks upward during a slower onset. Investigation keeps a moderate squint and relaxed brow angles during one small gaze scan. Realization widens its eyes and lifts both brows before the narrower, asymmetric smile appears. The other twelve contact-sheet panels are pixel-identical to the baseline.

- [Updated blind reel](../renders/kwk10g-r1/KWK-Mascot-ExpressionBlind.mp4)
- [Separate timestamped answer key](../renders/kwk10g-r1/KWK-Mascot-ExpressionBlind-answer-key.txt)
- [Updated contact sheet](../renders/kwk10g-r1/KWK-Mascot-ExpressionContact.png)
- [Synchronized before/after clip](../renders/kwk10g-r1/KWK-Mascot-Expression-BeforeAfter.mp4)

### Final cinematic integration (KWK-10G-D2)

**Pending final cinematic human review.** `KWK-Mascot-MasterShowcase-D2` retains all twelve original animation scenarios and their supporting beats, with five added narrative beats. The seven chapters stage all 15 approved facial expressions, all registered gestures and all nine accessories in their supported modes. The corrected magnifier stays fixed to the palm while the opposite hand points. The book appears as a standalone illustration. Official KWK clips bookend the silent reel.

- [Full HD D2 master](../renders/kwk10g-d2/KWK-Mascot-MasterShowcase-D2-1080p.mp4)
- [Timestamped performance, expression and accessory index](../renders/kwk10g-d2/KWK-Mascot-MasterShowcase-D2-index.md)
- [Canonical showcase timeline](../src/mascot/mascot-master-showcase.ts)

Render and build the index from the repository root in PowerShell. The original `KWK-Mascot-MasterShowcase` remains registered for the approved visual baseline and keeps its original timing and render destination.

```powershell
New-Item -ItemType Directory -Force .cache/kwk-remotion-temp,renders/kwk10g-d2 | Out-Null
$env:TEMP = (Resolve-Path .cache/kwk-remotion-temp).Path
$env:TMP = $env:TEMP
npm run render -- KWK-Mascot-MasterShowcase-D2 renders/kwk10g-d2/KWK-Mascot-MasterShowcase-D2-1080p.mp4 --codec=h264 --crf=17 --scale=1 --muted --concurrency=4
node scripts/mascot-master-index.mjs | Set-Content -Encoding utf8 renders/kwk10g-d2/KWK-Mascot-MasterShowcase-D2-index.md
```

Inspect the anticipation, hold and release at the indexed frames. Check the lens grip as the point target moves, the peekaboo lip and tray occlusion, and how the face reads between the brief Surprise reaction, the Discovery smile and the slower Realization. The face still uses the existing eye aperture and warped reflections. The magnifier has a translucent lens and fixed grip. Optical magnification, prop regripping and a handheld book remain outside the supported scope. [Episode cue guidance](PRODUCTION_PLAYBOOK.md#facial-acting-kwk-10g)

The D2 changes passed typecheck, all 96 tests and `git diff --check`. Studio listed 61 compositions, including the original 2,100-frame master and the 2,820-frame D2 cut. Pillayar Suzhi and both approved Generations registrations kept their frame counts. A sample of the original master during the pointing sequence matched byte for byte before and after integration. The historical master MP4 was absent from this checkout, so the preservation check used its original Studio composition.

FFprobe decoded all 2,820 H.264 frames at 1920 × 1080 and 30 FPS with a single video stream, for 94 seconds. Visual checks covered both bookends, every labeled beat, sampled facial onsets and releases, the two point targets, and foreground and background occlusion. SHA-256 `46d3165459726649ad7c819d4252e2c6f1eadf3c4f63364729fe01e8f4dc5589`.

### Modular gesture review (KWK-15B.1)

**G03 artwork approved for integration, 15 December 2026.** The owner approved the revised Gemini heart with four-digit stylized hands. The dedicated heart review loads the [G03 registration](../src/mascot/mascot-heart-pack.ts). Vanakkam and rest keep their approved paths. [Artwork acceptance criteria](ARCHITECTURE.md#owner-artwork-brief--kwk-ch-001-v02-hand-poses-v1)

The [G03 runtime directory](../public/shared/mascot/characters/KWK-CH-001/v02/hand-poses-v1/g03/) contains the exact left and right PNGs supplied in `KWK-G03-heart-Gemini-v2.zip` from the owner's Mascot Artwork Pack. The archive SHA-256 is `2d4ba9d17fcb9aed01add89cb3f02f42c2c2bc7f1dba395d1ec186e61ffd0595`. The original source and assembled reference are retained in the owner archive. The delivered `source-gemini.png` hashes to `b0f7cfe15651cfb82bc512a3cc0e3c6559b99ff6a0401048292bc0fafb5b7b7f`, which differs from the draft JSON's source digest. The runtime registration is measured on the delivered crops. It places the wrist inside the cuff for overlap, uses an authored cuff width to taper the arm mesh at the join, and registers the index tips and thumb pads from their opaque edges.

**Focused visual review.** Both orientations show a complete reach, contact, hold and release. Index tips and thumb pads meet together, and the cuffs stay attached during the hold. The enlarged view shows a small matte blemish on the supplied L plate and a visible highlight change at the wrist seams. [14-second Full HD review](../renders/kwk15b1/g03/KWK-Mascot-G03HeartReview.mp4) · [Gesture phases](../renders/kwk15b1/g03/G03-gesture-phases.jpg) · [Wrist and finger close-ups](../renders/kwk15b1/g03/G03-wrist-and-finger-contact.png)

**Integration refinement.** The owner accepted the G03 hand artwork and heart formation for this pass. The shared modular arm follows a rounded elbow, distributes the brass texture by distance along the bend and aligns the terminal forearm with the cuff. The arm feathers toward the measured cuff width and sampled highlights. G03 uses the same plate PNGs, transforms, contact landmarks and review timing. The close-ups show a faint join on the brighter cuff, and the supplied plate blemish is still visible. Before and after samples from the canonical performance reel match pixel for pixel at rest, Vanakkam and magnifier inspection. [Updated G03 review](../renders/kwk15b1/g03-refinement/KWK-Mascot-G03HeartReview.mp4) · [Before and after close-ups](../renders/kwk15b1/g03-refinement/G03-cuff-and-elbow-comparison.jpg) · [Motion stages](../renders/kwk15b1/g03-refinement/G03-motion-comparison.jpg)

The updated branch's Vanakkam and magnifier samples matched master pixel for pixel. The [missing-heart sample](../renders/kwk15b1/asset-contract-qa/missing-heart.png) showed the pending caption and matched the neutral character in the body region. The former draft portrait and hold frames are retained under `renders/kwk15b1/rejected-procedural-draft/`.

**Batches 02–06 integrated for owner visual review, 15 December 2026.** The [combined runtime pack](../src/mascot/mascot-hand-pose-pack.ts) loads 16 unaltered RGBA crops from the supplied `KWK-Hand-Poses-02-06.zip` (SHA-256 `ee94d2eb79726e7676fd38ab9e2e995c7ec5ef0d71926b414f9181acb5976254`). The original Gemini sheets and candidate grip plates remain in the owner archive. The runtime registers the visible cuff center, width and axis on each source PNG, scales the posed cuffs to about 25–32 reference pixels, and records both index-tip landmarks. The thumbs use the opposite source tile from the provisional side label so each wrist meets its forearm and the thumb stays vertical. The full pose and reuse matrix is in the [architecture](ARCHITECTURE.md#modular-hand-and-arm-gestures--kwk-15b1). [Runtime plates](../public/shared/mascot/characters/KWK-CH-001/v02/hand-poses-v1/batches-02-06/)

**Magnifier fit decision.** At the approved handle proportions the supplied C-shaped plates leave the tips apart along the shaft. A foreground crop from the existing silhouette would still show an open hold. The approved magnifier grip, finger occlusion and optics are retained. The showcase tests that grip on the opposite arm during G05. [Candidate fit and approved grip](../renders/kwk15b1/batches-02-06/magnifier-grip-fit.jpg)

| Studio ID / review evidence | Output |
| --- | --- |
| `KWK-Mascot-G03HeartReview` | Silent Full HD at 30 fps. Entire gesture at character scale and in wrist and finger close-up, in both orientations. |
| `KWK-Mascot-GestureShowcase` | Silent 1920 × 1080 at 30 fps. Each integrated gesture has entry, hold and release. Includes independent left/right thumb and point plates, right-hand count three, a placement-mirrored wave, shrug with a question mark, and pointing with the existing magnifier. [Showcase MP4](../renders/kwk15b1/batches-02-06/KWK-Mascot-GestureShowcase.mp4) |
| `KWK-Mascot-GesturePortrait` | Silent 1080 × 1920, 30 fps |
| `KWK-Mascot-GestureCloseups` | Full HD details for heart, Vanakkam and count five |
| Contact sheet | One native Full HD hold frame per showcase beat. [Contact sheet](../renders/kwk15b1/batches-02-06/gesture-contact-sheet.jpg) |

The [review scene](../src/mascot/MascotGestureReview.tsx) uses the [timing and beat list](../src/mascot/mascot-gesture-review.ts) for landscape, portrait and detail views. The [shared arm renderer](../src/mascot/KWKCh001Mascot.tsx) reuses the approved v02 arm and rest textures. [ModularHand](../src/mascot/ModularHand.tsx) positions RGBA plates through the [v02 pack contract](../src/mascot/mascot-hand-plates.ts). Vanakkam carries the existing `cinematic-v1` palm, arm and bow implementation. To substitute a candidate pack, pass a props JSON file with a top-level `handPack` field and its pose registrations. For an opted-in appearance, pass `design="v02"`, `modularHandPack={handPosePack}` and, for example, `modularGesture={{ id: "G10", count: 3, side: "R" }}`.

```powershell
npm run render -- KWK-Mascot-G03HeartReview renders/kwk15b1/g03-refinement/KWK-Mascot-G03HeartReview.mp4 --muted
npm run render -- KWK-Mascot-GestureShowcase renders/kwk15b1/batches-02-06/KWK-Mascot-GestureShowcase.mp4 --muted
npm run render -- KWK-Mascot-GesturePortrait renders/kwk15b1/KWK-Mascot-GesturePortrait.mp4 --muted
```

To regenerate the details, use `npm exec -- remotion still src/index.ts KWK-Mascot-GestureCloseups <output.png> --frame=<frame>`. Use the index and offset in the review timing source and round seconds to frames at 30 fps. For the sheet, use the same command with `KWK-Mascot-GestureShowcase` in timeline order. Sample at 1.75 seconds after each beat begins and 1.54 seconds for the wave beats. Pass the ordered files to `python scripts/mascot-contact-sheet.py renders/kwk15b1/batches-02-06/gesture-contact-sheet.jpg <stills> --full-size-grid 4`.

**Batches 02–06 review limits.** The historical review preceded the delivery of count four, clapping, thinking and hands on hips. The plates preserve their supplied four- and five-digit stylization and differ slightly in brass highlights. Enlarged views show cuff seams, a brief silhouette overlap during the hand transfer, and some texture compression at tight bends. G03 retains the previously accepted cuff join and plate blemish. Modular pointing uses fixed authored directions. [Motion samples](../renders/kwk15b1/batches-02-06/motion-inspection.jpg)

**Verified implementation.** The showcase contains 2,100 H.264 frames at 1920 × 1080 and 30 fps, with no audio track. The 153 tests, typecheck and whitespace check passed. Studio registered the showcase, the dedicated G03 review and the existing episode compositions. Four pre/post G03 samples (entry, hold, release and mirrored hold) and five samples from the canonical reference performance (rest, Vanakkam, magnifier, walk and ponder) matched pixel for pixel. EP01–EP04 source and media paths are untouched. [Media probe](../renders/kwk15b1/batches-02-06/probe.json) · [Regression comparison](../renders/kwk15b1/batches-02-06/regression-verification.log) · [Studio registration](../renders/kwk15b1/batches-02-06/compositions.log)

#### Shared rig refinement

**Owner accepted the revised batches 01–06 and shared rig corrections · 15 December 2026.** Review of the original consolidated MP4 identified open shoulder seams, smaller active palms and inconsistent arm and wrist proportions. The shared renderer anchors both shoulders inside the davara, with the lip covering the shoulder caps. It solves reach from the canonical arm segments, rounds the elbow and aligns the wrist with the hand plate. Thumb reach was adjusted to keep the elbows from dipping as far. The batch artwork was calibrated by opaque silhouette area and cuff width, accounting for folded fingers and extended digits. The rig transfers between full-scale hand plates at the same wrist. G03 keeps its approved plates and full-extension finger and thumb contacts. [Rig and pack contract](ARCHITECTURE.md#modular-hand-and-arm-gestures--kwk-15b1)

- [Revised Full HD showcase](../renders/kwk15b1/rig-refinement/KWK-Mascot-GestureShowcase.mp4) and [before/after comparison](../renders/kwk15b1/rig-refinement/gesture-before-after.jpg). The silent AVC showcase contains 2,100 frames at 1920 × 1080 and 30 fps. The comparison uses matching rest, entry, full-extension, hold and release samples for every consolidated beat and both G03 orientations. The original encode remains in the batches 02–06 review directory. [Media verification](../renders/kwk15b1/rig-refinement/probe.json)
- The geometry regression sweeps all registered sides and the combined performances at 30 fps. Across 2,666 active arm-frames, shoulder pivots stayed fixed, maximum segment-length drift was 10.2% and mesh centerline travel stayed at or above 96% of rest. Mid-arm row axes retained unit length. The batch hand silhouettes measured 55–81% of each side's canonical rest area in the original registration and 84–107% after calibration. Registered cuffs measure 28–36 px in the 1024 px reference space. G03 retains its original 21.1 px cuff. [Regression checks](../tests/mascot-gestures.test.ts)
- The sampled canonical rest, Vanakkam, walk, ponder and magnifier frames match pixel for pixel. G03's full-extension contact positions match in both orientations. The rendered contact crops differ by less than 0.4 levels per RGB channel on average on the 0–255 scale. EP01–EP04 do not opt into the modular rig. All 155 tests, typecheck, Studio registration and Git whitespace checks passed. [Render comparison](../renders/kwk15b1/rig-refinement/compatibility.json) · [Test results](../renders/kwk15b1/rig-refinement/tests-final.log) · [Studio registration](../renders/kwk15b1/rig-refinement/compositions.log)
- A half-resolution foreground connectivity screen flagged 21 detached-limb candidates in 171 baseline frames and zero in the same revised frames. The floating question-mark beat and the separate magnifier side were inspected visually. [Attachment screen](../renders/kwk15b1/rig-refinement/shoulder-connectivity.json)
- A brief hand overlap during the dissolve and fine texture seams can still appear in close views.

```powershell
npm run render -- KWK-Mascot-GestureShowcase renders/kwk15b1/rig-refinement/KWK-Mascot-GestureShowcase.mp4 --muted
```

#### Mascot V2 Master Showcase

**Owner visually approved in the KWK-15B.2 brief · 15 December 2026.** The `KWK-Mascot-V2MasterShowcase` Studio composition reuses the gesture review scene and adds 44 labeled beats at 1920 × 1080, 30 fps, and 2:34 total. The ending uses the EP04 supporting scale of .59 for clap, thinking, hips and pointing with the magnifier. Side labels refer to unmirrored placement. Mirrored samples reflect the complete character. [MP4](../renders/kwk15b1/master/KWK-Mascot-V2MasterShowcase.mp4) · [Consolidated gesture contact sheet](../renders/kwk15b1/master/gesture-contact-sheet.jpg) · [Timestamp index](../renders/kwk15b1/master/timestamp-index.md)

**Final artwork provenance.** The owner supplied `KWK-Hand-Poses-Master.zip` in the Mascot Artwork Pack. Its SHA-256 is `1a83fc458da329e146030b559fc56ac652e0bfffaf43fb720c7f08c99d56a2a4`. The eight runtime files are byte-identical to `final-additions/plates/`. The provisional draft, source plates, assembled clap reference and historical material are retained in the owner archive. Registration was measured on the native transparent crops. The runtime continues to use the calibrated G03 and batches 02–06 files. [Final plates](../public/shared/mascot/characters/KWK-CH-001/v02/hand-poses-v1/final-additions/) · [Canonical registration](../src/mascot/mascot-hand-pose-pack.ts)

| Pose | Source in the archive | Calibration |
| --- | --- | --- |
| G09 | `sources/clap-separated.png` and `sources/clap-contact.png` | Each inward palm edge has a contact landmark. The pair opens and closes repeatedly through the existing reach solver. |
| G10 four | `sources/count-four.png` | The R plate was mirrored in the owner archive to correct the duplicated hand. Each thumb folds inward and each side has a separately registered cuff and scale. The supplied mirrored brass highlight is visible in the master. |
| G11 and G12 | `sources/thinking-hips.png` | G11 uses each index tip to stage the hold near the lower face and uses the existing thinking expression. G12 places both palms along the davara and uses the existing amusement expression. |

The owner accepts minor wrist seams, metallic-lighting differences, stylized anatomy and mild deformation at episode size. [Capabilities and current limits](MASCOT_CAPABILITY_REFERENCE.md#mascot-v2-modular-gestures--kwk-15b1)

**Regression verification.** Typecheck and all 156 tests passed. The shared rig sweep measured 3,354 active arm-frames. Shoulder pivots stayed fixed, joint-segment lengths stayed within 10.2% of their rest lengths, and arm mesh travel stayed at or above 95.1% of rest. The new scaled opaque hand areas measure roughly 87–99% of the corresponding rest plate. Both palm landmarks meet at each tested clap contact and separate by the sampled gap on opening. All 86 existing Studio registrations match the approved-batch bundle. Canonical rest, Vanakkam, walk, ponder and magnifier samples match pixel for pixel. Sampled frames of the G03 review differ by at most 0.03 mean absolute levels per channel across the frame on the 0–255 scale. [Test log](../renders/kwk15b1/master/tests.log) · [Studio comparison](../renders/kwk15b1/master/studio-compatibility.log) · [Pixel comparisons and artwork digests](../renders/kwk15b1/master/regression-verification.json)

**Master verification.** Remotion rendered a Full HD image sequence. The local FFmpeg encode passed full decode and contains 4,620 H.264 frames at 30 fps, with a single video stream and a duration of 154 seconds. The contact sheet uses one held frame per master beat. The review includes entry, contact, maximum opening and release samples for clap, both thinking sides and the episode-size passage. [Media probe](../renders/kwk15b1/master/probe.json) · [Encode checksum](../renders/kwk15b1/master/encode-verification.json) · [Motion samples](../renders/kwk15b1/master/motion/motion.jpg)

```powershell
npm run render -- KWK-Mascot-V2MasterShowcase renders/kwk15b1/master/KWK-Mascot-V2MasterShowcase.mp4 --muted
node scripts/mascot-master-index.mjs --v2-gestures
```

### Narration-aligned choreography demo (KWK-15B.2)

Studio ID `KWK-Mascot-ChoreographyDemo` takes no props. The silent Full HD composition uses the approved v02 cinematic pack and V2 hands against synthetic narration cards about a coffee filter. It shows nine brief performances through a welcome, a question, a discovery, an explanation, a recommendation, appreciation, celebration and farewell, with two story-only pauses. The [scene and semantic cue clock](../src/mascot/choreography-demo.narration.json) and [choreography plan](../src/mascot/choreography-demo.plan.json) drive the [demo composition](../src/mascot/MascotChoreographyDemo.tsx).

The production cue layer accepts `modularGesture` and `accessorySide` for a resting grip. Timed mascot-relative `effect` also supports the existing bulb, heart and background confetti. The demo chooses the cinematic `cream` confetti backdrop for contrast with its pale stage. [Supported capabilities](MASCOT_CAPABILITY_REFERENCE.md#production-capability-reference) · [Plan and validation contract](ARCHITECTURE.md#narration-aligned-choreography-planning--kwk-15b2)

[Local MP4](../renders/kwk15b2/KWK-Mascot-ChoreographyDemo.mp4) · [Utilization report](../renders/kwk15b2/utilization.md) · [JSON report](../renders/kwk15b2/utilization.json) · [Performance stills](../renders/kwk15b2/contact-sheet.jpg) · [Motion samples](../renders/kwk15b2/motion-samples.jpg)

```powershell
npm run render -- KWK-Mascot-ChoreographyDemo renders/kwk15b2/KWK-Mascot-ChoreographyDemo.mp4 --muted
```

**Owner visually approved · 15 December 2026.** The owner accepted the compact demo pacing and requested a slightly slower, narration-driven cadence in episodes so viewers can follow the narration and artwork while registering the mascot's performance. [Episode pacing guideline](PRODUCTION_PLAYBOOK.md#narration-aligned-choreography)

**Verification.** Typecheck, 162 tests, choreography QA and the Git whitespace check passed. All 81 existing Studio registrations retained their IDs, dimensions, frame rates and durations. Ten sampled canonical performance and G03 review frames matched the approved V2 baseline pixel for pixel. The silent demo was reviewed at episode scale with sampled entry, contact, release and travel frames. [Regression suite](../renders/kwk15b2/tests-verified.log) · [Studio comparison](../renders/kwk15b2/studio-compatibility.log) · [Legacy frame comparison](../renders/kwk15b2/legacy-frame-comparison.json) · [Media probe](../renders/kwk15b2/probe.json) · [Approved MP4 SHA-256](../renders/kwk15b2/sha256.txt)

If the bundled encoder exits early on Windows, render the PNG sequence with `--sequence` and encode it locally at the composition FPS. The review run uses this fallback. [Frame render log](../renders/kwk15b2/final-render.log) · [Local encoder log](../renders/kwk15b2/final-encode.log)

### V2 mascot visual remediation (owner review pending)

The existing V2 gesture review and modular production cue path select the derived `refinedHandPosePack` from [mascot-hand-pose-pack.ts](../src/mascot/mascot-hand-pose-pack.ts). Its `finish: "refined"` selects the fuller shoulder/arm profile, rounded wrist transition, softened shoulder occlusion and calibrated passive magnifier attachment. The original `handPosePack` remains available for reproduction of the owner-approved V2 picture. The independently registered G03 review and legacy episode cue paths retain their original finish.

The same approved PNG artwork supplies both pack choices. Some active open-palm plates have five visible digits, including the shared V02 palm pair. The hand pack retains the original silhouettes and the measured paired contacts. [Visual review and before/after paths](../src/mascot/MASCOT_VISUAL_REVIEW.md) · [Implementation and validation](../src/mascot/MASCOT_REMEDIATION.md).

### Canonical redesign (KWK-10H)

The developer selected [Mascot Reference.png](../public/branding/Mascot%20Reference.png) as the canonical visual reference on 9 December 2026. The source file and its provenance are retained. The [v02 asset manifest](../public/shared/mascot/characters/KWK-CH-001/v02/manifest.json) records 16 isolated RGBA plates and their placement and extraction evidence. The source floor, shadow, background and off-character watermark are outside the production layer masks. The runtime supplies steam and contact shadow.

| Runtime layers | Source and motion |
| --- | --- |
| Tumbler and coffee | Local reference extraction with reconstructed clean facial brass on the tumbler. Coffee has its own plate. |
| Davara front and back | Separate reference-aligned layers. The hidden centre of the back is reconstructed for the sliding peekaboo. |
| Nose, pottu and independent brows | Reference plates. Nose and pottu follow the tumbler. Brows translate, rotate and scale with the acting pose. |
| Eyes, eyelids, irises, pupils and lips | Reference-aligned SVG geometry controlled by the existing expression, gaze and blink samplers. |
| Arms, hands, legs and feet | Separate reference plates, calibrated pivots and finger masks. The shared mesh deforms the arm and hand together. The original accessories remain in the [capability registry](../src/mascot/mascot-registry.json). |

| Studio ID | Review artifact |
| --- | --- |
| `KWK-Mascot-RedesignStill` | [Canonical mascot still](../renders/kwk10h/canonical-mascot.png) |
| `KWK-Mascot-RedesignExpressions` | [Labeled 15-expression sheet](../renders/kwk10h/expressions.png) |
| `KWK-Mascot-RedesignScales` | [Four-scale sheet](../renders/kwk10h/expressions-by-scale.png), one row per expression at native review size |
| `KWK-Mascot-RedesignBlind` | [Unlabeled expression preview](../renders/kwk10h/blind-expressions-360p.mp4) and [separate answer key](../renders/kwk10h/blind-answer-key.md) |
| `KWK-Mascot-RedesignCinematic` | [Cinematic preview](../renders/kwk10h/cinematic-preview-360p.mp4) with bulb, point and magnifier, peekaboo and heart |
| `KWK-Mascot-MasterShowcase-Redesign` | Registered for the post-approval master. The [draft timestamped capability index](../renders/kwk10h/showcase-capability-index-draft.md) is derived from the [D2 timeline](../src/mascot/mascot-master-showcase.ts). |

Run the review commands from the repository root in PowerShell. Motion previews are silent at 640 × 360. The four-scale sheet preserves the approximate character heights of 540, 300 and 130 px and includes a face-focused crop.

```powershell
New-Item -ItemType Directory -Force .cache/kwk-remotion-temp,renders/kwk10h | Out-Null
$env:TEMP = (Resolve-Path .cache/kwk-remotion-temp).Path
$env:TMP = $env:TEMP
npm exec -- remotion bundle src/index.ts --out-dir=.cache/kwk10h-review
npm exec -- remotion still .cache/kwk10h-review KWK-Mascot-RedesignStill renders/kwk10h/canonical-mascot.png --frame=35
npm exec -- remotion still .cache/kwk10h-review KWK-Mascot-RedesignExpressions renders/kwk10h/expressions.png
npm run render -- KWK-Mascot-RedesignScales renders/kwk10h/scale-frames --sequence --image-format=png
$scaleFrames = @(Get-ChildItem renders/kwk10h/scale-frames -Filter *.png | Sort-Object Name | Select-Object -ExpandProperty FullName)
python scripts/mascot-contact-sheet.py --full-size-rows renders/kwk10h/expressions-by-scale.png @scaleFrames
npm run render -- KWK-Mascot-RedesignBlind renders/kwk10h/blind-expressions-360p.mp4 --scale=0.6666666666666666 --codec=h264 --crf=19 --muted --concurrency=4
npm run render -- KWK-Mascot-RedesignCinematic renders/kwk10h/cinematic-preview-360p.mp4 --scale=0.3333333333333333 --codec=h264 --crf=19 --muted --concurrency=4
node scripts/mascot-master-index.mjs --blind-review | Set-Content -Encoding utf8 renders/kwk10h/blind-answer-key.md
node scripts/mascot-master-index.mjs --redesign | Set-Content -Encoding utf8 renders/kwk10h/showcase-capability-index-draft.md
```

Typecheck and 100 regression tests passed. An independently rendered hero frame matched the original review frame byte for byte. The 19.3-second cinematic and 34.5-second blind previews decoded completely at 30 FPS with video-only H.264. Twenty sampled cinematic beats covered every registered accessory and the original scenarios. The magnifier grip held through both point targets, and the davara front obscured the tumbler during peekaboo. At corner size the main facial marks remain distinct. Thinking and Investigation depend more on gaze and timing at that scale.

Start the human review with the blind preview. Compare the still to the supplied reference and inspect the full-size and corner panels at 100%. Use the answer key after the blind pass. [Production workflow](PRODUCTION_PLAYBOOK.md#canonical-mascot-selection-kwk-10h)

### Facial realism review (KWK-10H-R1)

The focused `v02` review uses the original reference for the lip color and lighting, eyelid texture, iris texture and cheek relief. The [asset manifest](../public/shared/mascot/characters/KWK-CH-001/v02/manifest.json) registers the new `face-r1` files and their source provenance. The existing [preparation command](#canonical-redesign-kwk-10h) builds the textures. The visible iris is rebuilt where the source lid and pupil hide its texture. The source contains no open-mouth texture, so the R1 mouth cavity uses layered shading.

| Studio ID | Review media |
| --- | --- |
| `KWK-Mascot-FacialRealismContact` | [Reference and five held poses](../renders/kwk10h-r1/facial-realism-contact.png) |
| `KWK-Mascot-FacialRealismPreview` | [Side-by-side transitions](../renders/kwk10h-r1/facial-realism-preview.mp4) |

```powershell
New-Item -ItemType Directory -Force .cache/kwk-remotion-temp,renders/kwk10h-r1 | Out-Null
$env:TEMP = (Resolve-Path .cache/kwk-remotion-temp).Path
$env:TMP = $env:TEMP
npm exec -- remotion still src/index.ts KWK-Mascot-FacialRealismContact renders/kwk10h-r1/facial-realism-contact.png
npm run render -- KWK-Mascot-FacialRealismPreview renders/kwk10h-r1/facial-realism-preview.mp4 --muted --codec=h264 --crf=18 --concurrency=4
```

Coverage tests sample transitions among all 15 preset pairs, six intensities and three placement offsets. The candidate lip envelope stays between the measured nose and davara boundaries for the test range. The focused review applies the same calibration to all five poses and leaves per-expression tuning for the next approval step. Typecheck, 103 tests and Studio registration passed. The 14-second preview decoded all 420 frames. The focused contact sheet reproduced byte for byte, and the previous 15-expression sheet matched its retained render byte for byte.

### Canonical lip proportions (KWK-10H-R2)

The [reference landmarks](../src/mascot/mascot-mouth-reference.json) are traced in the untouched 1024 × 1024 `Mascot Reference.png`. The [asset manifest](../public/shared/mascot/characters/KWK-CH-001/v02/manifest.json) registers the new lip-only `face-r2/lip-bands.png`. Use the [local preparation command](#canonical-redesign-kwk-10h) to rebuild it. The review uses the existing R1 textures for the rest of the face.

| Canonical measurement | Source pixels |
| --- | --- |
| Mouth and nose width | 105 px and 53 px, a ratio of 1.98 |
| Lip thickness at the center | Upper 11 px, lower 13 px |
| Left and right lip corners | (457, 524) and (562, 523) |
| Center of the central lip section | (509.5, 543) |
| Smile curvature | The seam at the center sits 18.5 px below the mean corner height. The landmark file traces both outer contours and the seam. |
| Nose and davara clearance along the centerline | 7 px between the nose tip and upper lip, 18 px between the lower lip and rim |

The R2 Greeting uses the canonical width and corners. It retains about 11 px of upper and 13 px of lower lip at standard intensity. Surprise narrows to about 68 px while both lips retain volume. Geometry tests cover all ordered pairs of the 15 expressions, six intensities, three placement offsets, and extreme custom controls. The R2 preset width floor is 67.2 px against the 53 px reference nose. Typecheck, 107 tests and Studio registration passed. All 504 frames of the 16.8-second motion preview decoded. The R2 focused still reproduced byte for byte and the R1 contact sheet matched its retained render.

| Studio ID | Review artifact |
| --- | --- |
| `KWK-Mascot-CanonicalMouthComparison` | [Reference, R1 and R2 at matched scale](../renders/kwk10h-r2/canonical-r1-r2-comparison.png) |
| `KWK-Mascot-CanonicalMouthFocused` | [Five focused poses](../renders/kwk10h-r2/facial-realism-five-poses.png) |
| `KWK-Mascot-CanonicalMouthExpressions` | [All 15 expressions](../renders/kwk10h-r2/all-15-expressions.png) |
| `KWK-Mascot-CanonicalMouthPreview` | [Mouth transitions and changing intensity](../renders/kwk10h-r2/mouth-transitions-and-intensity.mp4) |

```powershell
New-Item -ItemType Directory -Force .cache/kwk-remotion-temp,renders/kwk10h-r2 | Out-Null
$env:TEMP = (Resolve-Path .cache/kwk-remotion-temp).Path
$env:TMP = $env:TEMP
npm exec -- remotion bundle src/index.ts --out-dir=.cache/kwk10h-r2-review
npm exec -- remotion still .cache/kwk10h-r2-review KWK-Mascot-CanonicalMouthComparison renders/kwk10h-r2/canonical-r1-r2-comparison.png
npm exec -- remotion still .cache/kwk10h-r2-review KWK-Mascot-CanonicalMouthFocused renders/kwk10h-r2/facial-realism-five-poses.png
npm exec -- remotion still .cache/kwk10h-r2-review KWK-Mascot-CanonicalMouthExpressions renders/kwk10h-r2/all-15-expressions.png
npm exec -- remotion render .cache/kwk10h-r2-review KWK-Mascot-CanonicalMouthPreview renders/kwk10h-r2/mouth-transitions-and-intensity.mp4 --muted --codec=h264 --crf=18 --concurrency=4
```

### KWK Mascot V1.0 cinematic master

The human developer approved the R2 15-expression sheet on 9 December 2026. Design `v02` and the R2 face are the visually approved, feature-frozen production default from Episode 03. The [registry](../src/mascot/mascot-registry.json) and [asset manifest](../public/shared/mascot/characters/KWK-CH-001/v02/manifest.json) record the source geometry, approval scope and sheet hash.

The Studio ID is `KWK-Mascot-V1-MasterShowcase`. It uses all chapters and cues in the D2 timeline and inserts the requested 3.5-second title after the official intro. The [capability reference](MASCOT_CAPABILITY_REFERENCE.md) links the master, maps every beat and accessory, and includes a validated cue example. The 97.5-second master decoded all 2,925 frames at 1920 × 1080 and 30 fps. Final cinematic approval remains pending. Keep the earlier D2 master and agreed review evidence. [Verification and contact sheets](../renders/kwk10h-final/verification.md)

```powershell
New-Item -ItemType Directory -Force .cache/kwk-remotion-temp,renders/kwk10h-final | Out-Null
$env:TEMP = (Resolve-Path .cache/kwk-remotion-temp).Path
$env:TMP = $env:TEMP
npm run render -- KWK-Mascot-V1-MasterShowcase renders/kwk10h-final/KWK-Mascot-V1.0-MasterShowcase-1080p.mp4 --codec=h264 --crf=17 --muted --concurrency=4
node scripts/mascot-master-index.mjs --canonical | Set-Content -Encoding utf8 docs/MASCOT_CAPABILITY_REFERENCE.md
```

### Artwork generation policy and prompts

The identity is locked; no redesign is authorized. Future identity generation is manual and provider-independent, following the [KWK-09A policy](PRODUCTION_PLAYBOOK.md#7-artwork-production-and-provenance). A canonical prompt object holds subject, period, composition, camera, lighting, palette, style, realism, required detail IDs, reference roles, avoid list, text policy and aspect ratio. Adapters are pure text renderers; provider data belongs on the generation record.

Concept prompt skeleton (fill only approved values): *"An original cute anthropomorphic South Indian filter-coffee tumbler-and-davara character for a Tamil YouTube channel, designed as a silent animated co-host. [CUP FORM], [MATERIAL], [PALETTE], a warm expressive face with two large eyes, soft eyelids, gentle brows, a flexible mouth and subtle cheek blush. [LIMB CONFIGURATION]. A thin curl of steam rises from the coffee surface. KWK Cinematic Semi-Realism v1.0: believable material response, consistent soft studio lighting, contact shadow and cinematic composition, with expressive stylization. Premium animated-film character design, distinctive silhouette, readable at thumbnail size, appealing to adults and children without looking like a children's cartoon. Neutral background, full body, front three-quarter view, generous margin. No text, letters, Tamil script, logo, watermark or signature."*

Avoid list: generated text/Tamil script, logo, watermark, provider mark, emoji/flat clipart, geometric smiley, Western mug, paper cup, tea cup, chai glass, human child, photoreal human skin, robot, puppet, plastic toy, glossy chrome, extra/missing eyes or limbs, melted geometry, duplicated face, inconsistent palette/proportions, busy background, horror, romance, political symbol, unapproved religious symbol, caste marker, stereotypical "exotic India" decoration. Precise religious symbols are composited from approved SVG/TSX in Remotion, never trusted to generative geometry.

## Asset directory inventory and attribution

| Location | Contents and format | Reuse and attribution |
| --- | --- | --- |
| [public/branding/](../public/branding/) | Channel marks, intro/outro MP4s, mascot master reference. | Developer-supplied branding. [Branding.tsx](../src/components/Branding.tsx) handles optional media. No separate licence record. |
| `public/shared/mascot/` in pre-freeze Git history | 22 legacy prototype files, including V1 sprites and sheets, V2 poses, V3 parts. | Retired review material. |
| [v01/reference/](../public/shared/mascot/characters/KWK-CH-001/v01/reference/) | Canonical master reference and metadata. | Approved identity reference, not runtime. Gemini; C2PA and watermark preserved; rights unresolved. |
| [public/branding/mascot_assets/](../public/branding/mascot_assets/) | Three 1024 × 1024 opaque component sheets. | 10C.2 inputs; origin/prompt/provider/model/rights unrecorded; not canonical. |
| [v01/source/](../public/shared/mascot/characters/KWK-CH-001/v01/source/) | Byte-identical copies of the three sheets. | Same provenance and rights status. |
| [v01/prep/](../public/shared/mascot/characters/KWK-CH-001/v01/prep/) | 15 RGBA review plates and `manifest.json`; 1,562,622 bytes. | Unreviewed candidates, not registered runtime assets: no role, anchor or z-order. |
| [v01/reconstruction/](../public/shared/mascot/characters/KWK-CH-001/v01/reconstruction/) | 9 derived RGBA runtime plates; 449,492 bytes. | Review-only reconstruction from the prepared neutral plate and clean body. No G2 approval; rights unresolved. |
| [src/mascot/](../src/mascot/) | `mascot-registry.json`, `KWKCh001Mascot.tsx`, `MascotPreviews.tsx`, `mascot-animation.ts`. | Shared mascot runtime and previews. Anchors/registry are the contract; no episode metadata. |
| [public/fonts/](../public/fonts/) | Noto Sans/Serif Tamil and OFL notices. | Noto Project Authors, SIL OFL 1.1. Load via [tamilFonts.ts](../src/theme/tamilFonts.ts). |
| [public/episodes/001-pillayar-suzhi/](../public/episodes/001-pillayar-suzhi/) | Ganesha JPEG, mark reference JPG, Om guidance PNG, script PDF, narration MP3. | Episode-specific, developer-supplied. No creator credit or licence grant recorded; the mark trace inherits the reference's attribution/publication question. |
| [src/episodes/001-pillayar-suzhi/artwork/](../src/episodes/001-pillayar-suzhi/artwork/) | TSX/SVG mark trace, Ganesha line study, coffee, growth, paper, royal masks. | Episode-owned templates. Check underlying reference rights before repurposing. |
| [public/episodes/002-generations/](../public/episodes/002-generations/) | Narration MP3, Time Machine plates/references, manifest. | Episode-specific, developer-supplied. No creator credit or licence record; confirm rights before reuse. |
| [Episode 02 master-pack artwork](../public/episodes/002-generations/artwork/master-packs/) | 46 original PNGs (setting plates, isolated layers, technical references). | Episode-specific, developer-supplied. Registry records reported provenance and 18 visibly marked Gemini files; production acceptance pending. |
| [src/episodes/002-generations/components/](../src/episodes/002-generations/components/) | Beat components and `CinematicBackdrop`. | Episode-owned; `CinematicBackdrop` could be shared if another episode needs it. |
| [public/assets/illustrations/](../public/assets/illustrations/), [src/illustrations/](../src/illustrations/) | Public placeholder; `OrbitStudy.tsx`, `FilterCoffeeSet.tsx`. | Reusable programmatic SVG. |
| [public/assets/textures/](../public/assets/textures/) | Placeholder. | Future textures; current grain is in [Paper.tsx](../src/episodes/001-pillayar-suzhi/artwork/Paper.tsx) and CSS in [PaperAnimation.tsx](../src/engines/PaperAnimation.tsx). |
| [public/assets/audio/](../public/assets/audio/) | Placeholder. | Episode audio lives with its episode. |
| [renders/](../renders/) | Git-ignored review output. | May be absent in a fresh checkout; keep working scenes in source. |
| [src/components/](../src/components/), [src/utils/](../src/utils/), [src/engines/](../src/engines/), [src/theme/](../src/theme/) | Shared stage, branding, timing, text, engines, presets and fonts. | Reusable in future episodes with per-scene overrides. |

Creative approval records acceptance of a visual treatment. Publication clearance for supplied raster artwork and branding media is a separate check. When adding an asset, record provider, creator, source and known licence or clearance in the owning episode's documentation.

## Local narration cue review

Run `npm run review:narration` for the standalone [narration reviewer](../src/narration-review/main.tsx). The [episode input](../src/episodes/001-pillayar-suzhi/narration-review.json) links the original recording, transcript and script cues. The [KWK-05B transcript](../src/episodes/001-pillayar-suzhi/KWK-05B-transcript.json) supplies proposed intervals and review FPS. The reviewer uses the repository Noto Sans Tamil font. See the [playbook](PRODUCTION_PLAYBOOK.md#3-listening-approval-and-storyboard-timing) for playback, edits, approvals, export and other episode configs.

## Remotion Studio and local rendering

Run from the repository root. [Local setup](PRODUCTION_PLAYBOOK.md#local-setup) covers environment. [remotion.config.ts](../remotion.config.ts) sets H.264, CRF 17, native scale, one worker and AAC when audio exists. Use fresh filenames to preserve approved renders.

```sh
npm run studio
npm run compositions
npm run render -- StrokeDrawingPreview renders/stroke-drawing.mp4
npm run render -- PillayarSuzhi-S11 renders/S11.mp4
npm run render -- PillayarSuzhiStrokeApproval renders/kwk04/PillayarSuzhi-StrokeApproval-1080p.mp4
npm run render:pillayar-preview
npm run render -- AnimationShowcase renders/animation-showcase.mp4
npm run render:test
```

Open the printed URL, select a composition and scrub. **PillayarSuzhi** contains S01–S12 and the stroke approval preview; scene previews take `seconds`. **PillayarSuzhiEpisode** is the full narrated cut with branding inputs. Format previews take `preset` and an optional `theme`. Edit props and cue data in source; previews use shared engine APIs, while the cut uses [visual-timing.ts](../src/episodes/001-pillayar-suzhi/visual-timing.ts) and the [approved cue export](../public/episodes/001-pillayar-suzhi/narration-cues.approved.json). Add `--scale=0.5` for a smaller preview or `--frames=0-59` for an inclusive sample.

The following table groups Studio previews. Run `npm run compositions` for the complete inventory from [Root.tsx](../src/Root.tsx).

| Group | Registered IDs | Use |
| --- | --- | --- |
| Kamala portrait refinement V5.1 | `KamalaAdaptiveShowcaseV51` | [Standalone entry and expression sizing](../src/compositions/KamalaAdaptiveShowcaseV51/index.tsx) use the [V5 storyboard](../src/compositions/KamalaAdaptiveShowcase/storyboard.ts), [character layer](../src/compositions/KamalaAdaptiveShowcase/Kamala.tsx), crops and kitchen from the V5 entry below. No props. Portraits and their scene accessories use a fixed review scale. Companion cues pass through intact. Run `npm exec -- remotion compositions src/compositions/KamalaAdaptiveShowcaseV51/index.tsx`. The full-size comparisons and local review are under `renders/KamalaAdaptiveShowcaseV51/`. |
| Kamala adaptive presentation V5 | `KamalaAdaptiveShowcase` | [Standalone composition](../src/compositions/KamalaAdaptiveShowcase/index.tsx), [cue types, source contours and scale defaults](../src/compositions/KamalaAdaptiveShowcase/direction.ts), [character layer](../src/compositions/KamalaAdaptiveShowcase/Kamala.tsx), [narrative triggers and placements](../src/compositions/KamalaAdaptiveShowcase/storyboard.ts) and [recipe layouts](../src/compositions/KamalaAdaptiveShowcase/Recipe.tsx). Uses the [source sheets and crops](../public/shared/kamala/manifest.json), [reviewed outlines](../src/compositions/KamalaExpressionsGesturesShowcase/shots.ts), [shared coffee set](../src/illustrations/FilterCoffeeSet.tsx), [accessory renderer](../src/mascot/MascotAccessoryView.tsx) and [diagram engine](../src/engines/ConceptDiagram.tsx) with the V4 kitchen and counter. No input props. Run `npm exec -- remotion render src/compositions/KamalaAdaptiveShowcase/index.tsx KamalaAdaptiveShowcase .cache/kwk-v5-replay --sequence --image-format=png --concurrency=4`. The local review and asset map are in `renders/KamalaAdaptiveShowcase/Review.md`. |
| Kamala expressions and gestures V4 | `KamalaExpressionsGesturesShowcase` | [Standalone entry](../src/compositions/KamalaExpressionsGesturesShowcase/index.tsx), [framing cues and drawing selection](../src/compositions/KamalaExpressionsGesturesShowcase/shots.ts) and [scene effects](../src/compositions/KamalaExpressionsGesturesShowcase/Effects.tsx). Uses the supplied [Kamala crops](../public/shared/kamala/manifest.json), [V2 contours](../src/compositions/KamalaShowcaseV2/outlines.ts), [kitchen](../public/shared/artwork/01_kitchen_environment.png), [worktop](../public/episodes/003-mascot-intro/environments/kwk-koffee-corner-tabletop-v1.png) and [cinematic props](../src/mascot/mascot-cinematic.ts). No props to configure. Run `npm exec -- remotion compositions src/compositions/KamalaExpressionsGesturesShowcase/index.tsx`. [Render recipe and review](../renders/KamalaExpressionsGesturesShowcase/Review.md) |
| Isolated Kamala kitchen V3 | `KamalaShowcaseV3` | [Standalone entry](../src/compositions/KamalaShowcaseV3/index.tsx) and [shot sizes, camera and cues](../src/compositions/KamalaShowcaseV3/shots.ts) use the supplied [kitchen](../public/shared/artwork/01_kitchen_environment.png), [original PNGs](../public/shared/kamala/manifest.json), [full-size portrait reference](../public/shared/kamala/01_kamala_master_neutral.png), [V2 display paths](../src/compositions/KamalaShowcaseV2/outlines.ts) and [existing worktop](../public/episodes/003-mascot-intro/environments/kwk-koffee-corner-tabletop-v1.png). No props. Run `npm exec -- remotion render src/compositions/KamalaShowcaseV3/index.tsx KamalaShowcaseV3 renders/KamalaShowcaseV3/frames --sequence --image-format=png --scale=1`. |
| Isolated Kamala kitchen V2 | `KamalaShowcaseV2` | [Standalone timeline and camera](../src/compositions/KamalaShowcaseV2/index.tsx) with [silhouette coordinates](../src/compositions/KamalaShowcaseV2/outlines.ts) authored for the supplied [Kamala crops](../public/shared/kamala/manifest.json) and [kitchen](../public/shared/artwork/01_kitchen_environment.png). Direct PNG display with whole-figure clipping. No props. Run `npm exec -- remotion render src/compositions/KamalaShowcaseV2/index.tsx KamalaShowcaseV2 renders/KamalaShowcaseV2/frames --sequence --image-format=png --scale=1`. |
| Isolated Kamala diagnostic | `KamalaQuality` | [Standalone entry and frame map](../src/compositions/KamalaQuality.tsx) for the supplied [joyful portrait](../public/shared/kamala/expressions/expr_03_joyful.png). Run `npm exec -- remotion render src/compositions/KamalaQuality.tsx KamalaQuality renders/KamalaQuality/frames --sequence --image-format=png --scale=1`. Frames 0–2 compare direct layout sizing, CSS scaling and the keyed canvas from left to right. Frame 3 calls the real showcase. Frames 4–8 isolate image display, canvas readback, rotation, combined scaling and final layout sizing. |
| Kamala kitchen experiment | `KamalaShowcase` | Silent landscape feasibility test. [Shot framing and performance timeline](../src/compositions/KamalaShowcase.tsx) use the supplied [kitchen](../public/shared/artwork/01_kitchen_environment.png) and complete portraits, gestures and standing poses from the [Kamala crop manifest](../public/shared/kamala/manifest.json). The [neutral master](../public/shared/kamala/01_kamala_master_neutral.png) is a visual reference. The local matte removal assumes the supplied RGB backgrounds. No props. Render with `npm run render -- KamalaShowcase renders/KamalaShowcase/review.mp4`. |
| Reusable engine previews | `StrokeDrawingPreview`, `TypographyPreview`, `ConceptDiagramPreview`, `LayeredIllustrationPreview`, `AmbientEffectsPreview`, `ShapeAnimationPreview`, `PaperAnimationPreview`, `TransitionPreview` | Individual demos; edit [EnginePreviews.tsx](../src/compositions/EnginePreviews.tsx) or [EffectsPreviews.tsx](../src/compositions/EffectsPreviews.tsx). |
| Episode scene previews | `PillayarSuzhi-S01` … `PillayarSuzhi-S12` | Independent scene renders. |
| Generations episode | `Generations-S01` … `Generations-S10`, `Generations-Content`, `Generations-Episode` | Episode 02 scenes, content review, branded cut. |
| Narrated expansion previews | `PillayarSuzhiExpanded-S01`, `-S05`, `-S06`, `-S08`, `-S09`, `-S10`, `-S12`, `PillayarSuzhiExpansionShowcase` | Seven scenes and a 12-scene showcase; open **PillayarSuzhiNarrationReview**. |
| Complete episode | `PillayarSuzhiEpisode` | 12 approved scenes, 29 nested sequences, optional branding. |
| Format previews | `LandscapePreview`, `PortraitPreview` | Same orbit illustration in two layouts. |
| Creative approval previews | `PillayarSuzhiStrokeApproval`, `PillayarSuzhiTransitionPreview` | Handwriting/staged reveals and the silent KWK-04 transition reel. |
| Mascot | `KWK-Mascot-Neutral`, `KWK-Mascot-RigDemo` | Review-only KWK-CH-001 reconstruction; 1920 × 1080 at 30 FPS. `background` accepts `light` or `dark`. See [runtime reconstruction](#runtime-reconstruction-kwk-10c3). |
| Mascot animation | `KWK-Mascot-AnimationShowcase` | Review-only expression and gesture reel at 1920 × 1080, 30 FPS. `background` accepts `auto`, `light` or `dark`. See [animation showcase](#animation-showcase-kwk-10d). |
| Mascot scene integration | `KWK-Mascot-CinematicShowcase`, `KWK-Mascot-PortraitPreview`, `KWK-Mascot-HeldPropPreview` | Silent landscape showcase, portrait compatibility preview and held-prop review. See [cinematic integration](#cinematic-integration-kwk-10e). |
| Mascot master reference | `KWK-Mascot-MasterShowcase` | Silent, review-only landscape reel at 1920 × 1080 and 30 FPS. [Coverage and local render](#master-mascot-reference-showcase-kwk-10r). |
| Other | `AnimationShowcase`, `TamilTypographyPreview`, `AnimationTimingPreview` | Combined engine demos, font legibility, deterministic movement. |

### Canonical Pillayar Suzhi episode

The [narrated cut](../src/episodes/001-pillayar-suzhi/NarratedCut.tsx) serves production and the expansion showcase. [Production registration](../src/episodes/001-pillayar-suzhi/Episode.tsx) enables intro, outro and corner marks by default; each video switch can be turned off and the cut adjusts if a clip is absent. Official videos keep embedded audio. The cut uses the complete narration at source speed, with frames from [visual timing](../src/episodes/001-pillayar-suzhi/visual-timing.ts). Optional `theme` accepts expansion overrides. Example: `{"includeOutro":false,"theme":{"paper":"#f8e8ca","ink":"#613e31"}}`.

[Episode preview commands](../src/episodes/001-pillayar-suzhi/EPISODE.md#local-rendering) render a 540p review or the two 1080p branding handoffs under `renders/kwk05d/`. [KWK-05D](../src/episodes/001-pillayar-suzhi/KWK-05D.md) records outputs and four branding modes. [KWK-06A](../src/episodes/001-pillayar-suzhi/KWK-06A.md) gives the approved 1080p export and delivery checks; the master is in Git-ignored `exports/`. KWK-05E was intentionally skipped; narration is approved at source speed and gain with official clips' embedded audio. [KWK-07](../src/episodes/001-pillayar-suzhi/KWK-07.md) covers retained assets; [the cleanup plan](../src/episodes/001-pillayar-suzhi/KWK-07-CleanupPlan.md) covers review regeneration.

### Narration-driven expansion previews

The [approved cue export](../public/episodes/001-pillayar-suzhi/narration-cues.approved.json) sets twelve scene intervals. [Visual timing](../src/episodes/001-pillayar-suzhi/visual-timing.ts) defines conversion, transitions, tails and phrase cues. [Expanded scenes](../src/episodes/001-pillayar-suzhi/expanded-scenes.tsx) use 29 named sequences over shared artwork and registered IDs in [visual-previews.tsx](../src/episodes/001-pillayar-suzhi/visual-previews.tsx).

| Preview | Choreography |
| --- | --- |
| S01 | Greeting/channel, intro video, thanks with engagement icons, notebook edge: `Coffee`, `FilterCoffeeSet`, `PaperAnimation`, Tamil type. |
| S05 | Question, face and ௐ, ears, trunk curl, settled comparison; same paths drive outline and emphasis. |
| S06 | Three sounds, letters, combined sound, middle position, Ukāram; `ConceptDiagram`, Tamil glyph, shared mark on episode brown. |
| S08–S10 | One drafting field holds registration: loop closes, curve grows, extension and lower bars complete; S10 emphasizes each recap term. |
| S12 | Evening coffee, reflection, Like, Subscribe, next-topic tease, farewell through the recording tail. |
| S02, S03, S04, S07, S11 | Notebook, two questions, gold portrait, page turn and growth landscape in approved cue windows. |

Review previews default to source-speed narration; set `narration: false` to mute. The showcase takes `includeIntro`, `includeOutro`, `includeMarks` (video switches false, marks true). Optional `theme` overrides `brown`, `deepBrown`, `cream`, `gold`, `paper`, `paperEdge`, `ink`, `accentInk`. The cue sheet fixes durations; original scene previews take `seconds`.

```powershell
npm run render -- PillayarSuzhiExpanded-S06 renders/kwk05c2/PillayarSuzhiExpanded-S06-540p.mp4 --scale=0.5
npm run render -- PillayarSuzhiExpansionShowcase renders/kwk05c2/PillayarSuzhiExpansionShowcase-540p.mp4 --scale=0.5
```

[KWK-05C.2](../src/episodes/001-pillayar-suzhi/KWK-05C.2.md) records review outputs and phrase timing.

## Maintain the catalog

[AGENTS.md](../AGENTS.md) requires this catalog to stay current.

1. Add, update or remove the matching entry when changing an engine, scene, asset, episode, composition ID, command or supported parameter. Record the exact path and reuse scope; keep examples matching exported prop types and add attribution.
2. Update the Studio inventory when registration changes. Derive timing, overlap and lengths from source; keep mutable values there and link.
3. Check linked paths exist. Compare IDs with `npm run compositions`, commands with [package.json](../package.json) and props with interfaces. Type-check edited examples under `src/`, then remove scratch files.
4. Before closing, run `npm run typecheck`, `npm test` and `git diff --check`. Confirm the catalog matches changed functionality and inspect a local test render when visuals change.
