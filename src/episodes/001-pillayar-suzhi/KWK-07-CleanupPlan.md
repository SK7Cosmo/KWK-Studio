# KWK-07 — Archival and cleanup dry run

**Approval pending.** Review the [production MP4 and checksum](KWK-06A.md) with the developer. Before cleanup, back up the approved MP4, source tree including currently untracked source and cues, dependency lockfile, and selected review evidence. Verify the backup checksum against the delivery report. This pass proposes deletions only. The developer intentionally skipped KWK-05E. [Final QA](KWK-05F.md)

## Inventory and storage

[KWK-07-Inventory.csv](KWK-07-Inventory.csv) lists exact repository-relative paths and logical file sizes in bytes. Filter `proposed_action` to `Propose deletion after approval` for the deletion list. Each proposed row records the reason, the dependency check and a regeneration command or workflow where applicable. The two operational rollups cover `.git/` and installed `node_modules/` with its Webpack cache itemized separately. They include exact file counts and aggregate bytes. The inventory covers this workspace, including ignored and untracked files. Backups, directory overhead and SSD allocation are outside the byte totals.

Run `python .cache/kwk07-inventory.py` to refresh the manifest and calculate category totals after local render jobs finish. The command writes the CSV only.

| Class | Current bytes | Proposed retained bytes | Proposed reclaimable bytes |
| --- | ---: | ---: | ---: |
| A. Permanent source, configuration, documentation and Git history | 46,119,121 | 46,119,121 | 0 |
| B. Final production outputs | 46,227,343 | 46,227,343 | 0 |
| C. Retained review evidence and evidence helpers | 108,214,755 | 108,214,755 | 0 |
| D. Regenerable intermediates and installed local tooling | 4,070,109,674 | 2,956,540,415 | 1,113,569,259 |
| **Total** | **4,270,670,893** | **3,157,101,634** | **1,113,569,259** |

The dry run proposes 7,502 files for potential removal and about **1.11 GB** of reclaimable storage. After approved cleanup, the selected source, outputs, reference evidence and installed tooling would occupy about **3.16 GB** of the current **4.27 GB**.

- **A** covers the original narration, official clips and marks, reference JPGs and PNG, original script PDF, local Tamil fonts and licenses, SVG and programmatic artwork, shared engines, episode and theme configuration, approved JSON cues, editable transcripts, storyboard, fixtures, tests, scripts, documentation and package lockfile. Preserve currently untracked originals, approvals and source with the archive.
- **B** contains the final 1080p MP4. No final thumbnail or publication metadata was available. Add the thumbnail to the final output archive when approved. Store publication metadata with the episode source when it is created.
- **C** includes catalog stills, representative approved contact sheets, the legacy baseline sheets, review UI screenshots, transcript provenance and the linked KWK-05C.2/KWK-05D clips, plus the production audit evidence. Preserve the helpers listed in the manifest when backing up the evidence. The linked clips and the unbranded showcase also let a future audit compare the approved cut to a regeneration.
- **D** includes duplicate source decodes and local transcription slices, redundant stills and contact sheets, an earlier smoke render, browser profiles, compile caches, bundle copies and redundant installer archives. Keep installed npm dependencies, Remotion's local browser, and the extracted offline FFmpeg/Whisper binaries and model weights in place. Their size is included in retained workspace storage. They support repeatable production and evidence checks on this machine.

## Dependency and Git checks

The scan matched candidate paths against the Git index, working-tree source, tests, configuration, and documentation. It also checked basenames in render references and reviewed the historical helpers that read generated evidence. Directly linked KWK-05C.2 and KWK-05D media, transcript JSON references including the 17 passage results, documented listening clips, and audit inputs stay in the retained set. The legacy report's references to review folders remain valid with the representative artifacts. The original smoke video is a documented command output and can be recreated by `npm run render:test`. Active preview compositions, fixtures and engines load `src/` and `public/` assets. Their assets and all tracked files remain in the archive. Cached public copies are generated from the retained originals.

Git ignore rules cover generated `renders/` entries and `out/`, `.cache/`, dependency installs, coverage, logs, temporary files, incremental TypeScript state and environment files. `renders/.gitkeep` remains tracked. `/exports/` was added so delivery video, generated thumbnails and other export media stay local. Repository publication metadata belongs with the episode documentation. The existing generated folders contain no tracked files apart from the render placeholder.

Manual review commands to run before preparing any future commit:

```powershell
git status --short --branch
git diff --check
git ls-files --others --exclude-standard
git ls-files -- renders exports out .cache
git check-ignore -v -- exports/001-pillayar-suzhi/PillayarSuzhi-Final-1080p.mp4 renders/kwk06a/render.log .cache/kwk06a-temp out/preview.mp4
Get-FileHash -Algorithm SHA256 -LiteralPath exports/001-pillayar-suzhi/PillayarSuzhi-Final-1080p.mp4
```

Use the manifest exact paths when requesting cleanup approval. Before any subsequent cleanup, verify the listed paths still resolve under the workspace, recheck references and tracking status, close Studio and end local render jobs. Cleanup is gated on explicit approval and a verified backup.

## Regenerate retained review artifacts

Run from the repository root unless a command explicitly changes directory. Use the [production setup](KWK-06A.md#regenerate-the-production-mp4) for a writable temporary path and local browser access. The archived runs preserve their original bytes. The commands regenerate visually equivalent evidence from the source, with possible browser, ASR or encoder build differences.

### KWK-04 and KWK-04A

```powershell
New-Item -ItemType Directory -Force renders/kwk04,renders/kwk04a | Out-Null
npm run render -- PillayarSuzhi-S04 renders/kwk04/PillayarSuzhi-S04-royal-golden-1080p.mp4
npm exec -- remotion still src/index.ts PillayarSuzhi-S04 renders/kwk04/PillayarSuzhi-S04-royal-golden-midway-1080p.png --frame=199
npm exec -- remotion still src/index.ts PillayarSuzhi-S04 renders/kwk04/PillayarSuzhi-S04-royal-golden-complete-1080p.png --frame=350
npm exec -- remotion still src/index.ts PillayarSuzhi-S05 renders/kwk04/PillayarSuzhi-S05-left-trunk-1080p.png --frame=94
npm run render -- PillayarSuzhiStrokeApproval renders/kwk04/PillayarSuzhi-StrokeApproval-1080p.mp4
npm exec -- remotion still src/index.ts PillayarSuzhi-S01 renders/kwk04a/PillayarSuzhi-S01-filter-coffee-1080p.png --frame=90
npm exec -- remotion still src/index.ts PillayarSuzhi-S12 renders/kwk04a/PillayarSuzhi-S12-filter-coffee-1080p.png --frame=90
```

The S04 still commands use matched frames from the retained S04 video for the two historical stages. The source exact catalog commands are recorded for the trunk and coffee stills. [Visual asset catalog](../../../docs/VISUAL-ASSET-CATALOG.md)

### KWK-05B transcript provenance and reviewer

The approved cue export, edited transcript and original narration are permanent. Restore them from backup. To reconstruct the raw machine evidence, use the retained Windows x64 whisper.cpp 1.9.2 CPU tools, the multilingual `ggml-small.bin` and `ggml-medium.bin`, Silero `ggml-silero-v6.2.0.bin`, and FFmpeg 9.1. Keep the local `passage-boundaries.json` settings and the original provenance artifacts with their backup. Exact listening-excerpt commands are in the inventory. They generate review copies only.

```powershell
$kwkVoice = 'public/episodes/001-pillayar-suzhi/Pillayar Suzhi Voice.mp3'
$kwkTools = '.cache/kwk05b-tools'
$kwkReview = 'renders/kwk05b/review'
$kwkFfmpeg = (Get-ChildItem -Recurse -File $kwkTools -Filter ffmpeg.exe | Select-Object -First 1).FullName
$kwkWhisper = "$kwkTools/whisper/Release/whisper-cli.exe"
New-Item -ItemType Directory -Force $kwkReview | Out-Null
& $kwkWhisper -f $kwkVoice -m "$kwkTools/ggml-small.bin" -l ta -ng -t 6 -bs 2 -bo 2 -oj -osrt -otxt -of "$kwkReview/small-full"
& $kwkWhisper -f $kwkVoice -m "$kwkTools/ggml-medium.bin" -l ta -ng -t 6 -bs 2 -bo 2 -oj -otxt -of "$kwkReview/medium-full"
& "$kwkTools/whisper/Release/whisper-vad-speech-segments.exe" -f $kwkVoice -vm "$kwkTools/ggml-silero-v6.2.0.bin" -np > "$kwkReview/vad-detail.txt"
$kwkEdges = Get-Content "$kwkReview/passage-boundaries.json" -Raw | ConvertFrom-Json
$kwkParts = foreach ($kwkIndex in 0..16) {
  $kwkFrom = $kwkEdges[$kwkIndex]
  $kwkDuration = [math]::Round($kwkEdges[$kwkIndex + 1] - $kwkFrom, 3)
  $kwkPart = 'part{0:00}' -f ($kwkIndex + 1)
  $kwkWav = "$kwkReview/$kwkPart.wav"
  & $kwkFfmpeg -loglevel error -i $kwkVoice -ss $kwkFrom -t $kwkDuration -ac 1 -ar 16000 -c:a pcm_s16le $kwkWav
  if ($LASTEXITCODE) { throw "Passage extraction failed for $kwkPart" }
  [pscustomobject]@{ Audio = $kwkWav; Prefix = "$kwkReview/medium-$kwkPart" }
}
& {
  foreach ($kwkPassage in $kwkParts) {
    & $kwkWhisper -f $kwkPassage.Audio -m "$kwkTools/ggml-medium.bin" -l ta -ng -t 6 -bs 2 -bo 2 -oj -of $kwkPassage.Prefix
  }
} *> "$kwkReview/passage-medium.log"
node .cache/verify-narration-review.mjs
```

To regenerate the targeted ASR console logs after rebuilding any listed WAV whose input is absent, use the recorded thread and range settings.

```powershell
$kwkShortSlices = 's01-support','s04-s05','s05-s06','s06-s08','s08-s09','s09-s10','s10-recap','s10-s11','s11-s12','s12-close'
& {
  foreach ($kwkName in $kwkShortSlices) {
    & $kwkWhisper -f "$kwkReview/$kwkName.wav" -m "$kwkTools/ggml-small.bin" -l ta -ng -t 4 -bs 2 -bo 2 -oj -of "$kwkReview/small-$kwkName"
  }
} *> "$kwkReview/targeted-small.log"
& {
  foreach ($kwkName in 'effort-end-187.4','like-subscribe-194.85','next-farewell-203.5','om-middle-113.5') {
    & $kwkWhisper -f "$kwkReview/$kwkName.wav" -m "$kwkTools/ggml-medium.bin" -l ta -ng -t 5 -bs 2 -bo 2 -oj -of "$kwkReview/medium-$kwkName"
  }
} *> "$kwkReview/targeted-medium.log"
```

The reviewer helper launches local Chrome and its own `scripts/review-narration.mjs` server to take the saved desktop and mobile views. The VAD command reproduces the analysis with default detector settings. The original detector options for the detailed view were unavailable, so preserve the archived result verbatim along with the original ASR evidence. [Transcription provenance](KWK-05B.md)

### KWK-05C.1 legacy baseline

The baseline sheets sample the earlier silent visual cut from commit `75da015`. Use an extracted snapshot in `.cache/` for those frames. The active `PillayarSuzhiEpisode` uses a different timeline.

```powershell
$kwkBaseline = (New-Item -ItemType Directory -Force .cache/kwk05c1-baseline-snapshot).FullName
git archive --format=zip --output=.cache/kwk05c1-baseline-snapshot.zip 75da015
Expand-Archive -LiteralPath .cache/kwk05c1-baseline-snapshot.zip -DestinationPath $kwkBaseline
$kwkStills = (New-Item -ItemType Directory -Force renders/kwk05c1/baseline).FullName
Push-Location $kwkBaseline
try {
  npm ci
  $kwkFrames = 162,443,801,834,910,1029,1054,1165,1312,1342,1489,1684,1715,1834,2000,2027,2190,2405,2433,2474,2540,2568,2676,2829,2853,2952,3088,3112,3359,3670,3701,3833,4012,4043,4270,4561
  foreach ($kwkFrame in $kwkFrames) {
    $kwkPath = Join-Path $kwkStills ('element-{0:0000}.png' -f $kwkFrame)
    npm exec -- remotion still src/index.ts PillayarSuzhiEpisode $kwkPath --frame=$kwkFrame --scale=0.3
    if ($LASTEXITCODE) { throw "Baseline still failed at frame $kwkFrame" }
  }
} finally { Pop-Location }

@'
from pathlib import Path
from PIL import Image, ImageDraw

root = Path('renders/kwk05c1')
frames = sorted((root / 'baseline').glob('element-*.png'))
for sheet, start in [('baseline-s01-s06.png', 0), ('baseline-s07-s12.png', 18)]:
    board = Image.new('RGB', (1200, 1470), '#241a1a')
    draw = ImageDraw.Draw(board)
    for i, frame in enumerate(frames[start:start+18]):
        x, y = (i % 3) * 400, (i // 3) * 245
        scene = (i + start) // 3 + 1
        tag = ['entry', 'middle', 'late'][i % 3]
        draw.text((x + 7, y + 5), f'S{scene:02d} {tag} frame {frame.stem[-4:]}', fill='#f8f5ee')
        with Image.open(frame) as image:
            board.paste(image.resize((396, 223)), (x + 2, y + 21))
    board.save(root / sheet)
'@ | python -
```

### KWK-05C.2 and KWK-05D narrated reviews

The KWK-05C.2 expansion showcase ships with branding videos disabled. The two branding-only review excerpts below use the measured original frame windows with both official videos enabled. The alternate-mode KWK-05D validation clips come from the original script's explicit frame ranges. Review outputs can be reconstructed from the current source with the production timing and the original visual configuration.

```powershell
New-Item -ItemType Directory -Force renders/kwk05c2,renders/kwk05d/validation,.cache/kwk05d-temp | Out-Null
foreach ($kwkId in 'S01','S05','S06','S08','S09','S10','S12') {
  npm run render -- "PillayarSuzhiExpanded-$kwkId" "renders/kwk05c2/PillayarSuzhiExpanded-$kwkId-540p.mp4" --scale=0.5
}
npm run render -- PillayarSuzhiExpansionShowcase renders/kwk05c2/PillayarSuzhiExpansionShowcase-540p.mp4 --scale=0.5
'{"includeIntro":true,"includeOutro":true}' | Set-Content -Encoding utf8 .cache/kwk05c2-branded.json
npm run render -- PillayarSuzhiExpansionShowcase renders/kwk05c2/BrandedOpening-540p.mp4 --scale=0.5 --frames=138-185 --props=.cache/kwk05c2-branded.json
npm run render -- PillayarSuzhiExpansionShowcase renders/kwk05c2/BrandedFarewell-540p.mp4 --scale=0.5 --frames=6470-6575 --props=.cache/kwk05c2-branded.json
python .cache/check-expansion.py showcase
npm run render:pillayar -- renders/kwk05d/PillayarSuzhiEpisode-Branded-540p.mp4 --scale=0.5
npm exec -- remotion bundle src/index.ts --out-dir=.cache/kwk05d-bundle
& .cache/kwk05d-preview-checks.ps1
python .cache/kwk05d-media-checks.py *> renders/kwk05d/validation/media-checks.log
npm run render -- AnimationTimingPreview renders/kwk05f/timing-test.mp4 --scale=0.25 --frames=0-59 --log=warn
```

For KWK-06A metrics, scene and branding sheets and 1080p detail frames, use the [production verification commands](KWK-06A.md#verify-the-export-and-regenerate-review-evidence).
