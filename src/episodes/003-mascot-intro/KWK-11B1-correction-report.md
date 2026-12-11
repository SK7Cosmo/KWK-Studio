# KWK-11B.1 cinematic correction report

> Historical remediation and performance-review evidence for KWK-11B.1 through KWK-11B.3A. The [final EP03 narration map](KWK-11A-narration-and-direction.md#story-and-performance) and [production artwork disposition](ARTWORK-PRODUCTION-MANIFEST.md#final-artwork-and-capability-use) govern the episode.

10 December 2026 · Episode 003 · KWK-ENG and KWK-EP · Human picture decision pending

The correction excerpt covers the reveal and personality sequence through the return to the supporting position. It uses the canonical v02 R2 mascot and the original recording. The source-frame cut and the full episode branding assembly retain their existing timing. [Original review](KWK-11B-implementation-and-review.md) · [Active cue sheet](audio-sync/mascot-cues.json) · [Review edit](review-timing.ts)

## R01 · Vanakkam

The original bow brought two curled hands up near the smile. The wrist targets in the 1024-square rig were `(464.5, 610)` and `(577, 610)`, about 35 reference pixels below the shoulders. The supplied hand plates show a curled grip with a fixed, shallow silhouette. Rotating each plate around its wrist by the accumulated shoulder, elbow and wrist angles lined up two sampled points, while the visible palm faces stayed apart. The shoulder mask faded as the posed arms came forward. That exposed the distorted upper arms over the rim and made the curled plates compete with the smile. Both wrists were already computed in the rig's reference space and shared the body transform. The failure was the reference-space targets and visible contact geometry.

The corrected greeting keeps the canonical shoulder sockets and solves the two elbow bends toward wrists at `(487, 693)` and `(537, 693)` on the 1024-square rig. The longer posing forearms accommodate a front reach from the foreshortened resting arm geometry. The pose blends from the resting plates into dedicated mirrored SVG hands with upward fingers and a shared edge at `x = 512`. Their forearms draw in front of the vessel and behind the hands, with the mouth and eyes clear above. Both hands share the cup's bow transform, and the feet stay on the stage. The original video and corrected frame samples show the visual difference. [Greeting artwork](../../mascot/MascotVanakkam.tsx) · [Rig targets and envelope](../../mascot/mascot-animation.ts) · [Original motion frames](../../../renders/kwk11b1/baseline-motion.png) · [Corrected motion phases](../../../renders/kwk11b1/motion-contact-sheet.png)

## R02 · Two-step walk

The original three-step move took 4.12 seconds and scaled the character from .65 to .42 during travel. The renderer applied a faded weight to planted offsets and partially canceled the body transform, which let the apparent foot contact drift. The front-facing legs also briefly crossed. The symmetric shoulder rotation made both arms swing out or in together.

The revised 2.20-second move holds one scale and ground line. It shifts weight before toe-off, alternates two short steps, keeps stance-foot offsets independent of the body, and settles through the remaining narration. Each leg shaft connects its moving hip to the independently placed ankle. The arm accents alternate and body lift stays below four reference pixels. The larger shot holds through the personality sequence and reframes at the transition to the topics. [Travel sampler](../../mascot/mascot-scene.ts) · [Rendered steps and settle](../../../renders/kwk11b1/motion-contact-sheet.png)

## R03–R05 · Expression and staging

The larger framing keeps the face and hands readable throughout the continuous appearance. The cue layer retains the blink clock and blends the face at expression boundaries. The optional `effect` cue uses the existing accessory renderer and supports a cue-local onset, hold and release. The effects inherit the mascot's position and scale, and the compiler checks their bounds against the protected rectangles. The thinking shot uses a shallower shoulder mask at the davara rim to keep the forearm visible.

| Spoken beat | Performance |
| --- | --- |
| Loves coffee | Warm smile |
| Interested in learning | Curious tilt, gaze toward one question mark |
| Asked a question | Thinking gesture and three sequential dots |
| Discovers the answer | Happy smile, small nod and three golden sparkles |
| Hears surprising information | Surprise with a brief exclamation |
| Laughs along | Amusement and a small nod |
| Naming invitation | Curiosity with one question mark |
| Light-ah Sirippom | Amusement |
| Deep-ah Yosippom | Thinking gesture and dots |
| Farewell | Warm smile and wave |

The naming and closing cues were checked with separate stills from the longer Studio edit. The 35-second correction excerpt ends before those scenes. [Expression stills](../../../renders/kwk11b1/expression-contact-sheet.png) · [Naming and closing checks](../../../renders/kwk11b1/closing-cues-qa.png) · [Effect options](../../../docs/MASCOT_CAPABILITY_REFERENCE.md#kwk-11b1-production-motion-and-expression-effects)

## R06 · Review media

[KWK-11B1-CinematicReview.mp4](../../../renders/kwk11b1/KWK-11B1-CinematicReview.mp4) · 1920 × 1080, 30 fps, 1,049 video frames, 34.967 seconds

| Full HD still | Review frame | Time (s) |
| --- | ---: | ---: |
| [Vanakkam palm contact](../../../renders/kwk11b1/Vanakkam-Contact.png) | 84 | 2.800 |
| [Vanakkam bow](../../../renders/kwk11b1/Vanakkam-Bow.png) | 107 | 3.567 |
| [Walking mid-step](../../../renders/kwk11b1/Walk-Mid-Step.png) | 175 | 5.833 |
| [Curiosity](../../../renders/kwk11b1/Curiosity.png) | 393 | 13.100 |
| [Thinking](../../../renders/kwk11b1/Thinking.png) | 568 | 18.933 |
| [Celebration](../../../renders/kwk11b1/Celebration.png) | 691 | 23.033 |

The [motion sheet](../../../renders/kwk11b1/motion-contact-sheet.png) also shows relaxed hands, approach, upright contact after the bow, release, anticipation, both steps, landing and settle. The [expression sheet](../../../renders/kwk11b1/expression-contact-sheet.png) includes surprise, amusement and the final framing.

```powershell
npm exec -- remotion bundle src/index.ts --out-dir=renders/kwk11b1/bundle
npm exec -- remotion compositions renders/kwk11b1/bundle
npm exec -- remotion render renders/kwk11b1/bundle KWK-11B1-CinematicReview renders/kwk11b1/KWK-11B1-CinematicReview.mp4 --crf=16 --concurrency=4 --offthreadvideo-threads=1 --overwrite
```

## R07 · Validation and limits

- The targeted animation, cinematic and redesign run passed 20 tests. `npm run typecheck` and all 118 regression tests passed.
- Mascot validation passed for the five Episode 003 landscape plans, 21 cues and two continuous appearances. The landscape and portrait rehearsal also passed with the expected deferred-book rejection.
- Studio confirmed both KWK-11B review IDs and the existing Episode 001, Episode 002 and canonical mascot showcase registrations and durations.
- FFprobe confirmed H.264 picture and 48 kHz stereo AAC. The decoded narration matched the source excerpt at zero lag with minimum channel correlation `0.999876` and measured gain `0.998115–0.998217`. The review MP4 has SHA-256 `983635eb05d3374b9c61c373d856faeaee443a0b7fe5f890cf2a256a1a211773`. [Media verification](../../../renders/kwk11b1/media-verification.log)
- The exported frames were inspected for the Tamil reveal caption, every greeting phase, both footfalls, the settled pose, the effect windows and expression transitions. `git diff --check` passed. [Expression transitions](../../../renders/kwk11b1/expression-transitions-qa.png)
- The original review and source narration matched their recorded SHA-256 checksums. The approved Episode 001 and 002 sources, canonical v02 plates and branding assets matched Git HEAD.
- The greeting pose is a stylized v02 front view. The palm mesh is a mirrored silhouette and the brief lift into the gesture blends between separate hand drawings. The flat-ground lateral walk uses the existing short legs with shaft deformation and short lifts. The cue design assumes an audience-facing mascot and a level tabletop.
- Human review remains open for gesture quality, the narration seam and picture timing before KWK-11C/D.

Review the source changes from the repository root.

```powershell
git diff --check
git diff -- src/mascot docs
git status --short -- src/episodes/003-mascot-intro tests/kwk11b.test.ts
```

## KWK-11B.2 final performance review

10 December 2026 · Episode 003 · KWK-ENG and KWK-EP · Human picture decision pending

The supplied Gemini image guided the narrower, edge-on palm silhouette, raised fingers, rounded inward arm reach and wrist alignment under the face. Dedicated v02 vector shapes join on one body-local seam throughout the bow and turn inward as they rise. The davara rim sits over the shoulder sockets. The posture reference retains its original watermark and is kept as provenance. [Supplied posture reference](../../../public/branding/mascot_assets/mascot_vanakkam_reference.png) · [Previous contact](../../../renders/kwk11b1/Vanakkam-Contact.png) · [New 4K contact still](../../../renders/kwk11b2/Vanakkam-Contact.png)

Full-rate decoded foot tracking in the previous review showed planted shoes holding horizontally within about one pixel through their stance windows. The update leaves the path, two steps, ground line and travel timing in place. The weight transfer now eases at each step boundary, and the swinging foot has slightly more clearance. The framing eases from the hero scale to the performance scale after the walk has settled. [Active cue and staging values](audio-sync/mascot-cues.json) · [Local foot tracking](../../../renders/kwk11b2/walk-tracking.log)

The shared gesture envelope and arm rig give each expression a body accent. The question mark, three teal dots and three gold sparkles are larger and higher contrast. The optional exclamation lasts 0.75 seconds. Position, scale and cue-local effect timing remain editable and validated against protected rectangles. [Gesture and staging configuration](../../../docs/MASCOT_CAPABILITY_REFERENCE.md#kwk-11b2-body-gestures-and-staging)

[KWK-11B2-CinematicReview.mp4](../../../renders/kwk11b2/KWK-11B2-CinematicReview.mp4) · 1920 × 1080, 30 fps, 1,049 frames, 34.967 seconds

| Review time | Performance |
| --- | --- |
| 00:02.800 and 00:03.567 | Upright palm contact and bow |
| 00:05.180–00:07.380 | Two steps at one scale, followed by settle |
| 00:13.067 | Curiosity leans toward the question mark |
| 00:18.967 | Thinking lifts a hand toward the chin as the eyes glance up |
| 00:22.933 | Celebration lifts both arms with a small rise |
| 00:26.500 | Surprise recoils briefly with outward arms |
| 00:31.567 and 00:32.167 | Amusement gives two diminishing body pulses |
| 00:34.600 | Return to the supporting corner |

The focused excerpt keeps the continuous source-clock transitions and original narration. The 4K still is frame 84. For the intro seam and branded farewell, use the original KWK-11B review. [Source frame configuration](review-timing.ts) · [Original seam and farewell](KWK-11B-implementation-and-review.md#cinematic-review)

```powershell
npm exec -- remotion bundle src/index.ts --out-dir=renders/kwk11b2/bundle
npm exec -- remotion compositions renders/kwk11b2/bundle
npm exec -- remotion render renders/kwk11b2/bundle KWK-11B2-CinematicReview renders/kwk11b2/KWK-11B2-CinematicReview.mp4 --crf=16 --concurrency=4 --offthreadvideo-threads=1 --overwrite
npm exec -- remotion still renders/kwk11b2/bundle KWK-11B2-CinematicReview renders/kwk11b2/Vanakkam-Contact.png --frame=84 --scale=2 --overwrite
```

### KWK-11B.2 verification

- Typecheck, all 119 regression tests and `git diff --check` passed. Studio resolved the new review ID and the existing Episode 001, Episode 002 and KWK-11B review registrations and durations. The Episode 003 mascot cue sheet passed protected-area validation, and the landscape and portrait rehearsals passed with the expected deferred-book result.
- FFprobe verified 1,049 H.264 frames at 30 fps, 1920 × 1080, and 48 kHz stereo AAC. The zero-lag audio correlation with the original excerpt was 0.999876. The previous review exports and source narration matched their recorded checksums. [Media checks](../../../renders/kwk11b2/media-verification.log)
- Rendered samples cover the Tamil caption, approach, full contact, bow, release, both steps, five body gestures, effect windows and return to the supporting corner. [Tamil reveal](../../../renders/kwk11b2/tamil-entrance-qa.png) · [Greeting samples](../../../renders/kwk11b2/greeting-inspection.png) · [Performance samples](../../../renders/kwk11b2/performance-inspection.png)

```powershell
git diff -- docs src/mascot
git status --short -- docs src/mascot src/episodes/003-mascot-intro tests/kwk11b.test.ts public/branding/mascot_assets/mascot_vanakkam_reference.png
```

## KWK-11B.3A hand rig and artwork assessment

11 December 2026 · KWK-ENG assessment for Episode 003 · Artwork briefs ready for generation review

The developer found the KWK-11B.2 greeting visually unfit. The contact frames show two smooth, almost identical lobes on uniform curved tubes. The bends and broad light bands are most conspicuous during approach and release. The supplied posture shows two distinct dorsal surfaces, a narrow palm-to-palm seam, raised fingers with visible knuckles and two rounded wrists that continue the arm contour. The canonical v02 reference and approved R2 face govern identity, scale and surface finish. Use the supplied Gemini image for posture and contact geometry. [Preview phases](../../../renders/kwk11b2/greeting-inspection.png) · [4K contact](../../../renders/kwk11b2/Vanakkam-Contact.png) · [Posture](../../../public/branding/mascot_assets/mascot_vanakkam_reference.png) · [Artwork briefs and reference kit](ARTWORK-PRODUCTION-MANIFEST.md#kwk-11b3a-mascot-artwork-production)

### Rig diagnosis

Coordinates below use the 1024 × 1024 v02 body canvas. L/R refer to image sides before any stage mirroring. Rectangles are alpha bounds `[left, top, right, bottom)`.

| Evidence | Image L | Image R |
| --- | --- | --- |
| Shoulder / elbow / wrist / hand pivot | (320,575) / (255,654) / (264,700) / (266,703) | (705,575) / (757,640) / (765,690) / (761,692) |
| Arm and hand alpha bounds | [242,564,327,702) and [241,702,320,794) | [699,563,782,692) and [717,692,788,778) |
| Extraction split / held-prop contact | y=702 / (283,730) | y=692 / (745,721) |
| 11B.2 fully closed wrist / elbow | (476.5,700) / (299.5,671) | (548.5,700) / (725.5,671) |

- **Source art.** The arm and hand on each side come from the same foreshortened relaxed curl. The prep script erodes the shared silhouette by one pixel and cuts it at the listed wrist row, so the adjacent plates contain neither a contact overlap nor a second palm view. The separate grip masks cover curled fingers for props. A 2D warp can turn and bend the existing texture. It cannot reveal a palm, change finger topology or author the shading across two contacting volumes. [Prep masks and cuts](../../../scripts/prepare-mascot-redesign.py#L65) · [Cut rows](../../../scripts/prepare-mascot-redesign.py#L148) · [Plate manifest](../../../public/shared/mascot/characters/KWK-CH-001/v02/manifest.json) · [Grip and joint coordinates](../../mascot/mascot-registry.json#L69) · [Annotated plate crops](../../../renders/kwk11b3a/v02-wrist-reference.png)
- **Ordinary articulation.** The solver derives two link lengths from the resting projection, clamps target distance and chooses an elbow bend sign. The performance sampler then blends lag, weights the angles and clamps elbow to ±64° and wrist to ±25°. The Canvas mesh composites both source plates and remaps strips in affine triangles. Its elbow and wrist rotations are eased by source y; the wrist turn is about the hand pivot and varies over the hand texture. The shoulder also recesses at large raises. The deformed texture endpoint can differ from the analytic IK result. The ordinary v02 chains measure approximately 149 px L and 134 px R end to end. The 11B.2 contact targets are about 200 px from each socket, beyond either chain's reach on the source projection. For this shot a front-reaching projected arm path and controlled texture length distribution are needed as well as new hands. [Deformation and IK](../../mascot/mascot-animation.ts#L231) · [Lag and angle limits](../../mascot/mascot-animation.ts#L591) · [Mesh and finger mask](../../mascot/KWKCh001Mascot.tsx#L193)
- **11B.2 greeting.** The greeting path bypasses ordinary IK. It interpolates elbow and wrist positions from rest to prescribed targets, turns identical paths by up to ±148° about their wrists, scales local height from 0.67 to 1, and mirrors the second path. A seam at x=512.5 is built into the silhouettes. Each palm uses the same gradient and crease geometry, with little visible finger overlap or depth at the shared edge. Constant-width 24 px cubic strokes end under the hand paths without a matched wrist cross-section or shared material detail. The 16% crossfade switches entire arm layers, making the change from curled texture to smooth strokes visible. Frame 63 shows the wrist turn, frame 84 the joined silhouette, frame 107 the same silhouette through the bow and frame 143 the release. [Greeting geometry](../../mascot/mascot-animation.ts#L278) · [SVG paths](../../mascot/MascotVanakkam.tsx#L4) · [Phase samples](../../../renders/kwk11b2/greeting-inspection.png)
- **Transforms and occlusion.** The greeting and its sockets sit in the same body-local transform as the vessel. Bow reaches its effect through Y compression and small tilt; stage scaling and mirroring happen outside that body transform. Legs use a counter-transform while planted. The ordinary arm has a shoulder clip, with a flatter mask for thinking. During the greeting, the retraced davara rim covers the sockets in two rectangular windows (x=278–350 and 675–745, y=540–593), while hands and front-reaching forearms draw above the vessel. The stable seam through tilt and bow shows why another wrist-target adjustment alone would leave the visible problem. A new rig should retain the shared transform, improve the wrist handoff and check the socket overlap throughout the sweep. [Body transform](../../mascot/KWKCh001Mascot.tsx#L732) · [Planted leg transform](../../mascot/KWKCh001Mascot.tsx#L789) · [Stack and rim windows](../../mascot/KWKCh001Mascot.tsx#L806)

### Architecture options

| Option | Realism and canonical fit | Continuity and transitions | Effort, runtime and maintenance |
| --- | --- | --- | --- |
| A · Existing textured arms + interchangeable hands | High for relaxed, wave, grip and near-contact views. Two independent plates have fragile palm contact and need deliberately matched perspectives. | Reuses shoulders and existing grips. Needs wrist tangent and overlap metadata. Separately timed approach is reusable, but independent contacts can split or double at the seam. | Moderate implementation and surface matching. Low incremental runtime for rigid sprites. Small maintenance cost per validated pose. |
| B · Bilateral contact asset + independently articulated arms | Highest for the current front-facing greeting. Both palms, depths and contact occlusion are authored together. | One rigid seam through bow and hold. Needs two tracked wrist sockets plus separate approach and release silhouettes to avoid a snap. Resting arm lengths cannot reach those sockets as-is. | Moderate arm integration and a dedicated texture plate. Low runtime cost. Limited reuse beyond contact variants sharing that view. |
| C · Segmented or mesh-deformed hands | Useful for repeated open/close and prop interactions after new source art exists. A planar mesh still has limited perspective, palm contact and finger occlusion. | Greatest articulation potential, with per-joint, mask and layer dependencies and more ways to expose gaps or stretch highlights. | Highest asset, authoring and test cost and additional mesh draws. Maintain only when recurring gestures justify it. |

**Recommendation for 11B.3C:** combine A during approach and release with B during contact, bow and hold. Retain the textured arm renderer and ambient performance sampler. Use the existing greeting progress to drive a front-reaching arm centerline and texture cross-sections with two measured wrist targets. Retain original sockets and project each forearm with its own wrist tangent. Keep the hands rigid in the texture plane and place them by wrist sockets. Commission one bilateral contact PNG plus two independent near-contact hands. Use the current rest plates at the outer ends of the transition. Full arm-and-hand pose plates would couple the arm and hand artwork to a single framing and complicate its handoff. Evaluate a targeted forearm texture strip only if the first composite shows unacceptable stretching. Segmented fingers can wait until a recurring gesture needs them. [Hand and effect briefs](ARTWORK-PRODUCTION-MANIFEST.md#kwk-11b3a-mascot-artwork-production)

### Additional cinematic enhancements

| Enhancement | Classification and Episode 003 recommendation |
| --- | --- |
| Living steam | **AVAILABLE.** Existing rim-anchored seeded ribbons already vary with idle and peek. Keep it sparse, preserve the eye and greeting silhouette and stay with current steam in 003. Add a small cue-local reaction bias only after picture review exposes a need. [Renderer](../../mascot/KWKCh001Mascot.tsx#L583) · [Performance sampler](../../mascot/mascot-animation.ts#L650) |
| Dynamic contact shadows | **MINOR EXTENSION.** Existing ellipse follows stage placement and responds to bob through width and opacity. Add optional near-foot contact and small stage-space weight shifts during walk and bow. Keep the broad shadow stable, and let lifted feet soften with the sampled plant state. |
| Interactive discovery lighting | **MINOR EXTENSION.** Drive a localized soft warm brass highlight and filament emission from the same cue envelope. Use a clipped additive layer on the visible brass surfaces and protect the face. |
| Micro-expressions | **AVAILABLE.** Reuse independent lids and brows, scene gaze and seeded blink. Author quieter anticipation, a small held gaze and gentle tilt within the spoken beat. Keep the existing face clock and protect R2 landmarks. [Acting and timing](../../mascot/mascot-acting.ts) |
| Environmental depth | **MODERATE IMPLEMENTATION.** Keep static foreground/tabletop/mascot/background ordering in Episode 003 with existing artwork and stage layers. Defer moving parallax and any separate depth plates until a scene requires camera travel. [Scene staging](../../mascot/mascot-scene.ts#L137) |

### KWK-11B.3C integration after artwork approval

1. Register the approved PNGs and measured metadata in the v02 asset contract with hashes, alpha bounds and pose-specific mask and wrist data. Add a scoped v02 cue/render opt-in and keep the old greeting and expression assets selectable for existing review IDs, v01 and existing cue inputs.
2. Sample one greeting envelope. Drive the front-reaching arm path from the transformed relaxed endpoint through the raised independent hands to the two bilateral sockets. Keep tangent, width, texture and exposed wrist coverage continuous. Switch to the joined plate once both hand outlines and wrist anchors coincide, then reverse on release. Use a narrow aligned blend/mask around that handoff and check for double contours. Use the same body transform for all contact phases and keep the existing planted feet and shoulder rim occlusion. Verify visual contact and clearance independently of IK convergence.
3. Reuse the accessory renderer, frame sampler and cue compiler. Add new opt-in art variants and register bulb/confetti as production expression effects with authored bounds, including translucent glow and particle sweep. The current compiler allows one effect or accessory per cue. Select the discovery and celebration windows only after listening review. If both belong to one beat, add a backward-compatible sequence of nonoverlapping cue-local effects or use reviewed sub-beats on one appearance clock. Keep cue starts, scene frame counts and approved branding/narration behavior compatible. [Existing cue compiler](../../mascot/mascot-production.ts#L121) · [Active cues](audio-sync/mascot-cues.json)
4. Composite the single bulb plate with a localized filament mask, restrained glass bloom and clipped brass spill. Spawn confetti from a cue-stable seed and calculate each sprite's position, rotation, apparent flip, fade and deterministic variant by local frame/FPS. Use format-specific layouts and extend obstruction checks for actual aspect ratio, glow and particle sweep. Create the live Tamil callout in the scene and clear it before farewell. Add the shadow extension and keep episode walk travel, arm swing and bounce below showcase levels. Preserve foot plants, settle and narration windows.
5. Add targeted tests for wrist continuity (matching centers, tangents, coverage and layer order), stable bilateral anchors across bow and mirroring, deterministic effects under frame seeking and FPS changes, clipping and safe-area rejection, missing optional artwork fallbacks and existing cue/branding/narration mappings. Visually compare frames before contact, first contact, deepest bow, hold and first release; sample reduced walk motion, magnifier and wave regressions, all effect phases and Tamil at actual output size. Check landscape and a portrait rehearsal, light/dark backdrops and both stage directions. Use focused stills and short silent loops before any episode decision.

**Implementation estimate after accepted plates:** moderate, roughly 4–6 engineering days for arm/transition work (2–3), effects and shadows (1–2), and focused regression and visual QA (1). Plate iteration, provider turnaround and human review are separate. Main uncertainties are front-reach texture stretch, overlap under tilt, translucent glass edge quality and the final cue-local discovery/celebration placement.
