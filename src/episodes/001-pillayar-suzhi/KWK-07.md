# KWK-07 — Pillayar Suzhi cleanup and archival

**Status as of 3 December 2026.** The developer approved the 1080p production master and confirmed backups of the master, original Tamil script and narration. The cleanup pass is pending the location and SHA-256 verification of the master backup. During preflight, Remotion automatically removed 13 inventoried production Webpack cache files when run with `--bundle-cache=false`. Those regenerable cache files accounted for 274,166,544 logical bytes. The 7,489 remaining candidates were left in place.

## Inventory and storage

The [dry-run manifest](KWK-07-Inventory.csv) contains 7,502 proposed deletions. All 7,502 matched their recorded byte sizes and were ignored by Git. The path and timestamp checks found no listed files created or modified after the manifest, no linked Markdown targets on the deletion list, and no candidates requiring retention for an uncertain dependency. The manifest has byte sizes and paths. The modification check uses file timestamps as well as sizes because the manifest does not include per-file hashes. All 40 bundled public assets were byte-identical to their retained originals. The two tool ZIPs contained 82 files that matched the retained extracted copies byte for byte.

| Proposed disposable artifacts | Inventoried files | Remaining candidates | Remaining logical bytes |
| --- | ---: | ---: | ---: |
| Chromium rendering and review profiles | 3,731 | 3,731 | 133,036,113 |
| Node bytecode caches | 3,011 | 3,011 | 8,076,092 |
| Generated Webpack bundles and public copies | 540 | 540 | 131,913,884 |
| Webpack cache entries under `node_modules/.cache/webpack/` | 31 | 18 | 269,497,004 |
| Redundant tool installer ZIPs | 2 | 2 | 127,661,664 |
| Historical render logs and generated settings | 14 | 14 | 687,321 |
| Derived narration decodes, slices and analysis intermediates | 49 | 49 | 137,053,603 |
| Redundant review stills, contact sheets, script raster and smoke render | 124 | 124 | 31,477,034 |
| **Total** | **7,502** | **7,489** | **839,402,715** |

The initial workspace scan measured 4,270,810,261 logical file bytes. After preflight, the workspace measured about 4.001 GB, including newly generated browser verification files and the 377,293-byte regeneration clip. The repository source is about 24.8 MB excluding installed tools, Git metadata, generated exports, review media and caches. Installed npm dependencies including the local Remotion browser accounted for about 568.3 MB excluding Webpack caches. The extracted offline FFmpeg and Whisper tools and weights accounted for another 2,388,274,671 bytes. The approved master accounted for 46,227,343 bytes. No candidates were held because of uncertain dependencies. The remaining candidates await the backup checksum. Logical file size excludes directory overhead and disk allocation effects.

## Retained assets

The retention set covers the approved production MP4, original narration MP3 and script PDF, official branding clips and marks, approved JPG and PNG references and SVG artwork, shared engines and components, all episode compositions, themes, Tamil fonts and their notices, approved narration cue JSON, transcripts and storyboard, fixtures and tests, dependency lockfile, production tools and milestone documentation. The 89 inventoried review artifacts and helpers include representative catalog images, review clips, transcript provenance and production audit evidence. The [cleanup plan](KWK-07-CleanupPlan.md) documents the individual review regeneration workflows.

## Verification before cleanup

| Check | Result |
| --- | --- |
| Approved master | SHA-256 matched `e1c59d8556337baa7fa38629a9a329b8b32a70439b1b50a81395e28c675fbe22`. FFprobe reported 1920 × 1080 H.264 at 30 FPS, 6,677 video frames and AAC audio. FFmpeg decoded both streams without errors. |
| Backed-up master | Pending checksum verification at the backup location. |
| TypeScript and regression tests | `npm run typecheck` and all 17 `npm test` tests passed. |
| Composition registration | Remotion registered 36 compositions, including `PillayarSuzhiEpisode` at 1920 × 1080, 30 FPS and 6,677 frames, all 12 independent scene previews and all eight shared engine previews. |
| Scene and narration timing | Regression tests validated 12 primary scenes, 29 nested sequences, each listening approval, and the approved cue sheet against the original MP3 checksum. |
| Assets and references | 45 source dependencies and fixtures and 89 review artifacts and helpers were present. The local Markdown targets resolved. |
| Regeneration | The canonical composition rendered frames 2020–2031 from the retained source at 1920 × 1080 with AAC. The inspection frame showed the Tamil caption, S04 artwork and watermark. The full production file was verified by decode and checksum. |
| Git | `git diff --check` passed and `git status` showed unstaged changes and untracked production source and reports. |

## Regenerate the production MP4

Use the locked dependencies and the local Chromium browser. Run from the repository root in PowerShell. The [production report](KWK-06A.md#regenerate-the-production-mp4) records the encoding settings and delivery measurements. Set a fresh output path for comparisons, since the checksum identifies the exact approved file and encoded bytes can vary with the browser or encoder build.

```powershell
# Run npm ci and npm exec -- remotion browser ensure if setting up a fresh checkout.
New-Item -ItemType Directory -Force .cache/kwk07-temp,exports/001-pillayar-suzhi | Out-Null
$env:TEMP = (Resolve-Path -LiteralPath '.cache/kwk07-temp').Path
$env:TMP = $env:TEMP
$kwkOutput = 'exports/001-pillayar-suzhi/PillayarSuzhi-Regenerated-1080p.mp4'
if (Test-Path -LiteralPath $kwkOutput) { throw 'Choose a fresh output path.' }
npm run render:pillayar -- $kwkOutput --scale=1 --codec=h264 --crf=17 --pixel-format=yuv420p --image-format=jpeg --jpeg-quality=95 --x264-preset=medium --audio-codec=aac --audio-bitrate=320k --sample-rate=48000 --concurrency=2 --log=warn
if ($LASTEXITCODE) { throw "Remotion render failed with exit code $LASTEXITCODE" }
Get-FileHash -Algorithm SHA256 -LiteralPath $kwkOutput
```

## Manual Git closeout after verification

After verifying the backup and recording the completed cleanup, review the existing production and archival changes before staging. The approved master and local review evidence are Git-ignored and reside in the local archive.

```powershell
git status --short --branch
git diff --check
git add -- .gitignore README.md docs package.json package-lock.json remotion.config.ts tsconfig.json public scripts src tests
git diff --cached --check
git diff --cached --stat
git status --short
git commit -m "Complete Pillayar Suzhi production and archival"
```
