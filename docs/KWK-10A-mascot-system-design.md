# KWK-10A · Mascot system architecture and design

**7 December 2026 · Design only · Coffee-cup mascot direction approved; appearance not approved**

The KWK mascot is an original, cute, anthropomorphic coffee cup inspired by South Indian filter-coffee culture. It is the silent animated co-host of Koffee with Kamala. Its exact cup shape, material, colour palette, facial appearance and name remain pending human approval.

This document records the repository findings, the proposed architecture, the asset and metadata contracts, the MVP scope, limitations, risks and open decisions. Companion documents:

- [Mascot implementation roadmap](KWK-10A-mascot-implementation-roadmap.md) — phases KWK-10B through KWK-10F, approval gates and acceptance criteria.
- [Character artwork specification](KWK-10A-character-artwork-specification.md) — the provider-independent identity record, style contract, prompt format and validation checklists.

No production code, dependency, generated asset or episode change is part of KWK-10A. Every path and interface below is **proposed** unless it is explicitly described as existing.

## 1. Purpose and scope

Design a lightweight, extensible, provider-independent mascot system that can be introduced in future KWK episodes without disrupting existing production workflows.

The system must:

- Keep character identity separate from episode styling.
- Support artwork generated manually through Gemini, ChatGPT, a human artist or a future provider.
- Support one mascot now and multiple recurring characters later without architectural redesign.
- Allow selective, context-sensitive mascot usage rather than mandatory presence.
- Preserve original narration, existing approved assets and existing production behaviour.
- Avoid mandatory paid APIs, video-generation services and heavy runtime dependencies.

This phase is architecture, requirements and design only. It does not implement the mascot engine or generate artwork.

## 2. Repository findings

Checked on `master` with a clean working tree on 7 December 2026.

| Area | What actually exists | Implication for the mascot system |
| --- | --- | --- |
| Agent and architecture documentation | [AGENTS.md](../AGENTS.md); [handoff](KWK_HANDOFF.md); [engine architecture](ENGINE_ARCHITECTURE.md); [production playbook](PRODUCTION_PLAYBOOK.md); [engine roadmap](ENGINE_ROADMAP.md); [visual asset catalog](VISUAL-ASSET-CATALOG.md); [episode registry](EPISODE_REGISTRY.md) | The mascot system must plug into these canonical documents, not create a parallel documentation set. |
| Episode registry | `channel-introduction`, `001-pillayar-suzhi` and `002-generations`. No mascot episode or mascot production record. | There is no approved mascot identity, episode usage or release evidence to inherit. |
| Episode artwork registry | [002-generations artwork registry](../src/episodes/002-generations/artwork/artwork-registry.json): `episodeId`, `archives` (2), `sets` (25), `assets` (46); resolver [artwork.ts](../src/episodes/002-generations/artwork/artwork.ts); byte/dimension/hash checks in [generations-artwork.test.ts](../tests/generations-artwork.test.ts). Episode 01 has no artwork manifest. | The registry shape, resolver pattern and intake tests are the right precedent. A mascot registry must not duplicate this metadata. |
| KWK-09 artwork production specifications | [KWK-09A audit](KWK-09A-visual-intelligence-audit.md), [production design](KWK-09A-artwork-production-design.md), [provider benchmark](KWK-09A-provider-benchmark.md) and [implementation plan](KWK-09A-implementation-plan.md). | These are design documents, not implemented infrastructure. |
| KWK-09 implementation status | **Not implemented:** no benchmark run is recorded; the Episode 02 registry still has only `episodeId`, `archives`, `sets` and `assets`; there are no import/validation scripts (`scripts/` contains only `delivery-timing.mjs`, `review-narration.mjs`, `scaffold-episode.mjs` and `transcribe.mjs`). **Implemented separately:** KWK-09B transcription and delivery-timing automation (`npm run transcribe`, `npm run delivery:timing`). KWK-09A explicitly excludes mascot development. | KWK-10A may reuse KWK-09A's *design conventions* but cannot depend on unbuilt KWK-09A tooling. Mascot work must not be blocked on the benchmark, and must not pretend the manifest extension exists. |
| Reusable Remotion engines | Eight engines in [src/engines/](../src/engines/): `StrokeDrawing`, `KineticTypography`, `ConceptDiagram`, `LayeredIllustration`, `AmbientEffects`, `ShapeAnimation`, `PaperAnimation`, `Transition`. | A mascot renderer should be a sibling engine with its own previews, not a fork of an existing engine. `LayeredIllustration`, `AmbientEffects` and `Transition` are the closest compositing precedents. |
| Theme and episode styling | [theme.ts](../src/theme/theme.ts) defines `parchment`, `neutral` and `cinematic`; `resolveTheme(preset, overrides)` merges overrides without mutating presets; [Stage.tsx](../src/components/Stage.tsx) applies background and safe margins. No whole-episode palette contract is implemented. | Mascot identity colours must stay in the mascot master assets. Episode palettes and lighting are overrides applied by the scene. |
| Scene and subscene composition | Remotion `Sequence` hierarchy; episode-local scenes; Episode 02 uses `cue-scenes.json` (10 scenes) and `cue-subscenes.json` (34 sub-windows). [src/scenes/](../src/scenes/) is still a placeholder. | Mascot placement is scene-local. The mascot component must be embeddable in an existing scene rather than owning the timeline. |
| Asset loading and validation | `staticFile()` from Remotion for `public/` media; JSON imports with `with { type: "json" }`; registry resolver functions; `node:test` checks for PNG signature, dimensions, SHA-256, unique paths and cue coverage. No semantic image analysis. | Mascot assets follow the same loading and byte-validation pattern. Identity, cultural and visual-quality checks remain human. |
| Testing, preview and rendering | Verified today: `npm run typecheck` passed; `npm test` passed 54 tests in 10 files; `npm run compositions` listed 48 compositions. Remotion Studio and `npm run render` are the preview/render paths. | Mascot phases must keep the existing suite green, register previews deliberately and never change an approved composition's output. |
| Narration synchronization | Approved cue exports with integer ticks; [visual-timing.ts](../src/episodes/001-pillayar-suzhi/visual-timing.ts) converts approved cues to frames; Episode 02 uses cue/subscene mappings. Original narration is continuous. | The mascot consumes scene-local timing from the scene. It does not parse narration, alter audio or introduce a second cue format. |
| Branding assets | [public/branding/](../public/branding/): `logo.png`, `logo-circular.png`, `watermark.png`, `intro.mp4`, `outro.mp4`; [Branding.tsx](../src/components/Branding.tsx) and [BrandedEpisode.tsx](../src/components/BrandedEpisode.tsx). | The mascot is not part of the approved branding package. Mascot use beside or around branding needs its own approval; the branding clips are unchanged. |
| Existing mascot material | [public/shared/mascot/](../public/shared/mascot/) has 22 tracked files: v1 prototype sprites (`tumbler-*`, `davara-*`, two 1536 × 1024 reference PNGs), v2 two complete RGBA poses (`tumbler-standing.png` 1151 × 1017, `duo-nested.png` 832 × 1143) with a manifest, and v3 layered parts (`tumbler.png` 547 × 636, `davara.png` / `davara-front.png` 784 × 475, arms, legs, glove) with a manifest. The README calls them prototype sprites, low resolution and not final production assets; faces are baked in; v2 is explicitly "not an articulated rig". There is no TSX component, registry, approval record or Studio composition for them, and the visual asset catalog does not list the directory. | This is prior exploration, not an approved identity or runtime. Keep every file in place. Treat the material as G1 reference input only. Its resolution, baked faces and unrigged construction disqualify it as the production system. |
| Tamil and fonts | Bundled Noto Sans Tamil and Noto Serif Tamil with OFL notices in [public/fonts/](../public/fonts/); [tamilFonts.ts](../src/theme/tamilFonts.ts). | Mascot artwork must not bake Tamil text. Any Tamil copy is a Remotion text layer with `lang="ta"`, reviewed in an actual render. |
| Dependency baseline | Remotion 4.0.548, React 19.3.1, React DOM 19.3.1, TypeScript 5.9.3; no image-processing or 3D library. | The design must work with the installed stack. Any new dependency needs explicit developer approval in a later phase. |

### What the findings mean

1. **There is no mascot system to extend.** There are prototype files and design conventions, but no runtime, registry, identity record or approval.
2. **The file-based registry pattern is proven.** Reuse its identity/hash/dimension fields and its test style instead of inventing a database or dashboard.
3. **KWK-09A is a design reference, not a dependency.** The mascot registry should align with its proposed optional sections so the two designs can converge, but KWK-10A must stand alone.
4. **Existing mascot files are preserved but not promoted.** A new identity must pass G1 before any prototype becomes canonical.
5. **The system must be engine-level.** Mascots are shared across episodes, so identity and component assets belong in a shared layer while episode usage stays in the episode.

## 3. Design principles

| Principle | Consequence for the design |
| --- | --- |
| Agent- and provider-independent | Canonical prompts, specs and assets are plain files. No agent name, model name or SDK appears in the identity contract. |
| Human-in-the-loop | Six visual gates (G1–G6) block progression. Technical tests cannot substitute for visual approval. |
| Character identity is immutable within a version | Identity anchors, proportions and face structure are versioned. A change creates a new identity version with a recorded approval. |
| Episode styling is configurable | Costume, accessories, palette accents, lighting, pose and expression are parameters, not edits to the master. |
| Component-based, not image-per-expression | The rig exposes independent parts and parametric expressions. Image generation is for character development, not routine expression production. |
| Hybrid 2.5D, vector-first | SVG geometry and material shading carry the character; PNG/WebP layers are used only where they raise quality; steam and shadows are procedural. |
| Deterministic | Every transform, blink, steam strand and gesture is derived from the current frame, composition FPS and a seed. No wall-clock timers, CSS animations or unseeded randomness. |
| Selective and context-sensitive | The mascot is optional in a scene. There is no rule that every scene contains it. |
| Preserve approved work | No change to Episode 01, Episode 02, their assets, cues, compositions or branding. Existing mascot prototypes stay byte-identical. |
| Lightweight by default | One registry, one renderer, no backend, no database, no paid API, no 3D engine unless the approval gates prove the hybrid cannot meet the standard. |
| Quality is a gate, not an assumption | "Premium animated-film quality" is judged by humans at G2 and G4 from stills and short renders. |

## 4. Approved direction and unresolved appearance

### Approved

- The mascot is an original, cute, anthropomorphic **coffee cup** inspired by South Indian filter-coffee culture.
- It is a **silent animated co-host** of Koffee with Kamala.
- It reacts to narration, introduces questions, highlights information, expresses curiosity, excitement, surprise and contemplation, provides occasional humour and supports transitions and branding.
- Usage is optional and context-sensitive.
- It must appeal to adults and children without making KWK resemble a children's channel.
- It must be distinctive enough to become a recognizable KWK brand asset.
- It must be compatible with different episode themes and cinematic environments.
- It must not appear puppet-like, robotic, emoji-like, flat clipart or like a cheap plastic toy.

### Not approved

The following remain open and are marked `TBD-APPROVAL` throughout the specification:

- Character name.
- Cup form (tall tumbler, wide davara, hybrid, or another vessel), handle presence and silhouette.
- Material and finish (ceramic, brass, glass, mixed), colour palette and glaze.
- Face design, eye style, mouth, brows, cheeks and expression range.
- Limb configuration (arms only, arms and legs, feet style).
- Anthropomorphism level and body-to-face proportion.
- Steam style and signature motion.
- Accessory and costume programme.
- Final personality nuances and humour boundaries.
- Whether any existing prototype asset informs the final character.

No document, prompt or render in this phase may present an unapproved appearance as canonical. The working identifiers `KWK-CH-001` and `CC01` are placeholders, not names.

## 5. Proposed architecture

### 5.1 System layers

| Layer | Responsibility | Proposed home | Status |
| --- | --- | --- | --- |
| Character identity | Permanent traits, approved expressions/poses, cultural record, consistency rules, approval state | `src/mascot/characters/<characterId>/identity.json` (or one `character.json`) | Proposed |
| Visual style contract | KWK Cinematic Semi-Realism v1.0, material rules, prohibited treatments | [Character artwork specification](KWK-10A-character-artwork-specification.md) | Proposed |
| Component library | Root, body, handle, coffee surface, face parts, limbs, steam, shadow, accessories, animation helpers | `src/mascot/` | Proposed |
| Asset registry | One manifest for identity, assets, sets, prompts, references, reviews, generations and master packs | `src/mascot/mascot-registry.json` | Proposed |
| Master assets | Approved reference sheets, components, textures, props and costumes | `public/shared/mascot/characters/<characterId>/...` | Proposed |
| Remotion previews | Character sheet, expression grid, gesture tests, idle loop, cinematic demo | `src/mascot/previews.tsx`, registered in [Root.tsx](../src/Root.tsx) | Proposed |
| Episode usage | Scene placement, cue-derived timing, costume selection, lighting and interaction | `src/episodes/<episodeId>/` scene code (and optionally a small usage record) | Proposed |
| Validation | Registry/schema checks, hash and dimension checks, anchor/part coverage, deterministic-frame tests | `tests/mascot-*.test.ts`, `scripts/validate-mascot.mjs` (future) | Proposed |
| Documentation | Design, roadmap, character spec, catalog and handoff entries | `docs/` | This phase |

### 5.2 Source boundaries

| Path | Owns | Does not own |
| --- | --- | --- |
| `src/mascot/` | Shared mascot components, expression/pose records, performance helpers, registry resolver, previews | Episode-specific placement or narration timing |
| `src/mascot/characters/<characterId>/` | Identity records and character-specific expression/pose defaults | Binary assets |
| `public/shared/mascot/characters/<characterId>/` | Approved binary assets and reference images | Metadata or approval state |
| `public/shared/mascot/v1`, `v2`, `v3` | Existing prototype material, preserved unchanged | Runtime use or canonical status |
| `src/episodes/<episodeId>/` | Scene usage, cue mapping, episode-specific costume accents, local approvals | Character identity or reusable rig definitions |
| `src/engines/` | Generic animation engines only | Mascot-specific character logic |
| `docs/` | Specifications, roadmap and handoff records | Runtime data |

The mascot is a shared system, so it belongs beside `src/engines/`, `src/illustrations/` and `src/theme/` rather than inside one episode. The same boundary rule already governs `FilterCoffeeSet`.

### 5.3 Why a shared mascot registry, not a competing manifest

- A mascot identity spans episodes. It cannot live inside one episode's `artwork-registry.json` without making that episode the owner of shared identity.
- The shared registry owns exactly one class of facts: mascot identity, component assets, provenance and approval. Episode registries keep owning episode artwork, cue mappings and episode-specific composites.
- A scene that composes a mascot into generated episode artwork records the mascot asset IDs it used; it does not copy the mascot's dimensions, hash or approval into the episode registry.
- The shape follows KWK-09A's proposed extension (`prompts`, `references`, `reviews`, `generations`) so a future convergence does not require two incompatible schemas.
- If the registry becomes too large for the Remotion bundle, a generated runtime projection can replace the full import later without changing the renderer API. Do not split pre-emptively.

### 5.4 Rendering architecture

**Recommended: hybrid 2.5D, vector-first, deterministic.**

```text
approved identity + component assets
                │
                ▼
      declarative performance props
      (placement, expression, pose, gestures, idle, lighting)
                │
                ▼
  frame-driven component rig inside an SVG scene
  ┌───────────────────────────────────────────────┐
  │ vector geometry (body, face, limbs, steam)     │
  │ + material gradients and specular highlights   │
  │ + optional PNG/WebP painterly/texture layers    │
  │ + procedural steam and contact shadow           │
  │ + scene lighting/grade and occlusion order      │
  └───────────────────────────────────────────────┘
                │
                ▼
       Remotion frame output (SVG/React)
```

Rules:

1. **Vector-first, not vector-only.** SVG carries silhouette, face, limbs, steam and most shading. Transparent PNG/WebP layers are allowed where a painterly glaze, coffee surface or soft shadow cannot be expressed efficiently in SVG.
2. **One design space.** All parts share a fixed design-space viewBox and anchor set so layers can be swapped without realignment.
3. **Materials, not outlines.** Use layered gradients, rim light, ambient occlusion, specular highlights and reflection shapes. Do not rely on a flat outline-and-fill cartoon treatment.
4. **Procedural secondary motion.** Steam, shadow softness and small highlights are computed from frame time and a seed.
5. **Scene owns the camera.** The mascot owns local placement and performance. A scene's `LayeredIllustration` or composition transform owns camera moves to avoid double transforms.
6. **No CSS animation for character motion.** All motion uses `useCurrentFrame()`, `useVideoConfig().fps` and the shared timing helpers.
7. **3D is an evaluated fallback, not a plan.** Only if G2 cannot reach the approved visual standard may a later phase evaluate a lightweight 3D path. No 3D dependency is added in KWK-10A or assumed in this design.

### 5.5 Component architecture

```text
<Mascot>                                  root: registry lookup + placement
└─ <MascotAnchor>                         ground/body transform hierarchy
   ├─ <MascotShadow>                      contact shadow, reflection
   ├─ <MascotBackLayer>                   handle back, back arm, rear accessories
   ├─ <MascotBody>                        cup silhouette, material
   │  ├─ <CupBody>                        base shape, rim, shading, highlights
   │  ├─ <CupHandle>                      optional, layered front/back
   │  ├─ <CoffeeSurface>                  coffee, crema, foam, meniscus
   │  ├─ <MascotFace>
   │  │  ├─ <Eyes>                        eye whites, irises, pupils, catchlights
   │  │  ├─ <Eyelids>                     blink, half-lid, surprise
   │  │  ├─ <Eyebrows>
   │  │  ├─ <Mouth>
   │  │  └─ <Cheeks>
   │  └─ <MascotArm side="front" />        shoulder anchor, hand shape
   ├─ <MascotLegs>                        optional legs and feet
   ├─ <MascotSteam>                       procedural, seeded, continuous
   ├─ <MascotArm side="back" />
   └─ <MascotAccessories>                  per-costume front/back props
```

#### Component contract

| Component | Independent controls | Asset kind | MVP |
| --- | --- | --- | --- |
| `Mascot` root | Character, costume, placement, performance, lighting, layer | TSX | Yes |
| `MascotAnchor` | Translate, scale, flip, tilt, squash/stretch, bounce | TSX transform | Yes |
| `MascotShadow` | Opacity, blur, scale, offset | SVG/procedural | Yes |
| `CupBody` | Silhouette variant, material palette, highlight intensity | SVG + optional PNG | Yes |
| `CupHandle` | Presence, side, rotation, back/front order | SVG | Yes |
| `CoffeeSurface` | Level, crema, foam bubbles, ripple | SVG/procedural | Yes |
| `Eyes` | Gaze target, pupil size, iris colour, catchlight | SVG | Yes |
| `Eyelids` | Blink amount, squint, surprise | SVG | Yes |
| `Eyebrows` | Offset, rotation, arch, asymmetry | SVG path morph | Yes |
| `Mouth` | Open amount, width, curve, shape preset | SVG path morph | Yes |
| `Cheeks` | Blush opacity, size | SVG gradient | Yes |
| `MascotArm` | Shoulder rotation, elbow bend (if layered), hand shape, side | SVG + optional PNG | Yes |
| `MascotLegs` | Hip rotation, step, squash, foot shape | SVG | Later in MVP |
| `MascotSteam` | Intensity, speed, seed, contextual shape | Procedural SVG | Yes |
| `MascotAccessories` | Accessory ID, anchor, layer, palette | SVG/PNG | Deferred |

#### Design space and anchors

These are illustrative defaults for the specification, not approved values:

- Design-space viewBox: `0 0 400 400` (square, resolution-independent).
- Ground line: `y = 360`; the anchor is bottom-centre `(200, 360)`.
- Named anchors: `ground`, `bodyCenter`, `rimCenter`, `faceCenter`, `shoulderL`, `shoulderR`, `hipL`, `hipR`, `handle`, `steamEmitter`, `accessoryNeck`.
- Every part declares its anchor and its layer order, so a swapped arm or accessory lands correctly.
- Placement in a scene is a transform from design space to scene units, with `anchor: "bottom-center" | "center" | custom`.

#### Transform hierarchy

```text
placement (translate, scale, flip)
  └─ tilt        rotate around ground
     └─ squash   scaleX/scaleY around ground
        └─ bounce translateY
           └─ body sway
              ├─ face group (follows body)
              │  ├─ eyes/pupils (own offsets)
              │  ├─ eyelids/brows/mouth (own morphs)
              │  └─ cheeks
              ├─ arm L/R (shoulder)
              ├─ legs (hip)
              └─ steam (rim emitter, lagging offset)
```

Overlapping action comes from giving face, arms, steam and shadow different response times to the same driver. For example, body tilt leads, steam lags by 3–5 frames, and the eyes counter-rotate slightly to keep the gaze readable.

#### Layer order

| Order | Layer | Notes |
| ---: | --- | --- |
| 0 | Contact shadow / reflection | Stays on the ground plane during bounce. |
| 10 | Back accessories | Optional. |
| 20 | Handle (back half) | Only when the handle passes behind the body. |
| 30 | Back arm | Draws behind the cup. |
| 40 | Legs and feet | Behind the body base where appropriate. |
| 50 | Cup body | Main silhouette and material. |
| 60 | Coffee surface and foam | Clipped to the rim. |
| 70 | Face (eyes, lids, brows, mouth, cheeks) | Follows the body; eyes stay legible. |
| 80 | Handle (front half) | If the handle overlaps the body. |
| 90 | Front arm and hand | Draws over the cup. |
| 100 | Steam | Usually over the rim but behind foreground props. |
| 110 | Front accessories | Hat, scarf, prop, etc. |
| 120 | Foreground grade / vignette | Scene-owned, not character-owned. |

#### Proposed TypeScript interface

```ts
export type MascotPlacement = {
  x: number;
  y: number;
  scale?: number;
  anchor?: "bottom-center" | "center" | [number, number];
  rotation?: number;
  flipX?: boolean;
};

export type MascotExpressionId = string; // registry-validated
export type MascotPoseId = string;       // registry-validated

export type MascotExpressionCue = {
  expression: MascotExpressionId;
  at?: number;
  hold?: number;
  transition?: number;
};

export type MascotGestureCue = {
  gesture: "wave" | "point" | "present" | "shrug" | string;
  at?: number;
  duration?: number;
  intensity?: number;
};

export type MascotPerformance = {
  entrance?: "fade" | "rise" | "pop" | "slide-left" | "slide-right" | "none";
  exit?: "fade" | "sink" | "pop-out" | "slide-left" | "slide-right" | "none";
  idle?: boolean | { amplitude?: number; speed?: number; seed?: number };
  blink?: boolean | { minInterval?: number; maxInterval?: number; seed?: number };
  look?: { x: number; y: number; at?: number; duration?: number }[];
  expressions?: MascotExpressionCue[];
  gestures?: MascotGestureCue[];
  bounce?: { at?: number; height?: number; count?: number }[];
  tilt?: { degrees: number; at?: number; duration?: number }[];
  squash?: number;
};

export type MascotLighting = {
  keyColor?: string;
  rimColor?: string;
  ambient?: number;      // 0–1
  shadow?: number;       // 0–1
  grade?: string;        // named scene grade
};

export type MascotProps = {
  characterId: string;
  costume?: string;
  accessories?: string[];
  placement: MascotPlacement;
  performance?: MascotPerformance;
  lighting?: MascotLighting;
  layer?: number;
  style?: React.CSSProperties;
};
```

The interface is intentionally declarative. Scenes pass data; the rig owns interpolation and drawing.

#### Expression model

Expressions are **parameter records**, not images:

```ts
export type MascotExpressionParams = {
  eyeOpen: number;        // 0 closed, 1 open, >1 surprised
  eyeSquint: number;
  pupilScale: number;
  browLift: number;
  browTilt: number;
  mouthOpen: number;
  mouthWidth: number;
  mouthCurve: number;
  cheekBlush: number;
  headTilt?: number;
  bodyStretch?: number;
};
```

Named presets (`warm`, `happy`, `curious`, `surprised`, `thinking`, `excited`) live in the character record. Transitions interpolate parameters with easing and a hold, so an expression change is a performance, not an asset swap. This is why routine expression production does not need a new generated image.

#### Gesture model

Gestures are short keyframe tracks over arm rotation, hand shape, body lean and eye target. They compose with the idle layer. A gesture never mutates the base pose permanently; it returns to the idle state or holds deliberately.

#### Steam and secondary motion

`MascotSteam` draws two or three seeded strands with frame-driven curl, opacity envelope and slight lag behind body motion. Contextual steam shapes (question mark, heart, light bulb) are a deferred enhancement; they must not occlude the face or read as text.

#### Integration with existing engines

| Engine | Interaction |
| --- | --- |
| `LayeredIllustration` | Preferred host for scene depth. The mascot is one layer (or a small group of layers) in the same SVG coordinate system. Camera motion belongs to `LayeredIllustration`. |
| `AmbientEffects` | Scene-level atmosphere only. Avoid duplicate steam: either the mascot owns its steam or the scene does, not both on the same area. |
| `Transition` | The mascot enters/exits with the scene transition; do not animate a separate contradictory transition inside the mascot. |
| `KineticTypography` | Text and mascot share the safe area. The mascot must not cover Tamil copy; layout is authored, not automatic. |
| `ConceptDiagram` | The mascot can point at a node or react beside a diagram. Coordinates are shared through the scene. |
| `FilterCoffeeSet` | A companion prop, not part of the mascot identity. Share palette tokens only; do not merge the artwork or duplicate the coffee object. |
| `Stage` / theme | The mascot receives the resolved scene palette as lighting/prop overrides. Presets are never mutated. |

### 5.6 Capability tiers

| Tier | Asset structure | What is genuinely possible | What is not possible |
| --- | --- | --- | --- |
| **A. Single flattened image** | One RGBA PNG/WebP per character, expression baked in | Placement, scale, rotation, flip, opacity; fade/rise/pop entrance and exit; whole-image bob/breathe; parallax and camera via the scene; colour grade, shadow, glow; layer order; crossfade to another image as a deliberate cut | Independent blinking, eye tracking, expression change, limb articulation, head movement, gesture, or any new view. A crossfade is a dissolve, not animation of the character. |
| **B. Multiple flattened assets** | A library of expression/pose images | Choose an approved expression or pose; hard cut or authored crossfade; gesture as a pose swap; blink only if a separately aligned eye-state overlay exists; head tilt only if an alternate asset exists | Combining parts freely; consistent identity across arbitrary combinations; smooth transitions that are not dissolves; a new expression without a new asset. Asset count grows multiplicatively with expression × pose × angle. |
| **C. Layered component rig** (target) | Independent SVG/PNG parts with anchors | Parametric expressions, blinking, eye tracking, arm/hand gestures, leg poses, squash and stretch, overlapping action, independent steam, accessory attachment, layer ordering, scene lighting | True 3D rotation or an unseen side/back view without authored artwork; volumetric lighting; automatic lip sync; physically simulated cloth; perfect occlusion in every pose without authored layer rules. It remains 2.5D. |

**Explicit non-claim:** Remotion cannot articulate limbs, change expressions or generate missing character views from a flattened image. Tier A and Tier B only transform or swap complete images. Only Tier C, backed by authored layers, provides independent part animation.

### 5.7 Animation model and quality rules

All times are seconds in props and converted with the composition FPS. Motion is sampled from the current frame, so any frame renders identically in Studio and in an export.

| Behaviour | Design | MVP |
| --- | --- | --- |
| Idle | Slow body breathing (small `scaleY` and `translateY`), gentle sway, occasional micro eye movement, steam drift. Period 3–5 s, seeded. | Yes |
| Blink | 2–4 frames close, 2–3 frames hold, 3–5 frames open; seeded 2–5 s interval; suppressed during a held surprised expression. | Yes |
| Eye tracking | Pupils follow a normalized target with clamped offset and a short lag; return to camera when no target. | Yes |
| Happy | Eye squint, raised cheeks, wide soft mouth, small body lift. | Yes |
| Curious | One brow up, head tilt, pupils toward the subject, mouth small "o". | Yes |
| Surprised | Eyes wide, brows high, mouth round, brief anticipation then hold, steam pop. | Yes |
| Thinking | Eyes up/side, mouth asymmetrical, slow tilt, one arm near the rim. | Yes |
| Excited | Quick bounce with squash/stretch, bright eyes, steam burst, then settle. | Yes |
| Wave | Shoulder-led arm swing, hand overlap, counter-tilt, 2–3 oscillations, settle. | Yes |
| Point | Arm extends, body leans, gaze follows, hold. | Yes |
| Bounce | Anticipation squash, airborne stretch, landing squash, recovery. Short and infrequent. | Yes |
| Tilt | Rotate around the ground anchor with face and steam lag. | Yes |
| Entrance/exit | Anticipation, overshoot, settle; exit reverses with a shorter timing. | Yes |
| Steam | Continuous seeded strands; intensity responds to emotion. | Yes |
| Walk/hop cycle | Requires leg/body sequencing and a travel path. | Future |
| Object interaction | Requires prop attachment, occlusion and scene coordination. | Future |
| Contextual steam | Question mark, heart, light bulb shapes. | Future |
| Multiple mascots | Requires a second identity and a shared staging contract. | Future |

Quality rules:

- Use ease-in/out, anticipation, follow-through, overlapping action and squash-and-stretch.
- Prefer asymmetry and holds over constant motion. No perpetual bouncing or blinking loops that read as mechanical.
- Do not animate every part at once. Secondary motion is subtler than primary motion.
- Avoid "puppet" joints, visible hinges and rigid simultaneous movement.
- Avoid "robot" timing: identical intervals, linear easing and no overshoot.
- Avoid "plastic toy" shading: use roughness variation, rim light and contact shadow.
- Keep the face readable at final scale; test at 540p and 1080p.

### 5.8 Visual quality strategy

The approved standard is premium animated-film quality, judged by humans. The technical plan to reach it is:

1. **Silhouette first.** A distinctive cup shape with a clear read at thumbnail size, before face detail.
2. **Face as the identity.** Large, expressive eyes with eyelids, brows, cheek shapes and a flexible mouth; not a static smiley.
3. **Material credibility.** Layered gradients for ceramic/brass, a rim highlight, a coffee surface with crema and a soft reflection, not flat fills.
4. **Controlled texture.** A small number of texture overlays at most; enough for glaze and coffee, not so much that layers become heavy or noisy.
5. **Cinematic lighting.** Scene-driven key/rim/ambient grade, contact shadow and a subtle vignette; no baked episode palette in the master.
6. **Performance.** Strong key poses, overlap and holds; short, purposeful gestures.
7. **Consistency.** One reference sheet, one anchor set and one palette family across every expression and episode.

### 5.9 Performance and render budget

Proposed budgets for the MVP (to be measured in KWK-10D/E, not assumed):

- Design-space artwork only; do not ship a 4K source for a 400-unit rig.
- Reference sheets may be large; runtime component textures should be sized to their on-screen use.
- Prefer SVG paths and a few gradients over many blurred filters per frame.
- Limit simultaneous animated layers; idle should not animate every part.
- Record render time for a 1080p, 30 FPS, 10-second demo on the reference machine.
- If a PNG texture layer is only a subtle shading multiplier, try an SVG gradient first.

## 6. Asset and metadata contracts

### 6.1 Asset categories and format evaluation

| Category | Preferred master | Review/derivative | Why |
| --- | --- | --- | --- |
| Canonical reference sheet (turnaround, expression grid, colour key) | PNG, lossless, tracked | WebP or JPEG in ignored `renders/` | Raster concept art needs lossless archival and exact review. |
| Expression sheet and individual expression poses | PNG RGBA | WebP review | Transparency and exact colour matter; lossy compression can create edge halos. |
| Full-body pose library | PNG RGBA | WebP review | Same. |
| Transparent character cutouts | PNG RGBA | WebP only after measured benefit | Alpha correctness and clean edges are identity-critical. |
| Layered body/face parts | SVG first; PNG RGBA for painterly shading | WebP only for raster derivatives | SVG is resolution-independent and editable; painterly textures may need raster. |
| Props and accessories | SVG when geometric; PNG when painterly | WebP review | Simple props should scale and recolour cleanly. |
| Textures (glaze, coffee, paper) | PNG RGBA or WebP after validation | WebP | Large, low-frequency images benefit from compression; verify alpha and colour. |
| Steam, shadow, highlights | Procedural SVG | None | Resolution-independent and frame-driven. |
| Scene artwork containing the mascot | Follow the episode registry (PNG) | Episode convention | The episode owns its composite; the mascot registry owns the character inputs. |
| Metadata, prompts, references, reviews | JSON | None | Machine-readable and diffable. |

Format rules:

- **PNG** is the master for any asset with alpha or exact colour. It is lossless, universally supported and predictable, at the cost of size.
- **WebP** is a derivative format. It is smaller and supports alpha, but lossy encoding can shift edges and colour. Use it only when a measured load or bundle benefit justifies it, and keep the PNG master.
- **SVG** is the default for geometry that must scale, recolour or animate by part. It is unsuitable for painterly generated art and can become expensive if it contains many filters or embedded rasters.
- Never store a JPEG as a transparent character master.

### 6.2 Proposed directory layout

```text
public/shared/mascot/
  README.txt                         existing legacy note, unchanged
  davara-*.png, tumbler-*.png         existing v1 prototypes, unchanged
  master-reference.png               existing, unchanged
  storyboard-reference.png           existing, unchanged
  v2/                                existing pose pack, unchanged
  v3/                                existing layered parts, unchanged
  characters/
    KWK-CH-001/
      v01/
        reference/
          KWK-CH-001-reference-sheet-v01.png
          KWK-CH-001-expression-sheet-v01.png
          KWK-CH-001-color-key-v01.png
        components/
          CC01-BODY-01.svg
          CC01-HANDLE-01.svg
          CC01-FACE-EYE-L-01.svg
          ...
        textures/
          CC01-TEXTURE-GLAZE-01.png
        props/
          CC01-PROP-SPOON-01.svg
        costumes/
          CC01-COSTUME-FESTIVE-01.svg
```

Rules:

- `v01` is the identity version, not the asset version. An asset can have `-v02` inside the same identity version when it is a corrected drawing of the same approved design.
- A change to a permanent identity anchor creates a new identity version directory, not an in-place edit.
- Existing `v1`/`v2`/`v3` directories are never renamed or overwritten by this design.

### 6.3 Identifiers and naming

| Thing | Pattern | Example |
| --- | --- | --- |
| Character ID | `KWK-CH-<NNN>` | `KWK-CH-001` |
| Character prefix | Three or four uppercase letters, unique | `CC01` |
| Asset set ID | `<PREFIX>-<GROUP>` | `CC01-FACE` |
| Asset ID | `<PREFIX>-<CATEGORY>-<SLUG>-<NN>` | `CC01-EYE-L-01` |
| Variant ID | `<PREFIX>-<CATEGORY>-<SLUG>-<NN>` | `CC01-COSTUME-FESTIVE-01` |
| Prompt ID | `<PREFIX>-<PURPOSE>-v<NN>` | `CC01-CONCEPT-v01` |
| Reference ID | `REF-<PREFIX>-<NN>-<slug>` | `REF-CC01-01-filter-coffee` |
| Review ID | `REV-<assetId>-<NN>` | `REV-CC01-BODY-01-01` |
| Generation ID | `<assetId>-g<NN>` | `CC01-BODY-01-g02` |
| Master pack ID | `MP-<characterId>-v<NN>` | `MP-KWK-CH-001-v01` |

Rules: lower-case slugs in file names, stable IDs that are never reused, and a version field separate from the ID. A changed file gets a new asset version and a new hash; the ID remains the identity of the slot.

### 6.4 Proposed registry schema

```json
{
  "schemaVersion": "0.1.0-draft",
  "registryId": "kwk-mascot-registry",
  "updatedAt": "2026-12-07",
  "characters": [
    {
      "characterId": "KWK-CH-001",
      "workingName": "TBD-APPROVAL",
      "prefix": "CC01",
      "status": "draft",
      "identityVersion": "0.0.0",
      "identitySpec": "src/mascot/characters/KWK-CH-001/identity.json",
      "permanentAnchors": ["body-silhouette", "face-structure", "material-family", "palette-family"],
      "configurableAttributes": ["costume", "accessory", "episode-palette-accent", "lighting", "pose", "expression"],
      "approvedAt": null,
      "approvedBy": null
    }
  ],
  "sets": [
    {
      "id": "CC01-FACE",
      "characterId": "KWK-CH-001",
      "title": "Eyes, eyelids, brows, mouth and cheeks",
      "kind": "component",
      "components": ["Eyes", "Eyelids", "Eyebrows", "Mouth", "Cheeks"],
      "programmatic": "yes",
      "remainingNeeds": [],
      "missingEssentials": []
    }
  ],
  "assets": [
    {
      "assetId": "CC01-BODY-01",
      "characterId": "KWK-CH-001",
      "parentAssetSetId": "CC01-FACE",
      "assetVersion": 1,
      "category": "component",
      "path": "shared/mascot/characters/KWK-CH-001/v01/components/CC01-BODY-01.svg",
      "source": "hand-authored SVG from approved reference",
      "sha256": "<recorded>",
      "width": 400,
      "height": 400,
      "mode": "RGBA",
      "alphaExtrema": [0, 255],
      "zeroAlphaPercent": 62.5,
      "status": "draft",
      "use": "runtime",
      "presentation": "layer",
      "visibleProviderMark": null,
      "reviewNote": ""
    }
  ],
  "prompts": [
    {
      "promptId": "CC01-CONCEPT-v01",
      "characterId": "KWK-CH-001",
      "purpose": "concept",
      "version": 1,
      "canonical": {
        "subject": "TBD-APPROVAL",
        "style": "KWK Cinematic Semi-Realism v1.0",
        "realism": "70% believable materials, light and proportion; 30% expressive stylization",
        "composition": "TBD-APPROVAL",
        "lighting": "TBD-APPROVAL",
        "palette": "TBD-APPROVAL",
        "textPolicy": "No text, letters, captions, logos or watermark.",
        "aspectRatio": "1:1"
      },
      "adaptations": []
    }
  ],
  "references": [
    {
      "referenceId": "REF-CC01-01-filter-coffee",
      "title": "South Indian filter coffee service reference",
      "kind": "photograph",
      "creator": "<recorded>",
      "publisher": "<recorded>",
      "sourceUrl": null,
      "localPath": "public/shared/mascot/characters/KWK-CH-001/v01/reference/REF-CC01-01-filter-coffee.jpg",
      "accessed": "2026-12-07",
      "license": "unknown",
      "rightsStatus": "unresolved",
      "usage": ["material", "proportion", "culture"],
      "attribution": "<recorded>",
      "restrictions": "Reference study only until clearance is confirmed."
    }
  ],
  "reviews": [
    {
      "reviewId": "REV-CC01-BODY-01-01",
      "assetId": "CC01-BODY-01",
      "assetVersion": 1,
      "gate": "G2",
      "reviewer": "<developer or approved reviewer>",
      "reviewedAt": "2026-12-07",
      "status": "pending",
      "checks": {
        "technical": "pending",
        "identity": "pending",
        "cultural": "pending",
        "anatomy": "pending",
        "transparency": "pending",
        "imageQuality": "pending",
        "diversity": "pending",
        "rights": "unresolved",
        "textOrWatermark": "pending"
      },
      "decision": "pending",
      "reasonCodes": [],
      "notes": "",
      "waivers": []
    }
  ],
  "generations": [
    {
      "generationId": "CC01-CONCEPT-01-g01",
      "assetId": "CC01-CONCEPT-01",
      "promptId": "CC01-CONCEPT-v01",
      "adapterId": "generic-text",
      "provider": "<recorded>",
      "model": "<recorded>",
      "toolVersion": "<recorded>",
      "generatedAt": "2026-12-07",
      "settings": {},
      "referenceIds": ["REF-CC01-01-filter-coffee"],
      "outputSha256": "<recorded>",
      "outcome": "candidate",
      "supersedes": null,
      "cost": null,
      "notes": ""
    }
  ],
  "masterPacks": []
}
```

### 6.5 Field rules

- **Identity is immutable.** `characterId`, `assetId`, `setId`, `promptId` and `generationId` are never reused.
- **Hashes are canonical.** A review or approval names the exact SHA-256 it approved. Any byte change invalidates the approval.
- **Approval is separate from technical status.** `status` describes inventory/technical state; `reviews[].decision` is the human decision. `production-ready` never implies visual approval.
- **Rights are explicit.** `rightsStatus` is `cleared`, `reference-only`, `public-domain`, `licensed` or `unresolved`. An approved master asset requires a non-unresolved status or a named waiver.
- **Provider data lives on the generation, not the prompt.** The same canonical prompt can run through any provider.
- **No secrets.** No API keys, tokens, account IDs or billing details in the registry or prompts.
- **No duplicated identity metadata.** A scene composite references `assetId`s; it does not copy dimensions, hashes or character traits.
- **Legacy is labelled.** Existing prototype files are `legacy-prototype`, never `production-ready` or `approved`.
- **Free text is not load-bearing.** `notes` is for humans; scripts read `reasonCodes`, check values and IDs.

### 6.6 Relationship to the episode registry and KWK-09A

| Fact | Owner |
| --- | --- |
| Character identity, permanent anchors, approved expressions/poses | Shared mascot registry |
| Mascot component hashes, dimensions, provenance, reviews | Shared mascot registry |
| Episode composite artwork, cue mapping, scene timing | Episode artwork registry / episode files |
| Which mascot asset a scene uses | Episode scene code (optionally a small usage record) |
| Prompt/reference/review/generation conventions | KWK-09A design; shared mascot registry follows the same field vocabulary |

If KWK-09A's manifest extension is implemented first, the mascot registry should reuse its validator and adapter conventions rather than fork them. If mascot work lands first, the mascot schema should remain compatible with the KWK-09A field names. Neither document should create a third provenance vocabulary.

### 6.7 Existing mascot prototype inventory

| Path group | Files | Status |
| --- | --- | --- |
| `public/shared/mascot/*.png` + `README.txt` | v1 sprites for Tumbler and Davara, two large reference sheets | Legacy prototype; faces baked in; low resolution |
| `public/shared/mascot/v2/` | `tumbler-standing.png`, `duo-nested.png`, `manifest.json`, `README.txt` | Legacy pose pack; explicitly not an articulated rig |
| `public/shared/mascot/v3/` | `tumbler.png`, `davara.png`, `davara-front.png`, arms, legs, glove, `manifest.json` | Legacy layered parts; limb sprites are lower resolution than bodies |

Disposition: preserve all 22 files unchanged. They may be reviewed at G1 as prior exploration, but none becomes canonical automatically. If the approved identity borrows a shape or idea, record that decision and the source file in the identity record. Do not delete or overwrite them; do not wire them into a composition.

## 7. Artwork generation workflow

### 7.1 Pipeline

```text
character brief
   → concept exploration (Gemini / ChatGPT / human artist, manual)
   → G1 canonical concept approval
   → canonical reference sheet
   → component reconstruction in SVG/PNG (not generation)
   → expression and gesture previews
   → G2 reconstruction fidelity approval
   → G3 expression and gesture quality approval
   → animation previews
   → G4 animation and personality approval
   → cinematic integration demos
   → G5 cinematic integration approval
   → production pack, docs and handoff
   → G6 production readiness approval
```

Image generation is a **one-time character-development expense**, not a per-episode or per-expression requirement. Expressions and gestures are component parameters. Generation is revisited only for a new identity version, a new character or an exceptional approved costume that cannot be drawn.

### 7.2 Stages

| Stage | Input | Output | Automation | Human gate |
| --- | --- | --- | --- | --- |
| 1. Brief | This design, character spec, cultural notes | Identity brief with open decisions | Link and template checks | Developer confirms the brief |
| 2. Concept exploration | Canonical concept prompt, references | 3–5 candidate concepts from at least one provider or artist | File intake, dimensions, hash, duplicate check | **G1** selects and approves one concept |
| 3. Reference sheet | Approved concept | Turnaround, expression range, colour key, proportion chart, face close-up | Contact sheet, file/hash checks | Developer confirms the sheet matches the approved concept |
| 4. Component reconstruction | Reference sheet | Layered SVG/PNG parts, anchors, layer order, expression parameters | Anchor coverage, part inventory, deterministic render test | **G2** visual fidelity |
| 5. Expression and gesture previews | Rig | Expression grid, gesture clips, contact sheet | Frame determinism, parameter range, missing-part checks | **G3** quality |
| 6. Animation previews | Rig + performance data | Idle loop, blink, look, wave, point, bounce, entrance/exit clips | Determinism, FPS independence, duration checks | **G4** fluidity and personality |
| 7. Cinematic integration | Approved rig + real scene backgrounds/lighting | 2–3 demo scenes with grade, shadow, occlusion and existing engines | Typecheck, render, composition enumeration, regression | **G5** integration |
| 8. Production pack | Approved assets and records | Registry, master pack, usage guide, catalog/handoff updates | Schema/hash/rights validation | **G6** readiness |

### 7.3 Provider-independent prompts

The canonical prompt is an object with stable sections: subject, identity anchors, material, face, limbs, expression, pose, camera/view, lighting, palette, style, realism target, background/transparency, aspect ratio, text policy, reference roles and avoid list.

Provider adaptation is a pure text template:

- `generic-text` produces a plain paragraph plus a negative constraint list.
- `gemini-text` may add sections phrased for Gemini's interface.
- `chatgpt-text` may add sections phrased for ChatGPT's interface.

No adapter calls an API, stores credentials, or claims a provider capability that has not been observed. Provider names are recorded only on a generation record after a real run. Gemini and ChatGPT are options, not claims.

### 7.4 Validation checks

| Check | Automatic | Human | Evidence |
| --- | --- | --- | --- |
| File exists, decodes, format and dimensions | Yes | — | Intake script/test |
| SHA-256, unique path, exact duplicate | Yes | — | Intake script/test |
| Alpha present and edges clean | Partly | Yes | Alpha statistics + magnified edge review |
| Identity anchors present | No | Yes | Anchor checklist against the reference sheet |
| Cultural accuracy and respect | No | Yes | Tamil reviewer note |
| Anatomy and object logic | No | Yes | Reviewer note |
| Expression reads at final scale | No | Yes | Contact sheet + 540p/1080p stills |
| Visual diversity across the set | Partly | Yes | Metrics + contact sheet |
| Text, logo, watermark | Partly | Yes | Prompt policy + visual check |
| Rights status for references | Yes | Developer decision | `rightsStatus` field |
| Style matches Semi-Realism v1.0 | No | Yes | G1/G2 review |
| Determinism and frame independence | Yes | — | Unit tests |

## 8. MVP scope

The smallest useful mascot MVP for the next KWK episode:

| In the MVP | Deferred |
| --- | --- |
| One approved mascot identity (`KWK-CH-001`) at identity version 1.0.0 | Multiple recurring characters |
| One canonical reference sheet and expression sheet | Full turnaround/back views |
| Component rig: body, optional handle, coffee surface, eyes/pupils/eyelids, brows, mouth, cheeks, two arms/hands, shadow, steam | Legs and feet, layered elbows, cloth simulation |
| Six expression presets: warm, happy, curious, surprised, thinking, excited | Contextual steam shapes, advanced facial micro-expressions |
| Gestures: wave, point, tilt, bounce | Walking, hopping, object interaction, complex gesture library |
| Idle, blink, eye tracking, continuous steam | Automatic expression from narration |
| Entrance/exit: fade, rise, pop | Complex scene-to-scene choreography |
| Placement, scale, flip, layer, lighting/grade hooks | Full 3D lighting or camera orbit |
| One preview composition and 2–3 cinematic demo shots | Episode-wide mascot presence |
| Optional integration in one future episode scene | Branding-clip changes |
| Human approval gates G1–G6 | Provider API integration |

MVP success is a mascot that is recognizably the same character in every expression and scene, feels alive with restrained motion, integrates without disturbing the narration or existing visuals, and can be reused in the next episode without regenerating artwork.

Development and maintenance effort is **small to medium per phase**, with most effort in human visual review and component reconstruction rather than infrastructure.

## 9. Technical limitations

1. **2.5D is not 3D.** The rig can rotate, tilt, squash and layer, but it cannot reveal the true back or side of the cup without authored artwork. No automatic view synthesis.
2. **No automatic articulation.** A flattened image only transforms; independent limbs and expressions require authored layers and parameters.
3. **No lip sync.** The mascot is silent. There is no mouth-to-narration mapping, and no second voice is introduced.
4. **Premium quality is a human judgement.** SVG/PNG hybrid rendering can look excellent, but "animated-film quality" is not guaranteed by the technology. G2/G4 can fail and send the design back.
5. **SVG filter cost.** Blur, inner shadow and glow can be expensive across many layers. Measure render time; simplify if needed.
6. **Raster texture cost and edge quality.** Large transparent PNG/WebP layers increase memory and can show halos. Size to on-screen use and inspect edges.
7. **Provider inconsistency.** Gemini, ChatGPT and future providers will vary. A single approved reference sheet, not model memory, is the identity authority.
8. **Visible provider marks and rights.** Generated concepts can carry marks or unclear rights. Review and record before use.
9. **Cultural accuracy is not automatic.** A Tamil reviewer is required for the cup, coffee service, attire/accessories and demeanour.
10. **Tamil text must not be baked.** Generated script is unreliable. All Tamil copy is a Remotion layer.
11. **Registry is file-based.** It can grow, but it has no database, query layer or UI. Keep it small and use a runtime projection only if bundle size becomes a measured problem.
12. **Existing prototypes are low resolution.** The v3 limb sprites are explicitly lower resolution than the bodies. They cannot define the final quality bar.
13. **No API automation.** Concept generation is manual. The workflow can suggest prompts but cannot call a provider in routine production.
14. **Episode timing is owned elsewhere.** The mascot cannot retime narration or scenes; it receives local timing.

## 10. Risks and mitigation

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| Visual quality falls short of "premium" | Medium | High | Early style stills at G1/G2; design for the medium; optional 3D evaluation only after a documented G2 failure; no quality claim until G2 |
| Identity drifts between expressions, poses or episodes | High without controls | High | One reference sheet, anchor checklist, shared design space, registry versions, G3 review |
| Rig becomes over-engineered | Medium | Medium | MVP component list; add parts only for a demonstrated episode need; no 3D engine |
| Animation looks robotic or puppet-like | Medium | High | Animation-principles checklist, overlap and holds, G4 review of short clips, iterate timing |
| Mascot distracts from narration or feels childish | Medium | High | Restrained motion, adult-and-child appeal brief, optional usage, G5 review in a real scene |
| Cultural misrepresentation | Medium | High | Reference register, Tamil reviewer, avoid generic coffee-shop tropes, record claims |
| Provider lock-in | Low if files are canonical | Medium | Canonical prompts and specs; provider only on generation records |
| Rights or watermark problems | Medium | High | `rightsStatus` gate; visual check; waivers only in writing |
| Asset sprawl or duplicated metadata | Medium | Medium | One shared registry, one owner per fact, naming scheme, validator |
| Registry too large for the bundle | Low initially | Medium | Keep runtime assets lean; add a generated projection only if measured |
| Existing prototype files are mistaken for approved art | Medium | High | `legacy-prototype` status, README/design note, no composition wiring |
| Appearance is finalized before approval | Medium | High | `TBD-APPROVAL` fields; G1 blocks canonization |
| Render performance regresses an episode | Low initially | Medium | Layer/filter budget, 1080p demo benchmark, profile before integration |
| Scope creep into voice, lip sync, 3D or multi-character | High | Medium | Explicit deferred list; gates; re-plan only after G6 |

## 11. Open decisions requiring human approval

1. **Character name** and whether it is Tamil, English or bilingual.
2. **Cup form:** tall filter-coffee tumbler, wide davara, hybrid, or a new vessel. Which shape best reads as "coffee cup" while staying distinctive?
3. **Material and finish:** ceramic, brass, glass, enamel, mixed. How glossy, how warm?
4. **Colour palette:** identity colours versus episode accents. Which colours survive every costume?
5. **Face design:** eye style, eyelid shapes, brows, mouth, cheeks, blush. How cute versus how calm?
6. **Limbs:** arms only, arms and legs, feet or floating. How anthropomorphic?
7. **Proportions:** face-to-body ratio and overall silhouette at thumbnail size.
8. **Steam:** always on, emotional, or contextual. Does steam ever carry meaning?
9. **Handle:** present, absent or optional.
10. **Companion objects:** saucer, davara, spoon, beans. Are they part of the identity or props?
11. **Costume programme:** how far an episode can restyle without losing identity.
12. **Humour boundaries:** what the mascot may do for comedy, and what would undermine the channel's tone.
13. **Audience balance:** how to stay appealing to children without becoming a children's channel.
14. **Existing prototypes:** whether any v1–v3 asset is reviewed as a reference, and whether the legacy directory is retained as-is (recommended).
15. **Identity version scheme:** semver-like `1.0.0` versus integer `v01`.
16. **Registry location:** `src/mascot/mascot-registry.json` versus `public/shared/mascot/registry.json` (recommended: `src/`, because it is metadata imported by tooling, while `public/` holds media).
17. **Asset resolution budget** and whether WebP derivatives are needed.
18. **Pilot episode and scene** for KWK-10F.
19. **Named reviewers:** developer, art director, Tamil cultural reviewer, audio/narration reviewer.
20. **Whether a lightweight 3D evaluation is ever warranted** if G2 fails (recommended: only after a documented failure, never pre-emptively).

Until these are decided, the specification stays provisional and no identity is finalized.

## 12. Acceptance criteria for KWK-10A

- [x] Repository discovery is based on the current files, not on planned functionality.
- [x] The existing mascot prototype material is identified and preserved.
- [x] KWK-09 design versus implementation status is stated accurately.
- [x] A provider-independent identity specification exists.
- [x] An asset and metadata contract exists and does not duplicate the episode registry.
- [x] PNG, WebP and SVG roles are evaluated.
- [x] A hybrid 2.5D rendering architecture and component structure are proposed.
- [x] Capability tiers A/B/C are distinguished, with explicit non-claims.
- [x] The artwork generation workflow is human-in-the-loop and supports Gemini/ChatGPT without API integration.
- [x] An MVP scope is defined.
- [x] Phases KWK-10B–KWK-10F with acceptance criteria are in the [roadmap](KWK-10A-mascot-implementation-roadmap.md).
- [x] Limitations, risks and open decisions are recorded.
- [x] No production code, dependency, asset or episode was changed.
- [x] `npm run typecheck`, `npm test` and `git diff --check` pass after the documentation change.

## 13. Non-goals

- Implementing the mascot renderer.
- Generating production artwork or any binary asset.
- Running KWK-10B.
- Changing Episode 01 or Episode 02.
- Adding a mascot voice, background music or narration processing.
- Adding an API integration, paid service or backend.
- Building a 3D pipeline.
- Finalizing the mascot's appearance, name or personality.
- Creating a second artwork registry or a dashboard.

## 14. References

- [KWK handoff](KWK_HANDOFF.md)
- [Engine architecture](ENGINE_ARCHITECTURE.md)
- [Production playbook](PRODUCTION_PLAYBOOK.md)
- [Engine roadmap](ENGINE_ROADMAP.md)
- [Visual asset catalog](VISUAL-ASSET-CATALOG.md)
- [Episode registry](EPISODE_REGISTRY.md)
- [KWK-09A artwork production design](KWK-09A-artwork-production-design.md)
- [KWK-09A implementation plan](KWK-09A-implementation-plan.md)
- [KWK-09A provider benchmark](KWK-09A-provider-benchmark.md)
- [KWK-10A implementation roadmap](KWK-10A-mascot-implementation-roadmap.md)
- [KWK-10A character artwork specification](KWK-10A-character-artwork-specification.md)
