# KWK-10B.1 · Canonical identity brief

**8 December 2026 · Creative brief for KWK-10B.2 · No appearance approved**

This brief prepares concept exploration for the KWK mascot. The approved direction is an original, cute, anthropomorphic coffee cup inspired by South Indian filter-coffee culture, serving as the silent animated co-host of Koffee with Kamala. The exact cup form, material, palette, face, limbs and name remain open.

It is provider-independent. Gemini, ChatGPT or a human artist may execute it manually. No API integration is implied.

Companion documents: [prototype audit](KWK-10B1-mascot-prototype-audit.md) · [concept evaluation rubric](KWK-10B1-concept-evaluation-rubric.md) · [KWK-10A character specification](KWK-10A-character-artwork-specification.md).

## 1. How to read this brief

| Tag | Meaning |
| --- | --- |
| **M** | Mandatory. A concept that violates it cannot pass G1. |
| **O** | Creative option. The developer chooses; nothing is defaulted silently. |
| **TBD** | Not approved. The value must be decided and recorded before canonization. |

A concept direction is a category for exploration, not an identity. Passing a score does not approve it. Only a signed G1 record does.

## 2. Character purpose (M)

The mascot is the silent animated co-host of Koffee with Kamala. It may:

- React naturally to narration.
- Introduce interesting questions.
- Highlight important information.
- Express curiosity, excitement, surprise and contemplation.
- Provide occasional light-hearted humour.
- Support scene transitions and channel branding.

It must remain optional and context-sensitive. It is not a narrator, does not speak, has no voice, and never replaces Mother's narration. It does not appear in every scene.

## 3. Personality (M, with O nuances)

| Trait | Expression |
| --- | --- |
| Warm | Greets the viewer, softens a heavy topic, never rushes. |
| Curious | Tilts toward a question, looks at the subject, raises a brow. |
| Playful | Small bounce, wave, knowing squint; short and infrequent. |
| Intelligent | Listens, thinks before reacting, holds a thoughtful expression. |
| Attentive | Reacts to the narration's emotion, not to every word. |
| Encouraging | Open palms, nod, warm smile at a conclusion. |

Boundaries: no sarcasm at the subject's expense, no mockery of culture or viewers, no manic energy, no romantic or flirtatious behaviour, no horror, no political signalling. Humour is gentle and self-aware.

## 4. Cultural inspiration (M)

The character draws on **South Indian filter coffee** in a Tamil household context:

- The filter apparatus: upper perforated chamber, lower collector.
- The brass tumbler (narrow, tall) and davara (wider bowl) used for serving.
- Dark decoction, hot milk, froth, crema and steam.
- Hospitality: coffee offered to guests, family conversation, morning and evening rituals.

Cautions:

- Do not copy a specific brand's decoration or pattern.
- Do not reduce Tamil culture to a generic "exotic India" motif.
- No religious symbol, festival marker or caste/occupation signifier unless the approved narration asks for it and a Tamil reviewer confirms the treatment.
- Proportions and materials should be plausible; when in doubt, prefer a cleared reference over invention.
- Tamil text is never generated inside the image. It is a Remotion layer with `lang="ta"`.

## 5. Visual style (M)

**KWK Cinematic Semi-Realism v1.0**, approximately 70% realism and 30% stylization:

- Realism: material response, light direction, contact shadow, coherent perspective, texture at scale.
- Stylization: simplified appealing silhouette, large expressive eyes, softened geometry, graphic steam, squash-and-stretch.
- Cinematic: key/rim/ambient lighting, palette grade, composition, restraint.

Target: premium animated-film character design. Not photoreal, not emoji, not clipart, not a plastic toy, not a puppet, not a children's cartoon. The full definition is in the [KWK-10A character specification §3](KWK-10A-character-artwork-specification.md#3-kwk-cinematic-semi-realism-v10-proposed).

## 6. Silhouette (M)

- Clearly a coffee cup at first glance, even as a small thumbnail.
- Compact and rounded, with a distinct rim, coffee surface and a readable body mass.
- Distinct from a Western mug, a paper cup, a tea cup and a chai glass.
- The face occupies a generous front area; limbs extend without changing the core silhouette.
- No permanent prop, hat or accessory that obstructs the face, rim or arms.
- One strong shape idea, not a pile of details. The silhouette should be recognizable in solid black.

## 7. Proportions (M constraints, O values)

The final values are `TBD`. These are brief constraints and recommended ranges, not approved measurements:

- The body is compact; the face is large relative to the body.
- Eye diameter is large enough to carry expression; the two eyes plus their spacing occupy a substantial share of the face width.
- Eye line sits in the upper-middle of the face area, with room for brows above and mouth/cheeks below.
- Arms attach around mid-body and are long enough to reach above the rim for a wave or point.
- If legs exist, they are short and support a grounded bounce; they do not dominate the height.
- Primary silhouette aspect ratio is roughly compact (near-square to slightly tall), not a thin stick or a wide bowl alone.
- Keep internal margin for squash/stretch and steam inside the design canvas.
- Steam must clear the eyes.

Recommended design space remains `0 0 400 400` with a ground anchor near `(200, 360)` from the KWK-10A specification; the actual values are unapproved.

## 8. Facial features (M)

The face is the identity and must be independently animatable:

- **Eyes:** two, large, with a visible sclera/iris/pupil structure or an approved stylized equivalent. Pupils move within limits.
- **Eyelids:** upper and lower, supporting blink, half-lid, squint and surprise.
- **Brows:** two, mobile, independently offset and rotated.
- **Mouth:** one flexible shape supporting neutral, smile, open, "o", thinking and excitement.
- **Cheeks:** soft blush or highlight shapes, opacity-controlled.
- Optional: small freckles, coffee-crema detail or a highlight pattern, if approved.

The face must remain legible at 540p. It must not be an emoji smiley pasted on a cup. Features need enough separation for independent motion and enough overlap tolerance that they never tear or float.

## 9. Material options (O)

| Direction | Material read | Strengths | Risks |
| --- | --- | --- | --- |
| A | Rounded premium ceramic | Easiest cute face plane; soft glaze highlights; warm and clean; flexible palette; excellent for gradients | Least specifically South Indian; can drift into a generic mug; a handle may complicate silhouette/occlusion |
| B | Traditional brass filter-coffee tumbler | Strongest cultural read; distinctive warm metal; matches the channel's coffee motif | Brass shading is complex; a tall narrow vessel reduces face space; patina can look old or cold; reflections animate expensively |
| C | Ceramic body with brass rim/base/handle or davara collar | Combines a cute ceramic face with a cultural material cue; rich but controllable contrast; episode tinting can live on the ceramic | Two materials increase layer/shading complexity; risk of "Western mug with a brass band"; needs disciplined design |
| D | Warm terracotta / handcrafted cup | Homely, tactile, warm; plausible South Indian clay vessel; child-friendly | Reads rustic or earthy rather than premium; texture noise; muted palette; may read as a tea/chai cup |

No material is approved. The brief requires a premium result in whichever direction is chosen.

## 10. Palette options (O)

Candidate identity families, none approved:

- **Filter-coffee warm:** deep coffee brown, cream froth, warm off-white ceramic, brass gold.
- **Brass and ivory:** aged brass, pale ivory, soft umber shadow.
- **Terracotta and cream:** warm clay, milky coffee, muted green accent.
- **Cinematic contrast:** warm cup against a cool teal/plum environment, with a single bright accent.

Rules:

- Identity colours stay visible under every episode costume.
- Episode accent colours may tint lighting, costume, props or background, not the face structure.
- Avoid a palette that collapses into the background of the `cinematic` theme (`#231B19` background, `#FAECD6` foreground, `#D9AA6D` accent) or the `parchment` theme.
- Validate in a real scene, not only on a neutral sheet.

## 11. Limb requirements (M)

- Two arms, attached at defined shoulder anchors, independently rotatable.
- Hands with at least four approved shapes: rest, wave, point, open/present. A holding shape is optional.
- Optional short legs and feet with hip anchors and ground contact.
- Limbs must be separable from the body and from each other for layering.
- No permanent prop in the hand.
- Limbs must be able to reach above the rim for a wave and forward for a point without tearing the body.
- The face must remain visible during every limb pose.

## 12. Steam characteristics (M, O style)

- Visible from the rim, typically two or three strands.
- Procedural, seeded, frame-driven; continuous but low-intensity by default.
- A recognizable signature behaviour (curl, rhythm or shape) that survives across expressions.
- Intensity responds to emotion: calm idle, excited burst, thinking wisp, surprised pop.
- Never covers the eyes or mouth. Never forms text or a false Tamil glyph.
- Contextual shapes (question mark, heart, light bulb) are future work, not MVP.

## 13. Animation constraints (M)

- Front-facing or near-frontal primary design. Three-quarter support only where authored.
- Minimal self-occlusion: arms in front of the body, face unobstructed, steam clear.
- Shared design space and anchor set across every part.
- Explicit layer order and transform hierarchy.
- Parametric expressions, not a new image per expression.
- Gesture tracks built from key poses with anticipation, overlap and follow-through.
- Squash and stretch around the ground anchor.
- Deterministic: frame and FPS only; no wall-clock timer, CSS animation or unseeded random.
- No 3D reconstruction requirement. A premium 2.5D look is the target.
- Runtime performance budget: avoid dozens of blurred filters per frame; measure in KWK-10D.

## 14. Prohibited visual characteristics (M)

- Generic Western coffee mug, paper cup, tea cup or chai glass as the primary read.
- Emoji face, flat clipart, simple geometric smiley, sticker outline.
- Photoreal human skin, a human child's body or a human face replacing the cup.
- Puppet joints, robot hinges, mechanical seams or a plastic-toy gloss.
- Extra eyes, mouths, limbs or a duplicated face.
- Melted or merged geometry.
- Baked text, Tamil script, captions, logo, signature or provider watermark.
- Unapproved religious symbol, caste marker or stereotypical "exotic India" decoration.
- Busy background in a runtime character asset.
- Horror, romance, violence or political symbolism.
- A direct copy of a real person's likeness or an existing copyrighted character.
- Constant bouncing, blinking or jittering.
- Excessive texture noise that fights the face or slows animation.

## 15. Identity consistency rules (M)

Permanent anchors:

1. Object metaphor: anthropomorphic coffee cup.
2. Silhouette family.
3. Face structure and eye count/placement.
4. Limb count and attachment topology.
5. Material family.
6. Identity palette family.
7. Steam signature.
8. Personality.

Tolerance rules are in the [KWK-10A character specification §4](KWK-10A-character-artwork-specification.md#4-identity-record-skeleton): ±5% on recorded ratios, ΔE2000 ≤ 5 for identity colours, and human review for everything not measurable. Costume changes must not hide the face or change the silhouette beyond tolerance. A permanent-anchor change creates a new identity version.

## 16. Four proposed exploration directions

These are **categories**, not approved identities. The same face/proportion rules apply to all four so the comparison is fair.

### Direction A · Rounded premium ceramic coffee cup

- **Form:** a soft, rounded ceramic cup with a thick rim, warm glaze and a visible coffee surface. Handle optional.
- **Cuteness:** high. A ceramic face plane is easy to read; glaze highlights give a premium finish.
- **Cultural read:** moderate on its own. Needs filter-coffee context (davara, filter apparatus, froth, brass tray) to say South India rather than generic café.
- **Animation:** excellent. Simple body, generous face area, easy limbs, low occlusion.
- **Risks:** generic mug drift; handle occlusion; less culturally specific.
- **Best use of the direction:** a clean baseline that tests whether the face and personality carry the character.

### Direction B · Traditional South Indian brass filter-coffee tumbler

- **Form:** a tall brass tumbler with a rolled rim, warm patina and a coffee surface; a davara may appear as a companion.
- **Cuteness:** medium to high, but harder. The tall narrow form leaves less face room and metal can read cold.
- **Cultural read:** highest. Immediately connected to filter-coffee service.
- **Animation:** good body, but reflections and patina add shading cost; face proportions need care.
- **Risks:** old-fashioned or object-like rather than adorable; complex specular response; reduced child appeal.
- **Best use of the direction:** a cultural and material reference even if not chosen as the final identity.

### Direction C · Rounded ceramic and brass heritage hybrid

- **Form:** ceramic body with a brass rim, base or davara-like collar; optional brass handle; coffee surface at the top.
- **Cuteness:** high. Ceramic carries the face; brass carries the cultural cue.
- **Cultural read:** high if guided by real tumbler/davara proportions and filter-coffee context.
- **Animation:** very good if brass is a rim/base layer rather than a fully reflective body. Face stays on ceramic.
- **Risks:** two materials mean more layers and shading; could become "mug with a brass band" if the design is lazy.
- **Best use of the direction:** the most promising balance of charm, culture and premium material contrast.

### Direction D · Warm terracotta or handcrafted coffee cup

- **Form:** a clay cup with a matte, handcrafted surface, warm earth colour and a milky coffee surface.
- **Cuteness:** high in a homely way; strong warmth and child appeal.
- **Cultural read:** moderate to high. Clay vessels are part of South Indian life, but filter coffee is classically brass/steel.
- **Animation:** good shape, but texture noise and muted colour reduce highlight-driven expression.
- **Risks:** rustic rather than premium; may read as a chai cup or flower pot; texture can shimmer.
- **Best use of the direction:** a texture and warmth reference, or a distinct festival variant if the identity permits costumes.

### Comparison and recommended priority

| Direction | Cuteness | Cultural read | Premium potential | Animation ease | Overall exploration priority |
| --- | ---: | ---: | ---: | ---: | --- |
| A Ceramic | 5 | 3 | 5 | 5 | Second |
| B Brass tumbler | 3 | 5 | 4 | 3 | Material reference |
| C Ceramic + brass hybrid | 5 | 4 | 5 | 4 | First |
| D Terracotta | 4 | 4 | 3 | 4 | Texture reference |

**Recommendation:** explore **C** first, with **A** as the clean control, **B** for material/cultural reference and **D** for texture/warmth reference. This is a recommendation, not an approval. G1 may choose any direction, a blend, or a new idea.

## 17. Mandatory versus creative options

| Category | Mandatory (M) | Creative option (O) |
| --- | --- | --- |
| Concept | Anthropomorphic coffee cup inspired by South Indian filter coffee | Exact form, handle, companion davara |
| Face | Two eyes, eyelids, brows, mouth, cheeks, independently animatable | Shape, size, spacing, iris style, blush |
| Limbs | Two independent arms and hands | Legs/feet, hand shapes, limb length |
| Material | Premium Semi-Realism, not plastic/emoji | Ceramic, brass, hybrid, terracotta |
| Palette | Identity family survives episode accents | Exact colours |
| Steam | Visible, procedural, signature, non-occluding | Curl style, intensity mapping |
| Views | Front/near-frontal primary | 3/4 views, profile, back |
| Animation | Deterministic Remotion, parametric expression, blink, look, wave, point, tilt, bounce | Additional gestures, walk cycle later |
| Audience | Adults and family, not a children's channel | Exact tone balance |
| Culture | Respectful Tamil filter-coffee context, human reviewer | Specific references and costume programme |
| Name | None | Any approved name |

## 18. Open creative decisions

1. Character name.
2. Final cup form and whether a handle exists.
3. Final material direction (A/B/C/D or a blend).
4. Identity palette and episode-accent policy.
5. Face design, eye style, mouth anatomy and blush.
6. Limb configuration (arms only vs arms and legs).
7. Overall proportions and silhouette aspect.
8. Steam signature.
9. Companion davara/saucer/filter: identity or prop.
10. Costume and accessory programme.
11. Humour boundaries and audience balance.
12. Whether the legacy prototypes inform the concept.
13. Identity version scheme and registry location.
14. Resolution and texture budget.
15. Named reviewers and approval owner.

## 19. Generation brief for KWK-10B.2

This section is provider-independent. It is written for manual use in Gemini, ChatGPT or another image interface. No generation is performed by the repository.

### 19.1 Concept board layout

One board per direction (A–D), or one board with four labelled rows if the interface handles a long prompt well:

1. **Hero:** three-quarter view, full body, largest image.
2. **Front neutral:** straight-on, face readable.
3. **Expression row:** warm, happy, curious, surprised, thinking, excited.
4. **Material/colour swatch:** three to five chips with the cup rendered beside them.
5. **Silhouette thumbnail:** solid dark shape at small size.
6. **Optional side view:** only if the cup form supports it.

No text labels inside the generated image. The review contact sheet adds labels outside the artwork.

### 19.2 Camera, scale and background

- Camera at the character's eye level, near-frontal with a slight three-quarter turn for the hero.
- Full body with margin above the steam and around the arms.
- Character occupies roughly 60–70% of the frame height.
- Neutral mid-grey or warm-grey background; no environment, no checkerboard, no props unless a direction specifically calls for a davara.
- Consistent scale across the expression row.

### 19.3 Lighting consistency

- One soft key light from the upper left, gentle rim from the right, a soft contact shadow.
- The same light direction on every panel.
- No harsh flash, no coloured gels, no dramatic scene lighting on the concept board. Scene lighting is tested later.

### 19.4 Output quality

- High resolution, sharp edges, clean gradients, no compression artifacts.
- Square 1:1 for the concept board; 16:9 only for a separate cinematic context test.
- RGBA/transparent output is desirable but not assumed from any provider. If the interface only makes an opaque background, plan a manual cutout and record it.
- No text, labels, logo, signature or watermark.

### 19.5 Reference image usage

- Attach cleared South Indian filter-coffee references for material, proportion and serving context.
- Do not copy a specific person's face or a copyrighted character.
- Do not feed previous generated plates back as references.
- Record which reference informed which element.
- If rights are unresolved, use the reference for private study only and say so.

### 19.6 Canonical concept prompt template

```text
An original cute anthropomorphic South Indian filter-coffee cup character for a Tamil YouTube channel, designed as a silent animated co-host. [DIRECTION: rounded ceramic / brass tumbler / ceramic-and-brass hybrid / terracotta]. [CUP FORM TBD]. [MATERIAL TBD]. [PALETTE TBD]. A warm expressive face with two large eyes, soft eyelids, gentle eyebrows, a small flexible mouth and subtle cheek blush. [LIMB CONFIGURATION TBD]. A thin curl of steam rises from the coffee surface. KWK Cinematic Semi-Realism v1.0: believable material response, consistent soft studio lighting, contact shadow and cinematic composition, with expressive stylization for cuteness and animation. Premium animated-film character design, distinctive silhouette, readable at thumbnail size, appealing to adults and children without looking like a children's cartoon. Neutral background, full body, front three-quarter view, generous margin. No text, no letters, no Tamil script, no logo, no watermark, no signature.

Avoid: generic emoji face, flat clipart, geometric smiley, Western coffee mug, paper cup, tea cup, chai glass, human child, photoreal human skin, robot, puppet, plastic toy, glossy chrome, extra eyes, extra limbs, missing limbs, melted geometry, duplicated face, inconsistent palette, busy background, horror, romance, political symbol, unapproved religious symbol, caste marker, stereotypical exotic decoration.
```

### 19.7 Required provenance metadata

For every generated candidate:

```json
{
  "candidateId": "CC01-CONCEPT-A-01",
  "direction": "A",
  "promptId": "CC01-CONCEPT-A-v01",
  "canonicalPromptSha256": "<hash of the exact prompt text>",
  "adapterId": "generic-text",
  "provider": "<recorded>",
  "model": "<recorded>",
  "toolVersion": "<recorded>",
  "generatedAt": "2026-12-08",
  "interface": "<recorded>",
  "settings": {},
  "seed": null,
  "referenceIds": ["REF-CC01-01-filter-coffee"],
  "outputFile": "renders/kwk10b2/concepts/A/CC01-CONCEPT-A-01.png",
  "outputSha256": "<recorded>",
  "width": null,
  "height": null,
  "outcome": "candidate",
  "reviewer": null,
  "notes": ""
}
```

No credentials, account IDs or billing data. Candidates live under the ignored `renders/` workspace until a human approves tracking a reference.

### 19.8 Provider adaptation notes

- **Generic adapter:** the template above plus the avoid list.
- **Gemini:** may accept a structured brief; record the exact prompt and settings actually used.
- **ChatGPT:** may accept a conversational brief; record the exact prompt and settings actually used.
- Neither provider is "supported" for this task until a real run is recorded. The same brief is given to every provider for a fair comparison.

## 20. Handoff

KWK-10B.2 may start when:

- The developer has reviewed this brief and the [rubric](KWK-10B1-concept-evaluation-rubric.md).
- At least one cleared filter-coffee reference is available, or the developer accepts study-only references with recorded rights status.
- The four direction boards can be generated manually and stored under `renders/kwk10b2/`.
- The developer is available for G1.

Until then, no concept is canonical, no asset enters `public/`, and no mascot code is written.
