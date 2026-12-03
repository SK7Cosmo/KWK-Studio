# KWK-05B Tamil narration and scene alignment

## Source and local transcription

The original [narration MP3](../../../public/episodes/001-pillayar-suzhi/Pillayar%20Suzhi%20Voice.mp3) decodes to 10,192,320 stereo sample frames at 48 kHz, or **03:32.340**. Its SHA-256 is `d526270ea72876914dbe06ce0e960b10e3dc61a50930385bbf38b3c00a6573ff`. All narration times use the decoded recording's start as zero. The MP3 stream reports a 23.021 ms start offset for encoder delay. Playback and review files use the gapless-decoded start, so the encoder offset is excluded from the edit times.

Windows x64 on an Intel Core i5-13420H exposed 12 logical processors, an Intel UHD Graphics adapter, a .NET memory budget of about 15.7 GiB, and about 722 GiB of free disk. The official whisper.cpp CPU build loaded the Alder Lake backend with AVX2 and FMA. Remotion's bundled FFmpeg and FFprobe exited on startup in this shell. The standalone Windows FFmpeg 9.1 build supplied the media probes and review clips.

The full-file passes decoded the original MP3 directly, forced `ta`, and used no script prompt. `small` missed or garbled words in the welcome and code-switched phrases. A second full-file pass used multilingual `medium`. Both models and the CPU archive passed their upstream SHA-256 checks. The executables and weights are in the ignored `.cache/kwk05b-tools/` directory. Raw passes, intermediate SRT, and time-addressed listening clips are in the ignored `renders/kwk05b/review/` directory. The recording and clip data stayed local. [whisper.cpp v1.9.2](https://github.com/ggml-org/whisper.cpp/releases/tag/v1.9.2) · [Whisper model files](https://huggingface.co/ggerganov/whisper.cpp) · [FFmpeg Windows build links](https://ffmpeg.org/download.html)

## Timestamped Tamil transcript

Use the [timestamped JSON](KWK-05B-transcript.json) for machine-readable segment offsets and the [Tamil text](KWK-05B-transcript.ta.txt) for reading. These are edited ASR readings, with bracketed candidate words and a review note per window in JSON. The primary timestamp ranges are the source windows used for short decodes. They cover the full recording, including the leading and trailing room tone. Spelling normalization uses `பிள்ளையார் சுழி` where recognition alternates between `சுலி`, `சுளி` and `சுழி`. The raw passes preserve the decoder's text and timestamps. In particular, the raw `small` final segment predicts an end at 03:45.060, beyond the 03:32.340 decoded file. The closing audio slices and measured file length control the cue and tail.

## Script versus recording

The source for this comparison is the supplied one-page [Tamil script PDF](../../../public/episodes/001-pillayar-suzhi/Koffee%20with%20Kamala%20-%20Pillaiyar%20Suzhi%20Script.pdf). The visible PDF was used to resolve Tamil glyph extraction errors. The differences below are based on the recording's machine decodes. Omissions remain provisional where the signal contains speech and the decoders disagree.

| Scene | Comparison with the script | Unclear words or suspected recognition errors |
| --- | --- | --- |
| S01 | The full passes favor `வணக்கம்` (script `வணக்கங்க`). The channel name, earlier video reach, thanks for watching, likes and subscriptions are present. She adds an aside about thinking of what topic to choose. | `காவி` / `காவ்வி`, `இன்றுடர்` and forms of `ரீஜ்` are code-switch recognition errors. The full `small` pass skips much of the thanks around 00:16–00:23. The localized and full `medium` reads disagree on several verbs there. A short decode also proposes `சிக்ரியம் வரை` past the greeting window, a likely hallucination. |
| S02 | After the elders' advice, she adds a comment about this being a good topic to begin with. The PDF goes directly from the advice to the questions. | The full `medium` pass skips much of this section. The direct `small` and short `medium` decodes agree on the advice and added sentence, with variation in the closing verb. |
| S03 | The question about why they say to start with the mark is phrased with the advice repeated. The PDF gives a separate `பிள்ளையார் சுழி ஏன் போடனும்?` line. Both decoders recognize a meaning question and the offer to share her knowledge. | The script's standalone second why question is a possible omission or consolidation. Confirm against the 00:41–00:49 audio. |
| S04 | The recording retains the invocation and the wish to begin without obstacles. The read includes a form of `தங்குதடையும்` where the PDF has `எந்த தடையும்`. | Inflections around the invocation and `நல்லபடியா` vary across passes. |
| S05 | The recorded setup includes an “ஒற்றை எழுத்து” question. The spoken face/Om comparison adds an extended route from the left ear to the right ear and along the curled trunk. The PDF has the resemblance in a single sentence. | Review the lead-in, especially the audio around the isolated `உ` or `உங்` and `ஒற்றை எழுத்து`. Machine `உம்க்குர்` is a suspect reading of the Om phrase. |
| S06 | The three sounds occur in the PDF's order. The recording appears to say the component sounds separately and explain how they combine, expanding the PDF's one sentence. It repeats the middle-sound emphasis. | Decoder spellings for the isolated sounds vary. Treat standalone `அ`, `உ`, `ம்` and the exact emphasis times as listening cues. |
| S07 | The second-interpretation lead-in follows the PDF's wording and order. | One small pass inserts `கூறும்` where another reads `கூட`. |
| S08 | She expands the zero-form explanation with a phrase about the divine having neither beginning nor end (`ஆதியும் அந்தமும் இல்லாத`). | The machine form `பூசியம்` is likely the word for the zero form. Confirm the exact inflection before quoting it. |
| S09 | She describes an action moving to the next stage from the zero form. The PDF uses `இறைவன்ல இருந்து விரிவடஞ்சு வரக்கூடியதுதான்`. | `அடுத்த நிலை` and `வளைவு` recur in the short decodes. Exact linking words differ. |
| S10 | The full and short decodes recognize continued action, the recap and `இப்போ புரியுதாங்க`. The recap appears to add a phrase about starting any action with the mark. The two lower bars have no separately assigned meaning in either source. | `விடிவடையும்` and similar spellings are suspect readings near the expansion recap. One small segment duplicates the start of S10 with zero duration and is excluded from cue placement. |
| S11 | The effort takeaway is present. The recording expands the success line with a phrase resembling `நமக்கு அதுல வெற்றி நிச்சயமா கிடைக்கும்`. | Confirm the pronoun and final inflection. |
| S12 | The recording adds a hope that the explanation was liked and refers to hearing future posts. It keeps the ask to like and subscribe, the next-topic tease and the farewell. The short and full `medium` decodes suggest `அதுவரைக்கும் பை` and a repeated `மீண்டும்`. The PDF gives `tata.. bye bye..` and one `மீண்டும்`. | The full `medium` pass omits the call to action. The local S12 slices recover it. `யான் மீகம்` / `ஆன் மீகம்` likely represents `ஆன்மிகம்`. An initial repeated line before the tease appears in one small decode with a zero-duration subsegment. Treat it as a possible decoder repetition. Confirm whether `tata` or a second `bye` is spoken. |

## Scene cue sheet

Speech in/out points are estimates indexed to the source MP3. Full-file Whisper segments can span multiple questions or drift across pauses. The timing estimate uses short, unprompted clip decodes where available, Silero voice-activity detection and 10 ms RMS measurements around the edit points. **High** means the phrase and pause agree across the machine checks. **Medium** means the phrase is identifiable and a word edge or timing is estimated. **Low** means the scene boundary or wording needs confirmation. All twelve rows are pending Tamil listening verification. The local WAVs can be played at source speed for that review.

| Scene | Narration in and out (source time) | Spoken cue from ASR | Timing confidence | Clip frames at 30 FPS | Visual beat |
| --- | --- | --- | --- | ---: | --- |
| S01 | 00:00.350–00:31.420 | <span lang="ta">“வணக்கம் … இந்த யூடியூப் சேனல் மூலமா … ரொம்ப சந்தோஷங்க”</span> | Medium | 968 | Reveal the greeting at 00:00.350 and channel identity at 00:01.600. Keep the coffee composition moving through the support thank-you around 00:16.800–00:23.180. Shift focus on the topic setup around 00:23.960 and 00:28.340. |
| S02 | 00:31.680–00:41.120 | <span lang="ta">“பிள்ளையார் சுழி போட்டு செயல் எதையும் தொடங்கு”</span> | High | 307 | Open the approved notebook on the elders’ advice and follow the pen through the approved trace. Let the completed mark settle over the extra comment about a good opening around 00:38.290. |
| S03 | 00:41.890–00:52.030 | <span lang="ta">“… ஏன் சொன்னாங்க? அதனோட அர்த்தம் என்ன?”</span> | High | 338 | Stage the first question, then the meaning question at about 00:46.880. Finish the ink underline and hold as she offers to share what she knows at about 00:48.670. |
| S04 | 00:52.480–01:04.380 | <span lang="ta">“நாம தொடங்குற காரியம் … விநாயகப் பெருமானோட அருளால்”</span> | High | 378 | Bring in the shrine atmosphere on the undertaking, then reveal the face and trunk around the invocation. Keep the crown and jewellery light sweeps for the wish that it go well. Complete the caption near the end of the phrase. |
| S05 | 01:04.670–01:34.430 | <span lang="ta">“சரி, அது எப்படி … ஒற்றை எழுத்து … பிள்ளையாரோட முக அமைப்பே … ஓம் மாதிரி”</span> | Medium | 913 | Treat the question from 01:04.670 as a setup. Draw the face around 01:11.870 and reveal ௐ at the comparison. Follow the narrated ear-to-ear path and trace into the trunk from around 01:19.680 through 01:34.430. |
| S06 | 01:34.910–01:59.900 | <span lang="ta">“ஓம் அப்படிங்கறது அகரம், உகரம், மகரம் … மையமா இருக்குற … உகரம்தாங்க”</span> | Medium | 774 | Reveal the three labels in order around 01:36.540–01:39.330. Stage the separately sounded letters and merge the diagram into ௐ. Reserve the gold ring around the middle label for the repeated உகரம் emphasis near 01:54.660. |
| S07 | 02:00.320–02:03.710 | <span lang="ta">“வேற ஒரு தத்துவம் கூட இந்த பிள்ளையார் சுழிக்கு இருக்குங்க”</span> | High | 125 | Complete the parchment page turn and introduce the second explanation. Carry the paper texture into the drafting field. |
| S08 | 02:04.160–02:16.360 | <span lang="ta">“ஒரு முதலும் முடிவும் இல்லாத பூஜ்ய வடிவத்துல … ஆதியும் அந்தமும் இல்லாத இறைவன்”</span> | Medium | 384 | Draw and close the loop on the zero-form phrase around 02:08–02:11. Shift attention to the completed circle when the divine with no beginning or end is explained. |
| S09 | 02:16.590–02:29.250 | <span lang="ta">“இறைவன் அருளால் … அந்த பூஜ்யத்தில் இருந்து … அந்த வளைவு”</span> | Medium | 396 | Retain the loop as the action expands. Time the sweep outward to the next-stage explanation and complete the wider bend under the spoken வளைவு near 02:28–02:29. |
| S10 | 02:29.590–02:59.950 | <span lang="ta">“அந்த செயலானது … தொடர்ந்து நடந்துக்கொண்டே இருக்கணும் … அந்த நேர்க்கோடு. ஆக மொத்தம்…”</span> | Medium | 925 | Draw the extension during the continuity explanation. Complete the bars after the straight-line phrase around 02:37–02:41. Stage the recap with தொடக்கம் from 02:41.120, விரிவு near 02:45.320 and தொடர்ச்சி after 02:47.670. Leave the mark complete for the question around 02:58.820. |
| S11 | 03:00.190–03:11.650 | <span lang="ta">“எது எப்படியோ … நம்மளோட முயற்சி … வெற்றி நிச்சயமா கிடைக்கும்”</span> | Medium | 361 | Start the root movement on the practical takeaway. Bring up the stem at the continuing-effort phrase and let the leaves open for the success line. |
| S12 | 03:12.030–03:31.870 | <span lang="ta">“இந்த விளக்கம் … like பண்ணுங்க … subscribe … அடுத்த எபிசோட்ல … மீண்டும் சந்திப்போம்”</span> | Medium | 642 | Ease into the evening coffee tableau for the explanation. Stagger like around 03:15.050 and subscribe around 03:20.490. Use a separate change for the next-episode tease around 03:23.840, then land the farewell near 03:28.680–03:31.870. Confirm the exact edges in the closing clips. |

### Local listening windows

The clips below live in `renders/kwk05b/review/`. Their first sample corresponds to the indicated source offset. They are generated directly from the MP3 with no speed adjustment. Use the full file for context when a clip starts or ends in mid-sentence.

| Review cue | Slice file | Source range |
| --- | --- | --- |
| Greeting and channel name | `opening.wav` | 00:00.000–00:12.000 |
| Intro video wording and thanks | `s01-support.wav` | 00:12.500–00:24.500 |
| Topic selection, advice and first question | `s01-s03.wav` | 00:24.000–00:43.000 |
| End of the blessing and the single-letter question | `s04-s05.wav` | 01:01.000–01:14.000 |
| End of the Om comparison and the three sounds | `s05-s06.wav` | 01:31.500–01:45.500 |
| Middle sound and the change of interpretation | `s06-s08.wav` | 01:52.000–02:09.000 |
| Transition from circle to curve | `s08-s09.wav` | 02:12.000–02:24.000 |
| Transition from curve to line | `s09-s10.wav` | 02:23.000–02:36.000 |
| Straight line into recap, then the effort handoff | `s10-recap.wav` and `s10-s11.wav` | 02:34.000–02:47.000 and 02:48.000–03:02.000 |
| Effort landing and the opening of the sign-off | `effort-end-187.4.wav` | 03:07.400–03:15.000 |
| Like, subscribe and topic tease | `like-subscribe-194.85.wav` | 03:14.850–03:23.850 |
| Topic tease, farewell and complete tail | `next-farewell-203.5.wav` | 03:23.500–03:32.340 |

## Timing proposal at 30 FPS

The clip durations include overlaps. Frame ranges are half-open. Set the audio start at composition frame 150 with the intro on or frame 0 with it off. The first 18 frames of S01 can crossfade under the end of the intro while the scene's greeting waits for speech. For the unbranded opening, S01 starts at frame 0 and has 950 frames. All other scene durations stay the same when the intro is off. Use the existing incoming transition effects with the lengths below. The visual overlaps target pauses when available. Match the drawing field across S08–S10 so the retained strokes stay aligned during the overlap.

| Scene | Start relative to audio | Branded start | Incoming overlap | Branded end | Duration |
| --- | ---: | ---: | ---: | ---: | ---: |
| S01 | -18 | 132 | 18 | 1100 | 968 |
| S02 | 943 | 1093 | 7 | 1400 | 307 |
| S03 | 1236 | 1386 | 14 | 1724 | 338 |
| S04 | 1562 | 1712 | 12 | 2090 | 378 |
| S05 | 1933 | 2083 | 7 | 2996 | 913 |
| S06 | 2834 | 2984 | 12 | 3758 | 774 |
| S07 | 3598 | 3748 | 10 | 3873 | 125 |
| S08 | 3713 | 3863 | 10 | 4247 | 384 |
| S09 | 4091 | 4241 | 6 | 4637 | 396 |
| S10 | 4480 | 4630 | 7 | 5555 | 925 |
| S11 | 5399 | 5549 | 6 | 5910 | 361 |
| S12 | 5750 | 5900 | 10 | 6542 | 642 |

The narration uses **6,371 frames** including the fractional last frame and the complete recorded tail. With both branding clips, the narration ends before frame 6,521. Start the outro at frame 6,527, six frames later, and overlap its first 15 visual frames with S12. The branded composition ends at frame **6,677 (03:42.567)**. With the intro on and the outro off it ends at frame 6,542. With the intro off, subtract 150 frames from the corresponding total. This leaves room for the full track in every branding configuration.

### Animation pacing

The existing `useCues` caps most reveal schedules at the first five seconds. Scene duration alone would leave long holds. Add cue-driven movement primarily to S01, S05, S06, S08–S10 and S12. Use the pauses in S02 and S03 for the approved pen and ink reveals. S04's artwork uses duration-linked cues and can be retimed within its existing movement. S07 is a short page turn. For S11, spread the existing root, stem and leaf reveals across the spoken progression. [Current scene choreography](scenes.tsx) · [S04 reveal](RoyalGoldenBlessings.tsx)

## Audio correction recommendation

| Source | Integrated loudness | True peak | Measured detail |
| --- | ---: | ---: | --- |
| Narration MP3 | −14.1 LUFS | −0.4 dBTP | L RMS −19.83 dBFS, R RMS −15.48 dBFS. R leads by 4.35 dB over the full file. |
| Proposed centered narration | −16.0 LUFS | −2.3 dBTP | Equal L/R from `0.45 × (L + R)` on each output channel. LRA 2.7 LU. |
| Intro MP4 audio | −12.5 LUFS | −0.3 dBTP | Five seconds. |
| Outro MP4 audio | −12.5 LUFS | −0.7 dBTP | Five seconds. |

The channel imbalance varies over the recording. The first ten seconds measure 1.53 dB right-heavy and most later ten-second blocks measure about 4–5 dB right-heavy. Channel correlation is +0.74 at zero lag. The measured sum retains peak headroom and makes the narration center stable through these level changes.

In 05C, audition the source against the centered version using headphones and a mono speaker, especially the opening and the consonants in S06. Use a separate 48 kHz PCM WAV if the centered mix is approved. Keep the original MP3 as the archival source. The following FFmpeg recipe preserves samples in time and applies a fixed matrix with no compression, fades or speed adjustment. Write the approved derivative to the episode media directory only as part of 05C integration.

```powershell
ffmpeg -i "public/episodes/001-pillayar-suzhi/Pillayar Suzhi Voice.mp3" -af "pan=stereo|c0=0.45*c0+0.45*c1|c1=0.45*c0+0.45*c1" -c:a pcm_s24le "renders/kwk05b/Pillayar Suzhi Voice - centered.wav"
```

Keep one uninterrupted narration track at 1×. Leave the branding cues on their own audio paths. Audition a starting trim of −3.5 dB on both branding clips (volume about `0.668`) to match the centered voice. Have the intro finish before the narration begins and start the outro audio after the narration track ends. Confirm balance and true peak on the encoded mix, including both branding transitions.

## KWK-05C implementation plan

1. Resolve the flagged cue windows before treating their millisecond positions as locked. Review the original Tamil phrasing against the time-addressed clips. Keep the approved scene art, lettering, watermark and optional logos. Check the storyboard for the interpretive framing of S05–S10. [Approved storyboard](STORYBOARD.md)
2. Store the approved narration-relative edit points and per-scene visual beats with the episode. Convert absolute positions to frames once at the composition FPS, then calculate scene-local cues from each clip's start. Keep the approved S02 pen path, S04 portrait reveal and the shared S08–S10 path geometry. Enable the planned cue-driven reveals on the longer scenes while keeping direct Studio previews usable. [Episode timing source](timing.ts) · [Scene implementations](scenes.tsx)
3. Replace the provisional narration window with an explicit audio range derived from the decoded track duration and its start offset. Size the scene envelope and outro start from `narrationStartFrame + ceil(decodedDuration × fps)` plus the specified tail. The provisional assembly starts S01 at frame 132 and starts the outro at frame 4,562, leaving 4,430 frames for narration at zero offset. The recording needs **6,371 frames** at 30 FPS, so simply setting `narrationFile` would cut off at least 1,941 frames. Validate the supplied filename and any user-supplied start offset before calculating metadata. Keep the same narration protection when either branding clip is absent or disabled. [Episode audio and metadata](Episode.tsx)
4. Render local checks with branding on and off. Verify the first word, S02/S03 handoff, each S05/S06 and S08–S10 reveal, the S12 farewell and the full audio tail. Scrub a small export for Tamil glyphs, safe margins, end points of transitions, and static holds. Compare rendered narration offsets against the approved cue sheet and measure the encoded mix. Run typecheck, tests, and a local test render. Update the visual asset catalog to match the implemented timings, preview commands and supported props. [Visual asset catalog](../../../docs/VISUAL-ASSET-CATALOG.md#maintain-the-catalog)

## Validation

- `npm run typecheck` and `npm test` passed. All eight tests passed.
- `npm run compositions` listed S01–S12, the stroke approval and transition previews, and the current 4,712-frame assembled episode at 30 FPS. The command used a workspace-local temporary directory and local Chromium loopback access.
- The exports passed checks for 17 contiguous transcript windows, all 12 cue rows, the overlap and audio-end arithmetic for all four branding configurations, relative report links, and the original MP3's SHA-256. FFprobe confirmed every listed listening clip's length. The 17 `medium` passage inputs cover 3,397,440 samples at 16 kHz, the full recording duration.
- `git diff --check` passed. The narration asset entry in the visual asset catalog links to this review. The local visual render is part of 05C's first implementation check.
