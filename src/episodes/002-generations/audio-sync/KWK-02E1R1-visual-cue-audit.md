# KWK-02E.1R1 · Episode 02 visual cue audit

**Status** · PARTIAL for phrase-locked implementation. The cue sheet covers the approved picture timeline and the artwork manifest specifies 25 reusable sets. The timing review below is still open.

## Narration baseline

| Check | Result |
| --- | --- |
| Source MP3 SHA-256 | `4CF1E2371279E9DD2CCDBACCB09DA451973362470DB795FD165C5F3E8E046197` |
| Repository provenance | Working file matches the indexed blob and the bytes at `HEAD` and audio-sync commit `8d4db81`. The hash recorded in the earlier handoff and editor transcript is `9F6807AB8254E1545294DB725469F84084DC9CFE9482910457073AEF5BBECC63`. No source in the checked-in history attributes that value to another verified file. Use the measured hash for this master. |
| Duration | FFprobe reports 415.152 s. Full FFmpeg decode returns 19,927,296 sample frames at 48 kHz, two channels, also 415.152 s. |
| Zero offset | S01 begins at picture frame 0 and the master is mounted at frame 0 in the current episode cut. PCM is nonzero from the first sample and reaches speech-level activity within the first tenth of a second. Silero's first detected speech begins at about 0.07 s. FFprobe reports a stream start of 0.023021 s on the MP3 packet clock. The decoded timeline uses a zero editorial offset, consistent with the source. |
| 30 FPS and exclusive boundaries | All ten original scene seams follow `floor(ms × 30 / 1000)`, including terminal cut at frame 12,216. Cue frame ends are exclusive, and each next picture cue starts on that same frame. A scene-local frame is the absolute frame minus the approved scene start frame. The current Studio integration cut assembles S01–S04 only. |
| Tail after the final phrase | Local recognition of the closing clip ends with the farewell at about 407.0 s. Silero's final speech segment ends at about 407.07 s. The final raw transcript boundary and approved S10 seam remain 407.224 s. From 407.224 to 415.152 s the decoded signal continues at mostly low room-tone/noise levels, generally about −43 to −54 dBFS RMS across one-second/channel measurements, with a transient around 409.57 s peaking at −28.6 dBFS. The tail is neither digital zero nor supported as further speech by these checks. Its exact audible source needs a listening check. |

The earlier “7,928 ms trailing silence” describes a post-transcript tail. The measured signal and the frozen 407.224 s scene end are recorded separately in the cue sheet. The working MP3 was verified before and after the audit. [AudioSync handoff](KWK-02A-audio-sync.md) · [Approved scene bounds](cue-scenes.json) · [Episode source](../Episode.tsx)

## Cue coverage and confidence

Frame spans are half-open. Counts include the S01 callback overlay. Picture holds in the audio observations do not add cue counts.

| Scene | Approved frames | Original narration cues | Refined primary + overlay | Verified | Estimated | Needs review |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| S01 | 0–1,996 | 9 | 7 + 1 | 8 | 0 | 0 |
| S02 | 1,996–2,962 | 3 | 9 + 0 | 0 | 9 | 0 |
| S03 | 2,962–4,195 | 2 | 9 + 0 | 0 | 6 | 3 |
| S04 | 4,195–5,705 | 3 | 13 + 0 | 0 | 13 | 0 |
| S05 | 5,705–7,029 | 3 | 11 + 0 | 4 | 2 | 5 |
| S06 | 7,029–8,756 | 3 | 11 + 0 | 7 | 4 | 0 |
| S07 | 8,756–10,065 | 3 | 15 + 0 | 5 | 10 | 0 |
| S08 | 10,065–10,636 | 2 | 4 + 0 | 4 | 0 | 0 |
| S09 | 10,636–11,547 | 3 | 9 + 0 | 9 | 0 | 0 |
| S10 | 11,547–12,216 | 3 | 8 + 0 | 6 | 2 | 0 |
| **Total** | **0–12,216** | **34** | **96 + 1** | **43** | **46** | **8** |

Verified timings use reliable phrase-scale anchors from the raw transcript. The cue sheet uses shared editorial boundaries so a picture can start before speech or hold through a pause. Estimated timings use the raw interval, waveform and any successful local phrase matches. Needs Review flags unreliable cuts and the neighbouring cue whose exclusive end depends on the cut. The 75 editor transcript segments are cross-references by time overlap. The 118 raw segments provide finer wording and timing, especially after S05, where the editor transcript sometimes paraphrases or assigns adjacent speech to the wrong concept. Excerpts normalize obvious spelling errors and code-switching. [Visual cue sheet](visual-cues.json) · [Raw export](transcript-raw.json) · [Editor transcript](../transcript.json) · [Review configuration](../narration-review.json) · [Tamil script](../script.pdf)

| Scene | Coverage and editorial decisions |
| --- | --- |
| S01 | Greeting, devotional callback, time travel, posting and waiting for a reply, WhatsApp humour, title, technology/tradition/culture and the viewer's own generation question. The script names the AI era explicitly in the journey promise, while raw segments 3–4 render it as a journey to the present. The approved opening, including its existing Sequence overlaps and departure to 1928, is locked. |
| S02 | Separates agriculture, family trades and technology context, then newspaper, radio and letter, followed by elders and the joint-family household. The raw and local passes both support the three named media. Later speech in the raw communication segment has transcription noise and the local result renders it as the phrase about communication modes. |
| S03 | Separates the cohort identity and Boomer Uncle joke, leaving family trade, government jobs, banking, teaching, letters to telegram, radio to television and hard work. Keep the three job compositions ready to run as one montage until the internal cuts are reviewed. |
| S04 | Distinguishes the cohort, lifetime of change and narrator's personal identity, then colour TV, landline, VCR, VCD, current technology, education, work/pay, business, household size and tradition with technology. The raw export and focused device clip place VCR before VCD. |
| S05 | Separates birth cohort, beginnings of the digital shift, computer, internet, mobile, satellite TV, adoption in the home, technological mindset, earnings, computer skills and startups. Device order is supported. Treat staging times across the list as placeholders until reviewed. |
| S06 | Separates phone and social media use, the world at one's fingertips, online study, banking without a branch, UPI, digital/internet/mobile banking, personal values and overseas work/earnings. The local clip confirms the script's equality reference, which the raw export drops. A short spoken lead-in to Alpha stays at the approved S06 seam. |
| S07 | Recovers technology familiarity early in childhood, mobile, laptop, YouTube, Instagram, smart TV and OTT. Moves separately through AI, VR, robotics, machine importance and how people retain control. Both recognition passes favour laptop, while the script says tablet. Use a laptop in the working asset brief and retain a modular handheld/tablet layer pending listening review. |
| S08 | Places the return and 2026 readout at raw IDs 80–82, the Beta range/name at 83–86 and uncertainty about its future at 87–89. Use contemporary family imagery and an open horizon. |
| S09 | Separates cohort strengths, older people’s experience, younger people’s technical knowledge, selection of useful advances, technology use, culture, good habits, human relationships and compassion. Raw ID 104 adds the compassion reference. |
| S10 | Separates the generation question, requested advice, comments, the like/subscribe requests, the next-episode tease and the farewell. The raw export and focused closing clip put the teaser before the final goodbye. The spoken conditional lead-in keeps its own hold before the like graphic. |

## Previously unmapped speech and holds

The original cue files span 34 semantic intervals with incidental overlaps and gaps. The following legacy gaps contain speech that is now assigned to picture. Exact onset within each provisional beat remains governed by its confidence.

| Legacy coverage gap | Audit resolution |
| --- | --- |
| S01 6.060–6.300 s, 16.800–17.280 s, 51.160–51.520 s and 60.780–61.300 s | Inter-phrase spacing around the callback, activation, theme and departure. The approved opening already carries picture across these windows. The raw transcript also has a short 12.380–12.620 s pause inside the broader Time Machine cue. |
| S02 74.860–77.520 s | Raw ID 19 and local audio carry the cohort-year phrase. Keep the village landing and title through it. |
| S04 170.708–171.028 s and 187.188–190.188 s | Hold the modern technology picture over the brief pause before education. Raw ID 30 carries the narrator's pride in this cohort. Keep it under the tradition-and-technology picture. |
| S05 216.416–220.216 s | Raw ID 35 carries the technology mindset clause. The following quieter interval holds the shot into the earnings beat. |
| S06 268.516–269.036 s | Pause before UPI. Legacy S06-c starts later than UPI. Raw ID 60 places its dedicated graphic at the phrase-scale anchor of 269.036 s. |
| S07 301.556–317.324 s | Raw ID 70 and local recognition recover the full device/social/entertainment sequence. The primary picture continues across the whole interval, including the short pauses between items. |
| S07 327.424–328.204 s | Raw ID 76 completes the machine-importance clause. Keep that picture until the challenge question. |
| S08 345.564–346.804 s | Raw ID 85 says these are the children born during the stated range. Picture stays on Beta identity. |
| S09 372.024–374.124 s and 384.444–384.904 s | Raw ID 100 starts the advanced technology concept. The later interval is predominantly a pause at the closing seam in the waveform and raw ID 106 starts at 384.904 s. |
| S10 390.344–391.864 s and 398.564–401.044 s | Retain the advice question through a brief measured pause, then give the spoken comments prompt its own picture. Hold into the next-episode teaser through the measured pause near 399 s. The teaser continues into 403.924 s in the raw export. |

The [legacy gap report](gap-report.json) lists candidates for review. Its candidates can include space around words or residual signal. The new cue sheet records selected measured quiet intervals and a separate transcript-only pause, with continuous picture over both. The signal measurements use FFmpeg's amplitude threshold at −30 dBFS with a 150 ms minimum and Silero speech activity as a separate check. Neither establishes digital silence or authorizes sound placement.

## Artwork handoff

The 25 sets include eight existing S01 packages, reusable S02–S04 SVG blocking and props, and proposed plates and isolated layers. Use one village with a separate communications kit, one Boomer institutional base with redressing, one Gen X home with swappable appliances, a Millennial tech room, editable Gen Z UI, and reusable Alpha home and lab sets. Return to the existing Time Machine for S08 and S10. Use a contemporary family plate and intergenerational courtyard for the final narrative beats. [Artwork production manifest](../artwork/ARTWORK-PRODUCTION-MANIFEST.md)

## Remaining human review

1. Spot-check S03 around 122.5–128.9 s for the transitions between government work, banking and teaching. Confirm S05 around 201.2–208 s for the device sequence. The cue sheet shows the provisional cuts and neighbouring cues.
2. Check S07 at 301.556–317.324 s for the exact item boundaries and the laptop/tablet wording, then check the change to AI around 317.3 s. Review the estimated S02 farming/communication accents, S04 device and job splits, S06 transition into overseas work and S10 advice-question onset before committing to word-triggered graphics. Long room holds and asset preparation can use the current plan.
3. Listen to 407.224–415.152 s to identify the exact low-level residual sound. The plan ends at the approved S10 seam. Any hold or outro on the additional recording needs its own picture decision.

## Validation

- Used the cached Whisper.cpp multilingual medium and small models on selected clips, FFmpeg/FFprobe on the checked-in MP3 and the cached Silero VAD on its decoded mono review copy. Compared the results with the Tamil PDF, the raw export, and the episode's editor and semantic cue files. This is machine-assisted audio analysis. No human listening pass was available.
- Checked the cue JSON structure, unique IDs, all source references, frame math, scene containment, S01 overlay containment, both types of picture coverage, and cue-to-asset links. The 96 primary cues are contiguous in milliseconds and frames across S01–S10.
- `npm run typecheck` passed. `npm test` passed all 23 tests. `git diff --check` and whitespace checks on the three new files passed.
