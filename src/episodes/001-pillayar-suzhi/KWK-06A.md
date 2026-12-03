# KWK-06A — Production render and verification

**Composition** `PillayarSuzhiEpisode`. Both official branding clips and the corner marks use the defaults from [Episode.tsx](Episode.tsx). The release cut uses the unmodified narration source and original branding audio, encoded to the delivery format. The developer intentionally skipped KWK-05E. [Final QA](KWK-05F.md)

**Deliverable** [PillayarSuzhi-Final-1080p.mp4](../../../exports/001-pillayar-suzhi/PillayarSuzhi-Final-1080p.mp4)

## Delivery file

| Property | Measurement |
| --- | --- |
| Picture duration and frame count | 222.566667 s (3:42.567), 6,677 decoded frames with consecutive timestamps at 30/1 FPS |
| Container and audio duration | 222.571000 s. AAC extends about 4.33 ms past picture, matching the KWK-05D observation. |
| Video | H.264 High, level 4.0, progressive 1920 × 1080. Full-range 8-bit YUV 4:2:0, which FFprobe labels `yuvj420p` with `color_range=pc`. |
| Average video bitrate | 1,335,322 bit/s |
| Audio | Stereo AAC-LC, 48,000 Hz, 317,374 bit/s measured with a 320 kb/s encode target |
| Average container bitrate | 1,661,576 bit/s |
| File size | 46,227,343 bytes (44.09 MiB) |
| Fast start | Verified. `moov` begins at byte 32 before `mdat` at byte 246,063. |
| SHA-256 | `e1c59d8556337baa7fa38629a9a329b8b32a70439b1b50a81395e28c675fbe22` |

## Audio verification

FFmpeg EBU R128 measurement of the full export gave **−14.0 LUFS integrated**, **2.6 LU loudness range**, **−0.4 dBTP** and **−0.4 dBFS sample peak**. Decoded 48 kHz float samples contained zero samples at or above full scale on either channel. The narration alone remained at −14.1 LUFS and −0.4 dBTP, matching the source at the precision reported by FFmpeg.

| Track | Output integrated | Source → output true peak | Minimum window correlation | L/R level delta |
| --- | ---: | ---: | ---: | ---: |
| Official intro | −12.5 LUFS | −0.3 → −0.4 dBTP | 0.99993 | −0.007 / −0.007 dB |
| Mother’s narration | −14.1 LUFS | −0.4 → −0.4 dBTP | 0.99841 | −0.013 / −0.015 dB |
| Official outro | −12.5 LUFS | −0.7 → −0.8 dBTP | 0.97699 | −0.010 / −0.010 dB |

AAC packet timestamps are contiguous. At 8 kHz analysis resolution (0.125 ms), waveform comparisons found zero measured lag in 20 intro windows, all 850 narration windows and 19 non-quiet outro windows. A quiet window at the end of the outro and the lead-in and tail of the narration match the corresponding source material. The first and final spoken words also passed dedicated waveform comparisons. The six-frame hold between narration and outro measured −96.7 dBFS RMS. No material clipping or audio discontinuity was detected. The original narration SHA-256 still matches [KWK-05F](KWK-05F.md).

## Picture and branding verification

FFmpeg scanned the complete delivery using a 0.10 pixel-black threshold and 98% frame-black threshold. It found only frames 0 and 1, inherited from the official intro. The final fade preserves the official outro. The first black source frame of the outro remains covered by S12 during the approved dissolve.

Compared 34 production frame samples covering all 29 nested beats and the five other primary scenes with the approved showcase at matched source positions. At the same comparison size, the maximum mean absolute RGB difference below the corner artwork was 2.676 on a 255-point scale. The official intro and outro also matched their source pictures at nine sampled offsets, with maximum differences of 4.026/255 and 2.299/255 respectively. Reviewed the final rendered title, Tamil captions, S05 viewer-left trunk curl, S08–S10 geometry and both branding handoffs. [Scene samples](../../../renders/kwk06a/production-scene-samples.png) · [Branding handoffs](../../../renders/kwk06a/production-branding-handoffs.png) · [Media checks](../../../renders/kwk06a/media-checks.log)

## Regenerate the production MP4

Run from the repository root in PowerShell with the lockfile installed through `npm ci` when dependencies need setting up. Use a fresh export destination when regenerating a copy for comparison. Remotion 4.0.548 uses its local browser and compositor. The temporary path below avoids the `!` in the Windows sandbox default path. Remotion requires loopback access to the local Chromium process.

```powershell
New-Item -ItemType Directory -Force .cache/kwk06a-temp,exports/001-pillayar-suzhi,renders/kwk06a | Out-Null
$env:TEMP = (Resolve-Path .cache/kwk06a-temp).Path
$env:TMP = $env:TEMP
$kwkExport = 'exports/001-pillayar-suzhi/PillayarSuzhi-Final-1080p.mp4'
if (Test-Path -LiteralPath $kwkExport) { throw 'Production target already exists' }
npm run render:pillayar -- $kwkExport --scale=1 --codec=h264 --crf=17 --pixel-format=yuv420p --image-format=jpeg --jpeg-quality=95 --x264-preset=medium --audio-codec=aac --audio-bitrate=320k --sample-rate=48000 --concurrency=2 --log=warn *> renders/kwk06a/render.log
if ($LASTEXITCODE) { throw "Remotion render failed with exit code $LASTEXITCODE" }
```

CRF controls picture quality and allows the bitrate to vary with the artwork. The reported checksum identifies this file. A render on a different browser or encoder build can produce different bytes.

## Verify the export and regenerate review evidence

These are read-only media measurements, except for the generated logs and PNGs. The local FFmpeg and FFprobe 9.1 binaries already used for KWK-05B supply the probes in this workspace.

```powershell
$kwkFfmpeg = (Get-ChildItem -Recurse -File .cache/kwk05b-tools -Filter ffmpeg.exe | Select-Object -First 1).FullName
$kwkFfprobe = Join-Path (Split-Path $kwkFfmpeg) ffprobe.exe
& $kwkFfprobe -v error -count_frames -show_streams -show_format -of json $kwkExport
& $kwkFfmpeg -hide_banner -nostats -xerror -i $kwkExport -an -vf 'blackdetect=d=0:pix_th=0.10:pic_th=0.98' -f null NUL
& $kwkFfmpeg -hide_banner -nostats -xerror -i $kwkExport -vn -af 'ebur128=peak=sample+true' -f null NUL
Get-FileHash -Algorithm SHA256 -LiteralPath $kwkExport
python .cache/kwk06a-verify.py $kwkExport *> renders/kwk06a/media-checks.log
if ($LASTEXITCODE) { throw "Production verification failed with exit code $LASTEXITCODE" }
```

The local evidence helper uses the installed Python, NumPy and Pillow from the earlier audits to measure packet continuity, compare the decoded signals and sample the approved picture. It writes two contact sheets and 1080p detail stills under `renders/kwk06a/`. Preserve the helper with those artifacts as described in [KWK-07](KWK-07-CleanupPlan.md).
