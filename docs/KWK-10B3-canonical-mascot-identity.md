# KWK-10B.3 · Canonical mascot identity

This records the historical `v01` design. The developer selected the updated artwork for future episodes in [KWK-10H](VISUAL-ASSET-CATALOG.md#canonical-redesign-kwk-10h).

**8 December 2026 · Identity version 1.0.0 · Visual identity approved · G1 administrative record open · No runtime implementation**

This document locks the approved visual identity of the KWK mascot after the KWK-10B.2 concept exploration. The developer selected **Filter Coffee Classic** from the initial Gemini concept board, then the **Faithful Recreation** variation from the refinement board, and subsequently accepted a standalone master reference. No further creative redesign is authorized.

The approved reference is the visual authority. This document is the human-readable authority. The metadata beside the reference is the machine-readable record. If they disagree, stop and reconcile them before producing artwork.

- Identity record: [KWK-CH-001-master-reference-v01.json](../public/shared/mascot/characters/KWK-CH-001/v01/reference/KWK-CH-001-master-reference-v01.json)
- G1 record: [KWK-10B3-G1-approval-record.md](KWK-10B3-G1-approval-record.md)
- Component plan: [KWK-10C-component-asset-plan.md](KWK-10C-component-asset-plan.md)
- Preceding design: [mascot architecture](ARCHITECTURE.md#mascot-system-kwk-ch-001) · [identity and asset catalog](VISUAL-ASSET-CATALOG.md#mascot-kwk-ch-001) · [current mascot state](KWK_HANDOFF.md#mascot-kwk-ch-001)

The character name remains deferred. `KWK-CH-001` and `CC01` are working identifiers.

## 1. What is locked and what is not

| Locked by this identity | Not locked / configurable |
| --- | --- |
| Object metaphor: anthropomorphic South Indian filter-coffee tumbler nested with a davara | Character name |
| Silhouette family: compact, rounded, near-square to slightly tall body mass | Exact design-space anchor coordinates |
| Face structure: two large brown eyes, upper/lower lids, two brows, one gentle mouth, soft cheeks | Expression parameter ranges and presets |
| Limb topology: two arms with rounded hands, two short legs with rounded feet | Pose and gesture library |
| Material family: warm golden brushed brass with cream foam and coffee brown | Exact colour tokens and texture maps |
| Identity palette family and steam signature | Episode lighting, grade, costume, accessories, placement |
| Silent companion personality | Runtime rig, animation timings, scene integration |

A change to anything in the left column creates a new identity version and needs a new approval. Anything in the right column is episode or production configuration and must not alter the left column.

## 2. Reference intake

The developer supplied `public/branding/KWK Mascot Reference.png`. The original bytes are preserved unchanged. A byte-identical canonical copy is stored under the mascot character reference directory.

| Field | Recorded value | Evidence |
| --- | --- | --- |
| Original file | `public/branding/KWK Mascot Reference.png` | Present in the working tree; not modified |
| Canonical copy | `public/shared/mascot/characters/KWK-CH-001/v01/reference/KWK-CH-001-master-reference-v01.png` | Created by byte copy in KWK-10B.3 |
| Format | PNG, 8-bit RGBA (colour type 6), non-interlaced | IHDR |
| Dimensions | 1024 × 1024 px | IHDR |
| File size | 1,457,446 bytes | File system |
| SHA-256 | `eee109bd1986b408215186e8b5863f97cb71a9f9001563d8e29ee07cf25128e4` | Both the original and the canonical copy hash identically |
| Provider | Gemini | Developer-stated. The embedded C2PA manifest names Google C2PA Media Services / Google Generative AI but no model. |
| Generation history | C2PA action chain only | Embedded manifest: created by Google Generative AI → added imperceptible SynthID watermark → created by Google Generative AI (ingredient) → added visible watermark → converted to `.png`. No prompt, seed, model version, settings or generation date was supplied. |
| Approval status | Visual identity approved by the developer; G1 record not signed | [G1 record](KWK-10B3-G1-approval-record.md) |
| Visible watermark | Present per the C2PA manifest | Not removed, cropped or concealed. The original and canonical copy retain the manifest in the `caBX` chunk. |
| Background / transparency | Opaque; no transparency | Alpha extrema 255/255; 0% zero-alpha; 100% opaque. The neutral studio backdrop is baked in. |
| Character bounding box | **Provisional** `x=243, y=312, w=544, h=575` | Saturation-based estimate (HSV saturation > 0.32). It excludes pale steam and foam edges and may include warm backdrop. Normalized: `x=0.2373, y=0.3047, w=0.5313, h=0.5615`. Silhouette aspect ≈ 0.946. Ground line ≈ `y=886` → `0.8652` normalized. **Not an approved measurement.** |
| Relevant visual characteristics | Warm golden brushed brass; nested tumbler and davara; large expressive brown eyes; gentle smile; two curved arms with rounded hands; two short legs with rounded metallic feet; visible coffee and foam; elegant curling steam; premium cinematic dimensional shading | Direct inspection of the reference |

### 2.1 Provenance and watermark handling

- The C2PA manifest is part of the reference's provenance. Do not strip it, re-encode the reference, or edit the watermark out.
- Derived production layers must not contain the watermark. Extraction must matte the character away from the backdrop, and every derivative is reviewed for watermark and text before registration.
- The manifest records a visible watermark but does not name its location. Automated corner and high-pass inspection did not isolate it from the artwork and backdrop with confidence. This record therefore states only what is evidenced: the manifest records it, and it has not been removed.
- No creator, licence or ownership statement is recorded. `rightsStatus` is `unresolved` until the developer records one.

### 2.2 Preservation

- The original `public/branding/KWK Mascot Reference.png` is unchanged.
- The canonical copy is byte-identical (same SHA-256).
- The 22 legacy files under `public/shared/mascot/` (V1 sprites and reference sheets at the root, `v2/` poses, `v3/` layered parts) are unchanged; their hashes were rechecked against the KWK-10B.1 ledger (recoverable from Git history).
- Legacy prototypes are not promoted, renamed, deleted or wired into the new identity.

## 3. Approved identity

The mascot is an original anthropomorphic **South Indian filter-coffee tumbler nested with a davara**. It is the silent animated co-host of Koffee with Kamala. It never speaks, has no voice, and does not replace Mother's narration.

### 3.1 Permanent identity characteristics

These are the identity anchors. They must survive every expression, pose, costume and episode grade.

1. **Object metaphor:** an anthropomorphic brass filter-coffee tumbler nested with a davara. It is not a Western mug, paper cup, tea cup or chai glass.
2. **Silhouette family:** compact, rounded, near-square to slightly tall; a wide davara base and a taller face-bearing tumbler; short legs and a readable rim.
3. **Face structure:** exactly two large eyes, two upper and two lower eyelids, two mobile brows, one flexible mouth and soft cheek shapes. The face is centred on the tumbler front.
4. **Limb topology:** two arms attached at shoulder anchors with rounded hands; two short legs with rounded metallic feet. No extra or missing limbs.
5. **Material family:** warm golden brushed brass, with darker amber occlusion, cream highlights, coffee brown liquid and cream foam. Not ceramic, glass, terracotta or plastic.
6. **Identity palette family:** brass gold, amber/umber, cream and coffee brown. Episode accents may surround this family but not replace it.
7. **Steam signature:** elegant curling steam, two or three tapered strands, rising from the rim and clearing the eyes and mouth.
8. **Personality:** warm, curious, attentive, gently playful, encouraging and silent. Calm with bright reactions; never manic or sarcastic.

### 3.2 Proportions and normalized anchors

The reference is square (1:1). KWK-10A proposes a `0 0 400 400` design space with a bottom-centre ground anchor near `(200, 360)`. That design space is inherited as a **proposal** for KWK-10C because it matches the square reference; it is not yet approved.

Only the following reference-derived values exist. Everything else is deliberately marked provisional instead of invented.

| Anchor / ratio | Provisional value | Status |
| --- | --- | --- |
| Canvas aspect | 1:1 (1024 × 1024) | Measured |
| Subject silhouette aspect (width / height) | ≈ 0.946 | Provisional, from the saturation bbox |
| Subject horizontal centre | ≈ `x=0.503` of canvas | Provisional |
| Ground line | ≈ `y=0.865` of canvas | Provisional, bottom of the saturated subject |
| Overall body height | ≈ 56% of the canvas in the reference | Provisional |
| Face area | Large relative to the body; the face occupies the upper-middle of the tumbler front | Qualitative |
| Eye line | Upper-middle of the face area, with room for brows above and mouth/cheeks below | Qualitative, not measured |
| Mouth line | Below the eyes, centred | Qualitative, not measured |
| Shoulders | Upper-mid body, roughly level with the lower rim zone | Qualitative, not measured |
| Hips / leg roots | At the davara/base line | Qualitative, not measured |
| Davara centre | On the body's vertical axis, below the tumbler's centre | Qualitative, not measured |
| Steam emitter | Rim centre, behind the face plane | Qualitative, not measured |

**Provisional means do not treat it as approved.** Exact normalized anchors must be authored in KWK-10C against the reference, recorded in the part manifests and approved at G2. A ratio is only canonical once it is measured from an approved component set and recorded with its method.

### 3.3 Tumbler and davara relationship

The approved identity nests two vessels:

- The **tumbler** is the face-bearing body. Its rim carries the coffee surface and the steam emitter. Its wall carries the face, arms and most of the material shading.
- The **davara** is the wider lower vessel. In the reference its front rim crosses the tumbler's lower body, so it hides part of the tumbler and the legs unless it is split into layers.
- The davara is therefore an **identity companion**, not an optional prop, but it must remain **separately layered front and back** so the character can move, squash and sit without flattening the nesting relationship.
- The legs emerge below the davara front. The exact occlusion order is re-derived in KWK-10C and approved at G2.
- Removing the davara, merging it into the tumbler, or replacing the nesting with a handle or a Western mug is a permanent-anchor change.

### 3.4 Facial feature placement

- Two large, expressive brown eyes, centred on the tumbler front, with brown iris, dark pupil and catchlights. The exact sclera treatment is confirmed in KWK-10C.
- Upper and lower eyelids attached to the eye shapes; brows sit above with clear separation.
- One gentle smile below the eyes. Cheek warmth sits around the mouth corners.
- Features need enough separation for independent motion and enough overlap tolerance that they never tear or float.
- Eye count, eye placement ratio and mouth architecture are permanent anchors. Their exact normalized positions are provisional until KWK-10C extraction.

### 3.5 Limb placement

- **Arms:** two, attached at shoulder anchors on the tumbler's sides, curving forward. Hands are rounded and separable from the arm so a hand shape can change without redrawing the arm.
- **Legs:** two short legs with rounded metallic feet, rooted at the base. They support the grounded bounce and do not dominate the height.
- Limbs must reach above the rim for a wave and forward for a point without tearing the body, and the face must stay visible in every limb pose.
- No permanent prop is held in a hand.

### 3.6 Material and colour characteristics

- **Brass:** warm golden base with soft specular bands, darker amber in crevices and a brushed (not mirror-chrome) response. Avoid plastic gloss.
- **Coffee:** dark warm brown liquid with a meniscus and a lighter crema edge.
- **Foam:** cream to warm off-white, soft-edged, clustered near the rim.
- **Lighting:** the master reference is neutral-studio lit. Episode key, rim and ambient light are scene overrides.
- **Background:** the reference backdrop is not part of the identity.

Exact colour tokens and texture maps are deferred to KWK-10C colour-key extraction. Any recorded palette must preserve the brass/cream/coffee family under neutral light.

### 3.7 Steam signature

- Two or three tapered strands from the rim, with a curling S/C rhythm.
- Continuous but low-intensity by default; never covers the eyes or mouth; never forms text or a false Tamil glyph.
- Intensity responds to emotion (calm idle, excited burst, thinking wisp, surprised pop).
- The signature is the **curling taper rhythm**, not a fixed frame. Contextual shapes (question mark, heart, light bulb) remain future work.

## 4. Animation-driven deformation that is permitted

The identity is a 2.5D character, not a rigid statue. These changes are allowed because they are performance, not identity:

| Allowed | Limit |
| --- | --- |
| Squash and stretch around the ground anchor | Rest-pose silhouette within ±5%; stronger squash only during a short action and returning to rest |
| Body tilt, sway, bounce and breathing | Returns to the approved silhouette; no permanent lean |
| Arm rotation at the shoulder and hand-shape swaps | Limb count and attachment topology unchanged |
| Leg rotation at the hip and foot squash | Limb count unchanged |
| Blink, squint, surprise, brow lift/tilt, mouth morph, cheek blush | Eye count, eye placement ratio and mouth architecture unchanged |
| Steam curl, intensity and lag | Steam signature preserved; face never occluded |
| Davara front/back separation and small offset during bounce | Nesting relationship preserved |
| Expression interpolation through parameter presets | No new generated image per expression |
| Costume or accessory on the outside | Face, silhouette family and material family remain recognizable |

The ±5% rest tolerance is inherited from the KWK-10A artwork specification (see [Architecture](ARCHITECTURE.md#mascot-system-kwk-ch-001)). Any tighter tolerance is a G2 decision.

## 5. Prohibited identity changes

- A different object metaphor, species or beverage.
- A different eye count, face count or limb count.
- Removing the davara or the tumbler/davara nesting, or adding a Western mug handle as a permanent body part.
- Changing the material family to ceramic, glass, terracotta, chrome or plastic.
- Changing the face structure, eye placement ratio or mouth architecture.
- Age drift or a child/adult reinterpretation.
- A different steam signature.
- Baked text, Tamil script, logo or provider watermark in a runtime asset.
- Unapproved religious, festival, caste or occupation markers.
- Copying a real person's likeness or an existing copyrighted character.
- Using the watermarked reference directly as a runtime layer.

## 6. Episode-specific allowances

An episode may change:

- Key, rim and ambient light, grade, vignette and contact-shadow treatment.
- Costume, sleeve, scarf, seasonal accessory or approved prop, as long as the face and silhouette stay recognizable.
- Placement, scale, camera, layer depth, background and occlusion context.
- Pose, gesture and expression from the approved library.
- Steam intensity, not its signature rhythm.

An episode may not change the face structure, eye count, limb count, material family, identity palette family, steam signature or the tumbler/davara relationship. If a costume hides the face or changes the silhouette beyond tolerance, it is a different character variant and needs explicit approval.

## 7. Versioning and status

- `identityVersion` is `1.0.0`.
- The reference directory is `v01` (asset generation), which is separate from the identity version.
- The identity is **visually approved** by the developer, but the **G1 record is not administratively closed**. The status stays `draft` in the machine-readable record until the missing reviewer, date, rubric evidence, cultural note and rights/watermark determinations are recorded.
- A permanent-anchor change increments `MAJOR`; a compatible refinement increments `MINOR`; a corrected drawing of the same design increments `PATCH`. A new identity version gets a new approval.
- The `-draft` suffix convention from KWK-10A is intentionally not applied to the version string: the design itself is approved. The open G1 administration is recorded in the approval block instead. This is a documented deviation.

## 8. Open decisions

1. Character name (deferred).
2. Exact colour tokens, texture maps and material response.
3. Exact normalized anchors and proportion ratios.
4. Whether the davara is formally an identity companion or a layered body part in the registry (this document treats it as an identity companion with separate layers).
5. Approved view set for the MVP.
6. Resolution and texture budget after measurement.
7. Named Tamil cultural reviewer and rights/provenance owner.
8. Watermark disposition decision for the reference-only master.
9. Expression parameter ranges and the first gesture set.

No decision in this list is silently defaulted.
