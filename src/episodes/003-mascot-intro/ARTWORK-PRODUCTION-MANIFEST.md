# Episode 003 artwork production manifest

The [final integration and master record](#kwk-12d3c-and-kwk-12e-final-integration-and-master) owns the delivery recipe and QA. The [approved Option C storyboard](KWK-11A-narration-and-direction.md#kwk-12d3a-r1-narration-first-opening-reconstruction) supplies the narration map. The [R2 opening review](#kwk-12d3a-r2-revised-opening-and-reveal) and [D.3B performance review](#kwk-12d3b-remaining-performance-review) retain the approved clips.

**Production complete and human-approved.** The [implemented visual cue index](audio-sync/visual-cues.json) joins the [source narration grid](audio-sync/cue-subscenes.json) to the branded delivery. Use the [master registry](../../../docs/EPISODE_REGISTRY.md#ep03-final-master-registry) for approval, runtime and checksum.

## Final artwork and capability use

| Area | Implemented production use |
| --- | --- |
| Koffee Corner | Authored TamilCoffeeRoom architecture with episode-local cabinet and brass vessels, teal window, kolam, chair and working door. E02 tabletop registers the copper cup/davara, notebook and naming card. E03 supplies the notebook and spectacles, and E06 the book stack. Foliage belongs to the authored room. E01 and the standalone E05 plant are retained with the environment pack. |
| Topic route | E07 imagination plate, anchored notebook opening, short thought trail and route, then all six approved PNGs with live Tamil labels and a gathered-grid reading hold. |
| Greeting and body | Canonical v02/R2 with cinematic-v1 and cinematic polish. The opening uses the cropped peek and face separately from the continuous post-intro track. Two planted entry steps, bilateral Vanakkam, three steps toward the notebook and two farewell steps. |
| Rich and supporting performance | Rich for the post-intro room scenes and notebook approach. Supporting for the six-topic grid, with directed gaze, small nods and settled contact. |
| Final effects | One discovery bulb on the S03 answer. Episode-local brass question, thought trail and exclamation support personality and naming. The naming selection uses a short confetti accent. The Tamil naming invitation and signature are live typography. |
| Retained capability scope | Held book is deferred. Magnifier and diagnostic bulb glass/filament stay in existing showcase or diagnostic scope. The tabletop notebook is an authored prop. Preview-only effects and early opening question marks are superseded for EP03. |

[Environment registry](../../../public/shared/artwork/environments/koffee-corner/v1/manifest.json) · [Topic registry](../../../public/shared/artwork/topics/v1/manifest.json) · [Mascot artwork registry](../../../public/shared/mascot/characters/KWK-CH-001/v02/cinematic-v1/manifest.json) · [Choreography](staging-timing.ts) · [Composited effects](CinematicEffects.tsx)


| Asset ID | Spoken association | Visual subject and purpose | Reuse and format | Layout, mascot and priority |
| --- | --- | --- | --- | --- |
| A01 | <span lang="ta">ஒரு கப் காப்பி கொடுத்து</span>, then the unusual guest | Coffee set on a Tamil home tabletop with one empty place to set up the guest | Reuse [FilterCoffeeSet](../../illustrations/FilterCoffeeSet.tsx) and stage as 16:9 React/SVG | Coffee left or mid-left, clear center-right for the approaching guest and space for captions. Mascot hidden on the opening side of the cut. **High** |
| A02 | <span lang="ta">அட வந்தாச்சா</span> and the ensuing greeting | Same tabletop in a closer reveal composition. Clean space for the palms, bow and walk | A01 background and [canonical v02 performer](../../mascot/KWKCh001Mascot.tsx), 16:9 | Center-front reveal, clear route to lower right, neutral background behind hands and face. **High** |
| A03 | <span lang="ta">கதைகள், ஸ்வாரசியமான தகவல்கள், ஆன்மீகம், அறிவியல், வாழ்க்கை, அனுபவங்கள்</span> | A continuous illustrated field with sequential motifs for stories, interesting facts, spirituality, science, life and experiences | 16:9 React/SVG with isolated vector motifs, using a standalone open page, spark, lit agal vilakku, orbit, doorstep and path. Reuse [OrbitStudy](../../illustrations/OrbitStudy.tsx) if its visual weight fits | Bring in motifs one at a time in the left/center field. Reserve lower right for the mascot or hide it for the densest frame. Keep each motif readable without relying on its caption. **High** |
| A04 | <span lang="ta">என்ன பேர் வைக்கலாம்</span> and the comment request | Question effect followed by one invitation bubble. Hold the CTA long enough for a comfortable read | Use the proposed dimensional question artwork in the registered `question` effect and add an SVG bubble with live Tamil DOM text. 16:9 staging with an isolated bubble | Bubble left of the mascot and above the captions. Review <span lang="ta">ஒரு அழகான பேரை கமெண்ட்ல சொல்லுங்க</span> with the developer before rendering. **High** |
| A05 | <span lang="ta">நன்றி, வணக்கம்</span> | Return to the warm room and give the farewell a clear silhouette | Reframe A01/A02. Wave uses the existing farewell performance. 16:9 | Clear the bubble before the farewell and leave room for the raised arm. **High** |
| A06 | Official KWK break following <span lang="ta">வாங்க நீங்களே பாருங்க</span>, and official close after the farewell | Official intro and outro | Reuse the approved [branding clips](../../../public/branding) at 16:9 with their embedded audio | Bookends use their canonical picture. Keep Episode 003 mascot and caption layers off the clips. **Required** |

## Combined KWK-11C/D direction

> Superseded creative specification. See [final artwork and capability use](#final-artwork-and-capability-use) and the [implemented narration map](KWK-11A-narration-and-direction.md#story-and-performance).

- Stage the opening in one warm Tamil coffee environment with establishment, a coffee close-up, an empty guest position and a final anticipation framing. Carry the warm cream, coffee brown, muted teal and soft gold palette through the room and topic field.
- Accumulate richly illustrated React/SVG motifs in the same field in narration order. Keep stories, interesting facts, spirituality, science, life and experiences individually readable after each reveal.
- Pair the single mascot question effect with a readable Tamil invitation. Review <span lang="ta">என்ன பேர் வைக்கலாம்?</span> and <span lang="ta">ஒரு அழகான பேரை கமெண்ட்ல சொல்லுங்க!</span> with the developer.
- Keep the amusement, thinking and warm farewell beats aligned to the signature lines so a future episode can reuse the performance. [Narration choreography](audio-sync/mascot-cues.json)

The environment and topic motifs use existing KWK artwork and programmatic visuals. The mascot reaction pack below adds its own artwork. If the tabletop reads too generically in a focused layout review, consider a single optional background plate with this brief.

> Cinematic 16:9 eye-level view of a modest Tamil home coffee table in warm morning light, semi-realistic illustrated treatment. Soft cream wall, muted teal detail, soft gold daylight and coffee-brown wood. Uncluttered tabletop with a readable lower-right path, empty space above for open captions, quiet center for the live character overlay. No people, characters, lettering, collages or watermarks.

Keep the generated plate optional and record generation and rights evidence in the existing workflow if commissioned. The artwork for the language beats stays lightweight until the Tamil timing and meaning are approved.

## KWK-11B.3A mascot artwork production

**Minimum Episode 003 pack:** six new PNG deliverables, consisting of three hand plates and three expression files. The confetti atlas holds three isolated sprites and counts as one deliverable. **Optional future expansion:** three hand PNGs. Counts exclude existing artwork, procedural components, the unrelated optional tabletop plate and alternate generation attempts. No art is commissioned by this record. [Rig assessment and integration plan](KWK-11B1-correction-report.md#kwk-11b3a-hand-rig-and-artwork-assessment) · [Machine-readable artwork manifest](artwork/kwk-11b3a-artwork-manifest.json)

### Hand Pose Pack V1

| Candidate | Classification | Asset or disposition |
| --- | --- | --- |
| Relaxed hand | **REUSE EXISTING** | Canonical `hand-left.png` and `hand-right.png` at rest, for walks and at the start/end of Vanakkam. |
| Open palm | **OPTIONAL** | `HP-V1-05L/R`, shared with raised hand and wave. Commission the pair when the shot needs a readable open palm. |
| Vanakkam | **NEW ASSET REQUIRED** | `HP-V1-01` joined contact and `HP-V1-02L/R` independent near-contact transitions. |
| Thinking/chin rest | **OPTIONAL** | `HP-V1-04R` for a readable hero chin rest on the current image-R arm. Reuse the curled plate for the restrained 003 near-chin gesture. |
| Raised open hand | **OPTIONAL** | Same `HP-V1-05L/R` pair. Keep 003 celebration small with current hands and confetti. |
| Pointing hand | **DEFERRED** | Existing outward arm indicates the target. A literal extended-index pose needs its own art when a shot demands it. |
| Gripping hand | **REUSE EXISTING** | Existing curled plates and finger masks for passive magnifier hold. Further grips depend on the prop. |
| Wave hand | **OPTIONAL** | Same `HP-V1-05L/R` pair for future open-palm wave. Existing small farewell wave is sufficient for 003. |

**Fixed requirements for hand PNGs.** Deliver sRGB, straight RGBA with clean antialiased alpha, no matte, untouched transparent padding, soft upper-front warm key (stronger toward image right in the canonical reference), softer fill, narrow warm brass rims, curved warm-brown occlusion, brushed grain on broad surfaces and polished contour highlights. Preserve the relaxed plates' stylized finger proportions and texture scale. Use the v02 front-facing audience view with its shallow downward sightline. Side labels are image sides. Fit each wrist taper and highlight to its own arm. Paint a short proximal wrist stub inside the sprite for occlusion and target a composited overlap of roughly one third to one half of the measured local forearm width. Keep the sleeve-free wrist edge within solid alpha where the join occurs. Hands sit over forearm tips and bowl front, while the davara lip covers the shoulder roots. Keep the entire gesture below the mouth and clear of the eyes, captions and neighboring props through the bow.

| ID / proposed filename | Orientation, canvas and target alpha occupancy | Attachment, transition and approval |
| --- | --- | --- |
| **HP-V1-01** · `vanakkam-contact.png` | Bilateral, 512 × 512. A centered upright silhouette about 45–65% of canvas width and 72–84% height, including wrist stubs. Palms face each other edge-on to camera; fingertips point up. Show the outward dorsal planes, thumb bases and slight front/back asymmetry at the joined edge. Borrow the posture and rounded reach from the Gemini reference. Match the canonical wrist thickness, digit scale and brass. | Two lower, outward-facing wrist sockets and tangents. Record both plus the contact seam in normalized plate coordinates at intake. PNG alpha is the outer silhouette and contains the contact occlusion. Keep any additional seam mask local to the wrist blends. Author the pair together under one key. Accept if two hands and joined palms read at hero and performance sizes with continuous wrist highlights and clear face through the bow. |
| **HP-V1-02L** · `vanakkam-approach-left.png` | Image L, 384 × 384. Approx. 40–63% width and 65–81% height including stub. Near-vertical fingers lean slightly toward center. Palm turns image-right into the opposing hand. Use the same shallow front view, expose a little inner edge immediately before contact and match the L half of HP-V1-01. | One lower outside wrist pivot and tangent facing the L forearm. Match scale, wrist occupancy and silhouettes at the contact switch. Use the same plate on release. Author the side explicitly to preserve key and thumb anatomy. Accept if there is no alpha gap, double edge or visible twist at the handoff. |
| **HP-V1-02R** · `vanakkam-approach-right.png` | Image R, 384 × 384, same target occupancy. Palm turns image-left into the opposing hand. Match the R dorsal/thumb view and light in HP-V1-01. | One lower outside wrist pivot and tangent facing the R forearm. Same seam, overlap and transition requirements as HP-V1-02L. Supply independently lit right-side artwork. |
| **HP-V1-04R** · `thinking-chin-right.png` | Optional image R, 384 × 384, roughly 45–67% width and 60–79% height. Fingers loosely bent upward/inward, dorsal knuckles toward camera in a shallow three-quarter turn. | Lower-outer wrist pivot, forearm tangent and measured knuckle contact. Silhouette alpha and wrist overlap as above. Keep the upper extent below the lip. Blend from the existing relaxed hand near the top of the lift; avoid a detached chin or palm clipping through the rim. |
| **HP-V1-05L/R** · `open-palm-left.png`, `open-palm-right.png` | Optional independently lit pair, each 384 × 384, roughly 50–72% width and 65–83% height. Palm faces outward at a slight three-quarter turn, fingers up with relaxed spread, thumbs anatomically distinct per side. | Lower wrist-center pivot and tangent, same wrist overlap/alpha. Blend from relaxed during the raise and animate a small wrist oscillation at the hold for wave. Accept if the silhouette and thumb read at performance size and sleeve-free joins survive inward and outward wrist travel. |

The occupancy percentages are design targets. Actual alpha bounds, wrist centers `u=x/width`, `v=y/height`, wrist axes, widths, fitted rig scale, contact seam endpoints, fingertips, occlusion extents and exact overlap come from the selected artwork. Mark them on a separate overlay and register them during intake. The current 11B.2 body-local contacts guide staging and are unsuitable as new PNG anchors. Review both approach sprites against the two halves of the bilateral plate at common scale before approval. No additional bowed plate or full arm-and-hand artwork is planned.

### Cinematic Expression Pack V1

The sizes below are initial visible long axes in 1080p output for supporting / performance / hero staging. Stage beside the character in a quiet pocket. Reserve the full swept footprint including bloom and tails. Keep the face, rim, captions, channel mark, legible motifs and format safe areas clear. In a tight supporting or portrait shot, use the simpler layout or omit the reaction. Screen-space sizes and cue windows are integration targets subject to actual footage and listening review.

| Candidate | Deliverable and art direction | Anchor, scale, behavior and protected areas |
| --- | --- | --- |
| **E01 Curiosity** | **New `EX-V1-01` · `question-brass.png`**. 384 × 512 (3:4), isolated straight RGBA, centered with clear padding. Sculpted raised question and separate rounded dot, warm aged brass, rounded bevels, warm upper-front key and muted side reflections. Slight three-quarter depth with upright face for silhouette. One plate. | Visible mass center to the existing mascot-relative question pocket. 45–70 / 80–115 / 105–140 px. Short ease-in and subtle rise, stable reading hold, soft release. Keep the dot detached and the entire mark clear of both caption and rim. |
| **E02 Thinking** | **Procedural `EX-V1-02`** in `MascotAccessoryView.tsx`. Square effect viewBox with transparent stage. Three soft dimensional teal pearl/cloudlet forms with broad graduated upper-right key, warm edge and subtle self-shadow. Head-on volume with no outlined flat fill. One form reused at three sizes. | Existing thought pocket, cluster stepping away from the face. 40–60 / 70–105 / 90–125 px for cluster. Stagger reveals, brief near-still hold, fade smallest-to-largest. Keep the leading dot beyond the rim and prevent the cluster from entering type or topic art. |
| **E03 Discovery** | **New `EX-V1-03` · `bulb-incandescent.png`**. 512 × 640 (4:5), upright vintage bulb in slight three-quarter, front-high view. Mostly transparent glass interior with readable softbox highlights, dark support wires, visible coiled filament, brushed threaded brass or nickel base. Upper-front warm key; preserve partial alpha and avoid baked glow. One unlit plate plus procedural illumination. | Align visible bulb center to a mascot-relative discovery pocket. Measure filament center, glass contour and base contact after delivery. 50–75 / 85–120 / 115–150 px plus bounded halo. Ease in, bring the filament up once, hold steady, dim and fade. Place halo away from eyes, Tamil, logos and motifs. Apply separate clipped brass spill. Test glass on warm cream and dark tabletop; an extra lit plate is contingent on a failed composite review. |
| **E04 Happiness and celebration** | **New `EX-V1-04` · `confetti-metallic-atlas.png`**. 768 × 256 (3:1), three transparent 256 × 256 cells. One gold foil curl, one muted teal foil fold and one cream satin paper twist. Distinct curved silhouettes, softly directional highlights and shaded backs. Slight oblique view makes faceting legible. No shared matte or cell bleed. One atlas, three independent sprites. | Each particle rotates around measured visible center in its cell, emitted from beside or above the torso into a protected pocket. Cluster 80–125 / 140–210 / 190–260 px, pieces about 8–20 px at performance scale. Use a quick seeded burst, short drift/fall with drag, controlled glints and fade before the tabletop/caption band. Keep the face clear with a behind-body pass and a bounded side pass if space allows. |
| **E05 Surprise** | **Procedural `EX-V1-05`** in `MascotAccessoryView.tsx`. Tall 3:4 transparent viewBox. Custom sculpted amber-brass silhouette with rounded face, offset beveled side and a shaded separate bead; key matches E01. One form. | Existing exclamation pocket, visible center. 35–55 / 65–90 / 90–115 px. Quick pop, settle, brief read and prompt release in the existing short window. Keep outside the gaze and facial silhouette and separate from the caption line. |
| **E06 Excitement** | **Procedural `EX-V1-06`** in `MascotAccessoryView.tsx`. Square transparent viewBox. Golden faceted star highlights with soft outer glints, upper-front highlights and dark gold inset planes. Intrinsic turn only; one geometry with varied glint phases. | Existing sparkles pocket. 45–70 / 80–120 / 105–145 px cluster. One primary glint, brief followers, then disappear without blinking loops. Bound bloom and avoid confetti crowding or layering both effects over the face. |
| **E07 Investigation** | **Reuse `EX-V1-07`** from `MascotAccessoryView.tsx`. Existing 100 × 100 SVG, translucent teal lens, layered gold-brown frame, highlight and oblique handle. It already reads and has established grip/occlusion behavior. One state. | Existing grip pivot (80,83 in viewBox) and deformed hand contact; nominal size 205 rig units. Approx. 65–100 / 120–160 / 160–190 px. Attach with the grip visible, hold across the investigation, then fade with hand settle. Reserve lens sweep across either stage direction and keep the opposite pointing arm clear. Recheck style only if a later hero insert exposes the shallow lens. |
| **E08 Audience interaction** | **Procedural `EX-V1-08`** in Episode 003 scene UI. Flexible 2.7–3.4:1 panel, transparent outside an ivory enamel-like face with warm shaded bevel, short tail and soft table-scene lighting. Use SVG/CSS for chrome and live repo-font Tamil with `lang="ta"`. One treatment, responsive geometry. | Anchor the tail toward the mascot and place the panel in scene space, above captions and clear of the channel mark. Aim for a text-driven width of 320–440 / 390–520 / 460–600 px when room permits. Ease in once, hold still for the full readable CTA, clear before farewell. Use a separate portrait layout and test actual Tamil wrapping and contrast. |

The current `answer-happiness` beat uses happy acting and sparkles even though its preset is `discovery`. Map bulb and confetti to distinct reviewed spoken moments or successive sub-windows inside that performance. The scene can hold its time and use smaller body motion while the timed effects carry the emphasis. Keep existing samples available as legacy variants. [Cue ownership](audio-sync/mascot-cues.json) · [Expression sizing and validation](../../mascot/mascot-production.ts#L121)

### Artwork generation reference kit

| Reference | Give the artist or provider | Role |
| --- | --- | --- |
| R-CANON | [Canonical full body](../../../public/branding/Mascot%20Reference.png) · [v02 manifest and R2 visual decision](../../../public/shared/mascot/characters/KWK-CH-001/v02/manifest.json) | Identity, proportions, finish and brush grain. Keep the body, face, shoes and rim exactly as supplied if used in a comparison. |
| R-WRIST | [Annotated v02 wrist sheet](../../../renders/kwk11b3a/v02-wrist-reference.png) · [L arm](../../../public/shared/mascot/characters/KWK-CH-001/v02/arm-left.png) · [R arm](../../../public/shared/mascot/characters/KWK-CH-001/v02/arm-right.png) · [L hand](../../../public/shared/mascot/characters/KWK-CH-001/v02/hand-left.png) · [R hand](../../../public/shared/mascot/characters/KWK-CH-001/v02/hand-right.png) | Canonical relaxed close-ups, upper/lower arm continuity, cut rows, pivot side and local wrist breadth. The sheet is local diagnostic evidence. If absent, crop the 1024-square sources at `[224,536,349,806)` and `[675,536,800,806)`; overlay the assessment landmarks. |
| R-BRASS | [Tumbler plate](../../../public/shared/mascot/characters/KWK-CH-001/v02/tumbler.png) · [Davara front plate](../../../public/shared/mascot/characters/KWK-CH-001/v02/davara-front.png) | Brass surface, warm right-side reflection, top rim and darker sides. Use for hand and accessory finishes. |
| R-POSTURE | [Original Gemini posture reference](../../../public/branding/mascot_assets/mascot_vanakkam_reference.png) | Palm-to-palm position below the face, upturned fingertips, narrow seam and curved wrist approach only. Preserve the original and its watermark. |
| R-GRIP | [Existing magnifier vector](../../mascot/MascotAccessoryView.tsx#L94) · [Approved scoped use and grip documentation](../../../docs/VISUAL-ASSET-CATALOG.md#cinematic-integration-kwk-10e) | Translucent lens, aged-metal palette and tested handle silhouette. Its working grip is the reference for held items. |
| R-REVIEW | [Latest review video](../../../renders/kwk11b2/KWK-11B2-CinematicReview.mp4) · [Current greeting phases](../../../renders/kwk11b2/greeting-inspection.png) · [Current expression poses](../../../renders/kwk11b2/performance-inspection.png) | Local comparison evidence for framing and diagnosis. Supply the stills only if needed; keep the preview with its narration local. |

Send the minimum cleared images per asset and request the isolated subject on transparency. The canonical and posture originals retain their provenance; the annotated sheet belongs in local review media. Before an external generation step, confirm provider access, permission to share the selected references and any paid usage. Record source, tool, prompt, rights, reviewer and decision for every accepted plate. [Artwork intake policy](../../../docs/PRODUCTION_PLAYBOOK.md#7-artwork-production-and-provenance)

**Generation order:** HP-V1-01 → HP-V1-02L/R as a matched pair → EX-V1-03 → EX-V1-04 → EX-V1-01. Compare the hands together before approving the first three. Hold HP-V1-04R and HP-V1-05L/R for future picture needs. [Machine-readable specification](artwork/kwk-11b3a-artwork-manifest.json)

## KWK-11B.3C.1 approved-source intake

The developer visually approved all 11 exact Gemini source PNGs. The specification above records the original targets. The [shared cinematic-v1 manifest](../../../public/shared/mascot/characters/KWK-CH-001/v02/cinematic-v1/manifest.json) records delivered measurements, hashes, file lineage and attachment geometry. The [episode machine-readable manifest](artwork/kwk-11b3a-artwork-manifest.json) links the approved source sets to that registry. Derivative review and public use clearance are separate pending decisions.

| Intake | Source file | Registered derivative |
| --- | --- | --- |
| HP-V1-01 | `vanakkam-contact.png` | Joined-palm contact sprite with two wrist sockets |
| HP-V1-02L/R | `vanakkam-approach-left.png`, `vanakkam-approach-right.png` | Independent approach sprites with their own wrist sockets and a contact transform |
| EX-V1-03 | `discovery-bulb.png` | Opaque screw base, diagnostic glass overlay and diagnostic filament mask |
| EX-V1-04 | `celebration-confetti-atlas.png` | Twelve sprites, four each in gold, muted teal and cream |
| EX-V1-01 | `curiosity-question-mark.png` | Brass sprite with separate dot |
| EX-V1-07 | `investigation-magnifier.png` | Brass frame and handle, matched aperture mask and grip pivot |
| EX-V1-09 | `knowledge-book.png` | Isolated book with two proposed hand supports. Held use stays deferred. |
| EX-V1-10 | `affection-heart.png` | Isolated enamel and brass heart |
| EX-V1-05 | `surprise-exclamation-mark.png` | Brass sprite with separate dot |
| EX-V1-02 | `thinking-spheres-atlas.png` | Three native-size spheres with display normalization metadata |

The first five rows cover the six planned files. The remaining five files are the approved KWK-11B.3B.1 expansion. [Intake report and diagnostics](KWK-11B3C1-asset-intake-report.md)


## KWK-12A cinematic cue plan

> Superseded creative specification. See [final artwork and capability use](#final-artwork-and-capability-use) and the [implemented narration map](KWK-11A-narration-and-direction.md#story-and-performance).

**Approved for visual staging.** This is the shot and artwork direction for the existing [visual cue IDs](audio-sync/visual-cues.json), joined to all 29 [source subscene windows](audio-sync/cue-subscenes.json). The [KWK-12B implementation](#kwk-12b-artwork-intake-and-visual-staging) uses the six supplied PNGs for A03. For delivery, add 5 s to every source window from S02 onwards and use the JSON frame bounds at 30 fps. [Readiness and branded timing](KWK-11A-narration-and-direction.md#kwk-12a-production-readiness)

### Staging and safe areas

- Compose at 1920 × 1080. Room palette: cream `#F2E3CC`, coffee wood `#634435`, muted teal `#52796E`, honey `#C69A59`. Preserve the v02 brass and R2 face. Light from camera right with soft fill and a consistent shadow/contact line. The topic sequence inherits the room light and palette.
- Coordinates are normalized 0–1. A mascot placement gives its ground anchor `(x, y)` and rig scale. Keep the whole projected silhouette, steam headroom, hands and effects within x=.07–.93 and y=.08–.92. Keep essential objects inside those bounds. Margins below are layout targets to validate after camera projection.
- Reserve the fixed screen-space caption band x=.10–.90, y=.85–.92 when captions are present. The **room** gives the coffee x=.10–.40 and keeps the landing, hands and footsteps unobstructed at x=.50–.80. The **topic field** protects x=.10–.60, y=.20–.75 and gives the observer the right side. The **naming layout** protects x=.10–.53, y=.28–.66 for the live Tamil bubble, with a gap to the face and effect. Reserve the full wave silhouette through the end of **farewell**. A06 uses the supplied clip framing.
- Within a continued appearance, keep a shared source-clock track and opt each cue into Rich or Supporting Mode. Give a held look a small motivated gaze shift, blink, breath/weight change or brow release about every 2–3 s. Keep the contact and reaction peaks quiet enough to read. Explicitly clear preset accessories when the art column calls for none.
- Camera percentages are starting points for focused review. Use one small push or release per sustained passage (roughly 2–5%), with holds through greeting contact, planted steps, illumination peak and the naming read. Use motivated match cuts for major changes in scale or position, maintaining the table line and screen direction. Keep the live Tamil in screen space with bundled Noto Tamil and `lang="ta"`. Validate art, movement and effect footprints over the full shot, including ramps and transitions.

### S01 · A visitor at the table · A01 · 00:00.000–00:28.800 source

The viewer arrives at the table before the guest does. The mascot is concealed for all four cues, with no mascot gaze, locomotion or accessories. Keep the room and caption clearances throughout.

| Cue and source time | Spoken anchor | Picture, staging and transition |
| --- | --- | --- |
| S01-01 · 00:00.000–00:08.100 | <span lang="ta">வணக்கங்க</span> / Coffee with Kamala | Eye-level wide view in warm morning light. A little steam and an open seat share the frame. Hold through the greeting, then ease the viewer's attention toward the cup. |
| S01-02 · 00:08.100–00:18.120 | <span lang="ta">ஒரு கப் காப்பி கொடுத்து</span> | Favor the brass coffee set in the left field. Ease in by about 4% across the act of offering coffee, then hold on the steam. Leave the right-hand place readable in depth. |
| S01-03 · 00:18.120–00:26.200 | <span lang="ta">ஒரு வித்தியாசமான விருந்தாலி</span> | Let the coffee slide to the edge of attention as the framing favors the empty place to its right. A soft pool of existing window light draws the eye to the future landing. |
| S01-04 · 00:26.200–00:28.800 | <span lang="ta">வாங்க நீங்களே பாருங்க</span> | Hold that space and let the invitation finish. Hard cut to A06 at verified candidate frame 864. Play the complete official intro with its embedded audio, then hard cut back to the matching right-hand side of the table. |

### S02 · Reveal and greeting · A02 · 00:28.800–00:36.640 source

Rich Mode at the same table. Start at ground (.59,.805), scale .87 from the focused review, subject to the hand and caption envelope. Give the eyes and palms a quiet background. All three cues use no accessory.

| Cue and source time | Spoken anchor | Picture, staging and transition |
| --- | --- | --- |
| S02-01 · 00:28.800–00:30.260 | <span lang="ta">அட வந்தாச்சா</span> | Hold the room after the cut and begin the short offset entrance on the listened onset. Ease in over about .40 s with a small landing compression, then a warm lift to audience gaze. Stay in the matched medium framing. |
| S02-02 · 00:30.260–00:33.980 | <span lang="ta">எல்லாருக்கும் ஒரு வணக்கம் சொல்ல பாக்கலாம்</span> | Stay planted. Acknowledge the prompt with a slight lift, bring both palms together under the mouth, bow shallowly through the spoken greeting, return upright and release. Carry warmth toward the viewer with lowered eyes during the bow. Hold camera and scale through the full contact and release. |
| S02-03 · 00:33.980–00:36.640 | <span lang="ta">என்ன அழகா வணக்கம்</span> | Accept the compliment with a smile, then glance toward the available tabletop space. After the hands release, use the tested two-step path toward (.638,.805) at .87, about 2.2 s including the weight transfer and settle. This makes room for the coffee as it becomes the subject. Continue the appearance into S03. |

### S03 · Getting to know the guest · A02 · 00:36.640–01:03.760 source

Rich Mode on the same ground line. Stay at (.638,.805), easing from .87 to .78 after both feet plant. Establish one reaction at a time and let it resolve into the next look. Keep the caption band and coffee silhouette clear.

| Cue and source time | Spoken anchor | Picture, staging and transition |
| --- | --- | --- |
| S03-01 · 00:36.640–00:41.000 | <span lang="ta">இதுக்கும் காபி … ரொம்ப பிடிக்கிமாங்க</span> | Let the body's landing settle before widening to the medium frame. Look left to the cup, soften the brows and share the smile with the audience. Feet and hands rest. No accessory. |
| S03-02 · 00:41.000–00:47.000 | <span lang="ta">புதுசு புதுசா விஷயங்களை தெரிந்துக்கிறதுல அவ்வளவு ஆர்வங்க</span> | Eyes lead a small curious lean into the conversational space left of the face. Hold long enough for a blink, then ease upright with a quick audience glance. Hold the medium frame. No accessory. |
| S03-03 · 00:47.000–00:51.000 | <span lang="ta">ஏதாவது ஒரு கேள்வி கேட்டா உடனே யோசிக்க</span> | Brief inward pause, eyes drift up-left and a hand rises near the chin. Ease off the hand before the next realization. Hold framing and the ground line. No thought bubbles. |
| S03-04 · 00:51.000–00:55.000 | <span lang="ta">பதில் தெரிஞ்சிட்டா முகத்தில் வர சந்தோஷத்தை</span> | The answer lands as a little recognition that opens into a warm smile. Trial the existing bulb as the only accessory here, near the approved scene-anchor side with a short glance toward it before returning to the viewer. Align the authored light peak (+1.78 s, with the existing ramp) to the listened answer beat, retain the fade through recovery and keep the camera fixed. If placement or timing obscures the smile or crowds S03-05, use the smile and brow lift alone. |
| S03-05 · 00:55.000–01:00.000 | <span lang="ta">நாம சொல்ற விஷயத்தை கேட்டு ரொம்ப ஆச்சரியப்படுங்க</span> | Receive the story with a brief widen and small recoil, then lean back toward Kamala's conversational space. Stay planted. Hold the camera, easing the face as the surprise passes. No accessory. |
| S03-06 · 01:00.000–01:03.760 | <span lang="ta">சில நேரம் நம்முடன் சேர்ந்து சிறிக்கும்</span> | Give one restrained chuckle with a diminishing recovery, then look toward the picture field. Hold the body mark. At the scene boundary, open the view to A03 with a room-to-topic match using the same screen direction, without a traveling scale change. No accessory. |

### S04 · Future stories together · A03 · 01:03.760–01:22.600 source

Supporting Mode, projected right-side placement near (.79,.805), scale .42. Use one continuous topic field to the left as if Kamala is laying out the stories on the same table. Give eyes time to reach each new target and let one small nod punctuate the sequence. Keep feet planted and hands quiet. No mascot accessory. Hold the camera for the short topic list and reserve the topic and caption rectangles for all seven beats.

| Cue and source time | Spoken anchor | Picture, staging and transition |
| --- | --- | --- |
| S04-01 · 01:03.760–01:11.560 | <span lang="ta">நம்மைக்கூட இந்த செல்ல விருந்தாலையும்</span> | Open the left field on the room's warm surface. Warm audience gaze first, then look to the first empty slot, with a small acknowledgement of the invitation. Settle the wider framing before the list begins. |
| S04-02 · 01:11.560–01:13.640 | <span lang="ta">நம்ம பேசு கதைகள்</span> | An open-page silhouette appears in the upper-left slot. The eye line lands on it, with a tiny curious lift. Leave the page readable without lettering. |
| S04-03 · 01:13.640–01:15.680 | <span lang="ta">ஸ்வாரசியமான தகவல்கள்</span> | Reveal a single fact glint in the upper-middle slot, distinct from the earlier discovery bulb. Shift gaze to it and let the open page recede slightly. |
| S04-04 · 01:15.680–01:16.640 | <span lang="ta">ஆன்மீகம்</span> | Reveal an agal vilakku with a single warm flame in the upper-right slot of the art field. Keep a quiet look across the art; give the lamp a readable silhouette through the next reveal. |
| S04-05 · 01:16.640–01:17.440 | <span lang="ta">அறிவியல்</span> | Light up a simplified orbit in the lower-left slot. Drift the gaze across the row change instead of snapping on this short window. Keep the camera static. |
| S04-06 · 01:17.440–01:18.440 | <span lang="ta">வாழ்க்கை</span> | A domestic doorstep appears in the lower-middle slot. Give it a steady outline through the next beat. Keep the eyes generally on the field. |
| S04-07 · 01:18.440–01:22.600 | <span lang="ta">அனுபவங்கள் … ரசிக்கப் போறார்கள்</span> | Reveal a gently winding path in the lower-right slot, then hold all six motifs together so they can be read. Return warmth to the audience as the field recedes and match to the naming medium. |

### S05 · Help name the guest · A04 · 01:22.600–01:42.640 source

Rich Mode. Reframe to (.72,.805), scale .55 on a tabletop match, then stay planted. Keep the left CTA rectangle and caption band clear. The audience should feel invited to answer the guest directly.

| Cue and source time | Spoken anchor | Picture, staging and transition |
| --- | --- | --- |
| S05-01 · 01:22.600–01:28.240 | <span lang="ta">நம்ம புது நண்பருக்கு இன்னும் பேர் வைக்கல</span> | Let the topic field resolve back to quiet room tones. Hold a warm audience look, then lift the brows slightly as the naming problem becomes clear. A small push may finish before the question. No accessory. |
| S05-02 · 01:28.240–01:32.460 | <span lang="ta">என்ன பேர் வைக்கலாம்</span> | On the question, try one short registered question mark and a curious half-tilt. Keep it above the shoulder, separated from the face and caption band. Eyes briefly follow it, then reopen toward the viewer. Clear it before the CTA. Hold frame. |
| S05-03 · 01:32.460–01:37.080 | <span lang="ta">ஒரு அழகான பேரை … கமெண்ட்ல சொல்லுங்க</span> | Reveal the live Tamil bubble in the left field on the request. Look toward the bubble, then back to the audience. A small open-body acknowledgement is enough. No accessory. Keep the bubble still and the full line readable. |
| S05-04 · 01:37.080–01:42.640 | <span lang="ta">ஒரு போருத்தமான பேரை தேர்ந்து எடுக்கலாம்</span> | Let the bubble linger through the promise to choose a name. A warm nod and blink carry the hold; fade the bubble in time for the return to the room. Keep the movement on the eyes and brows; no accessory. |

### S06 · Invitation and goodbye · A05 · 01:42.640–01:58.500 source

Rich Mode at the same table. Match to a slightly closer closing medium, around (.69,.805), scale .60. Stay planted and leave headroom for the wave. Use the room caption band and keep the farewell silhouette clear. No accessory across the scene.

| Cue and source time | Spoken anchor | Picture, staging and transition |
| --- | --- | --- |
| S06-01 · 01:42.640–01:49.780 | <span lang="ta">உங்களுக்கும் புது நன்பர ரொம்ப புடுச்சிருக்கும் … நீங்களும் வரவேர்க்கிறீர்கள் தான் வாங்க</span> | Return to the warm tabletop. Listen toward Kamala, then welcome the audience with softened brows, direct gaze and a small weight settle. Leave additional space around the uncertain recovered wording. A slight camera touch can finish before the signature line. |
| S06-02 · 01:49.780–01:52.020 | <span lang="ta">இனிமே எல்லாரும் சேர்ந்து</span> | Bring the gaze to the audience and release the hands down. A light nod anticipates doing things together. Hold the framing through the following paired reactions. |
| S06-03 · 01:52.020–01:53.440 | <span lang="ta">லைட்ட சிரிப்போம்</span> | One light chuckle pulse and an amused eye line to the audience. Let the body recover before the thinking line. |
| S06-04 · 01:53.440–01:55.100 | <span lang="ta">டீப்ப யோசிப்போம்</span> | A concise up-left look and a small half-lift of the near hand, then lower the hand and look back up to the audience. Let the look carry the beat if the hand cannot recover cleanly. |
| S06-05 · 01:55.100–01:58.500 | <span lang="ta">மீண்டும் மீண்டும் சந்திப்போம் … நன்றி, வணக்கம்</span> | Save a small, warm wave for the listened farewell. Time its release so the settled audience-facing final image survives the six silent frames and the first 15 frames of the official outro picture dissolve. Keep the outro clip's embedded audio from its first frame. |

The phrases are working excerpts from the cue sheet, including its ASR uncertainties. Approve the displayed CTA separately. The current screen-copy proposal is <span lang="ta">ஒரு அழகான பேரை கமெண்ட்ல சொல்லுங்க!</span>.

## KWK-12A artwork audit and missing assets

> Superseded creative specification. See [final artwork and capability use](#final-artwork-and-capability-use) and the [implemented narration map](KWK-11A-narration-and-direction.md#story-and-performance).

| Asset | Available now | Production requirement |
| --- | --- | --- |
| A01 / A02 / A05 · Coffee room | [FilterCoffeeSet](../../illustrations/FilterCoffeeSet.tsx), procedural [review tabletop](KWK11BReview.tsx) and canonical v02 performer. Existing review media establishes scale and camera side. | Build one episode room and tabletop with near/mid/back layers, level contact line, shadow and three crops. Implement in React/SVG with local art. Use the optional background plate only if the focused layout review needs more environmental detail. |
| A03 · Six motifs | [OrbitStudy](../../illustrations/OrbitStudy.tsx) can be simplified for science. [Cinematic-v1 knowledge book and related effects](../../../public/shared/mascot/characters/KWK-CH-001/v02/cinematic-v1/manifest.json) are available for internal comparison. | Author the missing topic field, open-page silhouette, fact glint, agal vilakku, doorstep and path in episode-local SVG. Simplify the existing orbit into the same visual weight. Review the agal vilakku silhouette for cultural legibility. All six remain visible in the final topic hold. |
| A04 · Invitation | Registered question artwork and bundled Tamil font. | Author one episode-local bubble and live Tamil CTA with the approved wording. Test line break, contrast and separation from captions and eyes at 1080p. |
| A06 · Branding | Supplied intro and outro, both verified at five seconds. | Use the existing clips and branded handoff. |
| Shared character and effects | Canonical v02/R2, polished Vanakkam and discovery, and existing supporting gestures. The [cinematic-v1 pack](../../../public/shared/mascot/characters/KWK-CH-001/v02/cinematic-v1/manifest.json) supersedes the historical six-file generation queue. | Use the approved baseline for internal production. Artwork release rights remain in the [existing ledger](../../../docs/KWK_HANDOFF.md#kwk-10f-approval-and-provenance). |

### Generation prompts for optional artwork

The required gaps are episode-local layout and vector art. These prompts are for a conditional image-generation pass if the focused art review calls for a richer background or icon finish. Keep composition, lettering, diagrams and culturally specific linework editable. Use repository intake and provenance review if generated art is commissioned.

- **A01/A02/A05 room plate.** “Single 16:9 landscape illustration of a modest lived-in Tamil home in warm morning light, eye level just above a polished coffee-brown wooden table. Soft cream limewashed rear wall, a small muted-teal window detail in the left third, warm daylight from image right, gentle depth and fine painted wood grain. One level tabletop from y≈.74 through the lower edge, empty across the frame, with a calm bright wall behind x≈.50–.80 for a live performer and hand silhouettes. Keep the bottom quiet for captions. Frame wide enough for a 5% inset crop. Deliver 1920 × 1080 or larger, sRGB. No characters, vessels, coffee, steam, heavy cast shadows, writing, brands or watermark.”
- **A03 optional motif finish.** “Isolated single-object illustration, square 512 × 512 sRGB transparent PNG with 12% clear padding. Warm cream highlights, muted teal details, coffee-brown outlines, soft honey accent and a light upper-right key. Strong silhouette readable at 160 px, restrained ink-and-painted shading, no text, digits, border, character, branding, cast backdrop or watermark. Make each requested subject a separate image in identical camera elevation: an open unlettered cream book angled slightly toward the viewer for stories; one four-point brass glint for interesting facts; a quiet domestic doorstep with muted-teal frame and one wooden threshold for everyday life; a winding path receding between two low banks for experiences.” Keep science as the existing orbit-derived diagram and draw the single-spout terracotta agal vilakku locally. Keep the CTA in DOM/SVG.

## KWK-12A episode-specific capability gaps

> Superseded creative specification. See [final artwork and capability use](#final-artwork-and-capability-use) and the [implemented narration map](KWK-11A-narration-and-direction.md#story-and-performance).

| Narrative need | Existing substitute or decision | Smallest extension if picture review establishes a need |
| --- | --- | --- |
| Natural entrance and short placement walk | Existing offset entrance, two planted steps and a post-settle reframe. Preserve the approved front-facing stylization. | None for the proposed staging. |
| Clear joined palms and friendly farewell | Approved polished Vanakkam and existing wave. Hold a medium shot through hand contact; the approved wrist crease may be visible in tighter crops. | None for the proposed staging. |
| Fresh look from thought to discovery | Existing near-chin gesture and cue-local bulb illumination, with face-only realization as fallback. No surface pickup or held book is called for. | None. If the existing light ramp cannot land cleanly after the listened cue, stage the face-only beat. |
| Attention across the topic list and a readable CTA | Supporting Mode with authored gaze and protected rectangles, followed by audience gaze in Rich Mode. Existing camera sampler plus episode-local SVG/DOM layout. | None. Use longer shared gaze between tightly spaced topic words and maintain the overlay in screen space. |

The direction requires no shared mascot extension. Source-clock choreography, art and safe-area tuning belong to EP03. [Capability reference](../../../docs/MASCOT_CAPABILITY_REFERENCE.md#kwk-11b3c3-continuous-performance) · [Approved limits](KWK-11B3C2-integration-report.md#accepted-limitations-and-future-work)

## KWK-12B artwork intake and visual staging

> Historical production evidence. See [final artwork and capability use](#final-artwork-and-capability-use) and the [implemented narration map](KWK-11A-narration-and-direction.md#story-and-performance).

**READY FOR EP03 ARTWORK AND VISUAL STAGING REVIEW** · 11 December 2026

### Shared artwork intake

Inspected the contents of all six developer-supplied ChatGPT Image Generation PNGs in the external `KWK-12-Artwork` folder. The subjects and incoming filenames matched the requested mapping. Each original remains in place and has one byte-identical repository copy. The [shared manifest](../../../public/shared/artwork/topics/v1/manifest.json) owns the asset IDs, English and Tamil names, versions, palettes, paths, source names, exact SHA-256 hashes and staging approval. Original generation prompts, dates and publication clearance are unrecorded.

All six decoded as 8-bit RGBA at 1254 × 1254, aspect ratio 1:1. Each contains fully clear, partially transparent and fully opaque pixels. The visible silhouette was checked against three solid backgrounds and at 160, 96 and 56 pixels. No visible checkerboard, watermark, opaque rectangular backdrop, clipped subject, detached edge debris or objectionable halo was found. At the outermost source rows or columns the maximum recorded alpha was 2 out of 255. The composition frames at alpha ≥16 with a 16-pixel guard, clamped to the canvas. This crops padding at display time and keeps the source RGBA and aspect ratio. It also keeps the book proportionally wide, and the two detailed landscapes proportionally taller than the book.

| Subject and canonical filename | Visible bounds at α ≥16 | Fully clear | Small-scale result |
| --- | ---: | ---: | --- |
| Teal storybook · `topic-stories-v1.png` | 1173 × 770 | 62.0% | Open-page silhouette survives at 56 px. Page ornament recedes. |
| Sapphire discovery sparkle · `topic-interesting-facts-v1.png` | 919 × 986 | 78.5% | Primary and satellite glints separate at 56 px. |
| Terracotta agal vilakku · `topic-spirituality-v1.png` | 975 × 828 | 71.4% | Bowl, wick and flame read at 56 px. Relief is clearer at 96 px. |
| Indigo and silver atomic model · `topic-science-v1.png` | 991 × 1012 | 73.7% | Nucleus and orbit silhouette survive at 56 px. Thin pale arcs are clearer at 96 px. |
| Tamil home entrance and kolam · `topic-life-v1.png` | 1197 × 1157 | 27.2% | Roof and doorway survive at 56 px. Kolam and trim need the larger staging. |
| Burgundy foliage and winding path · `topic-experiences-v1.png` | 1211 × 1202 | 29.6% | Tree and path survive at 56 px. Foliage and distant hills need the larger staging. |

**EP03 background decision.** Warm cream `#F2E3CC` gave the most consistent dark-edge separation for teal covers, terracotta forms and burgundy foliage, with editable dark Tamil type. Coffee brown subdued those edges and muted teal reduced separation around the book cover and nearby green details. The EP03 room retains coffee brown below the art and muted teal in the window. The cup uses the existing copper material to give the gold mascot and gold accessories their own color emphasis.

### Full HD review

Open `KWK-EP03-CinematicStaging` in Studio. The [production composition](Episode003Staging.tsx) uses Mother's original MP3 and the official branded wrapper. [Episode staging cues](staging-timing.ts) own the performer track and reference the existing subscene windows. The room returns to the anticipation framing for the entrance. Each topic gets a large feature view, then recedes into the upper field as the next arrives. A matched cut opens into the six-topic hold with its own Tamil label positions. The gold mascot stays in Supporting Mode to the right, clear of both artwork and labels. The naming copy uses the two approved Tamil lines in the bundled Noto fonts.

| Evidence | Delivery frames or output |
| --- | --- |
| Six-asset artwork contact sheet | [Artwork contact sheet](../../../renders/kwk12b/artwork-contact.jpg) |
| Small-scale examination | [160, 96 and 56 px comparison](../../../renders/kwk12b/small-scale.jpg) |
| Background and alpha examination | [Cream, brown and teal comparison](../../../renders/kwk12b/background-comparison.jpg) |
| Four opening framings | 121, 393, 665, 825 · [Opening contact sheet](../../../renders/kwk12b/opening-contact.jpg) |
| Entrance, Vanakkam and personality | 1031, 1112, 1339, 1418, 1591, 1735, 1819, 1976 · [Performance contact sheet](../../../renders/kwk12b/performance-contact.jpg) |
| Individual topic reveals | 2313, 2375, 2436, 2465, 2489, 2519 · [Six feature frames](../../../renders/kwk12b/topic-reveals.jpg) |
| Progressive reveals with original narration | 2286–2627 · [11.4-second Full HD excerpt](../../../renders/kwk12b/topic-sequence.mp4) |
| Combined composition with v02 Supporting Mode | 2587 · [Full HD combined layout](../../../renders/kwk12b/topics-combined.png) |
| Naming, signature gestures and farewell | 2830, 2962, 3528, 3573, 3644, 3705 · [CTA and farewell contact sheet](../../../renders/kwk12b/naming-and-farewell.jpg) |
| Branding handoff | [First official intro frame at 864](../../../renders/kwk12b/intro-first.png) · [Closing hold at 3705](../../../renders/kwk12b/closing-hold.png) · [Official outro dissolve at 3718](../../../renders/kwk12b/outro-dissolve.png) |

The stylized procedural room establishes lighting, prop position and screen direction for review. If the picture review calls for richer period or material detail, the [optional room plate brief](#generation-prompts-for-optional-artwork) is ready for approval. It should match the tested eye-level table line, the teal window on the left, the soft right key and the quiet guest area. Keep baked coffee, character, labels and contact shadows out of the plate so those layers remain independently placeable. The existing illustrated room is the active staging background.

### Verification

The 1920 × 1080, 30 fps Studio registration spans 3,861 delivery frames and appears in the 80-composition Studio inventory. The 29 selected stills use that composition at native size. The final source picture and first hold frame are pixel-identical. The narration excerpt contains 342 AVC frames and AAC audio. Against the source at 71.200 seconds, decoded narration has 0.999461 zero-lag correlation and a −0.0074 dB RMS difference. The track compiler reports zero violations of mascot placement, safe bounds and protected areas. Visual inspection covered art edges, the combined hold, readable Tamil labels and CTA, the occupied and empty room framings, and separation of art and accessories. Typecheck, all 136 tests and Git whitespace validation passed. [Studio metadata and frame index](../../../renders/kwk12b/stills.log) · [Media and source verification](../../../renders/kwk12b/verification.json) · [Regression tests](../../../renders/kwk12b/tests.log) · [Typecheck](../../../renders/kwk12b/typecheck.log)

## KWK-12C full cinematic review

> Historical production evidence. See [final artwork and capability use](#final-artwork-and-capability-use) and the [implemented narration map](KWK-11A-narration-and-direction.md#story-and-performance).

**READY FOR EP03 FULL CINEMATIC REVIEW.** · 11 December 2026

The developer approved KWK Topic Artwork Pack V1 for production use. All six registered PNGs retain their source pixels, presentation windows and SHA-256 values. EP03 uses the approved v02/R2 mascot with the existing cinematic artwork and polish. Episode-local direction uses the approved rig, cue compiler and branded assembly. [Topic manifest](../../../public/shared/artwork/topics/v1/manifest.json) · [Approved mascot baseline](KWK-11B3C2-integration-report.md#kwk-11b3c3r1-final-cinematic-polish)

### Review package

| Deliverable | Local evidence |
| --- | --- |
| Full HD branded episode review | [Review MP4](../../../renders/kwk12c/KWK-EP03-Full-Cinematic-Review.mp4) |
| All 29 subscenes and branding handoffs | [Scene contact sheet](../../../renders/kwk12c/scene-contact-sheet.jpg) |
| Full topic sequence including Supporting Mode lead-in | [Topic excerpt](../../../renders/kwk12c/topic-sequence.mp4) |
| Six-topic layout, 1920 × 1080 | [Combined layout PNG](../../../renders/kwk12c/topics-combined.png) |
| Interior intro listening review | [Excerpt from 00:24.800 to 00:38.800](../../../renders/kwk12c/intro-seam-listening-review.mp4) |
| Choreography and technical evidence | [29-subscene index and compiled cues](../../../renders/kwk12c/choreography-index.json) · [Media verification](../../../renders/kwk12c/verification.json) |

### Choreography and synchronization

| Subscenes | Picture and acting |
| --- | --- |
| S01-01–04 | Establish the room, cut to copper and coffee-surface detail, drift the cup toward the edge to reveal the empty guest space, then push toward the entrance position. The four views share the tabletop and screen direction, with continuous source-clock steam and a changing pool of light. The mascot stays concealed through the hook. |
| S02-01–03 | Short entrance, warm eye contact, polished joined-palm Vanakkam with bow and release, then a planted two-step walk. |
| S03-01–06 | Settle from the walk, glance at the coffee, lean in with curiosity and think. Time one discovery bulb and brass reflection to the answer, then use face and body for surprise and amusement. Reframe to the supporting position before the next scene. |
| S04-01–07 | Change focus from audience to artwork. Reveal stories, interesting facts, spirituality, science, life and experiences in source order. The mascot is 0.59 scale, about 1.40× the KWK-12B supporting size, with selective nods and changes in eye target and expression. Outgoing feature labels clear before the new label appears. Feature science within its 24-frame window and retain it in the accumulation and combined layout. Six 38 px Tamil labels fade in once the art has gathered. |
| S05-01–04 | Ease into the closer naming position, think about the question, indicate the approved Tamil CTA, then return to the audience while the two lines hold. The smaller body cue uses the existing pointing arm and hand. |
| S06-01–05 | Walk two steps toward the farewell position, lean in on the continuing invitation, then use the signature chuckle, thinking gesture and wave. The last source picture continues across the silent hold. |

The layout uses the same source time as the original narration. The intro occupies delivery frames 864–1013 and the second narration segment resumes on frame 1014. The six-frame hold occupies 3705–3710 and the outro starts at 3711 with the approved picture dissolve. No music was added. The existing [source-frame records and listening checklist](KWK-11A-narration-and-direction.md#intro-insertion-and-delivery-timing) own the timing.

### Regression and typecheck

All 137 tests pass, including the new full subscene-to-delivery round trip. Typecheck passes. Studio enumerates 80 compositions and reports the expected Full HD size, 30 fps and 3,861 frames for `KWK-EP03-CinematicStaging`. [Test log](../../../renders/kwk12c/tests.log) · [Typecheck log](../../../renders/kwk12c/typecheck.log) · [Studio and stills log](../../../renders/kwk12c/stills-final.log)

### Mascot cue and safe-area validation

The episode compiler checks every mascot frame for placement, travel, safe margins and protected content. It reports zero issues across 30 performances in one contiguous source-clock run after the intro, including one bulb and two planted walks. The original rehearsal cue sheet passes `npm run mascot:qa`. Native-size samples show the approved Tamil glyphs, the cleared feature labels on both sides of the science handoff and the invitation inside the protected field. [Compiled subscene and performance index](../../../renders/kwk12c/choreography-index.json) · [Layout inspection](../../../renders/kwk12c/layout-inspection.jpg)

### Asset resolution and deterministic frames

All six PNGs match the intake originals, the registered digests and the Remotion bundle copies. The bundle resolves the original narration, official bookends and both Noto Tamil fonts with byte-identical copies. Independent browser sessions produce pixel-identical native-size coffee, combined-topic and naming frames. The last narration picture and the first hold frame match exactly in the direct stills. [Repeated frame index](../../../renders/kwk12c/stills-final.log)

### Timeline and audio verification

The final MP4 contains 3,861 decoded H.264 pictures, an AAC track and a 128.700-second container. The final AAC packet's declared duration was trimmed by 192 samples at 48 kHz to drop 4 ms of mux padding. All 9,896 packet payloads, presentation times and decoding times match the Remotion output. The two narration sections correlate with the source at zero lag at 0.999941 and 0.999929, within 0.016 dB RMS. Both brand tracks correlate at 0.99997 or higher, within 0.011 dB RMS. The interior of the six-frame hold decodes to silence. [Final metadata and sync results](../../../renders/kwk12c/verification.json) · [Packet audit](../../../renders/kwk12c/duration-remux.json)

### Blank frames, cuts and static holds

The full-frame scan finds dark pictures only at the first two frames of the official intro. Cut candidates match the planned opening views, mascot reveal, topic and naming changes, rapid topic gather and return to the farewell view. The scan finds no run of near-identical pictures lasting three seconds. The stills and contact sheet show the short graphic dissolves, clear Tamil label changes and deliberate six-frame closing hold. [Picture scan](../../../renders/kwk12c/verification.json) · [Encoded contact sheet](../../../renders/kwk12c/scene-contact-sheet.jpg)

### Whitespace

`git diff --check` and a whitespace scan of the new TypeScript files pass.

### Reproduce the exact-duration review

Use the KWK-12C staging snapshot or retained KWK-12C bundle for these historical commands. The current Studio ID renders the enhanced staging.

```powershell
npm run render -- KWK-EP03-CinematicStaging renders/kwk12c/ep03-remotion.mp4 --concurrency=3
$kwkFfmpeg = 'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'
& $kwkFfmpeg -i renders/kwk12c/ep03-remotion.mp4 -map 0 -c copy -bsf:a 'setts=duration=min(DURATION\,6177600-PTS)' -movflags +faststart renders/kwk12c/KWK-EP03-Full-Cinematic-Review.mp4
```

The last command uses the review's measured 48 kHz AAC time base. The 6,177,600-sample boundary is 128.700 seconds.

### Remaining review items

- Human listening approval is pending for both sides of the interior intro at source 00:28.800 and for the exact spoken anchors. Review the short spirituality and science windows, the recovered welcome and the sign-off against the original narration. Picture approval and release decisions remain open.
- The procedural room has enough continuity to review the edit. The coffee insert reads clearly, while the wide, empty-guest and anticipation views still have simplified wall, wood and window materials. For a more cinematic finish, the missing asset is one overscan Tamil-room background with a separate foreground occlusion plate. The room should preserve the current tabletop line, lighting direction and open placement areas.

> Create a 3840 × 2160 overscan background of a modest Tamil home at morning coffee time. Compose an eye-level 16:9 table view with warm matte lime plaster, a recessed muted-teal timber window at image left, soft foliage bokeh outdoors, a restrained terracotta pot in a recessed niche at image right and a worn dark jackwood tabletop. Use oblique morning sun from the left window, softened mullion shadows, visible grain at a 2.4× crop and softer depth behind the table. Match the tabletop back edge near 71% of image height and keep the prop contact plane near 80% in the wide framing. Preserve quiet cream wall from center-left through center-right and empty tabletop at center-right for the guest. Supply a separate aligned transparent foreground layer with a muted teal cloth edge and a soft near-field silhouette confined to the bottom-left corner. Keep the cup, steam, contact shadows, character, text, marks and topics out of the plates.

- The approved front-facing walk and Vanakkam wrist treatment retain the [mascot baseline’s accepted limits](KWK-11B3C2-integration-report.md#accepted-limitations-and-future-work). Record the applicable mascot and artwork rights decisions before public use.

## KWK-12D.1 creative enhancement direction

> Superseded creative specification. See [final artwork and capability use](#final-artwork-and-capability-use) and the [implemented narration map](KWK-11A-narration-and-direction.md#story-and-performance).

**READY FOR EP03 CREATIVE ENHANCEMENT DIRECTION REVIEW** · KWK-EP · 11 December 2026

The opening makes the viewer a detective. One empty place at the coffee table becomes a clue to the guest, then becomes the place where viewers can suggest a name. The same notebook appears as a closed clue, an invitation into the guest's imagination and a place for names to come back to the room. The six topics have one continuous route through that imagination. The farewell returns to the invitation implied by the empty place.

Human review withheld picture lock on KWK-12C. This is proposed staging for review. Keep Mother's narration at source speed and gain, the interior intro at source frame 864 (00:28.800), the official branding and embedded audio, the 3,861-frame assembly, the approved Tamil CTA, the v02/R2 rig and all six approved topic PNGs. The audio treatment adds no music or effects. Keep the full character reveal after the intro. Exact spoken anchors and both intro joins still require human listening. [Timing and approvals](KWK-11A-narration-and-direction.md#intro-insertion-and-delivery-timing)

### Visual engagement audit and choreography

The audit maps every frame of the existing branded MP4 to the [assembly and 29 source cues](audio-sync/cue-subscenes.json). Picture evidence comes from the archived 3,861-frame decode report, the cue-indexed render stills and layout sheet, and the source/compiled choreography that specifies what changes between samples. The retained MP4 matched the recorded SHA-256. The first and last frames of the ranges below use delivery clock with an exclusive end. For a spoken cue after the intro, subtract 150 frames for the source clock. The approved audio remains the listening authority. [MP4](../../../renders/kwk12c/KWK-EP03-Full-Cinematic-Review.mp4) · [Decode report](../../../renders/kwk12c/verification.json) · [Frame sheet](../../../renders/kwk12c/scene-contact-sheet.jpg) · [Layout sheet](../../../renders/kwk12c/layout-inspection.jpg) · [Compiled choreography](../../../renders/kwk12c/choreography-index.json) · [Staging source](Episode003Staging.tsx)

**Idle flags** identify approximately four seconds or more with little semantic development. Ranges are editorial estimates from authored envelopes and sampled pictures. A cut to new information, a meaningful gaze exchange, a legible prop state change or an acting turn can carry a beat. Steam, blink, breathing, a continuous push and a fixed card with small pose fluctuations carry atmosphere. Keep a motivated reading or contact hold. Aim for a distinct narrative change every two to three seconds where a cue spans several clauses.

| Cue and delivery frames | Narration meaning | KWK-12C picture, changes and holds | Revised choreography |
| --- | --- | --- | --- |
| S01-01 · 0–243 | Welcome to Coffee with Kamala. | Establishing wide, coffee left, window and niche behind it. Small constant push, steam and brightening carry the whole shot. Mascot concealed. **Idle ~0–243 (8.1 s)** once the setup reads. | Glide past cloth and shutters into the room, then cut to a rim-height view as a strip of daylight exposes the empty second place. Hide the mascot. |
| S01-02 · 243–544 | Offer the usual cup of coffee. | Cut to 2.28× coffee detail. Steam, warm light and coffee surface sustain one insert; no guest acting or second clue. **Idle ~243–544 (10.0 s)** after the insert registers. | Macro on foam and brass, overhead on a second coaster, then short rack of attention to a closed, tabbed notebook. One ring settles on the coffee surface as the offering lands. |
| S01-03 · 544–786 | There is an unusual guest. | Cut to the empty right-hand place. Coffee remains visible; lateral drift and window light bring no new object or reaction. Mascot absent. **Idle ~544–786 (8.1 s)**. | Look across the room through a foreground leaf. A crescent-shaped reflection passes along the place setting. One brass question mark rises in the empty pocket, then resolves to thought spheres along the table edge. |
| S01-04 · 786–864 | Come and see for yourselves. | Slightly tighter version of the empty-place setup; illumination increases, with steam and another push. Mascot absent. Short anticipation, no additional four-second flag. | Hold low over the place setting. Eye line follows the last sphere toward the edge as the light settles on vacant space. Cut cleanly to the intro on frame 864. |
| S02-01 · 1014–1058 | The guest has arrived. | Hard return to the room, then the full warm, audience-facing performer enters beside the set. Entry carries the short beat; steam and fixed window behind. | Reveal in a medium-wide from the room's opposite screen pocket while keeping the table axis. Full figure emerges at the reserved place, plants and meets the lens. |
| S02-02 · 1058–1169 | Let's see it greet everyone. | Warm gaze, joined palms, bow, upright return. Same room framing and coffee; still architectural field. Contact and recovery carry the hold. | Stable performance medium showing wrists, joined palms and both feet. Let the face dip and return to the viewer. Leave the notebook and ambient details quiet. |
| S02-03 · 1169–1249 | What a lovely greeting. | Two steps toward the performance position; warm face and carried table view. Coffee and steam persist. No extended idle. | Return to a three-quarter composition of the table using foreground depth. Release the greeting, glance toward the cup, take two front-facing steps toward it and plant before the next look. |
| S03-01 · 1249–1380 | The guest loves coffee too. | Size eases down after walking, then warm gaze to coffee at source frame 1161. Same front stage, cup and steam. Distinct look within 4.37 s. | Compose a medium two-shot of guest and cup. Look down as coffee catches a warm glint, incline toward the cup, then look back with a small smile of recognition. |
| S03-02 · 1380–1560 | It is keen to learn new things. | Curious lean about 0.13–2.03 s into cue, gaze left into otherwise empty space. Cup and steam persist in the same front medium-wide. **Borderline idle ~1441–1560 (4.0 s)** after the lean. | Cut to a notebook insert on the curiosity clause. A cover opens and a blank tab lifts once. In the reaction medium, the guest tracks the tab, then opens its arms slightly toward the new clue. |
| S03-03 · 1560–1680 | It thinks right away when asked a question. | Ponder pose and gaze up-left to empty wall; no authored question or thought effect. Same coffee and held room. The ponder carries part of the four seconds. | Put a single brass question mark above the notebook on the question. Drop it before the hand rises into think and two or three brass spheres follow the upward gaze. Hold the final sphere for the turn into discovery. |
| S03-04 · 1680–1800 | Finding the answer makes it happy. | Bulb appears and brightens alongside recoil and a surprised expression; warm spill and steam in the same framing. It supplies development but reads primarily as another surprise. | Match the top sphere to the unlit bulb, look over and let the filament rise. Let brows lift briefly at recognition, then give the answer a visible delighted smile and hold. Keep the bulb treatment as the only major effect. |
| S03-05 · 1800–1950 | It is astonished by what we tell it. | Early recoil and surprise in the same medium-wide; no exclamation or new prop. **Idle ~1823–1950 (4.2 s)** as recovery settles into listening. | Tighten the reaction on the spoken surprise. One brass exclamation lands just outside the face and clears. Let eyes return to the story source and one notebook tab settle as attention replaces the startle. |
| S03-06 · 1950–2063 | Sometimes it laughs with us. | Authored chuckle, then drift and scale toward supporting corner; shared room and coffee remain. No four-second hold in this cue. | Catch the chuckle in a stable face-and-hands medium, then widen as a short planted move takes the guest toward the notebook's audience-side sightline. Recover before the topic transition. |
| S04-01 · 2063–2297 | The guest will join the channel's journey. | Room quiets, coffee disappears and soft glow rises. Supporting gaze goes audience → near left → eventual art pocket, with no visible object to justify the targets. Static front wide. **Low development ~2063–2297 (7.8 s)** despite the gaze turns. | Give the first look to the open notebook. Follow a single rising thought chain into a wide, deep-teal field; travel along an ivory route toward a closed pool of light, reserving the book PNG for its word. Settle the mascot at screen right. |
| S04-02 · 2297–2359 | Stories. | Book appears in left feature slot and gains a Tamil label. Mascot looks and nods. Room and glow stay fixed. | The route ends at a page-shaped light matte behind the intact book. Open the matte, label immediately, then travel horizontally toward one reflected spark. Use an attentive look rather than another presenting pose. |
| S04-03 · 2359–2420 | Interesting facts. | Blue glint replaces book in the same feature slot. Book parks in an upper row; curious look up. Quiet room unchanged. | Reveal the intact glint offset above the route; one separate small glint leads the vertical change. Let eyebrows lift and the gaze follow, then settle at the next shared anchor. |
| S04-04 · 2420–2449 | Spirituality. | Agal lamp replaces glint in the same slot, earlier icons park above. Warm look toward lamp; environment fixed. Under one second. | Shift the path into a still, indigo pocket. Lamp and Tamil label read on entry with a restrained warm halo behind the untouched flame. Pause the path and let the mascot's look soften. |
| S04-05 · 2449–2473 | Science. | Atom arrives over outgoing lamp briefly and drifts in same slot. Curious look; static room. At 24 frames the crossfade costs reading time. | Cut or use a very short alignment at a common hero anchor. Present the intact atom and label at full opacity on entry. Trace a faint partial arc behind it, with a held gaze through the 24 frames. |
| S04-06 · 2473–2503 | Life. | Doorway replaces atom and predecessors collect overhead. Warm look lower-left; no set change. | Match the orbit's sweep to an editable arch of light behind the intact doorway. Shift light toward a threshold and keep one clean, stable second for the label and warm reaction. |
| S04-07 · 2503–2628 | Experiences and enjoying them together. | Path/tree comes forward, then six images gather in a two-row grid. Mascot changes from amused look to warm audience nod. Room stays quiet. This cue has several changes within 4.17 s. | Pull back as the final path joins the earlier footprints into a single winding trail. Keep the experiences PNG prominent through its label. Earlier stops return as unlabelled distant memories. Look to the audience as the trail curves back into the room. |
| S05-01 · 2628–2797 | Our new friend has no name yet. | Gallery clears. Warm mascot moves slightly left and smaller, without a name-related object; quiet room and same wide. **Idle ~2667–2797 (4.3 s)** after placement. | Match the trail endpoint to ink curving onto a blank paper name card resting against the notebook. Show the blank clearly in an insert, then cut to the guest noticing the space that should hold its name. |
| S05-02 · 2797–2924 | What shall we call it? | Curious face and think pose; one question mark beside the mascot. No empty thought bubble or visible selection problem. Room and camera unchanged. | A short thought chain opens a visibly empty name bubble in the left field. The guest looks into it, then directly at the viewer. Show one question mark by the tail and clear it ahead of the CTA. |
| S05-03 · 2924–3062 | Suggest a lovely name in the comments. | Two-line static card fades in at left; warm gesture points to it from the same wide room. **Idle begins ~2990** after the pointing gesture resolves and crosses into the next cue. | Use the same bubble for the exact approved two lines. Point once toward the prompt, release the hand, then return gaze to camera. Keep the card and its surroundings quiet while reading. |
| S05-04 · 3062–3229 | We will choose a fitting name. | Same card, warm pose, nod at ~3122, fade near the end. The preceding still card and release run **~2990–3122 (4.4 s)**. Retain reading time and give the extended hold a purpose. | Give a small acknowledging nod on the promise. After a full clean read, a few gold and cream confetti pieces lift in a dark side pocket as thanks for taking part. The name line stays blank and clears with the bubble. |
| S06-01 · 3229–3443 | You probably like the new friend too; come welcome it. | Cut back to bright room and cup; two small steps, warm gaze away from viewer; remaining footage keeps a fixed large room around the small mascot. **Idle ~3283–3443 (5.3 s)** once the steps finish. | Return through the thought-bubble match to the room. Show the second place setting now belonging to the guest, then move to a closer warm welcome as the guest opens its stance to the viewer. Let the welcome advance from cup → new friend → lens. |
| S06-02 · 3443–3511 | From here on, we'll all be together. | Warm lens gaze and lean-in amid same cup, room and wide composition. Short gesture carries the line. | Stable shared-table medium. The guest opens its hands toward the empty audience-side place and holds a direct look, inviting the viewer to join the pair. |
| S06-03 · 3511–3553 | We'll laugh a little. | Small chuckle and amused expression in same wide, cup and steam. Short beat with a clear action but small silhouette. | Hold a closer angle for the signature chuckle, with visible cheek and shoulder change. Settle as the line hands off to thought. |
| S06-04 · 3553–3603 | We'll think deeply. | Hand rises to think in same wide room; gaze/expression turn inward. No visual callback. | Keep the reaction angle. Near-chin thought gesture and brief upward glance; one small sphere echoes the opening mystery and clears before the sign-off. |
| S06-05 · 3603–3705 | See you again, thank you and Vanakkam. | Warm lens address, wave and hands-down settle. Same wide room, steam and cup through the final source frame. | Medium farewell, small wave on the promise to meet again. Resolve and use a compact joined-palm acknowledgment on the final greeting if listening confirms enough time. Hold settled contact for the existing branded handoff, with the smaller wave and bow treatment as fallback. |

| Delivery frames outside the 29 narration cues | Existing picture and proposed treatment |
| --- | --- |
| 864–1014 | Five-second official intro. Preserve its internal animation and audio, with clean joins and the performer absent. |
| 3705–3711 | Six-frame silent closing hold, identical picture to frame 3704. Intentional. |
| 3711–3726 | First 15 frames of the official outro carry the existing dissolve from the held picture; outro audio begins at 3711. |
| 3726–3861 | Official outro continues to its last frame. Its own branded holds are outside the episode idle flags. |

**EP02 benchmark.** Time Machine S01 moves from workshop scale to a callback on the hero shot, a control-panel insert with mechanical activation, letters and messages, then a bilingual reveal and a clock/portal payoff. Each change yields new information and shares a motivating object or motion with its neighbor. EP03 borrows that editorial logic. The room and notebook tie together wide, overhead and close views. The empty place becomes a mystery, the notebook becomes a route through future subjects, and the route returns to the empty name. Use the slower holds for Vanakkam and the comment invitation, with a faster run on the narrated topic list. [Approved EP02 storyboard](../002-generations/STORYBOARD.md) · [Time Machine source](../002-generations/scenes/S01Opening.tsx) · [Final EP02 review evidence](../002-generations/KWK-02F-FINAL-PRODUCTION-REPORT.md)

### Opening hook storyboard

These are candidate picture changes inside the existing cue windows. Seconds here use the source clock, which matches delivery before the intro. Shift internal beats to the spoken syllables during listening review.

| Source seconds | Panel and framing | What the viewer learns |
| --- | --- | --- |
| 0.00–2.60 | Wide from behind the near cloth edge and a leaf. Move laterally to reveal a jackwood tabletop, timber window and shelf. Light comes from the left. | We are being welcomed into a lived-in Tamil coffee room. |
| 2.60–5.40 | Window-side detail of slatted light crossing the tabletop. It leads to the edge of a place setting while the clock, books and radio establish depth. | The table has been laid with care. |
| 5.40–8.10 | Cut to rim-height across two settings. Steam crosses the occupied foreground; a second coaster catches daylight. | A place is waiting for someone. |
| 8.10–11.40 | One coffee macro. See the rim, a foam ring and the first readable steam curl. | This is the familiar offer of coffee. |
| 11.40–14.70 | Overhead tabletop insert. A moving window-shadow edge uncovers the second coaster and a blank name card. | The other place belongs to an unidentified guest. |
| 14.70–18.13 | Short lateral reframe toward the closed notebook and its coloured tabs. The offering remains at the edge of frame. | Whoever is coming has something to share. |
| 18.13–21.00 | Low three-quarter view toward the empty setting. A small curved glint travels across the wood, motivated by the window and coffee brass. | The expected guest may be unusual. |
| 21.00–23.70 | A single, readable golden question mark appears over the second setting. Hold, then let it clear. | The viewer is invited to guess. |
| 23.70–26.20 | A short chain of thought spheres traces a route around the notebook toward the visible table edge. Keep the room still enough to read the trace. | The clue leads to the open place. |
| 26.20–28.80 | Frontal low anticipation. The last sphere dissolves as the light settles on the opening in the composition. Cut at frame 864 into the official clip. | The viewer is left waiting to see who arrives. |
| Delivery 33.80 onward | Reverse emphasis within the same table axis. Return from branding to the reserved spot, immediately begin the full v02/R2 entrance on the arrival cue and then give the joined palms a stable angle. | The brass clues pay off in the first complete look at the guest. |

Use a partial reflection, tabletop objects and off-character scene effects on the opening side. Keep eyes, limbs, recognizable body silhouettes and the character's shadow behind the intro seam. Keep medium and detail crops aligned on the same table axis. Use the existing coffee art as the wide and medium prop and a separate editable foam/steam treatment in the insert.

### Personality sequence storyboard

| Delivery seconds | Visual action and camera | Expression, gaze and release |
| --- | --- | --- |
| 33.80–38.97 | Reveal medium-wide, then an anchored greeting medium with a clear silhouette for hands and feet. | Warm audience eye line → palms approach → join → bow → return upright. Let contact and recovery carry the shot. |
| 38.97–46.00 | Widen for two motivated steps, then a guest-and-coffee composition. One glint lands on the prop. | Glance toward coffee before moving. Plant, track the glint, lift the eyes back with a small smile. |
| 46.00–52.00 | Notebook insert with one opening cover and a rising tab, then a reaction medium. The notebook is a freestanding prop. | Lean in, follow the tab and use a small outward-arm opening. Ease down to prepare the question. |
| 52.00–56.00 | Over-table medium with face and notebook in different pockets. Question mark → thought spheres, with a brief clear space between the two. | Brows ask, eyes follow the mark, then hand approaches the chin as the eyes follow the thought chain. |
| 56.00–60.00 | Match the final sphere to the bulb in a negative-space pocket. Stable closer framing during the unlit-to-lit transition and local brass spill. | Look first, recognize on the filament rise, then enjoy the answer with a readable smile. Release into listening. |
| 60.00–65.00 | One tighter reaction, one exclamation, then the story source regains attention. Use a short exclamation window after recoil if the simultaneous combination fails cue validation. | Brief wide eyes and recoil → glance to the exclamation → brows and shoulders settle → look back toward the notebook. |
| 65.00–68.77 | Signature chuckle, then widen to show the short move toward the supporting pocket. | Smile and shoulder pulse lead into two planted steps on the same plane at fixed scale. Relock the stage gaze on the notebook after planting. |
| 68.77–76.57 | Notebook in foreground, then the thought chain opens the imagination field. Three distinct compositions before the first topic. | Look from viewer to notebook to the destination. Reduce scale after the walk and settle the hands for Supporting Mode. |

### Mascot capability utilization matrix

Use the human-approved v02/R2 continuous reel, cinematic-v1 manifest and production registry as the authority for cue vocabulary and technique. Use Rich Mode from reveal through personality and again for the naming invitation and farewell. Supporting Mode carries topic gaze and sparse nods. Handheld book, regripping and body turns are deferred. Internal cinematic approval is recorded separately from public-use clearance. [Registry](../../mascot/mascot-registry.json) · [cinematic-v1 manifest](../../../public/shared/mascot/characters/KWK-CH-001/v02/cinematic-v1/manifest.json) · [Canonical performance approval](KWK-11B3C2-integration-report.md#kwk-11b3c3r1-final-cinematic-polish)

| Capability | KWK-12C use | Proposed narrative use and placement |
| --- | --- | --- |
| Thought spheres and thought containers | None in the staged cut. | Three registered brass sphere sprites suggest the unseen guest, trace the S03-03 thought and lead into S04. Use scene-space sprites before the reveal. Compose the larger imagination aperture and naming bubble in episode-local SVG with editable Tamil. Echo one small sphere on S06-04. |
| Golden question mark | Naming question only. | One scene-space mark for “unusual guest,” one short mark at S03-03 before the thinking dots, one near the S05-02 bubble tail. Keep the protected face and copy zones clear. |
| Golden exclamation | Legacy effect stripped by the staging adapter. | One brief accent for S03-05 surprise. Use a compiler-compatible short accessory window and keep enough recovery to see the guest return its attention to the story. |
| Discovery bulb | One polished bulb over a surprise recoil. | S03-04 payoff after several physical clues. Retain glass, filament and local brass spill. Give it an unlit first look and room for the approved light rise. Time the recognition and happy release around the light peak. |
| Confetti | None. | A single small gold-and-cream burst against the coffee/teal pocket after the S05-04 acknowledgment and clean CTA read. Let nod complete before a dedicated effects cue if needed. Clear pieces before the room return. |
| Gaze, expression and continuity | Warm, curious, thinking, surprise and amusement, with several gazes into empty screen pockets. | Plan target → reaction → release for coffee, notebook, bulb, topic art, blank card and viewers. Use continuous face transitions and hold a stable supporting eye line in the short topics. |
| Open-hand indication and point | One explicit CTA point; Vanakkam hands for greeting. | Use the existing outward-arm/opening silhouette during learning and welcome, with the approved hand plates. Use `point` and `pointAt` once toward the CTA. A literal index finger or a new palm plate requires separate art and review. |
| Think, ponder and amused acting | Ponder, think and chuckle in the room. | S03-03 works from the question into thought, S03-06 responds to shared laughter, S06-03/04 create the signature laugh/thought contrast in a closer view. |
| Grounded short walk | Entrance, first walk and a return move, with quiet scale changes in some transitions. | Motivate steps with the cup in S02-03 and the notebook in S03-06. Keep scale fixed, feet on the same ground plane and camera steady during plant; change apparent size on the settled cut. |
| Vanakkam, wave and farewell | Approved joined palms and bow at entrance, separate wave at the end. | Give the reveal the full polished approach/contact/bow/release. Follow the late signature lines with a farewell wave and a brief greeting acknowledgment if it fits; review silhouettes at the last held pose. |
| Magnifier, heart, standalone book, sparkles and broader movement | No magnifier, heart or standalone book in the personality sequence. | Keep the approved topic book at the “stories” word. Use the unlabeled notebook as the earlier freestanding artifact. Other effects and complex moves stay available for narration that calls for them. The facts PNG itself supplies the primary sparkle. |

### KWK Koffee Corner environment and generation briefs

Design for reusable 1920 × 1080 framing, with shot-local camera programs and an adjustable room-to-table lighting grade. Establish the table back edge near y=0.71 and performer contact near y=0.805 in normalized delivery coordinates. Keep the center tabletop clear from x=0.36–0.86 at y=0.73–0.90 with space above for hands and eyes. The coffee remains to the left. Use matte toasted limewash, window teal and warm jackwood with a low-contrast face backdrop. Add visual detail at the periphery, leaving the facial and type fields quiet.

| Layer | Contents | Starting parallax and animation |
| --- | --- | --- |
| Background | Limewashed wall, recessed Tamil timber window and softly defocused courtyard greenery outside. | 0.45 for distant wall. Place leaf shadows through a clipped lighting layer and run a slow change only when it reveals something. |
| Midground | Bookshelf, book spines, vintage analog clock, vintage radio, terracotta pot and one brass bowl. Textile and ceramic details reflect a lived-in home. | 0.70 for shelf/window frame. Use editable clock hands if the dial is played as a visual cue. Keep the radio and clock in peripheral pockets. |
| Performance | Aligned tabletop, coffee, paired coasters, freestanding notebook, blank name card, contact shadows and performer feet. | 1.00, with props and mascot on the same projected contact plane. Animate steam and foam, tab, card and highlights on their own layers. |
| Foreground | Near textile edge and plant leaf crossing a side pocket. | 1.25–1.32. Keep the daytime wide framed by the cloth and leaf. Permit a single leaf pass in the mystery angle without covering the clues. |
| Atmosphere | Window-cast light, clipped foliage shadow, local steam, restrained motes and soft light bounce. | World-space effects follow their owner plane. Keep the screen-space grade independent and use one visible atmospheric change per shot. |

Use [LayeredIllustration](../../engines/LayeredIllustration.tsx) for room layers and frame-based moves. It has three sort planes, with individually adjustable parallax. Place the tabletop and midground in ordered middle layers. Put the performer on the same projected table coordinates with a synchronized [mascot camera](../../mascot/mascot-camera.ts), checking ground, gaze targets and accessory centers after camera projection. Composite UI above the world transforms. Use a separate notebook insert for the high angle and the existing prop for the macro. A frontal 2.5D plate supports lateral travel, moderate pushes and reframes.

**Art order for human approval.** One 3840 × 2160 master reference and four aligned 3840 × 2160 runtime layers for the set. The optional isolated notebook texture is 1600 × 1200. Review a flattened composite built from the delivered layers. Generate or select the master first, then derive aligned layers from the selected master with the same perspective and lighting. Map the central 80% of the master to the 1920 × 1080 neutral frame so lateral moves have bleed. All normalized positions in the prompts refer to that neutral crop. Retain sRGB originals and provide straight-alpha PNGs with clean edges and no matte for transparent layers. Keep each layer in the same full canvas with consistent crop and no baked lens blur on its moving silhouette. A compositor can apply depth softness. The approved coffee artwork, theme fonts, mascot and six topic PNGs stay in production. Plan editable foam, steam, coasters, name card and atmospheric motion in Remotion.

**Master reference prompt · `koffee-corner-master.png`**

> Create one 3840 × 2160 landscape production concept for KWK Koffee Corner. Handcrafted cinematic realism with gently illustrated materials, set in a modest contemporary Tamil home furnished with older family pieces. Match a natural 45 mm equivalent view near tabletop height with a slight downward sightline. Dress the left side with a recessed muted-teal Indian timber window with shutters, diffuse greenery and warm morning sunlight. On the far right, put a shallow jackwood bookshelf with a few worn books, a compact vintage analog radio in charcoal and aged bakelite, a terracotta pot, and a small brass bowl. Put a modest analog wall clock high and off the center axis. Use cream limewash, dark warm jackwood, dusty teal, touches of terracotta and a softly neutral light pocket behind the eventual golden performer. Set the table back edge at 71% of neutral view height, ground plane at 80.5%. Leave x=36–86% of the tabletop comfortably open. In the closest lower corners suggest a muted teal cotton textile and a plant leaf. Continue wall, tabletop and window illumination into all bleed. Keep the entire table empty for characters and coffee props added later. No people, faces, typography, logos, watermarks, religious glyphs or extra objects in the performance space. Deliver a single visually coherent frame with readable material detail and restrained saturation.

| Output | Exact follow-up prompt relative to the selected master |
| --- | --- |
| `koffee-corner-background.png` · opaque sRGB | “Using the selected master as a registered source, isolate and reconstruct the complete far wall and exterior through the window. Keep the neutral crop, camera, shutter opening, key from image left, window opening geometry, exposure and vanishing lines. Fill clean limewash behind the shelving and clock and extend the wall below the tabletop join for camera travel. Retain detached distant foliage and shadow-free wall where editable light will move. Leave window timber, shelf, room objects, table and near dressing for their layers. Return one opaque 3840 × 2160 plate.” |
| `koffee-corner-midground.png` · straight RGBA | “From the selected master isolate the teal timber frame and shutters, right bookshelf with books and vintage radio, analog clock with blank dial for editable hands, pottery and small brass bowl. Preserve every object's matched scale, perspective and lighting and keep a transparent window opening. Extend hidden edges under occlusion enough for the specified small lateral camera move. Keep the same absolute placement on a full 3840 × 2160 transparent canvas, with fine antialiased silhouettes and clean alpha inside openings. No separate ground shadows, text or radio lettering.” |
| `koffee-corner-table.png` · straight RGBA | “From the selected master isolate an empty worn jackwood tabletop and visible front lip in the same camera. Back edge continues to both sides and stays at y=71% in the neutral crop. Keep an open flat contact zone from x=36–86% centered at y=80.5%. Preserve the physical wood grain, edge bevel and gentle light from image left with an even middle value. Supply enough edge bleed for a lateral move, clean alpha above the table and no objects, prominent reflection or cast shadows baked into the surface. Return a registered 3840 × 2160 layer.” |
| `koffee-corner-foreground.png` · straight RGBA | “From the selected master isolate a hanging fold of muted teal woven cotton in lower left and two simple glossy leaves toward the right edge. Keep the textile visually confined to the bottom 12% and first 25% of the neutral crop. Keep leaves beyond x=88% or outside the neutral crop so a lateral move only brings a small edge sweep into view. No center occlusion, baked blur, shadow matte or additional props. Continue to the overscan edges and return one registered 3840 × 2160 transparent plate.” |
| `koffee-corner-notebook.png` · optional isolated texture, 1600 × 1200 RGBA | “Draw one open small stitched Tamil household notebook, warm cream blank paper on dark teal clothbound cover, at a shallow overhead three-quarter angle. Open pages and cover are empty, with three narrow unmarked terracotta, cream and teal tabs on the far edge. Use the Koffee Corner left-window light, fine paper fibre, matte material and clean premultiplied-free alpha. Center the notebook with at least 10% transparent padding. No lettering, symbols, props, baked cast shadow or background. Supply one open view. Editable geometry provides the closed cover, lifting tab and blank name card.” |

The master is an alignment reference for the four runtime layers, with the flat composite rebuilt during intake. The notebook's isolated texture is optional because editable geometry can carry both states. Approve one clean composite and its near-edge, table contact and type sightline at 1080p wide, production medium and the most extreme planned lateral move. Turn light, foreground and mascot on separately to check seals, footing and contrast. Review cultural details with the developer and record candidate provenance, licence and the exact accepted hashes in this manifest. Commission any external work only after human approval.

### Topic sequence and naming invitation layouts

**Imagination field.** Begin on the notebook in the real room. One rising thought chain leads to an aperture that opens from x=0.34, y=0.46 and fills the frame. Use a deep desaturated petrol teal and indigo field with an ivory paper-light route. The large bubble becomes the environment by filling frame. Treat the bubble outline as transitional, then bring it back on the return. This gives the journey room to change scale while preserving the narrative continuity of the bubble. An in-room aperture on the left is the fallback if the full-field transition disrupts the stage orientation or gaze.

At 1080p, reserve the active art stage around x=0.15–0.59, y=0.14–0.68. Let long axes approach 380–420 px, capped at native size through `TopicArtwork`. Place the current label in an ivory-backed area below its art with 44–48 px Tamil text in deep coffee ink. Allow two lines for the facts label. Keep the field at x=0.70–0.90 comparatively quiet and dark behind the golden mascot. Begin around x=0.80, y=0.805 for its contact point. Render camera, path, lighting and label layers independently. Keep the lamp → atom → doorway on a common reading anchor with immediate labels, a short matched edge where useful and no overlapping silhouettes. Keep a single featured PNG at each spoken word. Return the earlier artworks as small unlabelled footprints along the route on “enjoy together,” allow the final experiences label a stable read, then curl the last trail line into the physical name card. A shallow arc can replace the end trail if the receding footprints clutter the shot. Evaluate the transition against an in-room bubble and compare which gives the short words a clearer read.

Keep native PNG bytes, registered crops and checksums. All six files matched the manifest SHA-256 values during this review. Keep colour, glows, shadow, reveal mattes and labels on separate layers. Use the approved Tamil names from the manifest with `lang="ta"`. [Six approved originals and checksums](../../../public/shared/artwork/topics/v1/manifest.json)

**Naming interaction.** Re-establish the real tabletop with the empty name card in close-up. In the next medium, frame the mascot at screen right around x=0.73, y=0.805 and give the bubble a calm x=0.10–0.57, y=0.26–0.63 field. The brass thought tail leads toward the face without touching the eyes or hands. First grow an empty ivory shape with one blank baseline. When asked what to call the guest, the gaze travels from the blank to the camera. On the comment request, reveal both approved lines inside that same bubble, with separate styles and a blank baseline below if space permits. Use live repository Tamil fonts, `lang="ta"`, 48 px for the question and at least 36 px for the request as starting targets. Keep the copy steady through the audience look and hand recovery. Protect type through the small burst and clear the cue before the return to the room.

> <span lang="ta">என்ன பேர் வைக்கலாம்?</span><br />
> <span lang="ta">ஒரு அழகான பேரை கமெண்ட்ல சொல்லுங்க!</span>

**Farewell layout.** Match the bubble clearing to sunlight over the second place setting. Pull into an audience-facing medium for the together line, a close reaction angle for laugh → thought, and a calm medium on the wave and final greeting. Preserve the horizontal screening direction and readable hands. Leave room between the final wave and any joined-palm pose. Aim for a quiet settled source frame with eyes lifted, hands readable and foreground still, then use the approved hold and branded dissolve.

### Proposed implementation sequence after direction approval

1. Confirm the directional choices for the room, opening clue order, full-field transition and CTA interaction. Listen at both sides of the retained intro seam, the six personality anchors, the compressed topic words and the recovered farewell. Record any requested seam change as an explicit timing decision.
2. Block the opening and return with the current coffee asset, editable notebook/card proxies and existing `LayeredIllustration`. Validate framing, projection, prop visibility and clear tabletop before requesting any external candidates. After explicit art approval, intake the registered plates and record their provenance. Keep the procedural layers available during local blocking.
3. Implement episode-local camera, reveal, gaze and effect timing. Review the opening through the official intro and through the greeting as a focused excerpt. Review the personality passage separately against the approved 65-second reel, including hands, grounding, effect turnover and discovery recovery. Retain the published rig interfaces and existing cue defaults.
4. Build the topic route and the two layout variants with the approved PNGs. Render only the short topic excerpt and selected 1080p stills around the tight three-word run. Compare the timing, stable Tamil label read and mascot separation. Verify the six hashes again.
5. Review naming and farewell together as a focused excerpt. Check the empty thought bubble, full two-line CTA at playback speed, confetti bounds, laugh → thought → farewell and the retained branded close. Add no episode sound effects or music.
6. Run the project checks and record focal renders, timing and approved decisions in the asset catalog and episode guide. Seek a human decision on the focused excerpts before another full render. On authorization, render using the existing registered episode, recheck all 3,861 frames and the branded/narration joins, and present picture review.

## KWK-12D.2 enhanced cinematic review

> Historical production evidence. See [final artwork and capability use](#final-artwork-and-capability-use) and the [implemented narration map](KWK-11A-narration-and-direction.md#story-and-performance).

**READY FOR EP03 ENHANCED CINEMATIC REVIEW.** · KWK-EP · 11 December 2026

The developer approved KWK-12D.1 as the implementation direction on 11 December 2026. The enhanced cut uses the approved six-topic artwork and v02/R2 cinematic mascot. The authoritative soundtrack, timing and human listening decisions remain in the [episode direction record](KWK-11A-narration-and-direction.md#intro-insertion-and-delivery-timing).

### Environment artwork intake

Six developer-supplied files were copied byte for byte from `C:\SK7 Officials\YouTube Channel\assets\KWK-12-Artwork\environment-v1`. The [KWK Koffee Corner Environment Pack V1 manifest](../../../public/shared/artwork/environments/koffee-corner/v1/manifest.json) records filenames, paths, SHA-256, aspect ratios, alpha extrema, transparency counts, visible bounds and presentation windows. [Intake contact sheet](../../../renders/kwk12d2/environment-intake.jpg)

| Asset | Canvas | Visual intake and presentation |
| --- | --- | --- |
| E01 room | 1376 × 768 | Opaque 43:24 plate. Retains the visible Gemini mark at lower right. Fit the entire plate to 16:9 with a 0.78% aspect adjustment and limited background drift. Fine details are native-resolution limited. |
| E02 tabletop | 1672 × 941 | RGBA cutout. The alpha ≥16 bounds isolate the table proper from loose near-clear edge pixels. Perspective and the brighter right-hand edge follow the supplied window. Different crop for inserts. |
| E03 notebook and spectacles | 1755 × 896 | RGBA cutout with faint stray alpha beyond the visible silhouette. Use the intact open book and glasses. A clipped region displays the glasses during the editable closed-cover treatment. |
| E05 plant | 1254 × 1254 | RGBA cutout with faint alpha around the center silhouette. Seat the pot above its trailing leaves and keep it clear of the face and hands. |
| E06 book stack | 1448 × 1086 | RGBA cutout with a wider low-alpha fringe. Keep the teal covers and gold ornaments at the edge of the composition. |
| E07 imagination | 1672 × 941 | Full-frame translucent plate with alpha 202–251. Composite over deep petrol teal and retain the leaf, cloud and light-ring edges. |

The presentation windows use alpha ≥16 and an eight-pixel guard, without editing source pixels. Contact shadows, the notebook cover, tabletop card, light pools and paths are render layers. The supplied plate lights the room from screen right, so the room follows that direction. Provider evidence is the visible Gemini mark on E01. Creator, generated date, prompts, licence and public-use rights remain unrecorded.

The matched greeting, question, discovery, surprise and invitation samples favoured the cooler default. It reduces attention on the tabletop highlight and the book embroidery. The brass rim and hands separate better from the wood in the greeting, and the question mark and exclamation read against the subdued wall and window. The filament remains visible in the closer discovery shot. The approved brass, face, gold punctuation, bulb and topic PNG colours use their original treatment. The original room is available through the `grade` prop for matched comparison. Local ivory light separates sapphire, teal and indigo artworks from E07. Topic artwork and editable Tamil remain separate components. The visual treatment uses intact flattened topic PNGs and separate mattes, arcs and light.

### Revised idle-interval audit

Delivery frames use exclusive ends. The table revisits all nine flagged stretches from KWK-12D.1. The full 29-cue mapping and compiled acting are in the [choreography index](../../../renders/kwk12d2/choreography-index.json).

| Prior interval | Enhanced editorial developments |
| --- | --- |
| 0–243 | Room entry, tabletop reflection insert, then second place revealed. Main changes at 78 and 162. |
| 243–544 | Copper and foam insert, blank name card on the second place, and the notebook cover and glasses. Changes at 342 and 441. |
| 544–786 | A low pass and moving reflection, brass question, then a thought-sphere route. Changes at 630 and 711. The following short hold leaves the last sphere and empty place as the anticipation beat. |
| 1441–1560 | The cut returns from the opening notebook and raised tab to the mascot. Its outward-arm reaction follows, then releases into the explicit question. |
| 1823–1950 | Exclamation appears and clears, then the shot resets to the notebook as the surprised face settles and gaze returns to the object. |
| 2063–2297 | The room and notebook begin the passage. A chain of spheres opens the aperture, the shot moves into E07, and the route ends at a pool of light before the first label. |
| 2667–2797 | The ink line and name card resolve in the insert. The following room shot holds the unnamed space and the mascot’s look until the question. |
| 2990–3122 | Deliberate reading time while the pointing releases. The next cue acknowledges the viewer, then adds a single small burst beside the copy. |
| 3283–3443 | The camera advances from the second setting to the performer. Its gaze returns to the audience before the shared-table open-arm gesture. |

The compressed lamp, atom and doorway cues share an anchor and show art and Tamil labels immediately on entry. The experience beat gives the last artwork a featured read before the six stops gather into one route. Vanakkam, the invitation read and the six-frame closing hold use deliberate holds. The above is a visual edit audit against the provisional spoken windows. Exact syllable alignment still requires listening approval.

### Actual mascot capability utilization

| Approved capability | Use in the cut |
| --- | --- |
| Thought-sphere sprites | Opening clue trail, S03 thinking, notebook-to-imagination, naming and one farewell callback. |
| Golden question and exclamation | Three question appearances before the full reveal, in S03 and beside the naming bubble. One exclamation timed after the surprise begins. |
| Discovery light | One approved polished bulb with live filament and warm local spill. The face resolves into a happy response. |
| Confetti | Twelve approved gold, cream and teal sprite pieces in one brief burst after the naming read. |
| Eye-line and expression | Warm entrance, coffee and notebook looks, question and thought, surprise and recovery, sparse topic reactions, amusement and audience address. |
| Open-arm and point | Existing outward-arm gesture for the learning reaction and shared-table invitation. One authored point toward the editable Tamil prompt. |
| Grounded travel | Short planted approach after Vanakkam, three-step transfer after the S03 chuckle, and two farewell entrance steps. Camera reframes around settled positions. |
| Vanakkam, laugh, think and wave | Polished joined palms and bow at entrance. Closing uses the signature chuckle, inward thought, then warm gaze and wave. The wave fallback fits the provisional final spoken window. |

### Verification evidence

- 138 regression tests pass, including all 29 cue windows and the 3,861-frame round trip. Typecheck and whitespace checks pass. The local bundle reports 80 compositions and the EP03 staging ID at its registered Full HD size. [Regression log](../../../renders/kwk12d2/tests.log) · [Typecheck log](../../../renders/kwk12d2/typecheck.log) · [Composition and stills log](../../../renders/kwk12d2/proof-stills.log)
- The episode compiler checks 32 performances in one source-clock run with zero cue-validation issues. The approved shared performance review and the shared rehearsal also pass their validators. [Compiled cues](../../../renders/kwk12d2/choreography-index.json) · [Shared baseline validation](../../../renders/kwk12d2/mascot-baseline.log) · [Rehearsal validation](../../../renders/kwk12d2/mascot-input.log)
- Source, repository and bundle hashes match for all six topic and six environment PNGs. The bundle also resolves the original narration, both official clips and both Tamil fonts. Independent browsers render identical 1920 × 1080 frames in reversed order, including the opening macro, six-topic layout, Tamil invitation and closing hold. [Asset resolution](../../../renders/kwk12d2/asset-resolution.json) · [Native still trace](../../../renders/kwk12d2/proof-stills.log)

- The complete MP4 has 3,861 evenly spaced video timestamps, 30 fps and a 128.700-second container. The remux preserves all 6,035 AAC packets from the prior verified review. Both narration segments match the source at zero lag with correlation above 0.9999 and gain within 0.016 dB RMS. The intro and outro independently match their originals above 0.9999. The interior of the closing hold decodes to silence.
- The full picture scan finds only two dark frames, both at the official intro opening. There are no three-second near-exact repeats. The native closing picture and first hold frame are pixel-identical. Encoded hold drift remains below 0.043 mean RGB levels. Layout inspection covers joined hands and feet, topic-label transitions, both Tamil CTA lines, and the confetti pocket. Table-edge props are cropped selectively in the close angles. [Encoded verification](../../../renders/kwk12d2/verification.json)

### Review files

- [Full HD branded review](../../../renders/kwk12d2/KWK-EP03-Enhanced-Cinematic-Review.mp4)
- [Opening mystery](../../../renders/kwk12d2/opening-mystery.mp4) · [Mascot personality](../../../renders/kwk12d2/mascot-personality.mp4) · [Imagination journey](../../../renders/kwk12d2/imagination-journey.mp4) · [Naming and farewell](../../../renders/kwk12d2/naming-and-farewell.mp4)
- [Both intro joins, listening excerpt](../../../renders/kwk12d2/intro-joins-listening-review.mp4)
- [Opening and performance before and after](../../../renders/kwk12d2/before-after-opening-personality.jpg) · [Journey and farewell before and after](../../../renders/kwk12d2/before-after-journey-farewell.jpg) · [Original and cooler grades](../../../renders/kwk12d2/grade-comparison.jpg) · [Encoded cue contact sheet](../../../renders/kwk12d2/scene-contact-sheet.jpg)
- [Encoded media verification](../../../renders/kwk12d2/verification.json) · [Asset resolution and digests](../../../renders/kwk12d2/asset-resolution.json)

The review preserves the 1920 × 1080, 30 fps, 3,861-frame branded assembly, including the original narration at source speed and gain, interior intro, six-frame hold and official outro. It remains an internal picture and listening review. E01 resolution and the visible Gemini mark remain release-review considerations alongside artwork and mascot rights, exact spoken anchors and both intro joins.

### Reproduce the enhanced review

Use the five frame ranges below. The first continuous render hit a local decoder timeout at the official outro, so the review uses independently rendered picture sections and the packet-preserved branded soundtrack from the verified KWK-12C review. The source assembly still contains the original narration and official clip audio for a direct render.

| Picture section | Inclusive delivery frames | Frame count |
| --- | --- | --- |
| Opening and intro | 0–1013 | 1014 |
| Personality | 1014–2062 | 1049 |
| Journey and naming | 2063–3228 | 1166 |
| Farewell and hold | 3229–3710 | 482 |
| Outro and dissolve | 3711–3860 | 150 |

```powershell
$parts = [ordered]@{'opening-and-intro'='0-1013'; 'performance'='1014-2062'; 'journey-and-naming'='2063-3228'; 'farewell-and-hold'='3229-3710'; 'outro'='3711-3860'}
$env:TEMP = (New-Item -ItemType Directory -Force .cache/kwk12d2-segment-temp).FullName
$env:TMP = $env:TEMP
New-Item -ItemType Directory -Force renders/kwk12d2 | Out-Null
npm exec -- remotion bundle src/index.ts --out-dir=.cache/kwk12d2-bundle
$playlist = foreach ($name in $parts.Keys) {
  $frames = $parts[$name]
  $threads = if ($name -eq 'outro') { 2 } else { 8 }
  npm exec -- remotion render .cache/kwk12d2-bundle KWK-EP03-CinematicStaging "$env:TEMP/$name.mp4" --muted --frames=$frames --concurrency=$threads --image-format=jpeg --jpeg-quality=94 --offthreadvideo-threads=1 --timeout=120000 | Out-Host
  if ($LASTEXITCODE -ne 0) { throw "Picture render failed for $name" }
  $start, $end = $frames.Split('-')
  $duration = (([int]$end - [int]$start + 1) / 30).ToString('F9', [CultureInfo]::InvariantCulture)
  "file '$name.mp4'"
  "duration $duration"
}
$playlist | Set-Content -Encoding ascii "$env:TEMP/playlist.txt"
$kwkFfmpeg = 'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'
& $kwkFfmpeg -f concat -safe 0 -i "$env:TEMP/playlist.txt" -i renders/kwk12c/KWK-EP03-Full-Cinematic-Review.mp4 -map 0:v:0 -map 1:a:0 -c copy -movflags +faststart renders/kwk12d2/KWK-EP03-Enhanced-Cinematic-Review.mp4
```

## KWK-12D.3A opening and composition review

> Historical production evidence. See [final artwork and capability use](#final-artwork-and-capability-use) and the [implemented narration map](KWK-11A-narration-and-direction.md#story-and-performance).

**OPENING AND REVEAL DECLINED IN HUMAN REVIEW** · KWK-EP · 11 December 2026

The human review credited the improved spatial composition and flagged the opening question mark, visible Gemini mark on E01, repeated wide table views, blank card hold, static notebook and coffee shots, weak progression and fade-based entrance. Review the [R1 narration mapping and alternatives](KWK-11A-narration-and-direction.md#kwk-12d3a-r1-narration-first-opening-reconstruction) before producing another complete opening. The review assets below record the picture that was assessed.

The reconstructed cold open uses the original environment and procedural steam, shadow, lens light, notebook cover and folded card. The question mark and thought spheres come from the existing cinematic pack. The retained v02/R2 rig, six topic PNGs, branding clips and narration remain the production inputs. [Prior storyboard and seam](KWK-11A-narration-and-direction.md#kwk-12d3a-opening-storyboard)

### Review package

| Deliverable | Local evidence |
| --- | --- |
| Opening through reveal, Vanakkam and first walk | [Opening MP4](../../../renders/kwk12d3a/KWK-EP03-Opening-and-Reveal.mp4), delivery frames 0–1248 inclusive, 1080p at 30 fps. The five-second intro remains inside the excerpt. |
| Before and after | [Tabletop comparison](../../../renders/kwk12d3a/tabletop-before-after.jpg) with comparable shots from the prior review and the corrected staging. The establishing and card inserts occur at different times because the opening was rebuilt. |
| Representative rendered frames | [Opening contact sheet](../../../renders/kwk12d3a/opening-contact.jpg) · [Episode audit contact sheet](../../../renders/kwk12d3a/episode-audit.jpg) · [Steam clue](../../../renders/kwk12d3a/full-steam-clue.png) · [Vanakkam](../../../renders/kwk12d3a/full-vanakkam.png) · [Gathered topics](../../../renders/kwk12d3a/full-six-topic-path.png) · [Tamil invitation](../../../renders/kwk12d3a/full-tamil-invitation.png) |
| Spatial and media evidence | [Projected alpha and contact checks](../../../renders/kwk12d3a/alpha-layout-check.json) · [Rendered frame index](../../../renders/kwk12d3a/clearance-stills.log) · [Media and determinism verification](../../../renders/kwk12d3a/verification.json) |

The retained MP4 is the historical comparison. The current composition follows the R2 command below.

### Tabletop coordinate and framing contract

[EP03 tabletop coordinates](tabletop.ts) use the untransformed 1920 × 1080 composition plane. E02 starts at (82, 636) with a display width of 1,644 px. The rear edge sits above the prop bases and the front apron begins around y=890. Stack the books at the left rear, seat the notebook and spectacles in the left-front reading area, place the copper set deeper at (826, 787), and put the folded card farther forward on its own contact at the left edge of the performance space. Keep the foot lane to the right of the card clear at the mascot’s y=869 contact line. Use the wider performance bounds for arm sweeps above that line. The working camera-safe rectangle is x=96–1824 and y=54–1012 for critical picture. The tabletop apron and room edges may extend out of frame.

The establishing view shows the full surface. Notebook, coffee and card inserts use individual optical centers, the same table geometry, selective prop lists and a defocused room. Medium and close framings keep the mascot above the front lip, with the room softened behind the face. The last anticipation frame and first post-intro frame share the doorway framing, tabletop and card. The production composition stays at 3,861 frames. This phase rendered the 1,249-frame opening excerpt and individual audit stills.

### Full-episode overlap and correction audit

Delivery frame numbers below include the official intro. The [frame log](../../../renders/kwk12d3a/clearance-stills.log) indexes the exact samples, including collisions, cuts and pose changes.

| Delivery coverage | Correction and intended occlusion |
| --- | --- |
| 0–863 · Hook | The closed cover uses burgundy cloth matching E03 and the glasses are isolated along their visible contour. The copper tumbler intentionally sits inside its own davara, with the rim and contact shadows creating depth. The separate elliptical place marker was removed. The folded blank card sits directly on the wood. The book stack touches its rear-left shadow. Doorway shadows intentionally darken the set and card and the question mark rides above the coffee. |
| 864–1013 · Intro | Inspect entry, middle and final brand frames. The approved brand clip occupies the full frame, with episode overlays absent. |
| 1014–1248 · Entrance, Vanakkam and two steps | Match the opening and clear both feet from the card by shifting the card left and forward. Coffee sits farther back and left than the performance. Hands may intentionally occlude the davara during joined palms and bow. The full character and floor contact stay readable through the landing and walk. |
| 1249–2062 · Personality | Review the closed notebook, hinge mid-swing, exposed bookmark, thought trail, bulb, exclamation, laugh and three-step corner move. The pivoting cover reveals the E03 plate while the foreground glasses stay registered. Open-book pages intentionally layer with the book’s own binding and spectacles. Remove the notebook in tighter reaction shots where its edge distracts. The left-side thought beads and right-side bulb and exclamation have distinct spaces beside the face. Remove the separate foreground E05 plant. E01’s rear and floor plants stay in the room plate. |
| 2063–2627 · Imagination and six topics | Move from the notebook via a softened aperture. Keep prior motifs in an upper rail, the featured artwork and label in the left reading field, and the mascot in the right column. The gathered six have dedicated illustration and Tamil label positions. Fade the text before closing the aperture so the edge can veil the background during the room return without slicing the labels. The route continues behind motifs and the mascot has a stylized atmospheric pool in E07. |
| 2628–3228 · Naming | Open on the same folded card, then return to the medium. The card and coffee retain separate contacts while the mascot moves. Show small thought beads before the approved two Tamil lines arrive in the invitation bubble. The bubble and final confetti have separate space from the face and feet. Keep at most one prominent expression symbol during the question. |
| 3229–3860 · Farewell, hold and outro | Use the open notebook in the welcoming wide view and reduce foreground dressing for close reactions and wave. The left-side thought effect and wave stay clear of the tabletop prop area. Check the final source pose, silent hold and transition into canonical outro. The existing branded dissolve is intentional picture overlap. |

The static footprint check projects the E02, E03 and E06 presentation windows at actual stage size and thresholds their alpha at 16/255. Pairwise checks against the coffee and card use conservative painted-shape envelopes. Projected alpha bounds also verify label separation for the six gathered topic PNGs. Animated mascot and effects were inspected in rendered intervals with the existing track validator running over its complete frame range. The audit is sampled visual verification plus static alpha checks. The visible source mark and native resolution of E01 remain as recorded in the intake. Picture and listening decisions remain with human review.

### Verification results

- FFprobe reports 1,249 H.264 frames at 1920 × 1080 and 30 fps. Picture duration is 41.633 s and the AAC container ends at 41.643 s. All 150 in-cut intro frames were checked against the supplied official intro. Mono 24 kHz source comparisons at zero lag give correlation above 0.99994 on both narration sides and in the official intro, with RMS difference under 0.016 dB. [Media verification](../../../renders/kwk12d3a/verification.json)
- Nine Full HD stills rendered in independent Chromium sessions and in reverse seek order match in decoded pixels. The closing hold matches the final source frame. The six audited static prop footprint pairs have zero intersecting pixels, and the gathered art has at least 9 px of separation from its label start at 1080p. [Frame index](../../../renders/kwk12d3a/clearance-stills.log) · [Static alpha checks](../../../renders/kwk12d3a/alpha-layout-check.json)
- Typecheck, all 139 tests and whitespace checks passed. Remotion reported 80 registered compositions, with EP03 at 3,861 frames. The narration timing regression confirms the complete branded source-clock mapping.

## KWK-12D.3A-R2 revised opening and reveal

**Human visual approval recorded on 11 December 2026.** The developer approved the R2 Option C opening and mascot reveal, including the hospitality sequence, brand joins, two-step arrival and greeting reaction. Delivery frames 0–1248 are creatively locked. The focused cut uses Mother’s original MP3 and the official intro at frame 864. The complete production composition is 3,861 frames. The room quality assessment below still applies to the wider episode.

### Review deliverables

- [Revised Full HD opening and reveal MP4](../../../renders/kwk12d3a-r2/KWK-EP03-Revised-Opening-and-Reveal.mp4)
- [Matched delivery-frame before and after](../../../renders/kwk12d3a-r2/before-and-after.jpg)
- [Opening audit 1](../../../renders/kwk12d3a-r2/opening-audit-1.jpg) · [Opening audit 2](../../../renders/kwk12d3a-r2/opening-audit-2.jpg) · [Opening audit 3](../../../renders/kwk12d3a-r2/opening-audit-3.jpg)
- [Encoded media and deterministic still checks](../../../renders/kwk12d3a-r2/verification.json)

```powershell
New-Item -ItemType Directory -Force renders/kwk12e-repro | Out-Null
npm run render -- KWK-EP03-CinematicStaging renders/kwk12e-repro/KWK-EP03-Revised-Opening-and-Reveal.mp4 --frames=0-1248 --concurrency=5 --image-format=jpeg --jpeg-quality=94 --offthreadvideo-threads=1 --timeout=120000
```

### Narration and picture timing

The source MP3 SHA-256 matches intake. The archived speech segments, the local first-42-second whisper.cpp token alignment, and the original decoded PCM envelope provide the anchors below. Token times are estimates within phrases. The earlier offline reveal read confirms the phrase order and leaves the exact arrival interjection for human listening. Use [the opening cut list](opening-shots.ts) and [the entrance cue](staging-timing.ts) for the current picture timing. The audio-sync JSON stays authoritative for the existing source-clock assembly.

| Narration anchor on decoded source | Picture event and delivery frame |
| --- | --- |
| <span lang="ta">வணக்கங்க</span> · sustained onset ~00:00.42 | Lean starts at frame 13. One eye is fully readable at frame 36, on the greeting's release. The jamb hides the face as it withdraws. |
| <span lang="ta">உங்களை வரவேற்கிறேங்க</span> · ~00:05.7 | The first wide room view offers the guest’s chair. It turns into place during the welcome. |
| <span lang="ta">பொதுவா … விருந்தாளி வந்தா, என்ன பண்ணுவோம்?</span> · ~00:08.2–00:13.0 | Frame 245 changes to the doorway. Its opening establishes a visitor, followed by the cut on the offer. |
| <span lang="ta">ஒரு கப் காப்பி கொடுத்து, உட்கார வச்சு, கொஞ்ச நேரம் பேசுவோம்</span> · ~00:13.6 / 00:15.4 / 00:16.7 | Frames 408, 459 and 499 show a 51-frame serving insert, a lower seating angle and a reframed conversational eyeline. The copper set slides into its established mark. |
| <span lang="ta">ஆனால் இன்னிக்கு … வித்தியாசமான விருந்தாளி</span> · ~00:18.9 and ~00:21.6 | Frame 565 returns to the entry side. The rim and eye ease into view while the ordinary serving cup stays planted. |
| <span lang="ta">என்ன வித்தியாசம் என்று கேட்கிறீங்களா?</span> · ~00:24.7 | Frame 735 starts the close eye-line reply. The mascot acknowledges the viewer. |
| <span lang="ta">வாங்க நீங்களே பாருங்க</span> · rise at ~00:26.72 | Frame 801 at 00:26.700 reveals both eyes and the smile. The crop saves the full figure for after branding. |
| Quiet source interval 00:28.400–00:29.040 | The official intro occupies delivery frames 864–1013. The same right-side staging returns on frame 1014. |
| Arrival interjection · ~00:29.04 | At delivery frames 1014–1067, the opaque mascot travels about 92 tabletop pixels with two planted steps at fixed scale and height. The original narration stays in sync through the brand break. |
| <span lang="ta">எல்லாருக்கும் ஒரு வணக்கம் சொல்ல பாக்கலாம்</span> · ~00:30.8–00:33.9 | Frame 1068 starts the gesture preparation at 00:35.600 delivery after the final foot settles. The approved joined palms and bow occupy the invitation, followed by release and a smile on Kamala’s praise. |

### Clean environment quality assessment

**R2 review assessment, before the creative freeze.** The candidate was usable for choreography review and fell short of the environment quality gate at that stage. The authored room combines the architectural layers of [TamilCoffeeRoom](../../illustrations/TamilCoffeeRoom.tsx) with an episode-local cabinet and brass vessels, window, framed kolam motif, foliage, chair and working doorway. The rendering retains E02, E03 and E06, the original table contacts and the mascot’s neutral brass. Cream walls and muted teal help the face separate, especially in the close peek and bow. The frame samples show clear feet and palm silhouettes and a clear gap between the copper cup and mascot. The chair, door, coffee and gaze carry the opening actions. E01 remains in the registered environment pack with its original Gemini mark and bytes. The creative freeze accepts the authored room in the finished episode. [Final approval](KWK-11A-narration-and-direction.md#kwk-12d3c-creative-freeze)

The candidate still falls short of the generated room’s material and depth in the wide view. The cupboard, pot contours and chair read as illustration beside the detailed timber and mascot. The side-on door and window, shallow doorway recess, broad light wash and sparse walls give less sense of a lived-in home than the photographed-style reference. The tea-table-sized character lane and narrow camera axis also limit the existing short walk to front-facing lateral steps. The host and serving hand stay offscreen. The hospitality reading depends on the chair, serving and eyeline cuts.

**Historical replacement background prompt (superseded by the creative freeze)**

Original 16:9, 1920 × 1080 or larger, cinematic semi-realistic interior plate of a lived-in Tamil home coffee corner at warm late-afternoon light. Aged lime-plaster cream walls with restrained texture and soft bounce, aged teak display cabinet with believable recesses and shelves, a small collection of South Indian brass vessels and stacked books, framed hand-drawn kolam artwork, and restrained indoor greenery. A muted teal window and partly open doorway toward screen right give a clear near-to-far view into a softly lit passage. Keep visual contrast low in the middle-right where a brass mascot will stand. Camera at seated guest height with a level horizon, medium-wide perspective and the room scale of the approved E02 tabletop reference. Leave the whole lower field free for the existing separate 16:9 tabletop and all tabletop props, with floor and light continuity behind it. Warm cream, tobacco wood and subdued petrol teal with directional warm light from screen right. Render dimensional timber, convincing contact shadows, bounced light and atmospheric falloff. Supply a clean delivery plate with no figure, lettering, logos, signature or visible provider mark, through a workflow that preserves required provenance. Record the source, creator, rights and any attribution. Retain the original Gemini file separately.

The approved edit retains the authored room treatment.

### Verification

- FFprobe read 1,249 H.264 frames at 1920 × 1080 and 30 fps. Picture duration is 41.633 s. The AAC stream and container finish at 41.643 s. Both review files decoded through the final picture frame. The comparison uses 15 matching delivery frames. The visual audit inspected 81 encoded samples with one-second coverage outside the brand clip and denser samples at the peek, shot boundaries, both joins, footfalls and bow. Frame 864 is black in the official clip itself.
- All 150 official intro frames were compared after encoding. Audio compared at zero lag with Mother’s source before and after the insert and with the official intro in between. The three correlations range from 0.999944 to 0.999987 and RMS differences remain within 0.016 dB. The transcript-based anchor and cut measurements support listening review of the exact spoken onset and inflection.
- Independent native Full HD PNG renders matched in decoded pixels at all 13 frames in reversed seek order, including the Tamil naming still. At half scale six of 13 pairs matched exactly. The largest mean absolute channel difference across the downscaled pairs was 0.0074 on an 8-bit scale, with at most 0.53% of pixels affected. The 80-composition registration check retained EP03 at 3,861 frames. Typecheck, the 139-test suite and Git whitespace validation passed. [Verification data](../../../renders/kwk12d3a-r2/verification.json)

## KWK-12D.3B remaining performance review

**Human approval recorded on 11 December 2026.** The developer approved the remaining performance clippings and froze creative development with the existing room and artwork. [Creative freeze](KWK-11A-narration-and-direction.md#kwk-12d3c-creative-freeze)

The approved R2 opening and reveal occupy delivery frames 0–1248. The phase starts with the first coffee-affection line and carries through the six-frame hold and official outro. The edit uses the original voiceover and official clips at their existing positions. The [phrase-to-picture storyboard](KWK-11A-narration-and-direction.md#kwk-12d3b-remaining-performance-storyboard) indexes the remaining subscenes on the source clock.

### Review package

| Excerpt | Delivery excerpt | Review file |
| --- | --- | --- |
| Personality | 00:41.633–01:08.767 | [MP4](../../../renders/kwk12d3b/mascot-personality.mp4) |
| Six-topic imagination | 01:08.767–01:27.600 | [MP4](../../../renders/kwk12d3b/six-topic-imagination.mp4) |
| Naming invitation | 01:27.600–01:47.633 | [MP4](../../../renders/kwk12d3b/naming-invitation.mp4) |
| Signature farewell, hold and outro | 01:47.633–02:08.700 | [MP4](../../../renders/kwk12d3b/signature-farewell.mp4) |
| Combined | 00:41.633–02:08.700 | [MP4](../../../renders/kwk12d3b/KWK-EP03-Remaining-Performance.mp4) |

[Matched personality frames](../../../renders/kwk12d3b/before-and-after-personality.jpg) · [Matched topic frames](../../../renders/kwk12d3b/before-and-after-imagination.jpg) · [Matched naming and farewell frames](../../../renders/kwk12d3b/before-and-after-naming-and-farewell.jpg). The archived before column was rendered from the R2 bundle at the same delivery frames. The comparison sheets and approved R2 opening remain in the local archive.

From the workspace, render only the review range. The [assembly](review-timing.ts) and [subscene grid](audio-sync/cue-subscenes.json) own the frame boundaries. Use a workspace-local Chromium temporary directory as described in the [playbook](../../../docs/PRODUCTION_PLAYBOOK.md#storage-and-troubleshooting).

```powershell
$out = 'renders/kwk12e-repro'
New-Item -ItemType Directory -Force $out | Out-Null
npm run render -- KWK-EP03-CinematicStaging "$out/KWK-EP03-Remaining-Performance.mp4" --frames=1249-3860 --concurrency=5 --image-format=jpeg --jpeg-quality=94 --offthreadvideo-threads=1 --timeout=120000
```

### Actual mascot capability utilization

| Capability | S03 Personality | S04 Imagination | S05 Naming | S06 Farewell |
| --- | --- | --- | --- | --- |
| Framing and body | Rich mode. Notebook lean, open-hand curiosity, pondering, recoil, chuckle and three planted steps toward the notebook. | Rich approach followed by Supporting Mode for all six illustrations. Small story and shared-enjoyment nods. | Rich mode. Pondering, open hands on audience choice, a point to the request and a selection nod. | Rich mode. Two planted steps, audience nod, open-hand invitation, chuckle, ponder, wave and final joined palms. |
| Face and gaze | Cup, notebook, question, bulb and story eyelines alternate with direct address. Curious, thinking, happy, surprised, amused and warm. | Eyes follow the individual grid cells. Curious, warm and amused reactions, then direct address on shared enjoyment. | Look from the card to the question and copy. Thinking gives way to a direct invitation and a happy selection beat. | Listen toward Kamala, then face the audience. Emphasize amused mouth and cheeks, up-left thinking, then a warm direct farewell. |
| Accessories and effects | The short brass question and thought trail sit off the face. The discovery bulb answers the thinking and the exclamation accents the recoil. | A short notebook trail leads into the E07 aperture. The approved topic PNGs and route carry the discoveries. | One short question and thought trail. Folded card on the table, then a two-stage live Tamil panel and short confetti accent. | The two-line Tamil slogan follows the signature phrasing. The wave and Vanakkam carry the closing. |

The existing episode cue layer, v02 rig and cinematic artwork pack supply the performance. The [compiled track evidence](../../../renders/kwk12d3b/staged-mascot-cues.json) lists the continuous mascot run and its cue windows. The book, magnifier and diagnostic bulb layers remain available only in their existing scopes. The notebook is an anchored set prop.

### Visual engagement and spatial audit

| Area | Rendered review |
| --- | --- |
| Personality | The copper set and notebook give the initial gaze a target. The opening notebook stays at that contact through subsequent cuts, including where the front-left frame edge crops it. The question and exclamation occupy open space beside the head. The pondering hand can cross the cheek as part of the acting. The gap from coffee to mascot keeps the props and gestures distinct. |
| Imagination | Illustrations grow in place and retain their labels. The short science window leaves its label on screen for the rest of the sequence. The route guides attention across rows. The settled six-tile grid holds for about 2.4 seconds before the fade back to the notebook. The right-side performer retains a distinct silhouette and feet-to-pool alignment. |
| Naming | The card appears at tabletop scale during the naming discussion. The question graphic gives way to visible Tamil copy and audience gaze. The first draft’s Tamil overflow was corrected. The two full lines stay over the left field for about 7.6 seconds at full opacity while pointing and confetti use separate space. |
| Farewell | A wider audience welcome gives way to two distinct character framings for the slogan. The corrected framing keeps the hands and feet inside the composition. The text stays on the left, leaving the gesture side clear. The last smile is the source for the silent hold and picture under the outro. |
| Room and artwork | The clean authored set carries across the remaining room scenes. E02’s table, the stationary copper cup, grounded feet and notebook contact keep the camera changes on one table plane. E01 remains in the registry as provenance. |

The encoded audit reviewed 57 frames across the movement peaks, quiet beats, joins and closing hold. A scan comparing frames half a second apart flagged two low-change intervals of at least two seconds. Delivery 01:25.000–01:27.000 gives viewers time to read the six-topic grid. Delivery 01:49.867–01:51.900 holds a listening expression after the footsteps, before the guest acknowledges the audience. [Encoded samples 1](../../../renders/kwk12d3b/encoded-audit-1.jpg) · [Encoded samples 2](../../../renders/kwk12d3b/encoded-audit-2.jpg) · [Encoded samples 3](../../../renders/kwk12d3b/encoded-audit-3.jpg)

### Verification

- Typecheck, all 139 regression tests and Git whitespace checks passed. Studio registered 80 compositions. EP03 remains 1920 × 1080 at 30 fps with 3,861 frames. The 29 source subscenes cover every narration frame. The validated mascot track has 41 contiguous performance windows from source frame 864 through 3554.
- The six topic plates and six environment plates match their registered SHA-256, PNG resolution and presentation bounds. The original narration and official clips retain their hashes. Twelve native Full HD samples, including both sides of the intro and the last approved frame, match the R2 picture exactly. The approved opening MP4 retains its archived hash. Twenty independent native Full HD samples match in reversed seek order. The final source picture matches both ends of the six-frame hold. [Still verification](../../../renders/kwk12d3b/still-verification.json)
- FFprobe verified 2,612 combined H.264 frames at 1920 × 1080, 30 fps. Picture runs 87.066667 s and the AAC container ends at 87.083 s. The combined review decoded through the final frame with zero blank frames. The chapter counts are 814, 565, 601 and 632 in order. The six hold frames are silent. The matched original narration registers 0.999954 zero-lag correlation and −0.013 dB RMS difference. The official outro audio matches at 0.999980 and −0.009 dB, and its picture matches the retained clip after the existing dissolve within encoding tolerance. Each chapter’s narration passed the same source alignment check. [Media verification](../../../renders/kwk12d3b/verification.json)

### Remaining limitations

- The room keeps the approved authored R2 treatment. The wide shots retain the illustrated room's limited material depth.
- The shorter topic phrases use a rapid reveal cadence. Persistent labels supply additional reading time. Fine onsets and the offline transcription of the welcome line remain estimates in the source notes.
- Public-use clearance remains open in the existing provenance ledger. [Approval and provenance](../../../docs/KWK_HANDOFF.md#kwk-10f-approval-and-provenance)

## KWK-12D.3C and KWK-12E final integration and master

**EP03 production complete.** Technical delivery was verified on 11 December 2026, and the owner subsequently confirmed human approval of the encoded master for production closure. Public-use clearance and publication remain separate open records. [Final master registry](../../../docs/EPISODE_REGISTRY.md#ep03-final-master-registry)

The publishing master uses the existing `KWK-EP03-CinematicStaging` composition with `grade: "cool"`. The complete edit uses the original MP3 at source speed and gain, the official intro at 00:28.800, the approved six-frame silent hold and the official outro at 02:03.700. The closing dissolve occupies the first 15 frames of the outro. [Production composition](Episode003Staging.tsx) · [Canonical assembly](review-timing.ts) · [Creative freeze](KWK-11A-narration-and-direction.md#kwk-12d3c-creative-freeze)

Master metadata, size and SHA-256 are recorded in the [EP03 final master registry](../../../docs/EPISODE_REGISTRY.md#ep03-final-master-registry). The delivered video uses the encoder's signalled full-range 4:2:0 output. Picture comparisons use the decoded approved review MP4s as the grading reference.

### Final quality assurance

- **Delivery timeline.** FFprobe verified exactly 3,861 decoded picture timestamps spaced at 1/30 second. Video, audio and container each end at 2:08.700. The official intro occupies frames 864–1013. The six-frame hold occupies frames 3705–3710, and the outro starts at frame 3711 with full outro picture from frame 3726. [FFprobe output](../../../renders/kwk12e/ffprobe.json)
- **Approved picture.** The encoded comparison covered every frame against the retained approved R2 opening and combined D.3B clip, then checked the four individual clippings independently. At 240 × 135 the highest per-frame mean absolute channel difference in any approved run was 0.687 on an 8-bit scale. The intro and post-dissolve outro were also compared frame by frame to the official source media. [Decoded media verification](../../../renders/kwk12e/verification.json)
- **Audio and synchronization.** The decoded master matches all 118.500 seconds of source narration and both embedded brand tracks at zero lag. Narration correlation exceeds 0.99992 with gain within 0.016 dB RMS. All checked joins, including the review-range boundary, exceed 0.99932. The 20 ms scan found zero unexpected dropouts, and the decoded waveform has zero full-scale samples with an oversampled peak of −0.47 dBFS. The interior of the hold decodes to silence. Audio verification used the original PCM alignment and the human-approved edit. [Audio metrics](../../../renders/kwk12e/verification.json)
- **Visual inspection.** The 38-frame contact sheet covers the peek, coffee offer, both sides of the intro, the arrival and Vanakkam, personality effects, topic sequence, naming invitation, farewell, and dissolve through the last frame. Full HD extracts show legible Tamil glyphs on the six labels, both naming lines and the signature slogan, with room around the mascot and its related props and effects. The reviewed samples show the approved mascot appearance and brand treatments, with no distracting third-party watermark or missing asset. The only near-black frame is the first frame of the official intro. The encoded hold matches the preceding picture within 0.009 mean absolute channel levels per frame. [Contact sheet](../../../renders/kwk12e/final-contact-sheet.jpg) · [Topic labels](../../../renders/kwk12e/master-frame-2550.png) · [Naming invitation](../../../renders/kwk12e/master-frame-3000.png) · [Signature slogan](../../../renders/kwk12e/master-frame-3580.png)
- **Accepted limitations.** Wide shots retain the approved illustrated room's shallow depth. The rapid topic reveals rely on labels persisting into the final gathered grid. Fine Tamil phrase onsets and the offline wording of the welcome line remain estimates in the transcript notes. [Storyboard and timing notes](KWK-11A-narration-and-direction.md#kwk-12d3b-remaining-performance-storyboard)

### Reproduce the Full HD render

From the checkout root, use Node 26.3.0, Remotion 4.0.548 and the installed Chromium. The command uses CRF 16 and JPEG quality 96 for the frame pipeline, with an AAC target of 320 kb/s.

```powershell
New-Item -ItemType Directory -Force .cache/kwk-remotion-temp, renders/kwk12e-repro | Out-Null
$env:TEMP = (Resolve-Path .cache/kwk-remotion-temp).Path
$env:TMP = $env:TEMP
npm.cmd exec -- remotion bundle src/index.ts --out-dir=.cache/kwk12e-bundle
npm.cmd exec -- remotion render .cache/kwk12e-bundle KWK-EP03-CinematicStaging renders/kwk12e-repro/KWK-EP03-reproduction.mp4 --concurrency=5 --image-format=jpeg --jpeg-quality=96 --offthreadvideo-threads=1 --timeout=120000 --codec=h264 --crf=16 --audio-codec=aac --audio-bitrate=320k --pixel-format=yuv420p
```

The original render reported 128.704 seconds because AAC padded the final packet. The delivery MP4 uses a stream-copy remux at the same frame and sample grid. It shortens the advertised final AAC packet from 1,024 to 832 samples and retains all 9,896 packet payloads and presentation/decode timestamps. Use the repository's bundled FFmpeg n7.1 if the same 48 kHz render has padding. Use the new review render as the remux input. Compare the reproduction with the archived master and its verification record. The original render may depend on the local encoder and browser versions.

```powershell
$ffmpeg = 'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'
$reproduction = 'renders/kwk12e-repro/KWK-EP03-reproduction.mp4'
& $ffmpeg -i $reproduction -map 0 -c copy -bsf:a 'setts=duration=if(gte(PTS+DURATION\,6177600)\,6177600-PTS\,DURATION)' -movflags +faststart .cache/kwk12e-exact.mp4
```

The end point is 6,177,600 samples per channel at 48 kHz. [Packet verification](../../../renders/kwk12e/duration-remux.json) · [Media verification script](../../../renders/kwk12e/kwk12e-media.py)

### Regression and reproducibility evidence

- `npm run typecheck` and `npm test` pass. The 139-test suite checks the 29 subscenes across all 3,555 narration frames, frame mapping through both sides of the intro, the 3,861-frame total, approved room contacts and mascot placement. `npm run mascot:qa -- src/episodes/003-mascot-intro/audio-sync/mascot-cues.json landscape 30` passes technical validation. [Typecheck](../../../renders/kwk12e/typecheck.log) · [Regression log](../../../renders/kwk12e/tests.log) · [Mascot validator](../../../renders/kwk12e/mascot-qa.log)
- Studio reports 80 compositions and the production composition at 1920 × 1080, 30 fps and 3,861 frames. Two Chromium sessions sampled 18 frames in opposite seek order. Every pair matched in decoded pixels, including the brand joins, topic grid, CTA, signature slogan and closing hold. Sixteen of these frames also match the corresponding archived Full HD review stills pixel for pixel. [Composition and forward samples](../../../renders/kwk12e/compositions-and-stills.log) · [Reverse samples](../../../renders/kwk12e/reverse-stills.log) · [Archived comparisons](../../../renders/kwk12e/archived-native-samples.log)
- The asset audit verified 71 paths in the production bundle and the hashes of all six approved review files. This includes the six topic and six environment PNGs against their manifests, the original narration and branding against intake checksums, and the mascot files and Tamil fonts against Git. [Asset inventory and SHA-256 values](../../../renders/kwk12e/asset-integrity.json)
- `git diff --check` passes. Review the scoped changes with `git diff -- docs src/episodes/003-mascot-intro`.

### Lessons for KWK-13A

- Keep one source-frame grid across narration, mascot cues and the branded composition. Map delivery offsets centrally and retain matching frames on both sides of the interior intro.
- Promote approved excerpts as a picture baseline with verified hashes. Decode the full master against that baseline and compare its audio against the original sources.
- Check Tamil wrapping, prop spacing, and gesture silhouettes at delivery size before the creative freeze. The shared table coordinates kept the copper cup, notebook and naming card grounded across cuts.
- Record provenance and public-use decisions at intake. The unused E01 room plate remains in the asset pack with its original watermark and attribution record.
- Check both stream and container duration. AAC packet padding can extend the reported container by milliseconds even when all picture frames are correct.

## KWK-12F closure

11 December 2026 · KWK-EP · `feat/kwk-12-episode-003`

The project owner approved the encoded EP03 master. The branch is ready for manual commit and merge. Publication and the existing public-use clearance remain unconfirmed. KWK-13A is the next development phase. Its inputs are the [retrospective notes above](#lessons-for-kwk-13a).

### Documentation inventory

| Classification | Record and disposition |
| --- | --- |
| Active and reconciled | [Narration guide](KWK-11A-narration-and-direction.md#story-and-performance), this artwork manifest, [six scenes](audio-sync/cue-scenes.json), [29 subscenes](audio-sync/cue-subscenes.json) and [visual cue JSON](audio-sync/visual-cues.json). These now describe the approved peek, hospitality, face reveal before branding, physical entrance, Vanakkam, personality, six topics, naming and farewell. Reconciled the runtime artwork and narrow accessory use. Source timing, phrase text, IDs, segment links and delivery ranges match the existing edit. |
| Active and accurate | [Reviewer input](narration-review.json), [Tamil draft](audio-sync/transcript.ta.json) and the topic, environment and cinematic artwork registries linked under [final artwork and capability use](#final-artwork-and-capability-use). Final timing and choreography are owned by [review-timing.ts](review-timing.ts), [opening-shots.ts](opening-shots.ts), [staging-timing.ts](staging-timing.ts) and [Episode003Staging.tsx](Episode003Staging.tsx). |
| Historical production evidence | KWK-11A capability audit, KWK-11B implementation and remediation reports, KWK-11B.3C intake and integration records, archived Groq raw and normalization, provenance, gap analysis and four raw offline excerpt outputs. The [base mascot-cue JSON](audio-sync/mascot-cues.json) still feeds the rehearsal and final staging overrides. The [KWK-11B.3A artwork JSON](artwork/kwk-11b3a-artwork-manifest.json) remains an intake specification and links to the delivered pack. |
| Superseded creative specification | Earlier storyboards and scene directions within the narration guide and this manifest carry status notes and links to their replacements. This includes concealed mystery-guest staging, the opening question mark, the extended blank-card shot and the replacement room brief. |
| Redundant or disposable | Build bundles, temporary profiles and extracts, Python bytecode and remux attempts listed below. Local review media and production metadata were retained. |
| Shared production documentation | Updated [README](../../../README.md), [architecture](../../../docs/ARCHITECTURE.md), [playbook](../../../docs/PRODUCTION_PLAYBOOK.md), [visual catalog](../../../docs/VISUAL-ASSET-CATALOG.md), [episode and master registry](../../../docs/EPISODE_REGISTRY.md#ep03-final-master-registry) and [agent handoff and roadmap](../../../docs/KWK_HANDOFF.md#current-baseline--11-december-2026). |

### Storage and retention

Logical file sizes include hidden files and Git storage, before and after closure. They report file lengths. The filesystem may allocate a different amount of disk space.

| Scope | Before bytes | After bytes |
| --- | ---: | ---: |
| Checkout, including dependencies and Git | 9,813,950,269 | 6,122,818,901 |
| `.cache/` | 4,472,414,727 | 781,169,285 |
| `renders/` | 3,242,725,318 | 3,242,725,318 |
| `node_modules/` including its dependency cache | 1,290,960,157 | 1,291,047,741 |
| `exports/` | 336,258,275 | 336,258,275 |
| `.git/` | 231,684,339 | 231,684,339 |
| `artwork-inbox/` | 10,425,999 | 10,425,999 |

Removed **3,691,245,442 bytes (3.69 GB)** across **12,174 files in 28 ignored paths**. Cleanup classes A and B used the same explicit path inventory before and after removal. Existing ignore rules cover all removed paths, retained review media and exports. The new production artwork and staging test remain visible to Git.

- **A · Safe disposable** (98,522,771 bytes). Under `.cache/`, removed `__pycache__/`, `kwk12e-remux-test.mp4` and `kwk12e-remux-test-bsf.mp4`.
- **B · Reproducible generated** (3,592,722,671 bytes). Under `.cache/`, removed 12 generated bundles: `kwk12b-bundle`, `kwk12c-bundle`, `kwk12c-cached-bundle`, `kwk12d3a-bundle`, `kwk12d3a-clearance-bundle`, `kwk12d3a-final-bundle`, `kwk12d3a-r2-bundle`, `kwk12d3a-review-bundle`, `kwk12d3b-draft-bundle`, `kwk12d3b-final-bundle`, `kwk12d3b-pilot-bundle` and `kwk12e-bundle`. The reproduction command builds a fresh bundle from the final source.
- **B · Temporary workspaces** (included above). Removed `kwk-remotion-temp`, `kwk12b-temp`, `kwk12c-temp`, `kwk12d2-segment-temp`, `kwk12d2-temp`, `kwk12d3a-clearance-stills-tmp`, `kwk12d3a-clearance-temp`, `kwk12d3a-r2-temp`, `kwk12d3a-review-stills-tmp`, `kwk12d3a-review-temp`, `kwk12d3a-stills-tmp`, `kwk12d3a-temp` and `kwk12d3b-temp`. These contained render scratch, Chromium profiles and extracted working frames. Commands recreate their required temp directories.
- **C · Protected production assets.** Retained all master copies, original narration, raw transcription caches and repo copies, approval videos, QA stills, diagnostics and logs, asset manifests, mascot reference and accessories, production art, branding, Tamil fonts, test fixtures and environment tooling. Retained the canonical 65-second mascot reel. Two duplicate mascot PNG pairs serve existing branding and mascot source paths and remain in place.
- **D · Human approval required.** Earlier cuts, comparison sheets, intermediate MP4s and remaining historical build snapshots stay with their review context. The render tree accounts for 410,818,043 bytes of MP4s, 1,755,612,139 bytes of PNGs, 22,439,767 bytes of JPEGs and 2,633,297 bytes of logs. Distinct versions and provenance need review before further consolidation. No recovery from these paths was counted.

### Verification and repository review

- All three local exports and their same-named copies under `C:/SK7 Officials/YouTube Channel/` matched the recorded SHA-256 values. The respective archive directories are `1_Pillayarsuzhi`, `2_Generations` and `3_Mascot_Intro`. The verified EP02 export is the branded shortened master. The earlier full-tail master remains absent from the checked locations.
- EP03 is 39,241,275 bytes. SHA-256 `cd787543a714f8f75eb099b60cd645cd90c95fa598a9034c98de708ce203103f`. Fresh MP4 packet inspection confirmed 3,861 pictures on the constant 30 fps grid and 128.700 s, 1920 × 1080 full-range H.264 High level 4.0 with 48 kHz stereo AAC-LC. The bundled FFprobe executable exited before returning output in this session. Mediabunny packet inspection and the checksum-matched archived FFprobe report supply the media evidence. [Master registry](../../../docs/EPISODE_REGISTRY.md#ep03-final-master-registry)
- All 71 production asset hashes and six approved clip hashes matched the delivery inventory. The pre-task fingerprints for 1,568 protected source, test, asset, export and evidence files matched after cleanup. No new runtime source changes were introduced by closure. [Asset checksums](../../../renders/kwk12e/asset-integrity.json)
- Verified the original MP3 and both raw and normalized Groq outputs against provenance. The tracked copies match the raw byte hashes after LF normalization. Checked 6 scene windows and 29 subscene windows over 3,555 source frames, including the +150-frame post-intro delivery offset. The base cue CLI passed. The final compiled track has 41 contiguous windows and one bulb accessory, with episode-local overlays outside the track. Fine phrase onsets and the offline welcome wording around 107 s remain estimates.
- Typecheck, 139 regression tests and `git diff --check` passed after cleanup. Studio confirmed the production registration at 1920 × 1080, 30 fps and 3,861 frames. No episode render was run. The Markdown reference check found no unresolved EP03 links. The broader check examined 1,356 relative links and found 86 older local-only media references absent from this checkout. Two scaffold links point to paths relative to the generated episode.
- The worktree has 17 modified tracked files, including the pre-existing `src/Root.tsx` registration, and 27 untracked files from the approved implementation. No paths are staged. The storage inventory contains 428 tracked files, 27 untracked and 20,552 ignored files, separately from Git internals. Ignored files account for 5,661,626,618 bytes. The large tracked media review identified original narration and production assets. The working-tree credential signature scan and portable path check found no credential literals or machine-specific production paths. [Git policy](../../../docs/KWK_HANDOFF.md#git-and-agent-policy)

Review the pending branch changes and include the untracked production artwork, staging sources and regression test in the manual commit.

```powershell
git status --short --branch --untracked-files=all
git diff --check
git diff -- README.md docs src/Root.tsx src/episodes/003-mascot-intro
git ls-files --others --exclude-standard -- public/shared/artwork src/episodes/003-mascot-intro src/illustrations tests/episode003-staging.test.ts
```

Recommended manual commit message

`feat(ep03): finalize the approved mascot introduction and production closure`

**KWK-12F COMPLETE — EP03 READY FOR MANUAL COMMIT AND MERGE.**
