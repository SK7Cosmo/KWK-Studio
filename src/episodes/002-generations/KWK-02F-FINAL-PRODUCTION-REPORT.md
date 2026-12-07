# KWK-02F.1 · Generations final production report

**Branded delivery verified** · 7 December 2026

The user approved the Episode 02 content and requested the official KWK intro and outro. The branded production master uses the exact source assets from the approved Episode 01 workflow. The original KWK-02F episode master is retained. [Episode 01 branding and audio approval](../001-pillayar-suzhi/KWK-05F.md)

## Current delivery with shortened closing pause

The user requested a shorter pause before the outro. The Tamil farewell ends at 6:47.224 on the source timeline. The production cut now keeps the episode through 6:47.667, then uses the six-frame branding hold and the same 15-frame outro dissolve. This removes 225 frames (7.500 s) of the residual recording and held picture and leaves approximately 0.64 s between the recorded farewell endpoint and the start of the outro. All scene cues and chapter offsets stay at their existing positions. [Source transcript](audio-sync/transcript-raw.json) · [Closing handoff](../../../renders/002-generations/kwk02f1/short-closing-handoff.jpg)

| Check | Result |
| --- | --- |
| Delivery | [KWK-EP02-Generations-Final-Branded-Shortened-1080p.mp4](../../../exports/002-generations/KWK-EP02-Generations-Final-Branded-Shortened-1080p.mp4) |
| Picture and runtime | 1920 × 1080, 30 FPS, 12,536 frames, 417.866667 s (6:57.867) |
| Episode content starts | 0:05.000, frame 150 |
| Official outro starts | 6:52.867, frame 12,386 |
| SHA-256 | `f9db893a3a06e8249bfc0661219ef0ef32e161fc83a572e6c4498e3f5d5ef9b3` ([checksum file](../../../exports/002-generations/KWK-EP02-Generations-Final-Branded-Shortened-1080p.mp4.sha256)) |

Full decode passed and the black scan found only the native branding fade frames. The earlier picture and the complete previous outro segment were stream-copied. The final 183 content frames were re-encoded for a frame-accurate cut within the last H.264 group of pictures. Decoded audio around the farewell matches the previous delivery sample for sample through the final spoken endpoint. Studio registered the shortened `Generations-Episode` and rendered the new closing handoff. The 33-test suite, TypeScript and whitespace checks passed. [Media verification](../../../renders/002-generations/kwk02f1/short-verification.json) · [Studio closing sample](../../../renders/002-generations/kwk02f1/short-studio-closing.mp4)

## Earlier branded delivery with full recording tail

| Check | Result |
| --- | --- |
| Final MP4 | [KWK-EP02-Generations-Final-Branded-1080p.mp4](../../../exports/002-generations/KWK-EP02-Generations-Final-Branded-1080p.mp4) |
| Exact episode-content start | **00:05.000**, frame 150 and audio sample 240,000. Add 5.000 seconds to every content-relative chapter cue. |
| Picture and container duration | 12,761 frames, 425.366667 s (7:05.367) |
| Video | H.264 High, 1920 × 1080, constant 30/1 FPS, full-range 4:2:0. Original episode ICC profile retained. |
| Audio | AAC-LC, stereo, 48 kHz, 320 kb/s encode target. One continuous track with 20,417,600 presented samples per channel. |
| File size | 251,870,958 bytes |
| Delivery SHA-256 | `c9e6237ef03c44feb8d0ed06ac041a71cd95dc013e51ee752f181b62dc699bae` ([checksum file](../../../exports/002-generations/KWK-EP02-Generations-Final-Branded-1080p.mp4.sha256)) |

Frame ranges are zero-based and half-open.

| Sequence | Frames | Runtime |
| --- | --- | --- |
| Official intro | [0, 150) | 0:00.000–0:05.000 |
| Approved S01–S10 and farewell hold | [150, 12605) | 0:05.000–7:00.167 |
| Closing hold before branding | [12605, 12611) | 7:00.167–7:00.367 |
| Official outro | [12611, 12761) | 7:00.367–7:05.367 |

- The official [intro.mp4](../../../public/branding/intro.mp4) and [outro.mp4](../../../public/branding/outro.mp4) match their Git blobs. Their SHA-256 values are `397D728EF4720197963FFCBF7687881E097F66BD5D9E8AAE2815B2D4F9C5CD7C` and `AA2EEFEC875CE3E13881EE0C80282AFF22A88A636892A6959C2D49A19993CAC1`, respectively.
- The intro cuts directly to the first episode frame. The six-frame closing hold and 15-frame cubic dissolve reproduce the Episode 01 handoff. The outro's embedded audio starts with its first picture frame at zero visual opacity. The dissolve uses a continuation of the final farewell frame after all approved content frames have played. [Opening frames](../../../renders/002-generations/kwk02f1/opening-handoff.jpg) · [Closing frames](../../../renders/002-generations/kwk02f1/closing-handoff.jpg)
- FFmpeg decoded the complete video and audio with error-on-failure enabled. The black scan found the intro's two source lead-in frames and flagged the last frame during the outro's native fade. Both joins are clear, including the episode's dark opening frame and the outro's first source frame underneath the dissolve. The Tamil farewell is legible through the hold. [Decode log](../../../renders/002-generations/kwk02f1/decode.log)
- All 12,455 episode H.264 packets match the approved master byte for byte in the new MP4. All video presentation timestamps follow the 30 FPS grid. Audio packet timestamps are contiguous, with priming and terminal padding outside the presented samples. The decoded audio covers the complete source narration, including the recording tail. [FFprobe and parity results](../../../renders/002-generations/kwk02f1/verification.json)
- The source narration and the delivered narration have a minimum stereo waveform correlation of 0.99211 across one-second windows at the expected offset. The first and last quarter-seconds each exceed 0.9978. The embedded intro and outro audio match their respective sources with minimum correlations above 0.998 and level differences within 0.084 dB in quarter-second windows. The final master matches the verified candidate digest, and the retained unbranded master matches its original digest. [Waveform and checksum evidence](../../../renders/002-generations/kwk02f1/verification.json)

## Production workflow

The branding files use a different H.264 configuration, video timebase and color range from the approved content master. FFmpeg 9.1 encoded only the intro and the short ending segment (six held frames plus the outro with its dissolve) to match the episode's H.264 configuration and 90 kHz timebase. A video-only concat with `-c:v copy` preserved the complete episode bitstream. Its ICC profile was carried into the output sample description. The three decoded audio sources were assembled at exact sample offsets and encoded once as a continuous AAC track to handle each source's independent priming and AAC packet alignment. Original speed, gain and stereo placement were used throughout. The closing hold follows the original recording and is the only added quiet interval.

`Generations-Episode` uses [BrandedEpisode](../../components/BrandedEpisode.tsx) with both official clips enabled and the shortened closing pause. `Generations-Content` retains the original source-relative timeline. Use the shared production wrapper for future long-form delivery compositions. For a new render from source, use a fresh destination and the branded production ID.

```powershell
npm run render -- Generations-Episode exports/002-generations/KWK-EP02-Generations-Branded-Comparison-1080p.mp4 --scale=1 --codec=h264 --crf=17 --pixel-format=yuv420p --image-format=jpeg --jpeg-quality=95 --x264-preset=medium --audio-codec=aac --audio-bitrate=320k --sample-rate=48000 --concurrency=2 --log=info
```

`npm run typecheck`, `npm test` (33 tests) and `git diff --check` passed. Studio enumerated 48 compositions. `PillayarSuzhiEpisode` retained 6,677 frames, `Generations-Content` retained 12,455 frames, and `Generations-Episode` registered with 12,761 frames. Focused 540p renders covered the opening cut, Tamil farewell picture and outro dissolve. [Studio inventory](../../../renders/002-generations/kwk02f1/compositions.log) · [Opening render](../../../renders/002-generations/kwk02f1/studio-opening.mp4) · [Closing render](../../../renders/002-generations/kwk02f1/studio-closing.mp4)

## KWK-02F approved content master

The remainder of this report records the original unbranded delivery and its source-relative technical checks.

## Production render verification

| Check | Result |
| --- | --- |
| Retained unbranded MP4 | [KWK-EP02-Generations-Final-1080p.mp4](../../../renders/002-generations/KWK-EP02-Generations-Final-1080p.mp4) |
| File size | 245,870,637 bytes (245.87 MB) |
| Container duration | 415.168000 s |
| Video | H.264 High, 1920 × 1080, constant 30 FPS, 4:2:0 full range |
| Video duration and frame count | 415.166667 s (6:55.167), 12,455 decoded frames |
| Audio | One AAC-LC stream, 48 kHz stereo, 415.168000 s. Original Tamil narration is the sole audio content. |
| Decode | FFmpeg decoded both streams with error-on-failure enabled. FFprobe verified video timestamps from frame 0 through 12,454 at exact 1/30-second intervals. |
| MP4 SHA-256 | `5B8801A5F56D119C98AD3BDECB45EC39D5282EC95B0B80D2839B2BA9CAAEA09F` |

[FFprobe report](../../../renders/002-generations/kwk02f/ffprobe.json) · [Picture measurements](../../../renders/002-generations/kwk02f/picture-checks.json) · [Audio measurements](../../../renders/002-generations/kwk02f/audio-checks.json)

## Episode integration and picture

- The episode plays S01–S10 in order at the approved boundaries. The ten scene intervals are contiguous and disjoint. The encoded opening shows the approved workshop reveal and crossfades, the Pillayar Suzhi overlay entering and clearing on cue, and the bilingual Generations title. [Scene boundaries](audio-sync/cue-scenes.json) · [Branding and transition frames](../../../renders/002-generations/kwk02f/branding-and-transitions.jpg)
- All 97 cue mappings resolve, covering 96 primary cues and the one S01 overlay. Cue totals for S01–S10 are 8, 9, 9, 13, 11, 11, 15, 4, 9 and 8. All 46 original artwork PNGs match their intake hashes and dimensions. Sampled plates retain the accepted visible Gemini marks. The S01–S04 source checks and the S04 VCR-to-mobile regression match the reviewed baseline. [Cue map](audio-sync/cue-artwork-map.json) · [Artwork registry](artwork/artwork-registry.json)
- Inspected 333 distinct frames extracted from the MP4, including every cue, samples at two-second intervals, both sides of each outer scene seam and the closing frames. The S04 pan shows the VCR, VCD, computer, pager and mobile in order. The Time Machine leads into the Silent Generation at 1928 and returns through the familiar workshop and console at 2026. Tamil text rendered legibly in the sampled title, captions and farewell. The full-frame black scan found zero black frames. The only near-flat frame was frame 0, the dark starting field of the approved workshop fade. [Scene seams](../../../renders/002-generations/kwk02f/scene-seams.jpg) · [Picture decode log](../../../renders/002-generations/kwk02f/picture-decode.log)
- The S10 narration-scene boundary stays at 407.224 s and the frame-rounded picture seam stays at frame 12,216 (407.200 s). The separate 239-frame hold lasts 7.967 s. The official circular Koffee with Kamala mark and Tamil farewell stay on the workshop through frame 12,454. The decoded frames at the seam and the final frame differ by about 0.704 mean RGB levels on a 255-level scale after H.264 encoding. [Canonical timing](timing.ts) · [Final frame](../../../renders/002-generations/kwk02f/detail-06.png)

## Narration synchronization

The original MP3 matches the repository blob and the verified SHA-256 `4CF1E2371279E9DD2CCDBACCB09DA451973362470DB795FD165C5F3E8E046197`. It decodes to 19,927,296 samples per channel, or 415.152000 s. The episode mounts it once at frame zero at source speed and gain. [Original narration](../../../public/episodes/002-generations/narration.mp3) · [Source provenance and transcript hash history](audio-sync/KWK-02E1R1-visual-cue-audit.md#narration-baseline)

The technical review paired the encoded frames with the cue map, approved boundaries and timestamped transcript across the timeline. All cue windows overlapped at least one of their referenced raw transcript segments. The timing sheet retains 43 verified, 46 estimated and eight needs-review classifications. [Cue sheet](audio-sync/visual-cues.json) · [Transcript cross-check](../../../renders/002-generations/kwk02f/cue-crosswalk.log)

All 19,463 AAC packet timestamps were contiguous. The MP4 presents audio from zero after AAC encoder priming. Across 416 consecutive windows covering both channels and the whole source, the minimum normalized waveform correlation was 0.99656, measured lag was zero at 0.125 ms resolution, and the RMS level difference stayed between −0.069 and +0.005 dB. The last quarter-second correlated at 0.99934 or better through the final source samples. The source extends through the 7.928 s post-transcript tail. AAC decoding adds 768 samples per channel (16 ms) after the source, at approximately −89.5 dBFS RMS. This accounts for the audio stream duration and its 1.33 ms extension past the picture duration. [Per-window comparison](../../../renders/002-generations/kwk02f/audio-windows.json)

## Original review windows

These source-relative listening windows were recorded before the user's final content approval. Add 5.000 seconds to locate them in the branded master.

| Source time | Check during playback |
| --- | --- |
| S02–S04, especially 122.500–128.700 s | Confirm the analog phrase accents, particularly the government, banking and teaching montage. [Analog listening windows](audio-sync/KWK-02E2-NARRATION-TIMING-REVIEW.md#listening-windows) |
| 196.188–220.836 s | S05 digital roots, device names and the shift to home adoption. |
| 269.936–291.896 s | S06 banking, individual choice, overseas work and the lead into Alpha. |
| 291.896–319.324 s | S07 cohort introduction, laptop/tablet wording, phone-to-TV cadence and entry into AI. |
| 384.904–390.764 s and 407.224–415.152 s | S10 advice-question onset, the audible recording tail and the feel of the farewell hold. |

## Regression and render workflow

| Check | Result |
| --- | --- |
| `npm run typecheck` | Passed |
| `npm test` | 31 passed, 0 failed |
| `npm run compositions` | 47 registered. `Generations-S01` through `Generations-S10` match the approved frame counts. `Generations-Episode` matches the KWK-02E.3 metadata. |
| Asset resolution and preservation | Passed for the cue dependencies, original narration and 46 artwork originals. |
| `git diff --check` | Passed |
| Essential production-source corrections | None. KWK-02F added review evidence and updated production documentation. |

The local render used Remotion 4.0.548, Node 26.3.0 and npm 11.16.0. The encode reused the Episode 01 production settings, including CRF 17 and two render workers, with progress logging and the episode render destination specified for this phase. The prior implementation and approval record remains the baseline for comparison. [KWK-02E.3 implementation report](KWK-02E3-IMPLEMENTATION-REPORT.md) · [Studio inventory](../../../renders/002-generations/kwk02f/compositions.log) · [Render log](../../../renders/002-generations/kwk02f/render.log)

To regenerate a comparison copy from the repository root, use a fresh MP4 destination.

```powershell
New-Item -ItemType Directory -Force .cache/kwk02f-temp,renders/002-generations | Out-Null
$env:TEMP = (Resolve-Path .cache/kwk02f-temp).Path
$env:TMP = $env:TEMP
$kwkRender = 'renders/002-generations/KWK-EP02-Generations-Comparison-1080p.mp4'
if (Test-Path -LiteralPath $kwkRender) { throw 'Render target already exists' }
npm run render -- Generations-Content $kwkRender --scale=1 --codec=h264 --crf=17 --pixel-format=yuv420p --image-format=jpeg --jpeg-quality=95 --x264-preset=medium --audio-codec=aac --audio-bitrate=320k --sample-rate=48000 --concurrency=2 --log=info
```

## Scoped Git review

Branch `codex/kwk-ep/002-generations` began at `c5171f9` with uncommitted episode implementation, artwork, regression tests and documentation. The delivery MP4s, checksum sidecar and local verification evidence are Git-ignored.

```powershell
git status --short --branch -- src/components/BrandedEpisode.tsx src/utils/production-branding.ts src/episodes/001-pillayar-suzhi src/episodes/002-generations tests docs
git diff --check
git diff -- src/episodes/001-pillayar-suzhi/timing.ts src/episodes/001-pillayar-suzhi/visual-timing.ts src/episodes/002-generations/Episode.tsx src/episodes/002-generations/EPISODE.md src/episodes/002-generations/STORYBOARD.md docs/PRODUCTION_PLAYBOOK.md docs/ENGINE_ARCHITECTURE.md docs/EPISODE_REGISTRY.md docs/KWK_HANDOFF.md docs/VISUAL-ASSET-CATALOG.md
git diff --no-index -- /dev/null src/components/BrandedEpisode.tsx
git diff --no-index -- /dev/null src/utils/production-branding.ts
git diff --no-index -- /dev/null tests/production-branding.test.ts
git diff --no-index -- /dev/null src/episodes/002-generations/KWK-02F-FINAL-PRODUCTION-REPORT.md
```
