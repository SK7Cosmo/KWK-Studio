# KWK-10C · Component asset plan

**8 December 2026 · KWK-10C.2 component preparation complete, pending human review · KWK-10C.3 review-only runtime reconstruction implemented, pending G2 · G2 not opened**

This document prepares the KWK-10C reconstruction of the approved KWK-CH-001 mascot. It defines the intended hybrid 2.5D architecture, the component inventory, anchors, transparency rules, resolution budgets, layer order and the fallback when independently produced parts do not align with the approved reference. It produces no artwork.

Inputs:

- Approved reference: `public/shared/mascot/characters/KWK-CH-001/v01/reference/KWK-CH-001-master-reference-v01.png`, SHA-256 `eee109bd1986b408215186e8b5863f97cb71a9f9001563d8e29ee07cf25128e4`.
- [Canonical identity](KWK-10B3-canonical-mascot-identity.md) · [G1 record](KWK-10B3-G1-approval-record.md) · [mascot architecture](ARCHITECTURE.md#mascot-system-kwk-ch-001) · [identity catalog](VISUAL-ASSET-CATALOG.md#mascot-kwk-ch-001).
- Gate prerequisite: G1 must close before KWK-10C implementation. The component plan may be reviewed now. KWK-10C.2 preparation proceeded on the developer's explicit instruction while the G1 administrative record remains open; no approval is implied. See the [KWK-10C.2 preparation summary](VISUAL-ASSET-CATALOG.md#component-preparation-kwk-10c2).

## 1. Architecture decision: hybrid 2.5D

| Layer type | Technology | Why |
| --- | --- | --- |
| Metallic surfaces (tumbler, davara, rim, base) | High-quality **raster PNG** plates aligned to one canvas | Brushed brass needs soft gradients, specular bands and subtle grain that are expensive and fragile as pure SVG filters |
| Facial features | **Independent SVG** geometry first; raster iris/catchlight where it improves depth | Eyes, lids, brows, mouth and cheeks must morph parametrically; SVG paths are resolution-independent and cheap to animate |
| Limbs and hands | **Raster/SVG hybrid**: raster-shaded arm/leg plates, SVG or raster hand shapes | Limbs carry material shading but rotate at anchors; hands swap shapes independently of the arm |
| Davara | **Separate front and back raster layers** on the exact same canvas | The nesting relationship requires the tumbler to sit inside the davara while the front rim occludes the lower body |
| Coffee and foam | Raster texture clipped to the rim ellipse, with optional SVG meniscus | Liquid and crema read better with a painted texture; the clip stays parametric |
| Steam | **Procedural SVG**, seeded and frame-driven | Continuous curl without a sprite sheet; intensity can respond to emotion |
| Contact shadow | **Procedural SVG** ellipse/blur | Stays on the ground plane during bounce and squash |
| Highlights, face shadow, rim light | Procedural SVG or a small number of raster overlays | Cheap secondary motion; avoid dozens of blurred filters per frame |

Explicit non-goals: no 3D reconstruction, no per-expression image generation, no separate image for every gesture, no new dependency in KWK-10C.

## 2. Design space, anchors and registration

KWK-10A's proposed design space is inherited as a starting contract because the reference is square:

- Design-space viewBox: `0 0 400 400` (proposed, not approved).
- Ground anchor: bottom-centre, near `(200, 360)` (proposed).
- Master raster scale: 2× design space = **800 × 800**, or the reference's native 1024 × 1024 canvas. Pick one and never mix scales in one manifest. This plan proposes **1024 × 1024 for full-body raster layers** because it matches the approved reference exactly and avoids a resample.
- Every part shares the full canvas. Parts are not tightly cropped unless the manifest records the crop rectangle and offset.

### 2.1 Required anchors

| Anchor ID | Owned by | Required relationship |
| --- | --- | --- |
| `ground` | Root, shadow, legs | Bottom-centre contact point; squash/stretch origin |
| `bodyCenter` | Tumbler body | Vertical axis of the tumbler mass |
| `rimCenter` | Rim, coffee, steam | Centre of the rim ellipse; steam emitter |
| `faceCenter` | Face group | Origin for eyes, brows, mouth and cheeks |
| `eyeL`, `eyeR` | Eye groups | Mirror pair; each eye's own transform origin |
| `browL`, `browR` | Brows | Above their eye, independently offsettable |
| `mouthAnchor` | Mouth | Centre of the mouth shape |
| `shoulderL`, `shoulderR` | Arms | Rotation pivots on the tumbler sides |
| `handL`, `handR` | Hands | Wrist pivot; hand shape swaps without moving the arm |
| `hipL`, `hipR` | Legs | Rotation pivots at the base |
| `footL`, `footR` | Feet | Ground contact |
| `davaraCenter` | Davara front and back | **Shared** registration origin for both davara layers |
| `accessoryNeck` | Future accessories | Optional attachment point |

Exact coordinates are not invented here. KWK-10C authors them against the reference, records them in the registry and validates them at G2.

### 2.2 Anchor rules

1. Every asset declares `canvas`, `anchorId`, `pivot`, `zOrder`, `sourceReferenceSha256` and `extractionTransform`.
2. Davara front and back must share the exact canvas, anchor and transform.
3. Hands are separate assets from arms. Face features are children of the face group transform.
4. An asset without an anchor is not registered.
5. Swapping a part must not move the face. The G2 check composes the rig from the registry and compares it with the reference.

## 3. Component inventory

Asset IDs follow the KWK-10A naming convention (recoverable from Git history): `CC01-<CATEGORY>-<SLUG>-<NN>`. Filenames use the asset ID plus extension. `MVP` means required for the first rig; `optional` means it may be omitted with a documented reason.

### 3.1 Reference and body

| Asset ID | Proposed filename | Kind | Content / source | Anchor / pivot | Transparency | Target canvas | Z | MVP |
| --- | --- | --- | --- | --- | --- | --- | ---: | --- |
| `REF-CC01-MASTER-01` | `KWK-CH-001-master-reference-v01.png` | reference | Approved master, watermarked and opaque | none (not runtime) | opaque, untouched | 1024 × 1024 | — | Reference only |
| `CC01-BODY-TUMBLER-01` | `CC01-BODY-TUMBLER-01.png` | raster plate | Tumbler front wall and material | `bodyCenter` | RGBA, background removed | 1024 × 1024 | 30 | Yes |
| `CC01-BODY-BACK-01` | `CC01-BODY-BACK-01.png` | raster plate | Inner rim / back wall visible above the coffee | `rimCenter` | RGBA | 1024 × 1024 | 20 | Yes |
| `CC01-BODY-RIM-01` | `CC01-BODY-RIM-01.png` | raster plate | Rolled rim highlight and edge | `rimCenter` | RGBA | 1024 × 1024 | 32 | Yes |
| `CC01-BODY-BASE-01` | `CC01-BODY-BASE-01.png` | raster plate | Tumbler foot / base above the davara | `ground` | RGBA | 1024 × 1024 | 40 | Yes |
| `CC01-BODY-HIGHLIGHT-01` | `CC01-BODY-HIGHLIGHT-01.png` | raster overlay | Optional specular band, screen/soft-light | `bodyCenter` | RGBA | 1024 × 1024 | 34 | Optional |
| `CC01-BODY-SHADOW-01` | `CC01-BODY-SHADOW-01.png` | raster overlay | Contact/AO between tumbler and davara | `davaraCenter` | RGBA | 1024 × 1024 | 44 | Optional |

### 3.2 Davara, coffee and foam

| Asset ID | Proposed filename | Kind | Content / source | Anchor / pivot | Transparency | Target canvas | Z | MVP |
| --- | --- | --- | --- | --- | --- | --- | ---: | --- |
| `CC01-DAVARA-BACK-01` | `CC01-DAVARA-BACK-01.png` | raster plate | Davara back bowl and inner surface | `davaraCenter` | RGBA | 1024 × 1024 | 10 | Yes |
| `CC01-DAVARA-FRONT-01` | `CC01-DAVARA-FRONT-01.png` | raster plate | Davara front rim; occludes the tumbler base and legs | `davaraCenter` | RGBA | 1024 × 1024 | 70 | Yes |
| `CC01-DAVARA-HIGHLIGHT-01` | `CC01-DAVARA-HIGHLIGHT-01.png` | raster overlay | Optional rim specular | `davaraCenter` | RGBA | 1024 × 1024 | 72 | Optional |
| `CC01-COFFEE-SURFACE-01` | `CC01-COFFEE-SURFACE-01.png` | raster texture | Coffee surface and meniscus; clipped to the rim ellipse | `rimCenter` | RGBA | 512 × 512 | 50 | Yes |
| `CC01-COFFEE-FOAM-01` | `CC01-COFFEE-FOAM-01.png` | raster texture | Foam/crema clusters | `rimCenter` | RGBA | 512 × 512 | 52 | Yes |

### 3.3 Face

The face is parametric. These assets are the smallest set that supports blink, gaze, brows, mouth and cheeks without generating a new image per expression.

| Asset ID | Proposed filename | Kind | Content | Anchor | Transparency | Target size | Z | MVP |
| --- | --- | --- | --- | --- | --- | --- | ---: | --- |
| `CC01-EYE-SCLERA-L-01` | `CC01-EYE-SCLERA-L-01.svg` | SVG | Left sclera shape | `eyeL` | transparent | vector | 61 | Yes |
| `CC01-EYE-SCLERA-R-01` | `CC01-EYE-SCLERA-R-01.svg` | SVG | Right sclera shape | `eyeR` | transparent | vector | 61 | Yes |
| `CC01-EYE-IRIS-L-01` | `CC01-EYE-IRIS-L-01.png` | raster | Left brown iris | `eyeL` | RGBA | 128 × 128 | 62 | Yes |
| `CC01-EYE-IRIS-R-01` | `CC01-EYE-IRIS-R-01.png` | raster | Right brown iris | `eyeR` | RGBA | 128 × 128 | 62 | Yes |
| `CC01-EYE-PUPIL-L-01` | `CC01-EYE-PUPIL-L-01.svg` | SVG | Left pupil | `eyeL` | transparent | vector | 63 | Yes |
| `CC01-EYE-PUPIL-R-01` | `CC01-EYE-PUPIL-R-01.svg` | SVG | Right pupil | `eyeR` | transparent | vector | 63 | Yes |
| `CC01-EYE-CATCHLIGHT-L-01` | `CC01-EYE-CATCHLIGHT-L-01.svg` | SVG | Left catchlight | `eyeL` | transparent | vector | 64 | Yes |
| `CC01-EYE-CATCHLIGHT-R-01` | `CC01-EYE-CATCHLIGHT-R-01.svg` | SVG | Right catchlight | `eyeR` | transparent | vector | 64 | Yes |
| `CC01-EYELID-UPPER-L-01` | `CC01-EYELID-UPPER-L-01.svg` | SVG morph | Left upper lid | `eyeL` | transparent | vector | 65 | Yes |
| `CC01-EYELID-UPPER-R-01` | `CC01-EYELID-UPPER-R-01.svg` | SVG morph | Right upper lid | `eyeR` | transparent | vector | 65 | Yes |
| `CC01-EYELID-LOWER-L-01` | `CC01-EYELID-LOWER-L-01.svg` | SVG morph | Left lower lid | `eyeL` | transparent | vector | 66 | Yes |
| `CC01-EYELID-LOWER-R-01` | `CC01-EYELID-LOWER-R-01.svg` | SVG morph | Right lower lid | `eyeR` | transparent | vector | 66 | Yes |
| `CC01-BROW-L-01` | `CC01-BROW-L-01.svg` | SVG morph | Left brow | `browL` | transparent | vector | 67 | Yes |
| `CC01-BROW-R-01` | `CC01-BROW-R-01.svg` | SVG morph | Right brow | `browR` | transparent | vector | 67 | Yes |
| `CC01-MOUTH-01` | `CC01-MOUTH-01.svg` | SVG morph | Single flexible mouth | `mouthAnchor` | transparent | vector | 68 | Yes |
| `CC01-CHEEK-L-01` | `CC01-CHEEK-L-01.svg` | SVG gradient | Left blush | `faceCenter` | transparent | vector | 69 | Yes |
| `CC01-CHEEK-R-01` | `CC01-CHEEK-R-01.svg` | SVG gradient | Right blush | `faceCenter` | transparent | vector | 69 | Yes |
| `CC01-FACE-SHADOW-01` | `CC01-FACE-SHADOW-01.png` | raster overlay | Soft shadow behind the face group | `faceCenter` | RGBA | 512 × 512 | 60 | Optional |

### 3.4 Limbs and hands

| Asset ID | Proposed filename | Kind | Content | Anchor | Transparency | Target size | Z | MVP |
| --- | --- | --- | --- | --- | --- | --- | ---: | --- |
| `CC01-ARM-L-01` | `CC01-ARM-L-01.png` | raster plate | Left arm with brass shading | `shoulderL` | RGBA | 384 × 384 | 20/80 | Yes |
| `CC01-ARM-R-01` | `CC01-ARM-R-01.png` | raster plate | Right arm with brass shading | `shoulderR` | RGBA | 384 × 384 | 20/80 | Yes |
| `CC01-HAND-REST-01` | `CC01-HAND-REST-01.png` | raster/SVG | Relaxed rounded hand | `handL`/`handR` | RGBA | 256 × 256 | 81 | Yes |
| `CC01-HAND-WAVE-01` | `CC01-HAND-WAVE-01.png` | raster/SVG | Open waving hand | `handL`/`handR` | RGBA | 256 × 256 | 81 | Yes |
| `CC01-HAND-POINT-01` | `CC01-HAND-POINT-01.png` | raster/SVG | Pointing hand | `handL`/`handR` | RGBA | 256 × 256 | 81 | Yes |
| `CC01-HAND-OPEN-01` | `CC01-HAND-OPEN-01.png` | raster/SVG | Presenting/open palm | `handL`/`handR` | RGBA | 256 × 256 | 81 | Yes |
| `CC01-LEG-L-01` | `CC01-LEG-L-01.png` | raster plate | Left short leg | `hipL` | RGBA | 320 × 320 | 55 | Yes |
| `CC01-LEG-R-01` | `CC01-LEG-R-01.png` | raster plate | Right short leg | `hipR` | RGBA | 320 × 320 | 55 | Yes |
| `CC01-FOOT-L-01` | `CC01-FOOT-L-01.png` | raster plate | Left rounded metallic foot | `footL` | RGBA | 256 × 192 | 56 | Yes |
| `CC01-FOOT-R-01` | `CC01-FOOT-R-01.png` | raster plate | Right rounded metallic foot | `footR` | RGBA | 256 × 192 | 56 | Yes |

### 3.5 Procedural and deferred

| Item | Implementation | MVP |
| --- | --- | --- |
| Steam strands | `MascotSteam`: 2–3 seeded SVG paths, frame-driven curl, taper and lag | Yes |
| Contact shadow | `MascotShadow`: SVG ellipse with blur, opacity and ground lock | Yes |
| Rim light / face highlight | SVG gradient overlay driven by scene lighting | Yes |
| Accessories and costume | Deferred to G3/G5; requires `accessoryNeck` and a registry variant | Deferred |
| Contextual steam shapes | Deferred; must not occlude the face | Deferred |

Total MVP image assets: 35 (8 body/davara/coffee raster plates, 17 face assets, 10 limb/hand assets), plus 4 optional overlays and procedural steam, shadow and highlights. Optional assets may be dropped with a written reason.

## 4. Transparency requirements

Every raster part:

- RGBA PNG master, straight alpha (not premultiplied).
- Alpha extrema `[0, 255]` and zero-alpha percentage recorded in the registry.
- No baked background, checkerboard, white halo or colour fringe.
- Shadow is a separate layer or intentionally baked and documented; never an invisible matte.
- Edges inspected at 200% on a dark and a light background.
- No text, logo, signature or provider watermark in any runtime layer.
- Same canvas and anchor as its siblings; a part that is cropped records the crop offset.

SVG parts: no embedded raster, text, external font or filter that depends on a browser-only feature. Keep paths editable.

## 5. Layer order (proposed, validated at G2)

| Order | Layer | Assets |
| ---: | --- | --- |
| 0 | Contact shadow / reflection | Procedural |
| 10 | Davara back | `CC01-DAVARA-BACK-01` |
| 20 | Back arm | `CC01-ARM-L-01` or `CC01-ARM-R-01` |
| 30 | Tumbler body | `CC01-BODY-TUMBLER-01` |
| 32 | Rim | `CC01-BODY-RIM-01` |
| 34 | Body highlight | `CC01-BODY-HIGHLIGHT-01` |
| 40 | Body base | `CC01-BODY-BASE-01` |
| 44 | Body/davara occlusion shadow | `CC01-BODY-SHADOW-01` |
| 50 | Coffee surface | `CC01-COFFEE-SURFACE-01` |
| 52 | Foam | `CC01-COFFEE-FOAM-01` |
| 55 | Legs | `CC01-LEG-L/R-01` |
| 56 | Feet | `CC01-FOOT-L/R-01` |
| 60 | Face shadow | `CC01-FACE-SHADOW-01` |
| 61–69 | Face group | Sclera, iris, pupil, catchlight, lids, brows, mouth, cheeks |
| 70 | Davara front | `CC01-DAVARA-FRONT-01` |
| 72 | Davara highlight | `CC01-DAVARA-HIGHLIGHT-01` |
| 80 | Front arm | `CC01-ARM-L/R-01` |
| 81 | Front hand | `CC01-HAND-*-01` |
| 90 | Steam | Procedural |
| 100 | Front accessories | Deferred |

The legs sit behind the davara front so the feet emerge below its rim. If the reference shows a different occlusion, swap orders 55–70 at G2 and record it.

## 6. Resolution budgets (proposed, measured in KWK-10C/D)

| Asset class | Target | Ceiling | Note |
| --- | --- | --- | --- |
| Full-body raster canvas | 1024 × 1024 | 1024 × 1024 | Matches the reference; do not ship 4K sources |
| Body/davara content | 1:1 with reference detail | 1024 px long edge | Downsample only after G2 fidelity check |
| Iris / catchlight | 128 × 128 | 192 × 192 | Face reads at 540p and 1080p |
| Eyelid / brow | Vector | 256 × 128 if rasterized | Prefer SVG |
| Mouth | Vector | 256 × 160 | One structure |
| Hand | 256 × 256 | 320 × 320 | Four shapes |
| Arm / leg | 384 × 384 | 512 × 512 | Shaded plates |
| Foot | 256 × 192 | 320 × 256 | Rounded |
| Coffee / foam texture | 512 × 512 | 512 × 512 | Clipped to the rim |
| Brass grain tile | 512 × 512 | 512 × 512 | Optional, one tile |
| Total runtime PNG budget | ≤ 12 MB | 16 MB | Measure before accepting; prefer SVG when equal quality |

Performance rules: avoid dozens of blurred filters per frame; reuse gradients; do not animate every part in idle; record render time for a 1080p, 30 FPS, 10-second demo in KWK-10D.

## 7. Reference-aligned extraction and reconstruction fallback

Independently produced component artwork may not align with the approved reference. The following fallback is mandatory.

### 7.1 Primary path: reference-aligned extraction

1. **Register the reference once.** Define a single similarity transform from the 1024 reference into the design space. Record scale, translation and any rotation in the manifest. Never modify the reference.
2. **Build an alpha matte.** Because the reference is fully opaque, the matte is a new derived asset. Review it at 200% on dark and light backgrounds. Record the method and its limitations.
3. **Author part masks.** Separate masks for tumbler, davara back/front, coffee, foam, face features, arms, hands, legs and feet. Masks are review assets, not runtime assets.
4. **Extract and inpaint.** Cut each part from the registered reference. Where occlusion hides the underlying part (for example the tumbler behind the davara front), reconstruct only the hidden area and mark it `reconstructed`.
5. **Register every part to the shared anchors.** Composite the parts back into the design space and compare with the reference.

### 7.2 Acceptance checks

- Silhouette overlay within the KWK-10A ±5% ratio tolerance.
- Face feature centres within ±2% of body height.
- Identity colour difference ΔE2000 ≤ 5 under neutral light.
- No visible seam at a part boundary in the rest pose.
- Human side-by-side at 540p and 1080p.

### 7.3 Fallback ladder

| Failure | Fallback |
| --- | --- |
| A generated or extracted part is offset, scaled or rotated | Register it with a similarity transform derived from at least three shared landmarks. Reject if the residual exceeds the tolerance. |
| Warping fixes alignment but degrades the silhouette or material | Reconstruct that part by manual vector trace or digital repaint over the reference. Record the source region and the reconstruction method. |
| A face part cannot be separated cleanly | Rebuild it as SVG over the reference's visible shape; keep the raster only as a texture inside the path. |
| A limb or hand cannot match the body's resolution | Re-render or repaint the limb at the body's scale. Do not register a visibly lower-resolution limb. |
| The davara front/back cannot be split | Stop. The nesting relationship is an identity anchor; do not flatten it without a new approval. |
| A component still fails G2 | Omit it only with a documented, approved omission, or use a deliberate flattened fallback for that feature. Never ship a silently broken part. |

### 7.4 Rules

- The watermarked reference is never a runtime layer. Derivatives must be matted and checked for watermark and text.
- Every derivative records `sourceReferenceSha256`, the extraction transform, the mask ID, the reconstruction flag and its own hash.
- Do not feed the reference back into an external image generator to make parts. KWK-10C reconstructs locally.
- A part that cannot be registered is a G2 failure, not a "close enough" pass.

## 8. Registry and validation plan

The future `src/mascot/mascot-registry.json` (KWK-10C) records:

- Character identity and version.
- Asset sets, assets, anchors, hashes, dimensions, alpha statistics, source reference and extraction transforms.
- Reviews with G2 status.
- No duplicated episode metadata.

Automated checks:

- Unique IDs and paths; every link resolves.
- SHA-256 and dimensions match the files.
- Every asset has a declared anchor and z-order.
- Davara front/back share a canvas and anchor.
- Hand assets are separate from arms.
- The composed rest pose is deterministic across repeated runs.
- A broken hash, missing part or duplicate path fails the test.

Human checks at G2: side-by-side with the reference, face readability at 540p and 1080p, material fidelity, no watermark, clean alpha edges, and the identity checklist (see [Architecture](ARCHITECTURE.md#mascot-system-kwk-ch-001)).

## 9. What KWK-10C does not do

- No complete expression or gesture engine (KWK-10D). KWK-10C.3 includes only the required rig-feasibility demos: blink, gentle idle and a simple arm wave.
- No scene integration or cinematic demo (KWK-10E).
- No production-ready claim (KWK-10F).
- No new dependency, no external image generation and no redesign.

## 10. Open questions for KWK-10C

1. Final design-space anchor coordinates and tolerances.
2. Whether the davara is a body part or an identity companion in the registry schema.
3. Which face features can stay pure SVG and which need raster iris/catchlight textures.
4. The final view set (front plus one three-quarter view is the minimum recommendation).
5. The exact texture budget after a measured render.
6. Whether the legs are behind or in front of the davara front in the reference.
7. The approved hand-shape set beyond rest, wave, point and open.
8. The named reviewer for G2 and the cultural note owner.
