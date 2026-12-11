# KWK-11B.3C.2 cinematic integration report

> Historical integration report and active approval record for the canonical mascot performance reel. The [final EP03 narration map](KWK-11A-narration-and-direction.md#story-and-performance) and [production artwork disposition](ARTWORK-PRODUCTION-MANIFEST.md#final-artwork-and-capability-use) govern the episode.

11 December 2026 · KWK-ENG · Episode 003 internal review

The developer reviewed the six intake sheets and approved the cinematic-v1 derivatives for internal integration subject to motion, glass and contrast corrections. The shared v02 mascot now accepts `artworkPack="cinematic-v1"`. The prepared images, original archive, provenance and public-use clearance record remain part of the intake evidence. [Intake report](KWK-11B3C1-asset-intake-report.md) · [Artwork manifest](ARTWORK-PRODUCTION-MANIFEST.md#kwk-11b3c1-approved-source-intake)

## Capability disposition

| Capability | Implementation and visual check |
| --- | --- |
| Vanakkam | The canonical brass arm plates are remapped through a front-reaching mesh that turns into the measured wrist axis and passes under the davara rim. Independently authored palms approach and release. Contact transfers to the registered bilateral plate before the bow. The sequence includes the smile, bow, hold, return upright and recovery. |
| Magnifier | The grip follows the existing deformed hand and measured shaft pivot. The canonical finger mask supplies foreground occlusion. The moving aperture clips a 1.24× live copy of the mascot surface and eye, with restrained glass highlights. Both hands and stage orientations are demonstrated. |
| Discovery bulb | A luminance mask drives the filament after an unlit anticipation beat. A localized warm reflection accompanies the restrained glow and discovery expression. The source glass, fine wires and brass screw base are retained. A faint contour reinforces the glass on darker backgrounds. |
| Curiosity | The brass question mark enters beside an inquisitive tilt, gaze and asymmetrical brow lift. The expression and prop settle out together. |
| Thinking | Three brass spheres rise in succession with small, distinct floats and a raised gaze. The arms remain relaxed. |
| Surprise | The brass exclamation mark accompanies widening eyes, a brief eyebrow lift and a restrained recoil before recovery. |
| Celebration | A set of 16 seeded foil sprites flutters and falls to either side of the face. Cream gets gold and teal. Teal gets gold and cream. |
| Affection | The enamel heart floats and pulses softly beside a warm expression and gaze. |
| Storytelling | The cinematic book is staged nearby. Evidence marks the two measured lower-cover supports. Held use and finger occlusion are deferred until there is a convincing bilateral pose. |

## Review media

The silent review is `KWK-Mascot-CinematicV1Review`, 1920 × 1080 at 30 fps. The review source owns the shot boundaries and fixed-backdrop options. [Review composition](../../mascot/MascotCinematicV1Review.tsx) · [Catalog and render commands](../../../docs/VISUAL-ASSET-CATALOG.md#kwk-11b3c2-cinematic-integration-review)

| Evidence | Local media |
| --- | --- |
| Consolidated reel | [1080p MP4](../../../renders/kwk11b3c2/KWK-Mascot-CinematicV1Review.mp4) · [Encoded frame samples](../../../renders/kwk11b3c2/encoded-frame-samples.jpg) |
| Greeting | [Contact close-up](../../../renders/kwk11b3c2/vanakkam-contact-close-up.png) · [Approach, bow and release](../../../renders/kwk11b3c2/vanakkam-approach-and-release.jpg) · [Shoulder and wrist seams](../../../renders/kwk11b3c2/shoulder-and-wrist-seams.jpg) |
| Magnifier | [Eye interaction and grip sequence](../../../renders/kwk11b3c2/magnifier-eye-interaction.jpg) · [Normal eye still](../../../renders/kwk11b3c2/left-lens-eye.png) · [Mirrored eye still](../../../renders/kwk11b3c2/right-lens-eye-mirrored.png) |
| Bulb | [Unlit and illuminated on cream, coffee, teal and Episode 003 colours](../../../renders/kwk11b3c2/bulb-glass-comparison.jpg) |
| Confetti | [Cream and teal contrast](../../../renders/kwk11b3c2/confetti-contrast.jpg) |
| Book and remaining accessories | [Measured book support points](../../../renders/kwk11b3c2/book-support-points.png) · [Accessory performance samples](../../../renders/kwk11b3c2/accessory-performance-samples.jpg) |

## Remaining visual limitations

- A small elbow crease and wrist highlight change remain during early approach and late release. They are most visible on the brighter arm at 1080p. Inspect those spans at playback speed and the smaller intended episode scale. [Shoulder and wrist seams](../../../renders/kwk11b3c2/shoulder-and-wrist-seams.jpg)
- The raised magnifier uses the canonical curled fingers. Close-ups show some flattening of the finger silhouette, particularly in the mirrored hold. The aperture magnifies the live mascot surface and eye. The scene shows through the clear portion beyond the mascot. [Normal and mirrored eye pass](../../../renders/kwk11b3c2/magnifier-eye-interaction.jpg)
- The bulb's fine wires remain the quietest detail on dark coffee. The lit filament and glass silhouette are legible in the four comparison palettes. [Glass paired frames](../../../renders/kwk11b3c2/bulb-glass-comparison.jpg)

## Verification and compatibility

- The full npm suite passed 127 tests, including legacy performance regressions, the existing intake and Episode 003 timeline checks, and four new cinematic tests covering measured contact, pose boundaries, arm path, grip transforms, emission and particle determinism. [Test log](../../../renders/kwk11b3c2/tests.log)
- Typecheck and Git whitespace validation passed. Episode 003 landscape cue validation passed on the approved source timeline. [Cue validator output](../../../renders/kwk11b3c2/episode003-cue-validation.log)
- Both legacy rehearsal formats passed and exercised the expected held-book fallback. [Rehearsal validation](../../../renders/kwk11b3c2/legacy-rehearsal-validation.log)
- Studio enumerated the existing Pillayar Suzhi episode at 6,677 frames, Generations content and branded episode at 12,455 and 12,536 frames, and all previous Episode 003 review compositions at their existing durations. The new shared review is additive. [Studio inventory and frame sample log](../../../renders/kwk11b3c2/diagnostics-render.log)
- FFprobe decoded and counted all 1,533 frames. The MP4 contains one H.264 video stream at 1920 × 1080 and 30 fps, with a measured duration of 51.1 seconds. Thirteen frames were extracted from the encoded file and inspected alongside the direct renders. SHA-256 `F70DD58966C6A6A745FAE993C22EAE1DB1D051C9E2A043F874AC0E23A3A8BA91`. [Media probe](../../../renders/kwk11b3c2/media-probe.json) · [Decoded samples](../../../renders/kwk11b3c2/encoded-frame-samples.jpg)
- Re-rendered the greeting bow, left eye magnification and lit coffee-background bulb after seeking to unrelated shots. Each pair matched pixel for pixel. The two confetti palettes and four bulb backdrop variants were rendered from the same frame numbers and visually compared.
- Checked SHA-256 for 200 protected Episode 001–003, shared v02 and branding paths against the intake snapshot. The intake verifier also checked all 11 original archive hashes and 27 extracted derivatives. The changes use existing local runtime dependencies.

## Scope for KWK-11B.3C.3

Carry the reviewed capabilities into a continuous acting scheduler. Refine locomotion and hold transitions across spoken cues, and choreograph camera proximity and gaze around the approved Episode 003 beats. Use one dominant accessory per beat. Keep the recorded narration and timing approvals as the source of truth. Record the final greeting and glass decisions and public-use clearance separately. [Episode 003 performance contract](KWK-11A-narration-and-direction.md#approved-episode-003-performance-contract) · [Roadmap](../../../docs/KWK_HANDOFF.md#roadmap-and-next-work)

**READY FOR KWK-11B.3C.2 HUMAN REVIEW**

## KWK-11B.3C.3 continuous performance

**READY FOR HUMAN CINEMATIC REVIEW** · 11 December 2026 · KWK-ENG

The silent technical reel follows the mascot from a greeting through noticing and investigating a glint, discovering the bulb, and sharing the answer beside a filament diagram. All three narration-style time windows link into one 65-second appearance. The review uses the frozen v02 face, original rig and opt-in cinematic artwork. The published episode defaults and the Episode 003 narration and cue files retain their existing paths. [Cues and camera](../../mascot/mascot-performance-review.ts) · [Catalog and commands](../../../docs/VISUAL-ASSET-CATALOG.md#kwk-11b3c3-continuous-performance-review)

| Evidence | Local media |
| --- | --- |
| Complete encoded reel | [Silent Full HD MP4](../../../renders/kwk11b3c3/KWK-Mascot-PerformanceReview-FullHD.mp4) · [Storyboard contact sheet](../../../renders/kwk11b3c3/story-contact-sheet.jpg) |
| Entrance and greeting | [Motion excerpt](../../../renders/kwk11b3c3/entrance-and-vanakkam.mp4) · [Contact, optical and reaction samples](../../../renders/kwk11b3c3/contact-and-reaction.jpg) |
| Curiosity, walking and thinking | [Motion excerpt](../../../renders/kwk11b3c3/curiosity-walk-and-thought.mp4) · [Two-direction foot contact sheet](../../../renders/kwk11b3c3/locomotion-contact-sheet.jpg) |
| Magnifier, discovery and amused recovery | [Motion excerpt](../../../renders/kwk11b3c3/inspection-and-discovery.mp4) |
| Supporting mode and farewell | [Motion excerpt](../../../renders/kwk11b3c3/support-and-farewell.mp4) |

### Verification

- Typecheck, Git whitespace validation and **132 tests** passed, including five focused tests for continuous cue seeking, face and mode transitions, both walking directions and mirrored orientation, contact and lens timing, camera bounds, and detection of static, abrupt and repeated motion. The Episode 003 source cue plan and both legacy rehearsal formats passed. Studio enumerated the new 1,950-frame review, the existing 1,533-frame cinematic-v1 reel and the established Pillayar Suzhi and Generations durations. [Tests](../../../renders/kwk11b3c3/tests.log) · [Studio inventory](../../../renders/kwk11b3c3/studio.log) · [Episode cue validation](../../../renders/kwk11b3c3/episode003-cue-validation.log) · [Legacy rehearsals](../../../renders/kwk11b3c3/legacy-rehearsal-validation.log)
- The motion audit sampled all 1,950 frames at 30 fps. It reports zero frozen spans of at least 2.65 seconds, abrupt changes or repeated cycles, and zero camera framing violations. The audit uses character rig and travel channels and excludes blink, steam, accessory-only movement and camera. [Audit report](../../../renders/kwk11b3c3/motion-audit.json)
- FFprobe decoded 1,950 frames in one H.264 video stream at 1920 × 1080 and 30 fps. Duration is 65.000 seconds. SHA-256 is `1303CE0A461B8246073DFE37A6E4BC85744867AA4837EC28CB07382E13B5161A`. Four image pairs for the greeting, lens, discovery and supporting pose matched byte for byte after out-of-order seeks. [Media probe](../../../renders/kwk11b3c3/media-probe.json) · [Seek verification](../../../renders/kwk11b3c3/render-seek-verification.json)
- Five rerendered legacy frames covered the Vanakkam bow, both lens orientations, the lit bulb and confetti. Against the prior encoded reel, the highest mean absolute RGB channel difference was 1.741 on the 0–255 scale. [Legacy reel comparison](../../../renders/kwk11b3c3/legacy-reel-comparison.json)
- Encoded samples show alternating feet, the joined palms and bow, a magnified live eye, a readable unlit-to-lit bulb change, and separation between the mascot, diagram and caption. The render uses no audio stream. The human review should judge cadence, scale and continuity at playback speed.

### Changed-file inventory

| Area | Files |
| --- | --- |
| Runtime | [Cue layer](../../mascot/MascotCueLayer.tsx), [cue compilation](../../mascot/mascot-production.ts), [pose resolution](../../mascot/mascot-animation.ts), [walk sampler](../../mascot/mascot-scene.ts), [mascot rig](../../mascot/KWKCh001Mascot.tsx), [capability registry](../../mascot/mascot-registry.json) |
| Review and verification | [Camera](../../mascot/mascot-camera.ts), [review cues](../../mascot/mascot-performance-review.ts), [composition](../../mascot/MascotPerformanceReview.tsx), [Studio registration](../../Root.tsx), [motion audit](../../mascot/mascot-motion-audit.ts), [QA command](../../../scripts/mascot-qa.mjs), [focused tests](../../../tests/mascot-continuous-performance.test.ts) |
| Records | [Handoff](../../../docs/KWK_HANDOFF.md), [architecture](../../../docs/ARCHITECTURE.md), [production playbook](../../../docs/PRODUCTION_PLAYBOOK.md), [asset catalog](../../../docs/VISUAL-ASSET-CATALOG.md), [capability reference](../../../docs/MASCOT_CAPABILITY_REFERENCE.md), [episode registry](../../../docs/EPISODE_REGISTRY.md) and this integration report |

The checkout was already dirty on `feat/kwk-11-mascot-intro`. Shared-file diffs also include earlier work. Use the inventory to scope inspection in that checkout.

```powershell
git diff -- docs/ARCHITECTURE.md docs/EPISODE_REGISTRY.md docs/KWK_HANDOFF.md docs/MASCOT_CAPABILITY_REFERENCE.md docs/PRODUCTION_PLAYBOOK.md docs/VISUAL-ASSET-CATALOG.md scripts/mascot-qa.mjs src/Root.tsx src/mascot/KWKCh001Mascot.tsx src/mascot/MascotCueLayer.tsx src/mascot/mascot-animation.ts src/mascot/mascot-production.ts src/mascot/mascot-registry.json src/mascot/mascot-scene.ts
git status --short -- src/mascot/MascotPerformanceReview.tsx src/mascot/mascot-camera.ts src/mascot/mascot-motion-audit.ts src/mascot/mascot-performance-review.ts src/episodes/003-mascot-intro/KWK-11B3C2-integration-report.md tests/mascot-continuous-performance.test.ts
```

### Limits and next phase

The mascot walks with stylized front-facing side steps. The rig stretches each leg from a moving hip to a planted or swinging ankle. Independent knees, heel-to-toe foot roll and continuous body yaw are deferred. Direction reversals use a settle and a new departure. The entrance fades in over a short walk, and the reel ends on a settled audience-facing pose. The lens rises from an attached grip. Bilateral book holding and physical pickup from a surface remain deferred. The prior greeting approach and release seams remain review points.

The revised performance and final decision are recorded below. KWK-11C/D will develop the Episode 003 setting and motifs and adapt this direction once its narration and episode direction are supplied.

## KWK-11B.3C.3R1 final cinematic polish

**COMPLETE — HUMAN APPROVED** · 11 December 2026 · KWK-ENG

The user confirmed that human cinematic review is complete and approved the revised performance. This closes dedicated mascot development and establishes KWK-11B.3C.3R1 as the production baseline. The approved 65-second reel is the canonical mascot performance reference. Public-use clearance and the formal historical gate records remain separate.

Human review of the continuous performance was broadly positive and asked for two refinements. Vanakkam now carries the resting hand textures along the reaching wrists, then transfers each silhouette to the open palm through a narrow feathered matte. The shared shoulder, elbow and wrist path reverses on release. The approved bilateral palm plate holds through the existing bow and upright return.

In discovery, the filament rises from unlit to peak over 0.69 seconds and reaches full intensity at the surprised expression's authored peak. A warm radial halo surrounds the existing glass, a compact glow boosts the filament, and a masked reflection warms the near side of the brass tumbler. Gaze, camera, locomotion, expressions and Supporting Mode retain the 3C.3 direction. The polish is opt-in on v02 with the cinematic-v1 artwork pack and enabled in the technical review. [Review configuration](../../mascot/mascot-performance-review.ts) · [Asset catalog](../../../docs/VISUAL-ASSET-CATALOG.md#kwk-11b3c3-continuous-performance-review)

| Evidence | Local media |
| --- | --- |
| Complete revised review | [Silent Full HD MP4](../../../renders/kwk11b3c3r1/KWK-Mascot-PerformanceReview-R1-Final.mp4) |
| Vanakkam | [Approach comparison](../../../renders/kwk11b3c3r1/vanakkam-approach.jpg) · [Contact and release comparison](../../../renders/kwk11b3c3r1/vanakkam-contact-release.jpg) · [Five consecutive release frames](../../../renders/kwk11b3c3r1/release-detail.jpg) · [Side-by-side motion](../../../renders/kwk11b3c3r1/vanakkam-before-after.webp) |
| Discovery | [Unlit, ramp, peak and fade comparison](../../../renders/kwk11b3c3r1/discovery-light.jpg) · [Side-by-side motion](../../../renders/kwk11b3c3r1/discovery-before-after.webp) |
| Automated checks | [Regression tests](../../../renders/kwk11b3c3r1/tests.log) · [Motion audit](../../../renders/kwk11b3c3r1/motion-audit.json) · [Direct frame comparisons and seeks](../../../renders/kwk11b3c3r1/pixel-verification.json) · [Media probe](../../../renders/kwk11b3c3r1/media-probe.json) |

Typecheck, Git whitespace validation and all 134 tests passed. The unchanged Episode 003 cue sheet and both legacy rehearsal formats passed validation. The 1,950-frame motion audit reports zero frozen poses, discontinuities, repeated cycles and framing violations. Direct renders matched pixel for pixel between the two looks at the joined bow, live lens and Supporting Mode samples. The revised greeting and discovery samples matched on repeated seeks.

FFprobe decoded 1,950 frames at 1920 × 1080 and 30 fps, with one H.264 video stream and a duration of 65.000 seconds. The revised MP4 SHA-256 is `0CD37999EBD21BEEE923D791E239FA4D3427F2E5868B74194514408FBFCBE03F`.

### Accepted limitations and future work

- A minor wrist crease or highlight can appear during the Vanakkam approach or release in tight crops. The bulb reflection uses a local surface mask, and the glass retains its transparency treatment.
- Short walks use front-facing steps and planted ankles. Independent knee articulation, heel-to-toe foot roll and body turns remain deferred.
- Complex two-handed prop manipulation, regripping and held-book use remain deferred. The approved joined-palm pose, live lens interaction and standalone book artwork remain available.

Future enhancements are incremental and episode-driven. Start with the existing cue vocabulary and either performance mode. When a specific beat in the supplied narration and direction requires a new capability, document that beat, keep the shared change scoped to it, and compare the affected picture against this approved reel. Episode 003 production awaits its supplied narration and episode direction.

### Closure verification

- All 134 regression tests, typecheck and Git whitespace checks passed. The closure motion audit found no motion or framing issues. [Tests](../../../renders/kwk11b3c3r1/closure-tests.log) · [Typecheck](../../../renders/kwk11b3c3r1/closure-typecheck.log) · [Audit](../../../renders/kwk11b3c3r1/closure-motion-audit.json)
- A full rerender from the retained source produced the same format, 1,950 frames, 65-second duration and video presentation timestamps. It matched 1,749 of 1,950 encoded packet payloads. Of 19 decoded samples, 13 were pixel-identical. The six differing samples were in the Supporting Mode passage, where the largest mean absolute RGB channel difference was 0.143 on a 0–255 scale. The rerender has a different SHA-256. The approved original still matches the registry digest and is the canonical archived file. [Reproduction verification](../../../renders/kwk11b3c3r1/reproduction-verification.json) · [Reproduction command](../../../docs/VISUAL-ASSET-CATALOG.md#kwk-11b3c3-continuous-performance-review)

### Retention and cleanup

Keep the approved MP4 above at its registered path and preserve a verified archival copy. Retain the v02 artwork, cinematic-v1 pack, registration, choreography source, dependency lockfile and approval record. Keep the approved comparison sheets and motion excerpts, media probe, audit and final checks. Git ignores the local renders, so preserve the approved file with the production archive.

| Path or group | Disposition |
| --- | --- |
| `renders/kwk11b3c3/seek-bundle`, `renders/kwk11b3c3r1/seek-bundle` and both `tmp` directories | Regenerable Remotion bundles and temporary files. Eligible once local render tools have finished. |
| Both `drafts` directories, `renders/kwk11b3c3r1/greeting-check.mp4` and the two `draft-vanakkam-*.jpg` files | Superseded timing, pre-matte and partial renders. Eligible for cleanup. |
| `renders/kwk11b3c3r1/reproduction-check.mp4` | Regenerable verification output. Keep the verification result and retain the approved original. |
| `renders/kwk11b3c3/KWK-Mascot-PerformanceReview-FullHD.mp4`, earlier review reels, raw comparison stills and accepted evidence | Keep or archive as historical and comparison evidence. |

The first two groups total **521.84 MiB**, or **534.67 MiB** with the verification render. Cleanup is advisory. [Reproduction command](../../../docs/VISUAL-ASSET-CATALOG.md#kwk-11b3c3-continuous-performance-review)

### Closure changes

This pass updated the handoff and roadmap, architecture, capability and visual asset references, production playbook, episode registry, capability registry metadata and this approval record. The [working tree inventory](../../../renders/kwk11b3c3r1/closure-git-inventory.txt) includes the preceding implementation and episode planning changes alongside the closure records.
