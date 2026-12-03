# KWK-05C.2 — Narration-driven visual expansion

The developer review cut contains 12 primary scenes and 29 named sequences across seven expansions. The original KWK-04A compositions remain available as a visual reference. Final assembly awaits developer visual approval.

## Entry verification

The [approved cue sheet](../../../public/episodes/001-pillayar-suzhi/narration-cues.approved.json) round-trips through the reviewer schema. All 12 scene IDs, fractional timestamps and UTC approvals are valid. Every scene interval has the recorded `listeningVerified` approval. The original MP3 SHA-256 matches both the cue export and [KWK-05B transcript](KWK-05B-transcript.json), `d526270ea72876914dbe06ce0e960b10e3dc61a50930385bbf38b3c00a6573ff`. Local decoding gives 212.340 seconds of stereo audio at 48 kHz.

The phrase cues use the approved proposal, timestamped transcript, local passage decodes and voice-activity evidence from [KWK-05B](KWK-05B.md). The review compared passage and voice-activity offsets with the proposed internal splits. The phrase cues have machine evidence and editorial estimates. Human listening approval covers the 12 scene intervals. The individual phrase and word edges below still need a human listening pass.

## Scene changes

| Scene | Nested sequences | Review treatment |
| --- | --- | --- |
| S01 | S01A–D | Approved morning coffee, greeting and channel entrance, introductory video, viewer thanks with separate engagement cues, and the first-topic notebook edge. |
| S02 | — | Ruled notebook, fountain pen, Tamil title and the original five-part handwriting trace. The writing ends near the good-opening line. |
| S03 | — | Separate spoken entries for the first question and the meaning question. The underline and both questions carry the offer to share an explanation. |
| S04 | — | Portrait masks and lighting remain aligned to the approved Ganesha art. Face, trunk, gold details and the caption follow the invocation and wish. |
| S05 | S05A–E | Character question, Ganesha and ௐ, ear-to-ear contour, leftward trunk curl and settled comparison. The highlighted path starts with Ganesha's left ear on the viewer's right. |
| S06 | S06A–E | Fixed slots for the named sounds and spoken letters. The connector leads to Om, then the ring and completed trace reinforce the middle sound. |
| S07 | — | The page turn and second-interpretation title fit the shorter cue window. |
| S08 | S08A–B | Draw and close the loop, then show the meaning line on the shared drafting field. |
| S09 | S09A–B | Keep the loop in registration, indicate the join, and draw the curve under the next-stage phrase. |
| S10 | S10A–F | Draw the extension and two neutral bars in order, then emphasize beginning, expansion and continuation separately. Notebook ruling returns during synthesis. The completed mark holds for the closing question. |
| S11 | — | Seed and roots, rising stem, and leaf opening are distributed through the beginning, sustained-effort and success clauses. |
| S12 | S12A–E | Approved evening coffee, reflection, Like, Subscribe, today's topic and the next-topic tease, then the farewell through the full recording tail. |

## Phrase cues for human review

The ranges identify where to listen. All are source times in the original recording. Edit picture accents and the nested split estimates in [visual-timing.ts](visual-timing.ts). The approved scene boundaries come directly from the cue export.

| Scene and window | Evidence and remaining uncertainty |
| --- | --- |
| S01 · 00:10–00:24 | Passage 2 separates the introductory-video account from the viewer acknowledgment around 00:16.740. The right-channel decode and passage disagree on the Like wording. Check both icon onsets around 00:18–00:20 and the transition from thanks to topic selection. |
| S02–S04 · 00:36–01:02 | The transcript and silence evidence support the good-opening thought, meaning question and invocation. The last pen stroke, the first question's wording and the exact portrait-light accents are editorial. |
| S05 · 01:05–01:34 | Passage 7 places the face clause at about 01:11.720, leading into the Om comparison. Passage 8 supports ears, trunk and comparison in order but groups them in one timestamp. Verify the isolated <span lang="ta">உ</span>, Om reveal, each ear highlight and the curl landing. |
| S06 · 01:36–01:56 | Passages 9–10 establish the order, with Om around 01:48.140 and repeated Ukāram around 01:54.520. Exact onsets of the three letter names, the separately sounded <span lang="ta">அ / உ / ம்</span> and first middle-sound emphasis need review. |
| S08–S09 · 02:07–02:29 | Passages 11–12 place the second circle clause near 02:10.820 and the next-stage curve clause near 02:22.400. Check the exact zero-form and named-curve words, plus the cue for shifting attention to the curve join. |
| S10 · 02:34–02:59 | Passages 13–14 support the line, recap, and final-question order. The last clause lands near 02:58.510. Check when to start the extension and lower bars, and the exact beginning, expansion, continuation and notebook-return accents. |
| S11 · 03:05–03:12 | Passage 15 and the local effort slice support the stem and success progression. Check the precise success word for the leaf opening. |
| S12 · 03:14–03:32 | The local clips place the Like request in 03:14.850–03:16.850, Subscribe at about 03:20.490, the next-topic clause at 03:23.500–03:23.630, and the farewell clause near 03:28.460. Confirm the exact Like word, next-topic wording, goodbye wording and farewell title onset. |

## Review compositions and output

Run `npm run studio` and open **PillayarSuzhiNarrationReview**. Each expanded composition exposes its named beats on the timeline. The scene previews use source-aligned slices of the original MP3. The showcase plays one uninterrupted recording at source speed. The cue sheet protects all 6,371 audio frames, and the showcase holds the farewell through the tail.

| Studio composition | Local 960 × 540 review output |
| --- | --- |
| `PillayarSuzhiExpanded-S01` | [S01 narrated preview](../../../renders/kwk05c2/PillayarSuzhiExpanded-S01-540p.mp4) |
| `PillayarSuzhiExpanded-S05` | [S05 narrated preview](../../../renders/kwk05c2/PillayarSuzhiExpanded-S05-540p.mp4) |
| `PillayarSuzhiExpanded-S06` | [S06 narrated preview](../../../renders/kwk05c2/PillayarSuzhiExpanded-S06-540p.mp4) |
| `PillayarSuzhiExpanded-S08` | [S08 narrated preview](../../../renders/kwk05c2/PillayarSuzhiExpanded-S08-540p.mp4) |
| `PillayarSuzhiExpanded-S09` | [S09 narrated preview](../../../renders/kwk05c2/PillayarSuzhiExpanded-S09-540p.mp4) |
| `PillayarSuzhiExpanded-S10` | [S10 narrated preview](../../../renders/kwk05c2/PillayarSuzhiExpanded-S10-540p.mp4) |
| `PillayarSuzhiExpanded-S12` | [S12 narrated preview](../../../renders/kwk05c2/PillayarSuzhiExpanded-S12-540p.mp4) |
| `PillayarSuzhiExpansionShowcase` | [Continuous review showcase](../../../renders/kwk05c2/PillayarSuzhiExpansionShowcase-540p.mp4) |

The [review folder](../../../renders/kwk05c2/) contains 77 stills and contact sheets for the 29 beats, retimed scenes and picture handoffs. The [branded opening clip](../../../renders/kwk05c2/BrandedOpening-540p.mp4) and [branded farewell clip](../../../renders/kwk05c2/BrandedFarewell-540p.mp4) show the optional branding joins. The [composition catalog](../../../docs/VISUAL-ASSET-CATALOG.md#narration-driven-expansion-previews) documents preview switches, theme overrides and render commands.

```powershell
npm run studio
npm run compositions
npm run render -- PillayarSuzhiExpanded-S05 renders/kwk05c2/PillayarSuzhiExpanded-S05-540p.mp4 --scale=0.5
npm run render -- PillayarSuzhiExpansionShowcase renders/kwk05c2/PillayarSuzhiExpansionShowcase-540p.mp4 --scale=0.5
```

## Validation

- `npm run typecheck`, `npm test`, `npm run render:test` and `git diff --check` passed. All 15 tests passed, including three new checks for the approved source, overlap and beat arithmetic, and the narration tail in all four branding configurations.
- `npm run compositions` listed 36 compositions. The eight new IDs matched the catalog and the original KWK-04A compositions remained available.
- FFprobe verified 960 × 540 H.264 at 30 FPS with AAC audio and exact configured picture lengths. Decoded audio matched the original in 14 showcase samples, two per standalone scene, and one at each branded join. Measured offsets were within 0.125 ms at the sample rate used for comparison. This checks playback alignment at those points. Per-word cue placement still needs the listening pass above.
- FFmpeg found no black frames in the seven standalone previews or the showcase. Review stills checked Tamil glyphs, margins and overflow, progress through the animation beats, shared-mark registration at S08–S10, and the final farewell hold. The branded join samples showed the morning cut after the intro and the start of the outro after the recording tail.

## KWK-05D handoff

The cut is ready for developer visual review and targeted listening. Promote the approved review choreography and timing into the production entry point in KWK-05D after developer approval. The full production render and final background music are outside this review stage.
