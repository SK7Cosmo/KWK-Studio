# KWK mascot remediation

**KWK-ENG · 21 December 2026 · proposed visual refinement, pending owner approval.** The approved V2 baseline and visual observations are in [MASCOT_VISUAL_REVIEW.md](MASCOT_VISUAL_REVIEW.md).

## Reusable changes

| Changed source | Rationale |
| --- | --- |
| [mascot-hand-plates.ts](mascot-hand-plates.ts), [mascot-hand-pose-pack.ts](mascot-hand-pose-pack.ts) | Opt-in `finish: "refined"` and derived `refinedHandPosePack`. The original `handPosePack` remains usable for approved-picture reproduction. Scale each authored hand uniformly by up to 9%, bounded by the existing registered hand frame. The contact solver receives the same scaled plate as the renderer, preserving the index-tip and thumb-pad geometry. |
| [mascot-modular-arm.ts](mascot-modular-arm.ts) | Shared cross-section fullness increases shoulder and mid-arm volume and tapers at the cuff. Refined modular bends have longer rounded transitions and a wider source-tangent sampling window, reducing pinched diagonals and abrupt wrist angles. The socket, joint-space approach, authored wrist targets, paired contact solver and frame envelope remain the same. |
| [KWKCh001Mascot.tsx](KWKCh001Mascot.tsx) | Use the same fullness profile on the resting arm mesh and cinematic greeting reach. Soften the local davara shoulder occlusion. A resting magnifier on the refined track registers 18 reference pixels deeper and six pixels inward into either palm, and the lens rotates 30 degrees outward. The same deformed contact and foreground finger pass carries the prop. The cinematic inspection grip retains its established calibration. |
| [MascotGestureReview.tsx](MascotGestureReview.tsx), [MascotCueLayer.tsx](MascotCueLayer.tsx) | Select the refined pack in the existing V2 review/default production cue path. The independent historical G03 artwork review keeps its approved original pack, and legacy episode cues without a modular gesture keep their original rig finish. Studio IDs, cue schema and plate assets remain compatible. |
| [Visual asset catalog](../../docs/VISUAL-ASSET-CATALOG.md) | Record the new review finish and evidence alongside the approved V2 reference. |

The actual PNG artwork, cup, davara, face, branding, expression controls, timing, source audio and existing review/delivery exports were preserved. All changes are shared across the applicable arm or plate class. The approved artwork is reusable by both finish choices.

## Picture validation and iteration

The [matched before and after review](MASCOT_VISUAL_REVIEW.md#matched-after-review) uses the 1920 × 1080 master composition. The first pass made shoulders and forearms fuller, increased palm size, and placed the magnifier deeper into the resting hand. Inspection showed that the lens still overlapped the forearm and the widened Vanakkam shoulders exposed the rectangular occluder. The second pass angled the lens outward, softened the shoulder occlusion during greeting, and smoothed transverse sampling across the modular elbow. A further pass feathered the local shoulder mask for the modular and resting paths.

- Neutral has fuller arms at the rim; Vanakkam retains its joined palms and bow, with fuller curved reaches.
- Thumbs-up and index pointing remain readable on both sides. Open palm, wave, shrug and V02 retain their supplied silhouette and orientation.
- G03 retains the contact at the index tips and thumb pads on both front and mirrored holds. Entry/release and the larger hands were inspected in rendered stills. Clap retains the measured palm contact with the near-closed frame included. There is some residual contrast and angularity at the raster-generated cuff joins.
- The right resting magnifier shows a shaft entering the thumb-and-finger opening, with the lens turned out from the forearm. A matched Full HD frame of the choreography demo separately verifies the left grip at episode display size. The existing rest hand cannot articulate individual fingers around the shaft, so close-up grip realism remains limited.
- The open-palm source already has five visible digits. The review records that source discrepancy. No digits were removed, drawn or duplicated.

## Verification

- `npm run typecheck`, `npm test` (162 tests passed), and `git diff --check`. `npm run compositions` confirms the V2 master (4,620 frames), G03 review (420 frames) and choreography demo (939 frames), each 1920 × 1080 at 30 fps. [Tests](../../renders/mascot-remediation/tests.log) · [Studio registrations](../../renders/mascot-remediation/compositions.log).
- [Refined sweep](../../renders/mascot-remediation/refined-sweep.json) covers 4,558 active arm samples from the master, including 260 fully extended paired contact samples. All plate registrations and sampled sections were finite and valid. Maximum measured contact-gap error was 0.0061 reference pixels. This supports the actual-render review.
- Full resolution matched stills and extra contact/motion samples are retained under `renders/mascot-remediation/`. The approved source files and artwork hashes are retained in `baseline-source/`. No episode or approved export was edited.
- The refreshed choreography demo rendered 470 half-resolution PNG frames sampled at 15 fps. The bundled Windows FFmpeg encoder exited with code 3221225477, so the motion review is an [animated WebP](../../renders/mascot-remediation/after-final/KWK-Mascot-ChoreographyDemo.webp) at 720 × 405, approximately 31.3 seconds. The encoder combined identical frames during compression. All 414 encoded frames decoded successfully. [Demo stills](../../renders/mascot-remediation/demo-contact-sheet.jpg).

## Remaining limitations

- Some wrist seams, asymmetrical texture lighting, mesh edge aliasing and finger anatomy are visible at close-up scale. The current approved hand artwork includes inconsistent digit counts and rigid wrists. Fully unified anatomy and an actual articulated gripping hand require approved replacement artwork.
- The refined grip correction covers passive resting magnifier use. Both passive sides were inspected in rendered images. The raised inspection grip retains the existing cinematic path.
- Owner review remains necessary before treating this proposed finish as a new approved visual baseline. The original baseline can be restored directly from the preserved commit/source and the approved hand pack.
