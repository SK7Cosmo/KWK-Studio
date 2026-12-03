# KWK-05F — Final quality assurance

**Passed on December 3, 2026.** The developer approved the creative direction and intentionally skipped KWK-05E. The approved cut uses the mother's original stereo narration at source speed and source gain. The official intro and outro use their embedded audio at source gain. The episode has no added background music, enhancement, channel balancing, normalization or other intentional audio processing.

Reviewed the episode guide, storyboard, approved cue export, visual asset catalog, KWK-05B transcription and timing report, KWK-05C.1 plan, KWK-05C.2 expansion report and KWK-05D assembly report. The [approved cue sheet](../../../public/episodes/001-pillayar-suzhi/narration-cues.approved.json) and [canonical visual timing](visual-timing.ts) govern the render. The earlier milestone reports document the history of the cut.

## Release checks

| Check | Result |
| --- | --- |
| Canonical composition | `PillayarSuzhiEpisode` in the live registry. 1920 × 1080 at 30 FPS, 6,677 branded frames, 222.566667 seconds (3:42.567). |
| Approved picture | 12 primary scenes and 29 contiguous nested beats. The source timing and production scene renderer preserve the approved order, local offsets and transitions. The 34 sampled pictures from the branded approval preview matched the same beats and scenes in the unbranded showcase within a maximum mean absolute RGB difference of 1.3975/255 below the corner marks. |
| Original narration | 12 listening-verified cue rows. One continuous 1× sequence occupies [150, 6521) in the branded cut. This is all 6,371 timeline frames and 212.340 decoded seconds, including the original lead-in and tail. The source MP3 SHA-256 matches the approved cues and transcript, `d526270ea72876914dbe06ce0e960b10e3dc61a50930385bbf38b3c00a6573ff`. |
| Joins and overlaps | Official intro [0, 150), then uninterrupted narration, then a six-frame audio hold and official outro [6527, 6677). The 11 interscene overlaps fit inside approved speech pauses. The 15-frame S12-to-outro picture dissolve starts at frame 6527. Picture coverage and disjoint audio intervals passed across all four branding modes. |
| Official branding audio | Both source MP4s match their Git blobs at `HEAD`. Source audio matches the decoded preview at the configured intro and outro offsets. The approval preview's 850 narration windows showed zero lag at 8 kHz analysis resolution and a minimum channel correlation of 0.99841. Its closing hold measured −96.7 dBFS RMS. The source gain and stereo placement are preserved within delivery-codec error. |
| Assets and theme | Both official clips, corner marks, source narration, approved scene and reference artwork and both local Noto Tamil fonts and license notices are present. The existing episode colors, overrides and Studio inputs stayed as approved. No composition, engine, artwork, timing, theme or dependency changes were made during final QA. |
| Tamil and artwork | Reviewed rendered contact sheets and 1080p branding handoffs. The Tamil greeting, notebook title, questions, Om glyph, interpretations, effort caption and farewell are shaped and legible. Tamil elements use the bundled fonts and `lang="ta"`. S05's trunk curls toward the viewer's left. S02 and S08–S10 retain the approved loop, outer curve, straight extension and two lower bars. The notebook uses the approved stroke order. |
| Black frames and padding | The preview had two initial black frames [0, 2) inherited from the intro, with zero additional black frames. The outro's first source frame is covered by the S12 picture. AAC extends the preview container about 4.33 ms beyond the last picture frame. Both are known, non-blocking observations. |

The visual review is based on rendered samples and comparison with the approved cut. The approved cue intervals carry human listening approval. The synchronization check used decoded waveform comparisons and the approved cue timings.

## Regression results

`npm run typecheck` passed. `npm test` passed all 17 tests with zero failures, skips, cancellations or todos.

| Suite | Passed | Checks |
| --- | ---: | --- |
| `tests/animation.test.ts` | 5 | Frame timing and easing, sequential drawing slots and holds, FPS scaling and fade hold, seekable seeded motion, Tamil grapheme clusters and punctuation. |
| `tests/foundation.test.ts` | 3 | Video formats, theme overrides, and frame-based opacity, movement and scale. |
| `tests/narration-review.test.ts` | 4 | The 12 initial proposals, linked edits, unlinked edits and bounds, and approval persistence and export. |
| `tests/visual-expansion.test.ts` | 5 | The approved source hash and export schema, four-mode duration and narration preservation, pause and beat math, complete picture coverage and disjoint audio, and scene-local parity with branding changes. |

- `npm run compositions` listed 36 compositions and the canonical row above. All 36 Studio IDs appear in the catalog. The default, intro-only, outro-only and unbranded timelines contain 6,677, 6,542, 6,527 and 6,392 frames respectively. [Canonical timing](visual-timing.ts)
- `npm run render -- AnimationTimingPreview renders/kwk05f/timing-test.mp4 --scale=0.25 --frames=0-59 --log=warn` rendered all 60 frames locally. Setting the process `TEMP` and `TMP` to a workspace cache path avoided a Windows sandbox path containing `!`. The render also required local Chromium loopback access. [Local render setup](KWK-06A.md#regenerate-the-production-mp4)
- The existing KWK-05D FFprobe, black-frame, waveform, coverage and picture-parity checks all passed on the archived approval previews and branding handoffs. [KWK-05D results](KWK-05D.md)

See [KWK-06A](KWK-06A.md) for checks on the production delivery itself.
