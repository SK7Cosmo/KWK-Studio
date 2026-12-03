# KWK-05D — Full Episode Assembly and Narration Synchronization

**PillayarSuzhiEpisode** is the canonical Remotion Studio composition. The 1920 × 1080 cut runs at 30 FPS and defaults to both official branding clips, the developer-approved KWK-05C.2 visuals, and the continuous original Tamil narration. This handoff is for preview approval ahead of audio mastering.

## Entry verification

- Reviewed the visual expansion plan, the approved expansion, the Studio catalog, the scene implementations, and both official branding files. All 12 primary scenes and 29 nested sequences were available before assembly. [KWK-05C.1](KWK-05C.1.md) · [KWK-05C.2](KWK-05C.2.md) · [Visual asset catalog](../../../docs/VISUAL-ASSET-CATALOG.md)
- The approved export round-trips through the reviewer schema with 12 listening-verified intervals. The original MP3 SHA-256 matches before and after assembly, `d526270ea72876914dbe06ce0e960b10e3dc61a50930385bbf38b3c00a6573ff`. FFmpeg decodes 212.340 seconds of stereo at 48 kHz. [Approved cues](../../../public/episodes/001-pillayar-suzhi/narration-cues.approved.json)
- The baseline passed TypeScript and all 15 regression tests before implementation.

## Production composition

Production and the KWK-05C.2 showcase share the same scene renderer. The primary and nested sequence names, artwork, phrase cues, transition effects and optional expansion theme are carried into production. The original scene reviews, expansion reviews, handwriting approval preview and silent KWK-04 transition reel keep their Studio IDs. The registry contains 36 compositions. [Production registration](Episode.tsx) · [Shared narrated cut](NarratedCut.tsx) · [Canonical timing](visual-timing.ts)

`includeIntro` and `includeOutro` control the official videos independently. `includeMarks` controls the corner artwork. The optional `theme` applies the episode's expansion color overrides. The production track uses the recording named by the approved cue export, superseding the provisional filename and offset inputs. [Episode guide](EPISODE.md)

Rendered picture checks compared one frame from each of the 29 nested beats and five other scenes with the approved showcase. The largest mean absolute RGB difference below the corner artwork was 1.40 on a 255-point scale. Opening and closing stills confirmed the Tamil greeting and farewell through the approved branding handoffs.

## Narration synchronization and audio coverage

The cue export determines the speech intervals and the recording length. One audio sequence plays the MP3 at 1× from the first S01 frame. The 212.340-second recording occupies 6,371 timeline frames, including its recorded lead-in and tail. Each of the 11 interscene overlaps begins at the preceding speech interval's rounded-up end and finishes by the next interval's rounded-down start. All intervals and 29 nested beats retain their source-relative frame positions across branding modes. [Canonical timing](visual-timing.ts)

With both clips enabled, speech begins at **00:05.350** and the approved final speech endpoint is **03:36.870**. The decoded recording ends at **03:37.340**. Its sequence ends at frame 6,521. S12 then holds alone for six more frames before the outro begins at frame 6,527. The approved 15-frame picture dissolve starts there with the outro audio at full source gain.

The full decoded preview matched the source across 850 consecutive narration windows at an 8 kHz analysis rate. Measured lag was zero at that resolution, with per-window stereo correlation at or above 0.9984. Targeted waveform checks covered the first and last spoken words. The same analysis aligned both embedded branding tracks with their source clips. The six-frame closing hold measured −96.7 dBFS RMS. [Media check output](../../../renders/kwk05d/validation/media-checks.log)

## Branding integration

The intro and narration occupy adjacent, disjoint ranges. The opening cuts to the morning scene during the original narration lead-in. The ending keeps the final picture through the original recording tail and the approved hold. The outro mounts at zero visual opacity on its first frame. This preserves the approved dissolve curve and includes the first 33 ms of embedded audio that the original transition helper skipped. Both source MP4s retain their original bytes. The preview encodes its combined streams once.

### Black-frame detection

The 540p preview has two black frames at its head, both present in the official intro. The official outro's first source frame is black and is covered by the S12 picture at zero outro opacity. FFmpeg detected zero additional black frames in the full episode and zero black frames in the 1080p handoffs. The source lead-in, source tails and short closing hold account for the quiet intervals at the branding joins.

### FFprobe inspection

Both official clips contain exactly 150 frames at 1920 × 1080 and 30 FPS, with five seconds of embedded 48 kHz stereo AAC. The previews contain H.264 with 48 kHz stereo AAC and contiguous audio packet timestamps. The 1080p opening and closing picture durations are 5.000 and 10.233 seconds, respectively. The full preview's picture duration is 222.566667 seconds. FFprobe reports 222.571 seconds for the MP4 container because the final AAC packet extends about 4.33 ms past the picture stream.

## Frame counts and duration

Frame ranges are zero-based and half-open. Duration is calculated from the exact picture frame count. FFprobe's MP4 container duration can include a few extra milliseconds of AAC padding.

### Branding configurations

| Intro | Outro | Narration frames | Outro frames | Total frames | Picture runtime |
| --- | --- | ---: | ---: | ---: | ---: |
| On | On | [150, 6521) | [6527, 6677) | 6,677 | 3:42.567 |
| On | Off | [150, 6521) | — | 6,542 | 3:38.067 |
| Off | On | [0, 6371) | [6377, 6527) | 6,527 | 3:37.567 |
| Off | Off | [0, 6371) | — | 6,392 | 3:33.067 |

Remotion metadata and the full-frame timeline tests checked all four modes. The both-enabled mode has a full-length render. Each other mode has rendered opening and closing samples under `renders/kwk05d/validation/`.

## Preview files and Studio commands

| Preview | Frame count | File |
| --- | ---: | --- |
| Branded episode at 960 × 540 | 6,677 | [PillayarSuzhiEpisode-Branded-540p.mp4](../../../renders/kwk05d/PillayarSuzhiEpisode-Branded-540p.mp4) |
| Opening at 1920 × 1080 | 150 | [PillayarSuzhiEpisode-Opening-1080p.mp4](../../../renders/kwk05d/PillayarSuzhiEpisode-Opening-1080p.mp4) |
| Closing at 1920 × 1080 | 307 | [PillayarSuzhiEpisode-Closing-1080p.mp4](../../../renders/kwk05d/PillayarSuzhiEpisode-Closing-1080p.mp4) |

Run from the repository root. Select **PillayarSuzhiEpisode** in Studio. The two focused render ranges use inclusive endpoints for the default branded configuration.

```powershell
npm run studio
npm run compositions
npm run render:pillayar -- renders/kwk05d/PillayarSuzhiEpisode-Branded-540p.mp4 --scale=0.5
npm run render:pillayar -- renders/kwk05d/PillayarSuzhiEpisode-Opening-1080p.mp4 --frames=120-269
npm run render:pillayar -- renders/kwk05d/PillayarSuzhiEpisode-Closing-1080p.mp4 --frames=6370-6676
```

## TypeScript and regression tests

- `npm run typecheck` and `npm test` passed. All 17 tests passed, including the two new tests for picture coverage, audio isolation and cue parity across branding configurations.
- The local `AnimationTimingPreview` smoke render passed.

### Git diff and catalog

`git diff --check` passed. The catalog's 36 Studio IDs match the CLI registry, and the report and catalog links resolve. The catalog documents the current production inputs and points to the canonical timing source.

## KWK-05E readiness

The developer subsequently decided to skip KWK-05E. The production audio decision is recorded in [KWK-05F](KWK-05F.md).

The synchronized picture and source-speed audio are ready for developer review. The assembly uses the supplied narration and branding sound at source gain. KWK-05B measured the narration's right channel 4.35 dB above its left channel in RMS and recorded separate loudness measurements for narration and branding. After preview approval, KWK-05E can use this cut to audition channel balance, loudness and background music while preserving the cue sheet's timebase. [KWK-05B audio measurements](KWK-05B.md#audio-correction-recommendation)
