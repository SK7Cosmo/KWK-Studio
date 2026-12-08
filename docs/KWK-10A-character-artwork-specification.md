# KWK-10A · Character artwork specification

**7 December 2026 · Template and style contract · Appearance not approved**

This specification defines the provider-independent identity record for the KWK mascot, an original, cute, anthropomorphic coffee cup inspired by South Indian filter-coffee culture. It is a template: every field marked `TBD-APPROVAL` must be decided by a human before the identity is canonized. Nothing here finalizes the mascot's appearance.

Companion documents: [mascot system design](KWK-10A-mascot-system-design.md) · [implementation roadmap](KWK-10A-mascot-implementation-roadmap.md).

The working identifiers `KWK-CH-001` and `CC01` are placeholders. The character name is not decided.

> **Style note:** the repository does not yet contain a document named "KWK Cinematic Semi-Realism v1.0". This specification records an operative definition for developer approval (§3). Do not cite it elsewhere as an established standard until it is approved.

## 1. How to use this specification

1. Copy the identity record skeleton in §4 into `src/mascot/characters/KWK-CH-001/identity.json` in a later phase. Do not do it in KWK-10A.
2. Fill only fields supported by an approved reference or a recorded decision. Leave everything else `TBD-APPROVAL`.
3. Attach canonical references with provenance and rights status. Never invent a creator, source or licence.
4. Generate concept candidates externally (Gemini, ChatGPT or a human artist) using the canonical prompt in §6. Generation is manual; there is no API integration.
5. Present candidates at **G1**. Only a signed G1 record can change `status` from `draft` to `concept-approved`.
6. After reconstruction, G2 approves fidelity; G3 approves expressions/gestures; G4 approves animation; G5 approves scene integration; G6 approves production readiness.
7. A change to a permanent anchor requires a new identity version and a new approval. A costume or episode accent does not.

## 2. Permanent identity versus configurable attributes

| Layer | Belongs to the character permanently | May change per episode or scene | Approval needed |
| --- | --- | --- | --- |
| Object metaphor | Anthropomorphic coffee cup inspired by South Indian filter-coffee culture | Never | G1 |
| Silhouette family | Cup form family and proportion language | No (a new form is a new identity) | G1/G2 |
| Face structure | Eye count, eye placement ratios, brow/mouth/cheek architecture | Expression parameters only | G1/G2 |
| Material family | Ceramic/brass/glass family and finish language | Lighting response only | G1/G2 |
| Identity palette | Core colour family | Episode accent colours around it | G1/G3 |
| Limbs | Canonical limb set (arms only, or arms and legs) | Pose and gesture | G1/G2 |
| Personality | Temperament, values, humour boundaries | Situational reaction | G1/G3 |
| Steam signature | One identifiable steam behaviour | Intensity and contextual shape | G1/G4 |
| Costume | None by default | Episode costume or sleeve | G3/G5 |
| Accessories | None by default | Approved prop or seasonal accessory | G3/G5 |
| Companion objects | None by default | Saucer, davara, spoon as scene props | G3/G5 |
| Lighting and grade | Neutral master | Scene-specific key/rim/ambient | G5 |
| Pose and angle | Authored set | Selected from approved set | G3 |
| Expression | Authored parameter presets | Selected or interpolated | G3 |
| Placement and timing | Not identity | Scene-specific | G5 |

Rule: an episode may restyle the **outside** of the character, never its face structure, object metaphor, limb count or cultural identity. If a costume hides the face or changes the silhouette beyond the approved tolerance, it is a different character variant and needs explicit approval.

## 3. KWK Cinematic Semi-Realism v1.0 (proposed)

The target is approximately **70% realism and 30% stylization**, judged in a still frame at 1080p.

### 70% realism

- Materials respond to light: ceramic glaze has specular highlights and subtle roughness variation; brass has warm reflections and patina; coffee has a liquid surface, crema and a meniscus; steam is translucent.
- One consistent light direction per shot, with plausible contact shadows, occlusion and rim light.
- Perspective and scale are coherent with the scene and the cup's physical size.
- Textures are visible at final scale without noise or plastic uniformity.
- Proportions read as a physical object that could exist, even when stylized.

### 30% stylization

- Simplified, appealing silhouette and large expressive eyes.
- Softened geometry and controlled exaggeration of the face and limbs.
- Warm, harmonious palette and graphic steam shapes.
- Squash-and-stretch and animated-film timing.
- Personality carried by pose, brows, eyelids and mouth rather than photoreal detail.

### Cinematic layer

- Key/rim/ambient lighting, a scene grade, a soft contact shadow and a shallow-depth suggestion.
- Composition that respects the safe area and the narration's focal point.
- Restraint: the mascot is a co-host, not a spectacle.

### Explicitly not the target

- Photoreal human skin or a photoreal cup photograph.
- Flat emoji, clipart or a simple geometric smiley.
- A puppet, robot or plastic toy.
- A children's cartoon that overwhelms the channel's adult tone.
- A generic Western coffee mug.
- Excessive texture that makes animation heavy or noisy.

This definition requires developer approval. If it conflicts with the intended meaning of "KWK Cinematic Semi-Realism v1.0", the developer's version wins.

## 4. Identity record skeleton

```json
{
  "characterId": "KWK-CH-001",
  "displayName": "TBD-APPROVAL",
  "prefix": "CC01",
  "identityVersion": "0.0.0-draft",
  "status": "draft",
  "approval": {
    "gate": "G1",
    "decision": "pending",
    "reviewer": null,
    "reviewedAt": null,
    "approvalId": null,
    "notes": ""
  },
  "canonicalAppearance": {
    "objectMetaphor": "Anthropomorphic South Indian filter-coffee cup",
    "cupForm": "TBD-APPROVAL",
    "silhouette": "TBD-APPROVAL",
    "material": "TBD-APPROVAL",
    "surfaceFinish": "TBD-APPROVAL",
    "coffeeSurface": "TBD-APPROVAL",
    "handle": "TBD-APPROVAL",
    "limbs": "TBD-APPROVAL",
    "steam": "TBD-APPROVAL",
    "shadow": "Soft contact shadow; exact treatment TBD-APPROVAL",
    "identityPalette": ["TBD-APPROVAL"],
    "episodeAccentPolicy": "Episode accents may surround the identity palette but not replace it.",
    "signatureSteamBehaviour": "TBD-APPROVAL"
  },
  "facialFeatures": {
    "eyeCount": 2,
    "eyeShape": "TBD-APPROVAL",
    "eyeSpacingRatio": "TBD-APPROVAL",
    "irisPupil": "TBD-APPROVAL",
    "catchlights": "TBD-APPROVAL",
    "eyelids": "TBD-APPROVAL",
    "eyebrows": "TBD-APPROVAL",
    "mouth": "TBD-APPROVAL",
    "cheeks": "TBD-APPROVAL",
    "extraFeatures": []
  },
  "bodyProportions": {
    "designSpaceViewBox": [0, 0, 400, 400],
    "groundAnchor": [200, 360],
    "bodyHeightRatio": "TBD-APPROVAL",
    "bodyWidthRatio": "TBD-APPROVAL",
    "faceAreaRatio": "TBD-APPROVAL",
    "eyeLineRatio": "TBD-APPROVAL",
    "mouthLineRatio": "TBD-APPROVAL",
    "armLengthRatio": "TBD-APPROVAL",
    "legLengthRatio": "TBD-APPROVAL",
    "tolerance": "±5% on recorded ratios unless a stricter value is approved"
  },
  "hairAndAttire": {
    "hair": "not-applicable",
    "defaultAttire": "none",
    "costumePolicy": "Costume is an optional outer layer that must preserve every identity anchor.",
    "approvedCostumes": []
  },
  "culturalAuthenticity": {
    "tradition": "South Indian filter coffee, Tamil household context",
    "requiredReferences": ["REF-CC01-01-filter-coffee"],
    "reviewer": null,
    "claims": [],
    "prohibitedTropes": [
      "Generic Western coffee shop or paper cup",
      "Tea-cup or chai-cup substitution",
      "Misattributed religious symbol",
      "Casteist, sexist or dehumanizing caricature",
      "Stereotypical 'exotic India' decoration"
    ]
  },
  "personality": {
    "traits": ["warm", "curious", "observant", "gently playful", "encouraging", "attentive"],
    "energy": "Calm with bright reactions; never manic.",
    "humourBoundaries": "Light, kind, self-aware; never mocking the subject, culture or viewer.",
    "silence": "The mascot never speaks and has no voice.",
    "reactionRules": ["React to the narration's emotion, not to every word.", "Prefer a held expression over constant motion."]
  },
  "expressions": [],
  "poses": [],
  "viewingAngles": [],
  "accessoriesAndCostumes": [],
  "visualStyleConstraints": {
    "styleContract": "KWK Cinematic Semi-Realism v1.0",
    "realismTarget": 0.7,
    "stylizationTarget": 0.3,
    "rendering": "Hybrid 2.5D: vector-first SVG with optional transparent PNG/WebP texture layers and procedural steam.",
    "prohibited": [
      "Emoji or clipart aesthetics",
      "Flat vector-only face with no material shading",
      "Puppet or robot joint language",
      "Cheap plastic toy gloss",
      "Photoreal human skin",
      "Generated text or Tamil script baked into artwork",
      "Logo, watermark or provider mark"
    ]
  },
  "canonicalReferences": [],
  "identityConsistency": {
    "permanentAnchors": [
      "object metaphor",
      "silhouette family",
      "face structure",
      "eye count and placement ratios",
      "limb count",
      "material family",
      "identity palette family",
      "steam signature"
    ],
    "toleranceRules": [
      "Silhouette height/width ratio within ±5% of the approved reference.",
      "Eye centre distance as a fraction of face width within ±5%.",
      "Eye line and mouth line within ±2% of body height.",
      "Identity colour difference ΔE2000 ≤ 5 under neutral lighting.",
      "Limb length ratios within ±5%."
    ],
    "reviewMethod": "Automated ratio checks where the artwork is vector or has recorded anchors; human side-by-side checklist for all other traits."
  },
  "prohibitedDeviations": [
    "A different object metaphor or species.",
    "A different eye count, face count or limb count without a new approved identity version.",
    "Age drift or child/adult reinterpretation.",
    "A generic Western mug, paper cup or tea cup.",
    "Plastic-toy shading or emoji flattening.",
    "Baked text, Tamil script, logo or watermark.",
    "Unapproved religious or caste markers.",
    "A different steam signature.",
    "Using an unapproved concept as the canonical reference."
  ],
  "legacySourceIds": [],
  "notes": ""
}
```

## 5. Detailed field guide

### 5.1 Unique identifier and version

- `characterId` is stable forever: `KWK-CH-001`.
- `prefix` is unique across characters and used in asset IDs: `CC01`.
- `identityVersion` follows `MAJOR.MINOR.PATCH-draft` until approved. A permanent-anchor change increments `MAJOR`; a compatible refinement increments `MINOR`; a corrected drawing of the same design increments `PATCH`.
- `status`: `draft` → `concept-approved` (G1) → `identity-approved` (G2) → `production-ready` (G6) → `retired`.
- The character name is a field, not part of the ID. Renaming does not invalidate assets.

### 5.2 Canonical appearance

Record the silhouette, cup form, material, surface finish, coffee surface, handle, limbs, steam, shadow, palette and scale. Every entry is `TBD-APPROVAL` until G1. Use words and reference IDs, not a generated image alone. The reference sheet is the visual authority; this record is the human-readable authority.

### 5.3 Facial features

Define the eyes, pupils, catchlights, eyelids, brows, mouth and cheeks precisely enough to reconstruct them. Record:

- Eye shape family and the range of openness.
- Pupil and iris behaviour, including gaze limits.
- Eyelid shapes for blink, half-lid, squint and surprise.
- Brow mobility and asymmetry range.
- Mouth shapes for neutral, smile, open, "o", thinking and excitement.
- Cheek blush shape and maximum opacity.

The face is the identity. A change to eye count, eye placement ratio or mouth architecture is a permanent-anchor change.

### 5.4 Body proportions

Record ratios, not absolute pixels, so the character scales. At minimum:

- Overall height/width.
- Body-to-face ratio.
- Eye line and mouth line as fractions of height.
- Arm and leg lengths relative to body height.
- Hand and foot size relative to body.
- Rim diameter relative to body width.
- Anchor positions in design space.

The design-space values in the skeleton are illustrative. They are not approved measurements.

### 5.5 Hair and attire

For a coffee-cup mascot:

- `hair` is `not-applicable`. Any hair-like or hat-like element is an accessory and needs approval.
- Default attire is none. A costume is an optional outer layer (sleeve, scarf, festive wrap, saucer, seasonal prop).
- Costumes must not cover the face, change the silhouette beyond tolerance, or imply a different object metaphor.
- Accessory colours may use the episode palette; identity colours remain visible.

### 5.6 Cultural authenticity

- The character represents South Indian filter-coffee culture in a Tamil channel context. It should read as a warm, lived-in coffee vessel, not a generic coffee-shop icon.
- Record every cultural claim with a claim ID, a reference ID, a confidence level and a reviewer status (`confirmed`, `needs-review`, `rejected`).
- The Tamil cultural reviewer is a person, not the image generator.
- Any religious, festival or martial symbol is a separate approved decision with a reference. Do not decorate casually.
- No caste, occupation or gender stereotype is added unless the approved narration explicitly calls for it and a reviewer confirms the treatment.
- Tamil text is never generated inside the artwork. It is a Remotion layer, reviewed in an actual render with `lang="ta"`.

### 5.7 Personality

The record describes temperament, not dialogue. The mascot is silent. Personality is expressed through:

- Reaction timing (a beat of thought before a smile).
- Eye and brow behaviour.
- Posture and gesture restraint.
- Steam behaviour.
- What the character *does not* do (no constant bouncing, no sarcastic eye-roll, no mocking).

### 5.8 Approved expressions

Expressions are parameter presets, not images. Each record has:

```json
{
  "expressionId": "CC01-EXPR-HAPPY",
  "label": "Happy",
  "status": "proposed",
  "params": {
    "eyeOpen": 0.72,
    "eyeSquint": 0.55,
    "pupilScale": 1.0,
    "browLift": 0.35,
    "browTilt": 0.1,
    "mouthOpen": 0.35,
    "mouthWidth": 1.15,
    "mouthCurve": 0.8,
    "cheekBlush": 0.6
  },
  "transitionIn": 0.25,
  "hold": 0.6,
  "approvalId": null
}
```

Proposed MVP set: `warm`, `happy`, `curious`, `surprised`, `thinking`, `excited`. Future: `concerned`, `proud`, `sleepy`, `wink`, `determined`, `confused`. All are `proposed` until G3.

### 5.9 Approved poses and gestures

Each record has an ID, label, status, involved parts, key transforms, anchor notes and approval ID.

Proposed MVP:

| Pose/gesture ID | Label | Parts | Status |
| --- | --- | --- | --- |
| `CC01-POSE-REST` | Rest / neutral | Body, face, arms | Proposed |
| `CC01-POSE-WAVE` | Wave | Right arm, hand, body counter-tilt | Proposed |
| `CC01-POSE-POINT` | Point | Right or left arm, gaze | Proposed |
| `CC01-POSE-PRESENT` | Present / open palms | Both arms, body lean | Proposed |
| `CC01-POSE-THINK` | Thinking | One arm near rim, eyes up, tilt | Proposed |
| `CC01-POSE-BOUNCE` | Bounce | Body squash/stretch, steam lag | Proposed |

Future: walk/hop, sit, lean, shrug, clap, object interaction, multi-character staging.

### 5.10 Viewing angles

| Angle ID | Description | Intended use | Status |
| --- | --- | --- | --- |
| `CC01-VIEW-FRONT` | Frontal, eye level | Default | Not authored |
| `CC01-VIEW-3Q-L` | Three-quarter left | Reactions, dialogue | Not authored |
| `CC01-VIEW-3Q-R` | Three-quarter right | Mirror of 3Q-L only if authored separately | Not authored |
| `CC01-VIEW-PROFILE-L` | Left profile, handle visible if any | Walking past, silhouette | Not authored |
| `CC01-VIEW-PROFILE-R` | Right profile | Optional | Not authored |
| `CC01-VIEW-BACK` | Back | Deferred; no face | Not authored |

Never claim an angle exists because the rig can rotate a flat layer. A rotation is not a new view. Each view is authored artwork with its own approval, or it is marked `not-authored` and the scene uses an available angle.

### 5.11 Accessories and costume variants

```json
{
  "variantId": "CC01-COSTUME-FESTIVE-01",
  "kind": "costume",
  "label": "TBD-APPROVAL",
  "appliesToAngles": ["CC01-VIEW-FRONT"],
  "assetIds": ["CC01-COSTUME-FESTIVE-01"],
  "paletteOverride": {},
  "identityAnchorsPreserved": true,
  "episodeId": null,
  "approvalId": null,
  "notes": "Must not cover the face or change the silhouette beyond tolerance."
}
```

Rules: a variant is reusable if it is registered; a one-off episode styling can be passed as props without becoming a new asset. Every variant records whether it preserves the anchors and who approved it.

### 5.12 Visual style constraints

- Follow §3.
- Master artwork is neutral-lit. Episode lighting is applied by the scene.
- No baked background in runtime assets; transparency is required for character layers.
- No text, no logo, no watermark.
- No visible provider signature. If a provider mark is unavoidable, record it and obtain a written waiver.
- Keep shading readable at 540p; do not add detail that disappears or shimmers.

### 5.13 Canonical reference images

```json
{
  "referenceId": "REF-CC01-01-filter-coffee",
  "role": "cultural-material-reference",
  "path": "public/shared/mascot/characters/KWK-CH-001/v01/reference/REF-CC01-01-filter-coffee.jpg",
  "sha256": "<recorded>",
  "creator": "<recorded>",
  "source": "<recorded>",
  "license": "<recorded>",
  "rightsStatus": "unresolved",
  "approvedFor": ["study"],
  "approvedBy": null
}
```

Canonical references are tracked only after rights review. Unresolved references may guide a private study but may not ship. Record which element each reference guided (material, proportion, culture, colour).

### 5.14 Identity consistency requirements

A candidate passes only if all permanent anchors are present and within tolerance. The review uses:

1. A side-by-side with the approved reference at matched scale.
2. The ratio checks in §4 where measurable.
3. A blind "same character?" check across expressions and poses.
4. A check that episode costume/palette changes leave the face and silhouette recognizable.
5. A check that no expression accidentally reads as a different character.

Failures produce a reason code and a note. "Close enough" is not a pass.

### 5.15 Prohibited visual deviations

See the `prohibitedDeviations` array in §4. Additional prohibitions:

- Two or more mouths/eyes/faces.
- Floating or duplicated limbs.
- Merged geometry that reads as melted material.
- A second unrelated character baked into a solo asset.
- Generated Tamil or English lettering.
- Any element that implies the mascot speaks or has a voice.
- Romance, violence, horror or political symbolism without an approved episode context.
- Copying a specific real person's likeness or a copyrighted character design.

## 6. Provider-independent prompt specification

### 6.1 Canonical prompt object

```ts
export type CanonicalMascotPrompt = {
  characterId: string;
  identityVersion: string;
  purpose: "concept" | "reference-sheet" | "expression" | "pose" | "costume" | "texture";
  subject: string;              // e.g. anthropomorphic South Indian filter-coffee cup
  identityAnchors: string[];     // from the approved identity record
  material: string;
  palette: string[];
  face: string;
  limbs: string;
  steam: string;
  expression: string;
  pose: string;
  view: string;
  composition: string;
  lighting: string;
  background: "transparent" | "neutral" | "scene";
  style: string;                // KWK Cinematic Semi-Realism v1.0
  realism: string;              // 70/30 statement
  aspectRatio: "1:1" | "16:9" | "9:16" | "4:5";
  textPolicy: string;
  referenceRoles: { referenceId: string; role: string }[];
  avoid: string[];
  technicalNotes: string[];
};
```

### 6.2 Adapter contract

```ts
export type MascotPromptAdapter = {
  adapterId: string;            // "generic-text" | "gemini-text" | "chatgpt-text"
  templateVersion: number;
  render(prompt: CanonicalMascotPrompt): {
    prompt: string;
    negativePrompt?: string;
    notes?: string[];
  };
};
```

Adapters are pure text renderers. They do not call APIs, hold credentials or claim provider capabilities. Provider names are recorded only on a generation record after a real run. Neither Gemini nor ChatGPT is "supported" until a run is recorded.

### 6.3 Concept prompt template

```text
An original cute anthropomorphic South Indian filter-coffee cup character for a Tamil YouTube channel, designed as a silent animated co-host. [CUP FORM TBD-APPROVAL], [MATERIAL TBD-APPROVAL], [PALETTE TBD-APPROVAL], a warm expressive face with two large eyes, soft eyelids, gentle brows, a small flexible mouth and subtle cheek blush. [LIMB CONFIGURATION TBD-APPROVAL]. A thin curl of steam rises from the coffee surface. KWK Cinematic Semi-Realism v1.0: believable ceramic/brass material response, consistent soft studio lighting, contact shadow and cinematic composition, with 30% expressive stylization for cuteness and animation. Premium animated-film character design, distinctive silhouette, readable at thumbnail size, appealing to adults and children without looking like a children's cartoon. Neutral background, full body, front three-quarter view, generous margin around the character. No text, no letters, no Tamil script, no logo, no watermark, no signature.

Avoid: generic emoji face, flat clipart, simple geometric smiley, Western coffee mug, paper cup, tea cup, chibi human, robot joints, puppet, plastic toy gloss, photoreal human skin, extra eyes, extra limbs, melted geometry, busy background, text or symbols.
```

### 6.4 Reference-sheet prompt

```text
A professional character reference sheet for [CHARACTER NAME TBD], an original cute anthropomorphic South Indian filter-coffee cup mascot. Show the same character in front view, three-quarter left, and three-quarter right at matched scale, plus a face close-up and a small expression row (warm, happy, curious, surprised, thinking, excited). Neutral grey background, clean layout, no text labels. Consistent proportions, material, palette and face across every view. KWK Cinematic Semi-Realism v1.0, premium animated-film character design. No lettering, no watermark.
```

### 6.5 Negative constraints (master list)

```text
Text, letters, Tamil script, captions, logo, watermark, signature, provider mark, generic emoji, flat clipart, geometric smiley, Western coffee mug, paper cup, tea cup, chai glass, human child, photoreal human skin, robot, puppet, plastic toy, glossy chrome, extra eyes, extra limbs, missing limbs, melted geometry, duplicated face, inconsistent palette, inconsistent proportions, busy background, horror, romance, political symbol, unapproved religious symbol, caste marker, stereotypical "exotic India" decoration.
```

### 6.6 Provider adaptation notes

- **Generic text adapter:** one paragraph plus an `Avoid:` list. Works in any interface.
- **Gemini text adapter:** may structure the prompt as subject, style, composition, lighting and negative constraints. Record the exact rendered prompt and any interface settings.
- **ChatGPT text adapter:** may structure the prompt as a character brief with explicit constraints. Record the exact rendered prompt and any interface settings.
- Never claim an adapter improves a provider. Results are recorded per run in the provider benchmark style.

## 7. Validation checklists

### 7.1 Identity

- [ ] Object metaphor is unmistakably an anthropomorphic coffee cup.
- [ ] Silhouette matches the approved reference family within tolerance.
- [ ] Eye count, placement ratios and face structure match.
- [ ] Limb count and attachment points match.
- [ ] Material family and identity palette match.
- [ ] Signature steam behaviour is present.
- [ ] Expression reads as the intended preset, not a different character.
- [ ] Costume does not hide the face or change the silhouette beyond tolerance.

### 7.2 Cultural authenticity

- [ ] Reads as South Indian filter-coffee culture, not a generic Western coffee shop.
- [ ] Tumbler/davara/filter proportions are plausible when those objects appear.
- [ ] Tamil reviewer has confirmed dress, accessory, demeanour and setting where applicable.
- [ ] No misattributed religious symbol, script or practice.
- [ ] No casteist, sexist or dehumanizing caricature.
- [ ] No Tamil text baked into the image; any text is a Remotion layer.
- [ ] References have recorded provenance and rights status.

### 7.3 Anatomy and object logic

- [ ] Eyes are symmetric in structure, not necessarily in expression.
- [ ] Pupils sit within the eyes; catchlights are consistent.
- [ ] Eyelids and brows attach plausibly.
- [ ] Mouth is one structure with a readable shape.
- [ ] Arms/hands attach at shoulders and have the approved limb count.
- [ ] Legs/feet, if present, attach at hips and bear weight plausibly.
- [ ] No floating, duplicated or melted parts.
- [ ] Occlusion order is correct in the pose.
- [ ] Contact shadow matches the ground plane.

### 7.4 Transparency

- [ ] RGBA with a meaningful alpha channel (except opaque scene plates).
- [ ] No white or coloured halo on edges.
- [ ] No background remnants or checkerboard baked in.
- [ ] Alpha extrema and zero-alpha percentage recorded.
- [ ] Edges inspected at 200% on a dark and a light background.
- [ ] Premultiplication/straight-alpha handling does not darken edges.
- [ ] Shadow is a separate layer or intentionally baked and documented.

### 7.5 Image quality

- [ ] Resolution is adequate for the intended on-screen size.
- [ ] No visible compression blocks, banding or noise.
- [ ] Colour profile and bit depth are recorded.
- [ ] No text, logo, signature or provider watermark.
- [ ] Lighting direction is consistent.
- [ ] Highlights are not clipped into flat white; shadows retain detail.
- [ ] Style matches §3.

### 7.6 Visual diversity

- [ ] Expressions are visibly different, not one smile with minor changes.
- [ ] Poses differ in silhouette and intent.
- [ ] Views differ in perspective, not just mirroring.
- [ ] No near-duplicate assets in the same set.
- [ ] Repeats are intentional and recorded.
- [ ] The character still reads as one identity across the set.

### 7.7 Technical

- [ ] File signature and dimensions match the registry.
- [ ] SHA-256 matches the registry.
- [ ] Path follows the naming convention; no duplicate path or hash.
- [ ] Registry links (set → asset → review → generation) resolve.
- [ ] Approval names the exact hash and version.
- [ ] Rights status is not `unresolved` for an approved master asset.
- [ ] Tamil text, if any, renders from the font layer and is checked in a real render.

## 8. Approval record template

```json
{
  "approvalId": "APR-CC01-G1-01",
  "gate": "G1",
  "scope": "Canonical character concept",
  "characterId": "KWK-CH-001",
  "identityVersion": "0.1.0",
  "assetIds": ["CC01-CONCEPT-01"],
  "hashes": ["<sha256>"],
  "reviewer": "<name>",
  "reviewedAt": "2026-12-07",
  "checks": {
    "identity": "pass",
    "cultural": "pass",
    "anatomy": "pass",
    "transparency": "not-applicable",
    "imageQuality": "pass",
    "diversity": "not-applicable",
    "rights": "cleared"
  },
  "decision": "approved",
  "reasonCodes": [],
  "waivers": [],
  "notes": ""
}
```

Reason codes: `identity-drift`, `cultural-error`, `anatomy`, `transparency`, `quality`, `duplicate`, `rights`, `prompt-drift`, `style-mismatch`, `unapproved-appearance`.

## 9. Open decisions

The full list is in the [system design §11](KWK-10A-mascot-system-design.md#11-open-decisions-requiring-human-approval). Specification-specific decisions:

1. The final identity-version scheme (`1.0.0` semver versus `v01` integer).
2. The approved view set for MVP (front plus one three-quarter view is the minimum recommendation).
3. The palette tolerance (proposed ΔE2000 ≤ 5 for identity colours).
4. Whether the MVP includes legs/feet or only arms.
5. The exact expression parameter ranges and preset values.
6. Whether a saucer or davara companion is part of the identity or only a prop.
7. The costume programme's first approved variant.
8. The named Tamil cultural reviewer and the approval workflow owner.
9. Whether WebP derivatives are needed at all.
10. How the existing `v1–v3` prototype material is recorded if any of it informs the final design.

No decision in this list may be silently defaulted.
