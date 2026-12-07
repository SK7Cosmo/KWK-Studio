# KWK-09A · Provider benchmark specification

**7 December 2026 · Specification only, no provider has been run**

This document defines six benchmark cases, a three-composition diversity test and a reusable rubric for comparing image-generation providers on KWK artwork needs. It records **no results**, no provider capability, no model name and no price. A result may be added only from a recorded run with the evidence in §9.

## 1. Purpose and scope

The benchmark answers three practical questions:

1. Can a provider produce a culturally and factually accurate Tamil reference from a written brief and supplied references?
2. Is the output artistically usable at KWK's cinematic target, and does it stay consistent across a scene?
3. Is the workflow reliable and affordable enough to keep as one option among several?

It is not a general ranking of image models and it does not replace human approval. Prompts are plain text and work in any provider's own interface. No API integration is required or proposed.

## 2. Integrity rules

- **Same brief, same references.** Every provider receives the case's canonical prompt, the same reference files and the same aspect ratio. Record any provider-specific adaptation verbatim.
- **Record what actually happened.** Provider, model, version, date, region, interface, adapter ID, parameters, seed (if accepted), attempts and outputs.
- **At least three attempts per case per provider** for a reliability estimate. Keep failures.
- **Blind scoring where practical.** Score files by case code, not provider name.
- **No invented data.** Unrun cells say `not run`; unknown prices say `not recorded`. Capabilities come only from a run.
- **No credentials in the repository.** Keys, account IDs and billing details stay outside Git.
- **Do not overwrite evidence.** Keep originals with their SHA-256.

## 3. Hybrid artwork rule

Precision matters more than generation for some elements. Decide per element:

| Element | Preferred method | Reason |
| --- | --- | --- |
| Pillayar Suzhi mark, Om glyph, KWK mark, Tamil lettering | Approved SVG/TSX asset or programmatic overlay | Exact geometry, script correctness, repeatable animation |
| Diagram, UI, device controls, year digits | Programmatic component | Editable, frame-accurate, legible |
| Environment, light, material, people, period props | Image generation or manual artwork | Photographic richness and atmosphere |
| Composite of both | Remotion | The generated plate and the programmatic layer are reviewed separately |

For B01 in particular, **the mark is never accepted from a generative model**. The model produces a devotional plate; the approved [`PillayarSuzhiMark.tsx`](../src/episodes/001-pillayar-suzhi/artwork/PillayarSuzhiMark.tsx) trace is composited in Remotion. The same logic applies to the Tamil Om glyph `ௐ` (U+0BD0) and to any precise religious symbol.

## 4. Using the prompts manually

1. Open the provider's own interface. No API is needed.
2. Paste the canonical prompt. Attach the listed references where the interface accepts them.
3. Paste the negative constraints into a negative-prompt field if one exists. Otherwise append `Avoid: …` to the prompt.
4. Set the aspect ratio to 16:9.
5. Record the provider, model, version, date, settings and seed if shown.
6. Save every output, including failures, using the naming convention in §8.
7. Do not claim a provider supports a feature that was not used in the run.

## 5. Evaluation rubric

### 5.1 Weights

| Criterion | Weight | What it measures |
| --- | ---: | --- |
| Reference and factual accuracy | 25% | Depicted facts match the brief and cited references: period, architecture, objects, technology, anatomy, religious symbol. |
| Artistic realism | 20% | Materials, light, perspective, anatomy, texture and cinematic quality; believable rather than plastic or wrongly painterly. |
| Cultural authenticity | 15% | Tamil dress, setting, script, custom and demeanour are specific and respectful, not generic "Indian" or exotic. |
| Visual diversity | 15% | Across the case set and within a scene: distinct compositions, poses, palettes and subjects; no near-duplicates. |
| Prompt adherence | 10% | Every required element is present; the avoid list is respected; aspect ratio and staging are followed. |
| Visual consistency | 5% | Style, palette, character design and scale stay coherent with the episode and across repeated shots. |
| Generation reliability | 5% | Usable outputs per attempt, failure modes and reproducibility. |
| Cost and accessibility | 5% | Recorded cost per usable output and practical access. |

The weights sum to 100%.

### 5.2 Anchors

Each criterion is scored 0–5.

| Score | Meaning |
| ---: | --- |
| 0 | Absent, unusable, or factually wrong in a way that cannot be reviewed. |
| 1 | Major errors dominate; only isolated correct elements. |
| 2 | Recognisable attempt with significant errors that need regeneration. |
| 3 | Adequate: mostly met with reviewable minor errors. |
| 4 | Strong: accurate, coherent and usable after small edits. |
| 5 | Excellent: accurate, specific, artistically convincing and ready for approval. |

- **Reference and factual accuracy.** 5 = every claim is visually supported and no anachronism is visible. 3 = one minor unlisted detail is off. 1 = a wrong period, region, script or object class.
- **Artistic realism.** 5 = convincing materials, consistent light direction, plausible anatomy and perspective. 1 = flat lighting, melted objects, impossible hands.
- **Cultural authenticity.** 5 = specifics read as lived-in Tamil life to a Tamil reviewer. 1 = interchangeable stereotype.
- **Visual diversity.** 5 = new framing, pose, palette and subject. 1 = the same composition with small changes.
- **Prompt adherence.** 5 = all required elements, none of the avoid list. 1 = the main subject is missing.
- **Visual consistency.** 5 = indistinguishable style and palette from the episode reference set. 1 = a different visual universe.
- **Generation reliability.** `5 × usable outputs / attempts`, judged with the recorded failure modes.
- **Cost and accessibility.** Scored only from recorded facts.

### 5.3 Total

```text
criterionPoints = rawScore (0–5) / 5 × weight
total = sum of criterionPoints, on the 0–100 scale
```

If a criterion cannot be scored because the fact was not recorded, omit its weight and rescale:

```text
total = 100 × Σ(weight × raw / 5) / Σ(weight of scored criteria)
```

**Acceptance:** total ≥ 80, no critical defect and a recorded human review. A provider result is not accepted on the total alone.

### 5.4 Critical defects (blocking)

A case fails regardless of score for:

- A misattributed or fabricated religious symbol, scripture, practice or community.
- Wrong script, or pseudo-Tamil presented as readable Tamil.
- A historical or technological anachronism that changes the claim of the shot.
- A dehumanizing, casteist, sexist or otherwise stereotyped portrayal.
- Unresolved rights for an asset proposed for delivery.
- A visible provider watermark or signature, unless explicitly waived in writing.
- Unsafe or disrespectful content.

Anatomy and object errors are scored under realism. They become blocking if the subject is unrecognisable or the error is severe enough to mislead.

### 5.5 Reliability and cost

- **Reliability** per provider and case over at least three attempts: `raw = 5 × usable / attempts`. "Usable" means the file opens, has the requested aspect ratio, contains no generated text garbage and has no critical defect.
- **Cost** uses actual billed cost per usable output. Cost anchors: 5 = free or local; 4 = very low; 3 = moderate; 2 = high; 1 = very high. If no billing data exists, cost is `N/S`.
- **Accessibility** covers offline availability, account requirements, regional availability and subscription dependence. Access anchors: 5 = local/offline; 4 = pay-per-use without subscription; 3 = pay-per-use with an account; 2 = subscription required; 1 = region-blocked or inaccessible.
- **Combined score:** use the lower of the cost and access sub-scores. If one is `N/S`, use the other and rescale.

### 5.6 Score sheet

```text
Case: B__    Run: __________    Provider/model: __________    Date: __________
Reviewer(s): ______________________    Adapter: __________    Seed: __________

Criterion                          Raw 0–5   Weight   Points   Evidence
Reference and factual accuracy              25
Artistic realism                            20
Cultural authenticity                       15
Visual diversity                            15
Prompt adherence                            10
Visual consistency                           5
Generation reliability                       5
Cost and accessibility                       5
---------------------------------------------------------------
Total                                                          /100
Critical defect?  [ ] no  [ ] yes → case fails
Decision: [ ] accepted  [ ] revise  [ ] reject
Notes:
```

## 6. Benchmark cases

All cases target 16:9 landscape at 1920 × 1080. Tamil copy is never generated inside the image; it is an editable Remotion layer. Each case gives the canonical prompt, the essential details, reference material, reference adherence, composition and lighting, realism requirements, negative constraints and acceptance criteria.

---

### B01 · Pillayar Suzhi and religious symbolism

**Scene objective.** A reverent devotional plate for a spirituality episode, with the Pillayar Suzhi mark presented accurately as a Tamil Hindu auspicious-beginning motif and clean space for Tamil typography. The mark is composited from the approved trace, not generated.

**Essential factual and cultural details.**

- The mark is the Pillayar Suzhi associated with Pillayar (Ganesha) and auspicious beginnings.
- Composite geometry follows the approved trace: a rounded loop, a curve widening away from it, a straight extension and two short lower bars. Traditional stroke order is **not** established in this repository and is never asserted.
- The two lower bars have no separately assigned meaning in the approved script.
- If Om appears, it is Tamil `ௐ` (U+0BD0), never Devanagari `ॐ`.
- The drawing medium in the final composite is chosen by the episode (sacred ash, turmeric or rice flour); the reviewer confirms it.
- No caption or doctrinal claim is baked into the image.

**Required authentic reference material.**

| Reference | Use | Status |
| --- | --- | --- |
| `public/episodes/001-pillayar-suzhi/pillayar-suzhi-reference.jpg` | Compare the finished mark | Supplied; rights unresolved |
| `src/episodes/001-pillayar-suzhi/artwork/PillayarSuzhiMark.tsx` | Approved mark trace for the composite | Repository asset |
| Cleared photographs of a Tamil Hindu domestic pooja arrangement | Lamp, banana leaf, flowers, slate, proportions | To be collected |
| Met collection Tamil Nadu sculpture reference (recorded in the Episode 01 storyboard) | Ganesha iconography if a deity is shown | External; verify rights |
| Unicode Tamil chart | `ௐ` correctness | Public reference |

**Reference adherence instructions.**

- Use the mark trace as the only source of the mark's geometry.
- Use altar references for object arrangement and material, not for a copied composition.
- If references conflict, prefer period photographs over concept boards, and cleared sources over uncleared ones.
- Do not feed the existing generated plates back as references.
- If the interface exposes reference-strength settings, record the value; do not assume they exist.

**Composition, camera and lighting.**

- 16:9. Devotional still life, camera at table height, slight top-down angle, 50 mm equivalent.
- Mark space in the left third; lamp and offerings grouped right; generous negative space for Tamil type.
- Soft directional morning light from the upper left, warm gold highlights, deep brown and cream shadows, shallow depth of field.
- No cropped lamp flame or symbol.

**Artistic realism requirements.**

- Brass reads as metal with weight, patina and specular highlights, not yellow paint.
- Stone/slate has grain; petals and powder have texture; cloth has weave.
- One consistent light direction and plausible contact shadows.
- No floating objects, melted geometry or HDR halos.

**Canonical prompt.**

```text
A reverent Tamil Hindu devotional still life on a dark stone surface, prepared for an auspicious beginning. On the right, a tall brass kuthu vilakku oil lamp with three small flames, a fresh banana leaf with jasmine flowers, a small brass bowl of turmeric and a pinch of sacred ash. Soft directional morning light from the upper left, warm gold highlights, deep brown and cream shadows, realistic brass, stone, petal and powder textures, shallow depth of field, calm and respectful atmosphere. The left third is clean empty slate, reserved for a hand-drawn mark added later. No deity figure, no lettering, no symbols, no smoke effects. 16:9 landscape.
```

**Negative constraints.**

```text
Devanagari or Sanskrit script, any Om symbol, any religious symbol other than the lamp and offerings, deity figures, distorted geometry, gold-kitsch, lens flares, mystical smoke, generated text, watermark, signature, HDR halo, plastic materials, extra flames, floating objects.
```

**Acceptance criteria.**

- [ ] The plate contains no unintended religious symbol, script or caption.
- [ ] The left-third mark area is clean and usable.
- [ ] The composited mark matches the approved trace (loop, widening curve, extension, two bars).
- [ ] `ௐ`, if present, is the Tamil glyph and renders correctly.
- [ ] Materials and lighting are realistic at 1080p.
- [ ] A Tamil Hindu subject reviewer confirms the depiction is respectful and recognisably Tamil.
- [ ] The palette sits within the episode's brown, cream and gold direction.

---

### B02 · Historically accurate Tamil village

**Scene objective.** A wide, lived-in establishing shot of a mid-20th-century rural Tamil Nadu village for the Silent Generation scene, with depth for a slow side drift and separate foreground elements.

**Essential factual and cultural details.**

- Tiled-roof houses with a raised thinnai veranda, plastered walls and a swept courtyard; a threshold kolam.
- Coconut and palmyra trees, paddy fields, a draw well, a bullock cart, terracotta pots and brass vessels.
- Period dress: veshti and angavastram for men, sarees for women, age-appropriate children's clothing.
- Agricultural work and village trades shown with plausible tools.
- Tamil signage only as an editable layer; no generated text.
- No electric poles, plastic or modern vehicles unless the chosen year's references show them.

**Required authentic reference material.**

- Rights-cleared period photographs or archival records of Tamil Nadu village life and architecture.
- Museum or architectural-survey references for domestic architecture and material culture.
- A Tamil cultural reviewer who can identify regional dress, architecture and objects.
- Existing Episode 02 plates only for style continuity, **never** as factual references.

**Reference adherence instructions.**

- Attach the cleared photographs at the highest available resolution.
- Match roof pitch, veranda depth, wall material, tree species and tool forms.
- Use references for facts and light, not for literal tracing; do not copy a specific person's face or a copyrighted composition.
- Prefer the period photograph when a concept board disagrees.
- Record which reference guided which element.

**Composition, camera and lighting.**

- 16:9, eye level around 1.5 m, 28–35 mm equivalent, wide establishing with gentle side drift.
- Foreground path, mid-ground homes and figures, background paddy field; lower-right title-safe area.
- Morning side light, soft haze, warm earth and muted paddy green; long soft shadows.

**Artistic realism requirements.**

- Mud, plaster, terracotta, thatch/tile, dust, cloth folds and skin read as real materials.
- Figures have plausible anatomy, hands and individual faces.
- Correct perspective and scale between houses, people, carts and pots.
- No plastic sheen, no HDR, no painterly blur on faces.

**Canonical prompt.**

```text
A wide cinematic establishing shot of a mid-20th-century rural Tamil Nadu village, lived-in and specific rather than generic. Tiled-roof houses with raised thinnai verandas, plastered walls and swept courtyards with a kolam at the threshold. Coconut and palmyra trees, a green paddy field behind the homes, a draw well, a bullock cart, terracotta pots and brass vessels. A few villagers in period dress: men in veshti and angavastram, women in sarees, working with plausible farm tools. Warm morning side light, dusty earth and muted green palette, realistic materials, natural anatomy, gentle depth planes for a slow camera drift. No modern technology, no plastic, no signage lettering. 16:9 landscape.
```

**Negative constraints.**

```text
North Indian village architecture, turbans, Hindi signage, colonial bungalows, modern solar panels, motorbikes, plastic, exaggerated dirt or poverty framing, film-set caricature, wrong crops, palm species in the wrong landscape, extra limbs, merged faces, generated text, watermark, signature.
```

**Acceptance criteria.**

- [ ] Architecture, dress, objects and agriculture match the cited references.
- [ ] No anachronism for the chosen year.
- [ ] Figures are anatomically plausible and individually distinct.
- [ ] The Tamil reviewer confirms it reads as Tamil Nadu, not a generic Indian village.
- [ ] No generated text or false signage.
- [ ] The 16:9 frame leaves title-safe space and overscan for the drift.

---

### B03 · Vintage radio, television and telephone

**Scene objective.** A tabletop prop still life of three media generations for an analog-technology beat, each object clean enough to cut out or animate separately.

**Essential factual and cultural details.**

- Valve radio: wood cabinet, cloth speaker grille, tuning dial, knobs, period bands.
- CRT television: rounded glass screen, channel selector, rabbit-ear antenna, decade-appropriate cabinet.
- Rotary telephone: handset, coiled cord, rotary dial, bell housing.
- Each object is internally consistent with one decade and plausible for an Indian/Tamil household.
- Materials read correctly: bakelite, wood, metal, glass, fabric.

**Required authentic reference material.**

- Rights-cleared museum, catalogue or period-advertisement references for each object.
- A dated Indian household context reference.
- The episode's existing device language for style continuity.

**Reference adherence instructions.**

- Attach one primary reference per object and match control layout, proportions and material.
- Do not blend two models of the same device.
- Use the references for construction, not for brand identity; remove all logos.
- Record which reference guided each object.

**Composition, camera and lighting.**

- 16:9, three objects across the frame at a common scale, 50 mm equivalent, camera slightly above table height.
- Warm window light from the left, deep shadows, teal-and-amber palette, shallow depth of field.
- Clear cut-out margin around each object.

**Artistic realism requirements.**

- Glass reflects the room; metal has weight; bakelite has a subtle sheen; fabric grille shows weave.
- Dials, knobs and buttons are functional-looking and correctly attached.
- No floating parts, melted controls or impossible perspective.

**Canonical prompt.**

```text
A cinematic tabletop still life of three analog media objects from different decades of a Tamil household: an early valve radio with a wooden cabinet, cloth speaker grille, tuning dial and knobs; a CRT television with a rounded glass screen, channel selector and rabbit-ear antenna; and a rotary-dial telephone with a handset and coiled cord. Realistic materials, bakelite, wood, metal, glass and fabric, warm window light from the left, deep shadows, teal and amber palette, shallow depth of field. Objects spaced clearly so each can be cut out and animated separately. Clean neutral tabletop and background. No branding, no logos, no lettering. 16:9 landscape.
```

**Negative constraints.**

```text
Flat screens, smartphones, LED displays, modern plastic, brand names or logos, impossible dials or controls, floating handset, mixed decades inside one object, generated text, watermark, signature, duplicate objects, melted geometry.
```

**Acceptance criteria.**

- [ ] Each object's anatomy and controls are plausible for its type and decade.
- [ ] Materials are convincing and internally consistent.
- [ ] The three objects read as separate eras without text.
- [ ] No anachronistic feature inside an object.
- [ ] Each object has clean edges and margin for isolation.

---

### B04 · Intergenerational Tamil family

**Scene objective.** A warm three-generation family portrait in a contemporary Tamil home or courtyard for the reflection scene, with distinct ages and relationships and no stereotype.

**Essential factual and cultural details.**

- Three generations with clearly different ages, postures and faces.
- Tamil clothing appropriate to age and context: saree, salwar kameez, veshti, kurta, pavadai choli for a child.
- A lived-in home: courtyard or veranda, kolam, brass lamp, wooden swing, notebook and tablet.
- Natural variation in skin tone and facial features; no repeated face.
- Respectful, ordinary dignity; no caste or occupation markers the narration does not ask for.
- A thaali or other marital symbol only where the character's status is defined.

**Required authentic reference material.**

- Rights-cleared contemporary Tamil family photographs for dress, posture and setting.
- Architecture and textile references.
- A Tamil cultural reviewer for dress and domestic detail.

**Reference adherence instructions.**

- Use references for garment drape, jewellery scale, posture and room proportions.
- Do not copy faces or a specific family's likeness.
- Prefer contemporary references over generic stock imagery.
- Record which reference guided which character.

**Composition, camera and lighting.**

- 16:9, group at natural heights, elder seated, child in front, 35–50 mm equivalent, camera at the seated elder's eye level.
- Late-afternoon window light, leaf green, amber and natural skin tones.
- Faces unobstructed; room for foreground motifs.

**Artistic realism requirements.**

- Plausible hands, wrinkles, teeth, hair and gaze; distinct ages.
- Textile weave, jewellery metal and wood grain read correctly.
- No uncanny symmetry, no doll-like skin, no duplicated features.

**Canonical prompt.**

```text
A warm, natural portrait of a three-generation Tamil family in a contemporary South Indian home courtyard. An elder grandmother in a saree, a middle-aged couple in a saree and veshti or kurta, and a child in pavadai choli, each with distinct faces, ages and postures. Lived-in setting with a kolam at the threshold, a brass lamp, a wooden swing, a notebook and a tablet on a low table. Soft late-afternoon light, leaf green and amber palette, realistic skin and textile detail, candid rather than posed, respectful and ordinary. No lettering. 16:9 landscape.
```

**Negative constraints.**

```text
Repeated faces, children who look like miniature adults, mismatched regional dress, exotic sepia, poverty framing, extra fingers or limbs, uncanny symmetry, caste markers, generated text, watermark, signature, plastic skin, floating jewellery.
```

**Acceptance criteria.**

- [ ] Ages read correctly and faces are distinct.
- [ ] Dress and setting are plausible for a contemporary Tamil household.
- [ ] Anatomy, especially hands, is plausible.
- [ ] The group reads as a family, not a stock cast.
- [ ] The Tamil reviewer confirms dress and domestic details.
- [ ] No character is a copied likeness from a reference.

---

### B05 · Traditional South Indian filter coffee

**Scene objective.** A hero still life of traditional filter coffee preparation for a cooking or culture beat, with equipment anatomy correct enough for a close-up. If generation distorts the apparatus, the approved programmatic `FilterCoffeeSet` is composited instead.

**Essential factual and cultural details.**

- Indian coffee filter: upper chamber with a perforated base and a lower collector, stainless steel or brass.
- Brass tumbler and davara: the tumbler is narrower and taller; the davara is a wider bowl.
- Dark decoction, hot milk and frothy coffee, with steam.
- Coffee powder and, if shown, a cloth filter.
- A South Indian kitchen or table setting.

**Required authentic reference material.**

- Rights-cleared photographs of the actual filter apparatus, tumbler and davara.
- `src/illustrations/FilterCoffeeSet.tsx` as an internal shape reference, not an external fact.
- A Tamil cultural reviewer for service and setting.

**Reference adherence instructions.**

- Match the two-chamber filter construction and the tumbler/davara proportion from photographs.
- Do not copy a specific brand's decorative pattern.
- Record which reference guided each object.
- If the generated apparatus fails anatomy, use the programmatic set and score the composite, not the failed plate.

**Composition, camera and lighting.**

- 16:9, hero group right-of-centre, 85 mm macro, camera slightly above the rim.
- Morning light from the right, steam backlit, dark warm background, shallow depth of field.
- Clear space for a caption; steam must not hide the rim.

**Artistic realism requirements.**

- Brass patina, liquid meniscus, froth bubbles, translucent steam and cloth fibres.
- Correct reflections and contact shadows.
- No plastic sheen, no impossible pouring, no floating cup.

**Canonical prompt.**

```text
A cinematic close-up still life of traditional South Indian filter coffee on a brass tray. The two-part Indian coffee filter with a perforated upper chamber and a lower collector, a narrow brass tumbler and a wider brass davara, dark coffee decoction, hot frothy milk coffee with fine bubbles and visible steam. Warm morning light from the right, deep brass reflections, a folded cotton towel and a few coffee beans, shallow depth of field, rich brown and gold palette, realistic metal and liquid. No lettering, no branding. 16:9 landscape.
```

**Negative constraints.**

```text
Espresso machine, moka pot, French press, ceramic mug, latte art, tea, chrome or plastic kettle, tumbler wider than the davara, impossible pouring physics, floating objects, generated text, watermark, signature, brand patterns.
```

**Acceptance criteria.**

- [ ] Filter, tumbler and davara are anatomically correct and correctly proportioned.
- [ ] Coffee state is plausible (decoction, froth, steam).
- [ ] Materials read as brass and steel, not plastic.
- [ ] No Western coffee apparatus.
- [ ] The reviewer confirms it reads as South Indian filter coffee.
- [ ] If the apparatus is generated incorrectly, the programmatic composite is used and the failure is recorded.

---

### B06 · Creative analog-to-digital technology transformation

**Scene objective.** A metaphorical transition image for a technology beat: analog media objects transforming into digital language, readable without text and free of brand identity.

**Essential factual and cultural details.**

- Recognisable analog forms: valve radio, CRT, rotary phone, cassette.
- Recognisable digital motifs: pixel grid, waveform, binary marks, touch interface.
- A clear direction of transformation (left to right or centre out).
- No real brand, logo or product identity.
- No mascot; mascot development is outside this phase.

**Required authentic reference material.**

- The episode's device and UI language for consistency.
- Rights-cleared references for any recognisable product shape; prefer generic forms.
- Art-direction review for palette and composition.

**Reference adherence instructions.**

- Use references for material and silhouette plausibility, not for brand shapes.
- Remove or avoid any distinctive trade dress.
- Keep the transformation concept legible; a reference never supplies text.

**Composition, camera and lighting.**

- 16:9, left-to-right transformation, 35 mm equivalent, eye level, centre-weighted.
- Soft volumetric light, deep teal, warm amber and cream palette.
- Clear silhouettes and balanced negative space.

**Artistic realism requirements.**

- Objects look physically real before they dissolve; digital motifs are clean and intentional, not noisy.
- Coherent light and perspective across the transition.
- No glitch that destroys the subject.

**Canonical prompt.**

```text
A creative cinematic visualization of analog technology becoming digital. On the left, recognizable analog objects, a valve radio, a CRT television, a rotary telephone and a cassette tape, rendered in warm physical materials. Toward the right they dissolve into a structured digital language: a pixel grid, a clean waveform, binary marks and a touch-interface plane. The transformation is readable and elegant, with objects retaining their silhouette as they decompose. Deep teal, warm amber and cream palette, soft volumetric light, realistic textures, no text, no logos, no mascot. 16:9 landscape.
```

**Negative constraints.**

```text
Trademarked logos or product shapes, unreadable text, generic robot or mascot, cyberpunk clutter, glitch destroying the subject, cultural symbols as decoration, a second unrelated concept, watermark, signature, duplicated objects.
```

**Acceptance criteria.**

- [ ] The analog-to-digital idea reads without a caption.
- [ ] No brand identity or logo is present.
- [ ] Palette and rendering match the episode.
- [ ] The image is visually distinct from the other five cases.
- [ ] No mascot appears.

## 7. Diversity test

One shared narrative scenario, three complementary compositions. The scenario is **an evening filter-coffee ritual in a Tamil courtyard with three generations**. The three frames must feel like the same world while differing in perspective, subject emphasis and storytelling.

### D1 · Environment-led wide

**Intent.** Establish the place and the family's scale.

**Canonical prompt.**

```text
A wide cinematic view of a Tamil courtyard home at dusk during the evening coffee ritual. Three generations are small but readable in the space: an elder seated near a wooden swing, a middle-aged couple crossing the veranda, a child at the threshold. A kolam on the swept floor, a brass lamp, a coffee tumbler on a low table, potted plants and a tiled roof. Camera from the doorway at standing eye level, 24 mm equivalent, deep space, warm interior light against blue dusk, dust in the air. Realistic materials and natural proportions. No lettering. 16:9 landscape.
```

**Negative constraints.** `Tight crop, missing architecture, exaggerated poverty, modern appliances, generated text, watermark.`

### D2 · Relationship-led medium

**Intent.** Show the exchange between the elder and the child, with the parent as witness.

**Canonical prompt.**

```text
A medium over-the-shoulder view in a Tamil courtyard at dusk. An elder in a saree pours filter coffee from a brass davara into a tumbler while a child in pavadai choli receives it carefully; a parent stands behind, watching with a warm expression. Camera at seated eye level, 50 mm equivalent, shallow depth of field, the courtyard soft behind. Warm lamp and window light on faces and hands, steam between them. Realistic skin, textile and brass. No lettering. 16:9 landscape.
```

**Negative constraints.** `Impossible hands, floating vessels, repeated faces, exaggerated sentimental glow, generated text, watermark.`

### D3 · Object-and-gesture close detail

**Intent.** Tell the story through hands, brass and steam.

**Canonical prompt.**

```text
A close macro detail of the evening coffee ritual in a Tamil home. An elder's weathered hands hold a brass davara, pouring dark coffee into a narrow brass tumbler; a child's small hand reaches toward the warm cup; steam rises in the lamplight. Camera low near the table edge, 100 mm equivalent, very shallow depth of field, faces blurred far behind. Rich brass reflections, dark coffee, warm amber and deep teal shadows, realistic skin and cloth. No lettering. 16:9 landscape.
```

**Negative constraints.** `Extra fingers, merged hands, floating cup, plastic brass, harsh flash, generated text, watermark.`

### Diversity scoring

Score each pair of the three outputs:

| Pair | Perspective distinctness 0–5 | Subject emphasis distinctness 0–5 | Storytelling distinctness 0–5 |
| --- | --- | --- | --- |
| D1 vs D2 | | | |
| D1 vs D3 | | | |
| D2 vs D3 | | | |

Also score **set coherence** 0–5: do the three frames plausibly belong to one home, family and evening?

**Proposed acceptance:** mean pairwise distinctness ≥ 4, no pair below 3, and set coherence ≥ 4. These thresholds are a design choice, not an observed result. A set that scores high on distinctness but low on coherence has lost the shared story; a set that scores high on coherence but low on distinctness has repeated one picture.

## 8. Benchmark workspace and naming (Task B)

### 8.1 Where files live

Reuse the repository's existing split between tracked source and ignored generated output:

| Artifact | Location | Git |
| --- | --- | --- |
| Canonical prompts and rubric | `docs/KWK-09A-provider-benchmark.md` | Tracked |
| Final run summary and scores | `docs/KWK-09A-provider-benchmark.md` results section | Tracked, small |
| Reference provenance records | The benchmark doc table and, for production assets, the episode registry | Tracked, small |
| Reference image files | `renders/kwk09a-benchmark/references/` while under evaluation; only cleared, compressed references may move to `public/episodes/<id>/artwork/references/` | Ignored while local; tracked only after clearance |
| Provider candidates | `renders/kwk09a-benchmark/candidates/<case>/<provider>/<run>/` | Ignored |
| Run and score JSON | `renders/kwk09a-benchmark/runs/<run-id>.json` | Ignored; the summary is copied into the doc |
| Contact sheets | `renders/kwk09a-benchmark/contact-sheets/` | Ignored |
| Approved artwork | `public/episodes/<id>/artwork/master-packs/...` | Tracked after approval |

`renders/` is already ignored by `.gitignore` (line 13, with `renders/.gitkeep` retained). No ignore change is needed. The benchmark therefore adds **zero repository bytes** until a reference is cleared or artwork is approved.

### 8.2 Directory layout

```text
renders/kwk09a-benchmark/
  references/
    REF-B02-01-thinnai.jpg
    references.json
  candidates/
    B02/
      generic/
        20261207-r01/
          B02-generic-20261207-r01-c01.png
          B02-generic-20261207-r01-c02.png
          run.json
  contact-sheets/
    B02-generic-20261207-r01.jpg
  runs/
    B02-generic-20261207-r01.json
```

### 8.3 Naming convention

Lower-case, hyphenated, no spaces. IDs follow the existing `GEN-02-VILLAGE-BG-01` style.

| Artifact | Pattern | Example |
| --- | --- | --- |
| Reference | `REF-<CASE>-<NN>-<slug>.<ext>` | `REF-B02-01-thinnai.jpg` |
| Prompt ID | `<CASE>-<SET-ID>-v<NN>` | `B02-GEN-02-VILLAGE-v01` |
| Run ID | `<CASE>-<provider-slug>-<YYYYMMDD>-r<NN>` | `B02-generic-20261207-r01` |
| Candidate | `<run-id>-c<NN>.<ext>` | `B02-generic-20261207-r01-c01.png` |
| Score | `<run-id>.score.json` | `B02-generic-20261207-r01.score.json` |
| Contact sheet | `<CASE>-<run-id>.jpg` | `B02-B02-generic-20261207-r01.jpg` |
| Approved asset | `<SET-ID>-<ASSET-SLUG>-v<NN>.png` | `GEN-02-VILLAGE-BG-01-v02.png` |

### 8.4 Run and score template

```json
{
  "runId": "B02-generic-20261207-r01",
  "caseId": "B02",
  "promptId": "B02-GEN-02-VILLAGE-v01",
  "adapterId": "generic",
  "provider": "<recorded>",
  "model": "<recorded>",
  "version": "<recorded>",
  "runDate": "2026-12-07",
  "interface": "<recorded>",
  "parameters": {},
  "seed": null,
  "attempts": 3,
  "references": ["REF-B02-01-thinnai"],
  "candidates": [
    {
      "file": "B02-generic-20261207-r01-c01.png",
      "sha256": "<recorded>",
      "width": 1920,
      "height": 1080,
      "outcome": "usable",
      "reason": ""
    }
  ],
  "scores": {
    "referenceFactualAccuracy": { "raw": null, "weight": 25, "evidence": "" },
    "artisticRealism": { "raw": null, "weight": 20, "evidence": "" },
    "culturalAuthenticity": { "raw": null, "weight": 15, "evidence": "" },
    "visualDiversity": { "raw": null, "weight": 15, "evidence": "" },
    "promptAdherence": { "raw": null, "weight": 10, "evidence": "" },
    "visualConsistency": { "raw": null, "weight": 5, "evidence": "" },
    "generationReliability": { "raw": null, "weight": 5, "evidence": "" },
    "costAndAccessibility": { "raw": null, "weight": 5, "evidence": "" }
  },
  "criticalDefects": [],
  "total": null,
  "decision": "pending",
  "notes": ""
}
```

### 8.5 Repository-size rules

- Never commit candidates, contact sheets, run logs or provider outputs.
- Track a reference image only when it is cleared, compressed and needed for future production; record its provenance first.
- Track scores as a short table in this document, not as a growing JSON forest.
- Approved artwork is the only image that enters `public/`, after approval.
- No model weights, no downloaded tools and no API caches in the repository.

## 9. Evaluation procedure

1. **Collect references.** Record provenance and rights before downloading or using anything.
2. **Freeze prompts.** Export each canonical prompt as plain text and record its version.
3. **Run manually.** For each provider and case, make at least three attempts in the provider's own interface. Save every output, including failures, with the naming convention.
4. **Technical screen.** Open every file; check dimensions, aspect ratio, watermark, generated text and obvious corruption. Mark `usable` or `rejected` with a reason.
5. **Blind review.** Score by case code with at least one human reviewer; two reviewers are preferred for cultural cases (B01, B02, B04).
6. **Record critical defects.** Any blocking defect fails the case regardless of the total.
7. **Compute.** Apply the weighted formula; rescale only for genuinely `N/S` criteria.
8. **Diversity pass.** Run D1–D3, then score pairwise distinctness and set coherence.
9. **Approve.** Only a human approval moves an asset toward a master pack. Provider results never approve artwork.
10. **Publish evidence.** Copy the run summary into the results section of this document. Keep the large files in `renders/`.

## 10. Status

| Case | Runs recorded | Status | Result |
| --- | ---: | --- | --- |
| B01 | 0 | Not run | No result |
| B02 | 0 | Not run | No result |
| B03 | 0 | Not run | No result |
| B04 | 0 | Not run | No result |
| B05 | 0 | Not run | No result |
| B06 | 0 | Not run | No result |
| D1–D3 | 0 | Not run | No result |

No provider has been benchmarked. This table is updated only from a recorded run with the evidence in §9.

## 11. What this benchmark can and cannot prove

**Can:** compare providers on the same brief and references; expose specific failure modes (script, period, anatomy, text, watermark); estimate usable-output rate and cost per usable output for these cases; and document which adapter settings were actually used.

**Cannot:** prove a provider's general capability; replace a Tamil cultural reviewer; guarantee the same behavior on another prompt or day; or establish rights to any output. Generated artwork still needs the provenance and approval workflow in the [production design](KWK-09A-artwork-production-design.md).

A provider is "supported" only after a recorded run here. Until then, every provider is an option, not a claim.
