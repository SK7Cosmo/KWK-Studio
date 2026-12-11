# KWK-11B implementation and cinematic review

> Historical implementation and review evidence for the KWK-11B rehearsal. The [final EP03 narration map](KWK-11A-narration-and-direction.md#story-and-performance) and [production artwork disposition](ARTWORK-PRODUCTION-MANIFEST.md#final-artwork-and-capability-use) govern the episode.

10 December 2026 · Episode 003 · KWK-ENG and KWK-EP

The Episode 003 creative direction supplied the review choreography. The exact narration seam, spoken cue readings and character performance await human approval. The review uses Mother's original narration, the official clips with their embedded audio, and the canonical v02 R2 mascot.

The user reviewed this first export and requested changes to the hands, walking and expression support. This report describes the original export. The live Studio composition uses the updated choreography. [KWK-11B.1 correction review](KWK-11B1-correction-report.md)

## Implementation

| Item | Result |
| --- | --- |
| B01 · Branding | The existing assembly and wrapper accept a source-frame intro cut. They split the source clock at that frame and keep branding, captions and narration in the intended windows. Reverse mapping gives no source frame for branding or the silent hold. |
| B02 · Vanakkam | A duration-controlled v02 gesture gathers the two original hands upright, holds contact through a shallow bow and returns smoothly to the warm resting pose. Feet stay planted while the cup and davara bow together. |
| B03 · Walk | A short two- or three-step move samples horizontal travel and scale together. The lead foot follows travel direction. The support foot holds its contact while the other swings. Both leg shafts remain anchored at the existing hips. |
| B04 · Continuous performance | Adjacent linked cues remain mounted on one idle and blink clock. Facial acting blends from the previous sampled pose. The staging carries across S02/S03 and preserves an intentional absence during S04. |
| B05 · Staging | A 0.40-second offset entrance leads into the greeting. The three-step walk runs from x=.724 to x=.79 at y=.805 and scales .65 to .42. The reveal was staged farther right than the initial center proposal to keep travel plausible over three steps. S03 enlarges to .56, then returns to the corner. Naming enlarges to .55 with audience-facing eyes. |
| B06 · Regression | The two historical failures shared obsolete paths in the v01 preparation manifest. The three source-sheet paths now resolve to their tracked copies and the original paths remain recorded as provenance. Once those checks passed, the reconstruction test exposed a separate stale assertion for retired prototype files. It now verifies those four historical objects by SHA-256 in the pre-freeze commit. |
| B07 · Preview | One consolidated render covers A–D using narration-aligned excerpts and a lightweight tabletop. |
| B08 · Validation | Seven targeted tests cover source coverage and mapping, gesture contact, walk phases, expression continuity, deliberate appearance boundaries and the swept paths. |

The [assembly configuration](review-timing.ts) and [cue sheets](audio-sync/cue-scenes.json) own the default seam and stage timing. At 30 fps the source has 3,555 frames and the candidate delivery has 3,861 frames. The proposed cut is source frame 864. The five half-open delivery intervals are `[0, 864)` opening, `[864, 1014)` intro, `[1014, 3705)` resumed narration, `[3705, 3711)` silent hold and `[3711, 3861)` outro. The existing picture dissolve runs within the opening frames of the outro.

## Cinematic review

[Review MP4](../../../renders/kwk11b/KWK-11B-CinematicReview.mp4) · [Contact sheet](../../../renders/kwk11b/KWK-11B-contact-sheet.png) · [Gesture and footwork detail](../../../renders/kwk11b/KWK-11B-motion-detail.png)

The local file is a 2,060-frame review at 1440 × 810 and 30 fps. The timestamps below are in the review file.

| Preview | Review time | Look and listen for |
| --- | --- | --- |
| A · Seam and entrance | 00:00.000–00:10.467 | Opening source from 24.800 s, complete official intro at 00:04.000–00:09.000, resumed narration and warm entrance on <span lang="ta">அட வந்தாச்சா</span>. |
| B · Vanakkam and walk | 00:10.467–00:18.900 | Upright palms and gentle bow around 00:12.500. Walk begins at 00:14.167, crosses S02/S03 at 00:16.833 and settles at 00:18.300. |
| C · Personality | 00:18.900–00:43.967 | Warm, curious, thinking, warm, surprised and amused. The quiet return to the supporting placement leads into the later topic scene. |
| D · Naming | 00:43.967–00:56.167 | Warmth, curious question mark and direct gaze, then warmth after the invitation. |
| D · Signature close | 00:56.167–01:08.667 | Amusement on “Light-ah Sirippom”, thinking on “Deep-ah Yosippom”, warm wave, then the silent hold and the official outro starting at 01:03.667. |

Reproduce the review from the repository root.

```powershell
npx remotion bundle src/index.ts --out-dir=renders/kwk11b/bundle
npx remotion compositions renders/kwk11b/bundle
npx remotion render renders/kwk11b/bundle KWK-11B-CinematicReview renders/kwk11b/KWK-11B-CinematicReview.mp4 --scale=0.75 --concurrency=2 --offthreadvideo-threads=1 --overwrite
```

The Studio registration is Full HD. The render scale preserves hand and face detail for this gate. The `introAtSourceFrame` input prop accepts a candidate integer cut while the rehearsal cue sheet stays on the narration clock. The default follows [the proposed scene cut](audio-sync/cue-scenes.json). The render commands use an explicit local bundle directory on Windows.

## Verification

- `npm run typecheck`, `npm test` (117 tests) and `git diff --check` passed.
- `npm run mascot:qa -- --rehearsal` passed in landscape and portrait with the expected deferred-book rejection.
- `npm run mascot:qa -- src/episodes/003-mascot-intro/audio-sync/mascot-cues.json landscape 30` passed for five scene plans, 21 cues and two continuous appearances. The cue test also covers all six source scenes and 29 visual and subscene cues.
- Studio enumerated `KWK-11B-CinematicReview`, the existing `PillayarSuzhiEpisode` and `Generations-Episode`, and the frozen mascot showcase IDs.
- FFprobe confirmed 2,060 H.264 frames at 30 fps and 48 kHz stereo AAC. Decoded audio was compared at the expected sample offsets for every excerpt and both official clips. The minimum per-channel zero-lag correlation was 0.99924, the source gain settings were preserved, and the interior of the closing hold decoded to silence. The AAC stream contains 256 samples of final codec padding.
- Inspected the rendered Tamil entrance caption, palm approach and contact, bow, alternating feet, scene crossing, corner settle, expressions, naming accessory and outro picture dissolve. The two close-ups show the v02 hand and leg shaping.
- The Episode 001 and 002 source and visual assets match HEAD. Their local delivery master checksums match the start of the session. The canonical v02 artwork and official branding match HEAD. Episode 003's original MP3 matches the recorded source SHA-256.
- Review MP4 SHA-256 `1dd43a691d0d00cad7049b44e50ac9bd33c0f91e6444b92c5602a2e67b6c22a5`.

## Files changed

| Area | Files |
| --- | --- |
| Shared branding and timing | `src/components/BrandedEpisode.tsx`, `src/utils/episode-assembly.ts`, `production-branding.ts` and `delivery-timing.ts` |
| Mascot and QA | `src/mascot/KWKCh001Mascot.tsx`, `MascotCueLayer.tsx`, `mascot-acting.ts`, `mascot-animation.ts`, `mascot-production.ts`, `mascot-scene.ts` and `mascot-registry.json`, plus `scripts/mascot-qa.mjs` and the historical v01 `prep/manifest.json` |
| Episode 003 | `KWK11BReview.tsx`, `review-timing.ts`, `audio-sync/mascot-cues.json`, this report, the narration direction, source audit and artwork manifest. `src/Root.tsx` registers the review. |
| Regression coverage | `tests/kwk11b.test.ts`, `tests/mascot-reconstruction.test.ts` and `tests/mascot-master-showcase.test.ts` |
| Living docs | Architecture, production playbook, mascot capability reference, visual asset catalog, Episode registry and the handoff roadmap |

## Human approval and next session

Listen to both sides of the intro and confirm the proposed cut, phrase onset and room-tone continuity. Review the stylized hand plates for a culturally readable Vanakkam, then check the bow, wrist contact, support feet and corner settle. Confirm the expressions, naming gaze and farewell against the narration. The first draft review exposed arm masking, a gap at the leg roots and a missing picture during the silent hold. This candidate uses the original hand textures with a revised shoulder mask, anchored leg shafts and a dedicated silent tabletop picture.

The walk is a short, front-facing performance on one ground line. Its legs briefly cross during the lateral step. The greeting inherits the curled shape of the canonical hands, so assess the contact and cultural readability in motion. The topic artwork and full Tamil comment layout remain for KWK-11C/D.

Combine KWK-11C/D after that decision. Build the single warm coffee environment with establishment, coffee close-up, empty guest position and anticipation framings. Accumulate the six illustrated motifs in narration order and keep the earlier motifs readable. Approve the Tamil comment invitation and protect its layout. Integrate the signature close, preserve the reviewed narration seams and obtain the applicable mascot approval and release clearance. [Artwork manifest](ARTWORK-PRODUCTION-MANIFEST.md)
