# KWK-08A — Post-production cleanup and storage audit

**7 December 2026 · Proposal awaiting approval**

This shared storage audit covers the existing KWK-Studio checkout at `c5171f9` on `codex/kwk-ep/002-generations`. The checkout already contained modified tracked files and new Episode 02 production source, tests, reports and artwork. This audit is the only file added. The second worktree listed by Git lives outside the repository directory. The audit includes this checkout's `.git/worktrees/` metadata and excludes the external checkout, backups and system or other-project caches.

## Before-cleanup storage

The recursive scan included hidden, ignored and untracked files, plus `.git/`. It found 32,882 files, including 195 indexed files, 80 visible untracked files, 31,974 ignored files and 633 Git metadata files. The scan reported zero inaccessible entries and zero reparse points. Sizes sum logical file lengths before this report was added. NTFS allocation, compression, possible shared blocks, directory overhead and any caches regenerated later affect actual free space.

| Top-level path | Logical bytes | Files |
| --- | ---: | ---: |
| `.cache/` | 6,042,448,583 | 16,269 |
| `node_modules/` | 1,186,746,723 | 15,174 |
| `renders/` | 950,044,739 | 527 |
| `exports/` | 297,017,000 | 3 |
| `public/` | 189,656,328 | 111 |
| `.git/` | 155,640,651 | 633 |
| `artwork-inbox/` | 108,911,650 | 2 |
| `src/` | 4,222,879 | 129 |
| `docs/` | 126,362 | 11 |
| `tests/` | 37,539 | 7 |
| `scripts/` | 7,323 | 3 |
| `templates/` | 4,215 | 6 |
| Root files | 154,967 | 7 |
| **Entire checkout** | **8,935,018,959** | **32,882** |

8.94 GB (8.32 GiB) in total. Largest nested directories, with overlaps in this diagnostic view:

| Directory | Bytes | Files |
| --- | ---: | ---: |
| `.cache/kwk05b-tools/` | 2,520,590,473 | 585 |
| `.cache/kwk02e2/` | 1,180,745,959 | 2,269 |
| `.cache/kwk02e3/` | 1,178,390,648 | 1,977 |
| `.cache/kwk02e3/temp/` | 1,178,387,268 | 1,976 |
| `renders/002-generations/` | 672,983,469 | 270 |
| `node_modules/.cache/webpack/` | 618,474,823 | 47 |
| `node_modules/.cache/` | 618,474,823 | 47 |
| `.cache/kwk02f1/` | 466,727,230 | 12 |
| `.cache/kwk-remotion-temp/` | 366,758,102 | 1,676 |
| `node_modules/.cache/webpack/remotion-production-4.0.548/a40182708fa685ca7b187f6dbf36921c/` | 347,419,420 | 29 |
| `node_modules/.cache/webpack/remotion-production-4.0.548/` | 347,419,420 | 29 |
| `.cache/kwk05b-tools/ffmpeg/ffmpeg-9.1-essentials_build/` | 345,175,907 | 45 |

| Largest individual files | Bytes | Git |
| ---: | ---: | --- |
| `.cache/kwk05b-tools/ggml-medium.bin` | 1,533,763,059 | Ignored |
| `.cache/kwk05b-tools/ggml-small.bin` | 487,601,967 | Ignored |
| `node_modules/.remotion/chrome-headless-shell/158.0.8127.2-remotion-v3/win64/chrome-headless-shell-win64/chrome-headless-shell.exe` | 260,766,720 | Ignored |
| `exports/002-generations/KWK-EP02-Generations-Final-Branded-Shortened-1080p.mp4` | 250,789,536 | Ignored |
| `node_modules/.cache/webpack/remotion-production-4.0.548/a40182708fa685ca7b187f6dbf36921c/0.pack` | 248,578,504 | Ignored |
| `renders/002-generations/KWK-EP02-Generations-Final-1080p.mp4` | 245,870,637 | Ignored |
| `.cache/kwk02f1/episode.mp4` | 229,093,086 | Ignored |
| `.cache/kwk02f1/prefix.mp4` | 227,173,300 | Ignored |
| `node_modules/.cache/webpack/remotion-development-4.0.548/ced6bf8c44b3e6e6c597cb77c8245320/7.pack` | 140,058,950 | Ignored |
| `.cache/kwk05b-tools/ffmpeg-release-essentials.zip` | 119,467,219 | Ignored |
| `.cache/kwk05b-tools/ffmpeg/ffmpeg-9.1-essentials_build/bin/ffplay.exe` | 112,080,896 | Ignored |
| `.cache/kwk05b-tools/ffmpeg/ffmpeg-9.1-essentials_build/bin/ffmpeg.exe` | 110,590,976 | Ignored |
| `.cache/kwk05b-tools/ffmpeg/ffmpeg-9.1-essentials_build/bin/ffprobe.exe` | 110,374,912 | Ignored |
| `artwork-inbox/KWK-EP02-Analog-Era-Master-Pack.zip` | 84,605,723 | Ignored |
| `renders/kwk05b/review/decoded.wav` | 81,538,652 | Ignored |
| `renders/002-generations/audiogen/narration-decoded.wav` | 81,149,262 | Ignored |

No root `out/`, `dist/`, `build/`, `coverage/`, `.remotion/`, `.webpack/`, `tmp/` or `.tmp/` tree was present. The obsolete build outputs found here are the specific Webpack bundles and per-run Remotion workspaces below. The headless Chromium installation is separate from disposable profiles. Git reported two temporary object files during inspection. All of `.git/`, including those files, is protected under this plan.

## Estimated savings

| Approval category | Recoverable bytes | Decimal GB |
| --- | ---: | --- |
| SAFE TO DELETE · General build, cache and media cleanup | 4,227,008,055 | 4.23 GB |
| SAFE TO DELETE · Local Whisper and derived transcription audio | 2,313,576,163 | 2.31 GB |
| **Total proposed after approval** | **6,540,584,218** | **6.54 GB** |
| REVIEW REQUIRED · Additional potential, excluded from proposal | 188,302,397 | 0.19 GB |
| Estimated remaining logical storage after proposed removals | 2,394,434,741 | 2.39 GB |

The proposed total covers 16,231 files at 119 exact paths and represents 73.2% of the measured checkout. Use the exact rows in the safe inventory after approval. A directory row covers only that named subtree as scanned. Each row's byte count is its estimated recovery. Git status was checked from the index and ignore rules, including for each descendant of a proposed directory.

## SAFE TO DELETE — exact proposed inventory

### Build outputs and caches

#### Remotion build and bundler cache

| Exact repository-relative path | Bytes | Files | Git | Reason | Reproducible | Dependency or archival risk |
| --- | ---: | ---: | --- | --- | --- | --- |
| `node_modules/.cache/webpack/remotion-development-4.0.548/` | 271,055,403 | 18 | Ignored | Generated Webpack output or cached chunks | Yes, Remotion rebundles from retained source | Cold first run. Rebuild named KWK-05D bundles before historical checks. |
| `node_modules/.cache/webpack/remotion-production-4.0.548/` | 347,419,420 | 29 | Ignored | Generated Webpack output or cached chunks | Yes, Remotion rebundles from retained source | Cold first run. Rebuild named KWK-05D bundles before historical checks. |
| `.cache/kwk05d-bundle/` | 65,956,618 | 270 | Ignored | Generated Webpack output or cached chunks | Yes, Remotion rebundles from retained source | Cold first run. Rebuild named KWK-05D bundles before historical checks. |
| `.cache/kwk05d-fixed-bundle/` | 65,957,266 | 270 | Ignored | Generated Webpack output or cached chunks | Yes, Remotion rebundles from retained source | Cold first run. Rebuild named KWK-05D bundles before historical checks. |
| `.cache/kwk02e2/remotion-webpack-bundle-GQPtOt/` | 235,037,908 | 361 | Ignored | Generated Webpack output or cached chunks | Yes, Remotion rebundles from retained source | Cold first run. Rebuild named KWK-05D bundles before historical checks. |
| `.cache/kwk02e2/remotion-webpack-bundle-5YWh9w/` | 235,037,763 | 361 | Ignored | Generated Webpack output or cached chunks | Yes, Remotion rebundles from retained source | Cold first run. Rebuild named KWK-05D bundles before historical checks. |
| `.cache/kwk02e2/remotion-webpack-bundle-zUBKFQ/` | 235,037,266 | 361 | Ignored | Generated Webpack output or cached chunks | Yes, Remotion rebundles from retained source | Cold first run. Rebuild named KWK-05D bundles before historical checks. |
| `.cache/kwk02e2/remotion-webpack-bundle-JzsUA5/` | 235,037,031 | 361 | Ignored | Generated Webpack output or cached chunks | Yes, Remotion rebundles from retained source | Cold first run. Rebuild named KWK-05D bundles before historical checks. |
| `.cache/kwk02e2/remotion-webpack-bundle-YvgN1v/` | 235,033,373 | 361 | Ignored | Generated Webpack output or cached chunks | Yes, Remotion rebundles from retained source | Cold first run. Rebuild named KWK-05D bundles before historical checks. |

#### Remotion scratch trees

| Exact repository-relative path | Bytes | Files | Git | Reason | Reproducible | Dependency or archival risk |
| --- | ---: | ---: | --- | --- | --- | --- |
| `.cache/kwk-remotion-temp/` | 366,758,102 | 1,676 | Ignored | Generated per-run bundles, Chromium profiles and Node cache | Yes, generated during local runs | Close related processes. Recreate the empty temp root before a command that uses `Resolve-Path`. |
| `.cache/kwk02f1-closing-temp/` | 2,860,248 | 445 | Ignored | Generated per-run bundles, Chromium profiles and Node cache | Yes, generated during local runs | Close related processes. Recreate the empty temp root before a command that uses `Resolve-Path`. |
| `.cache/kwk02f1-opening-temp/` | 2,868,424 | 445 | Ignored | Generated per-run bundles, Chromium profiles and Node cache | Yes, generated during local runs | Close related processes. Recreate the empty temp root before a command that uses `Resolve-Path`. |
| `.cache/kwk02f1-remotion-temp/` | 2,872,540 | 445 | Ignored | Generated per-run bundles, Chromium profiles and Node cache | Yes, generated during local runs | Close related processes. Recreate the empty temp root before a command that uses `Resolve-Path`. |
| `.cache/kwk02f1-short-temp/` | 3,963,223 | 204 | Ignored | Generated per-run bundles, Chromium profiles and Node cache | Yes, generated during local runs | Close related processes. Recreate the empty temp root before a command that uses `Resolve-Path`. |
| `.cache/kwk02f1-studio-temp/` | 5,789,464 | 259 | Ignored | Generated per-run bundles, Chromium profiles and Node cache | Yes, generated during local runs | Close related processes. Recreate the empty temp root before a command that uses `Resolve-Path`. |
| `.cache/kwk05b1-remotion-temp/` | 4,747,315 | 502 | Ignored | Generated per-run bundles, Chromium profiles and Node cache | Yes, generated during local runs | Close related processes. Recreate the empty temp root before a command that uses `Resolve-Path`. |
| `.cache/kwk05c1-remotion-temp/` | 4,714,941 | 502 | Ignored | Generated per-run bundles, Chromium profiles and Node cache | Yes, generated during local runs | Close related processes. Recreate the empty temp root before a command that uses `Resolve-Path`. |
| `.cache/kwk05d-temp/` | 33,022,843 | 1,522 | Ignored | Generated per-run bundles, Chromium profiles and Node cache | Yes, generated during local runs | Close related processes. Recreate the empty temp root before a command that uses `Resolve-Path`. |
| `.cache/kwk05f-smoke-temp/` | 4,674,086 | 492 | Ignored | Generated per-run bundles, Chromium profiles and Node cache | Yes, generated during local runs | Close related processes. Recreate the empty temp root before a command that uses `Resolve-Path`. |
| `.cache/kwk05f-temp/` | 4,685,369 | 501 | Ignored | Generated per-run bundles, Chromium profiles and Node cache | Yes, generated during local runs | Close related processes. Recreate the empty temp root before a command that uses `Resolve-Path`. |
| `.cache/kwk06a-temp/` | 6,011,873 | 252 | Ignored | Generated per-run bundles, Chromium profiles and Node cache | Yes, generated during local runs | Close related processes. Recreate the empty temp root before a command that uses `Resolve-Path`. |
| `.cache/kwk07-handoff-temp/` | 2,827,708 | 445 | Ignored | Generated per-run bundles, Chromium profiles and Node cache | Yes, generated during local runs | Close related processes. Recreate the empty temp root before a command that uses `Resolve-Path`. |
| `.cache/kwk02e3/temp/` | 1,178,387,268 | 1,976 | Ignored | Generated per-run bundles, Chromium profiles and Node cache | Yes, generated during local runs | Close related processes. Recreate the empty temp root before a command that uses `Resolve-Path`. |
| `.cache/kwk05b-tools/remotion-temp/` | 4,654,138 | 498 | Ignored | Generated per-run bundles, Chromium profiles and Node cache | Yes, generated during local runs | Close related processes. Recreate the empty temp root before a command that uses `Resolve-Path`. |

#### Disposable Chromium profiles

| Exact repository-relative path | Bytes | Files | Git | Reason | Reproducible | Dependency or archival risk |
| --- | ---: | ---: | --- | --- | --- | --- |
| `.cache/puppeteer_dev_chrome_profile-2Ee9Wj/` | 1,932,919 | 55 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/puppeteer_dev_chrome_profile-2oYYXF/` | 1,867,024 | 57 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/puppeteer_dev_chrome_profile-5qTxQf/` | 1,866,956 | 57 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/puppeteer_dev_chrome_profile-6Hthet/` | 1,883,352 | 57 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/puppeteer_dev_chrome_profile-Bi64fO/` | 1,813,160 | 54 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/puppeteer_dev_chrome_profile-DjEJos/` | 1,866,948 | 57 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/puppeteer_dev_chrome_profile-EFi7Fd/` | 1,830,780 | 57 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/puppeteer_dev_chrome_profile-EmWToJ/` | 1,841,851 | 57 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/puppeteer_dev_chrome_profile-EnXSMT/` | 1,764,374 | 47 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/puppeteer_dev_chrome_profile-O7vUKF/` | 1,867,312 | 55 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/puppeteer_dev_chrome_profile-Qt7ZS3/` | 1,867,096 | 57 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/puppeteer_dev_chrome_profile-W77y2z/` | 1,866,948 | 55 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/puppeteer_dev_chrome_profile-ayMD4h/` | 1,899,772 | 57 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/puppeteer_dev_chrome_profile-bagUTf/` | 1,813,407 | 54 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/puppeteer_dev_chrome_profile-gDjotp/` | 1,813,164 | 56 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/puppeteer_dev_chrome_profile-gM7t0M/` | 1,809,960 | 56 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/puppeteer_dev_chrome_profile-liK71e/` | 1,875,140 | 57 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/puppeteer_dev_chrome_profile-uZSqAu/` | 1,866,972 | 57 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/puppeteer_dev_chrome_profile-vL2ZR6/` | 1,867,004 | 57 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/puppeteer_dev_chrome_profile-wudYAd/` | 1,866,928 | 55 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/puppeteer_dev_chrome_profile-x3odn7/` | 1,867,016 | 57 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/puppeteer_dev_chrome_profile-zUTWGT/` | 1,813,172 | 56 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/review-chrome-BiTnz5/` | 13,569,163 | 320 | Ignored | Synthetic reviewer test profile and fixtures | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/review-chrome-CaBb0Z/` | 13,392,382 | 314 | Ignored | Synthetic reviewer test profile and fixtures | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/review-chrome-lx8KEP/` | 13,460,020 | 316 | Ignored | Synthetic reviewer test profile and fixtures | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/kwk02e2/puppeteer_dev_chrome_profile-9aLEDD/` | 1,756,130 | 46 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/kwk02f-temp/puppeteer_dev_chrome_profile-gqHukf/` | 1,752,052 | 45 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/kwk02f-temp/puppeteer_dev_chrome_profile-vnW8FQ/` | 1,777,288 | 57 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |
| `.cache/kwk02f-temp/puppeteer_dev_chrome_profile-xLJ0nh/` | 2,130,841 | 57 | Ignored | Renderer or Studio ephemeral profile | Yes, a fresh profile is created | Close related processes. Confirm the profile has no outstanding listening-review draft. |

#### Runtime bytecode caches

| Exact repository-relative path | Bytes | Files | Git | Reason | Reproducible | Dependency or archival risk |
| --- | ---: | ---: | --- | --- | --- | --- |
| `.cache/node-compile-cache/` | 1,070,992 | 398 | Ignored | Generated Node or Python bytecode | Yes, recreated on demand | Cold start only. Retain adjacent scripts. |
| `.cache/__pycache__/` | 3,059 | 1 | Ignored | Generated Node or Python bytecode | Yes, recreated on demand | Cold start only. Retain adjacent scripts. |
| `.cache/kwk02e2/__pycache__/` | 11,408 | 1 | Ignored | Generated Node or Python bytecode | Yes, recreated on demand | Cold start only. Retain adjacent scripts. |
| `.cache/kwk02e2/node-compile-cache/` | 1,071,000 | 398 | Ignored | Generated Node or Python bytecode | Yes, recreated on demand | Cold start only. Retain adjacent scripts. |
| `.cache/kwk02f-temp/node-compile-cache/` | 1,071,000 | 398 | Ignored | Generated Node or Python bytecode | Yes, recreated on demand | Cold start only. Retain adjacent scripts. |

### Redundant generated media and installer

#### Redundant FFmpeg installer archive

| Exact repository-relative path | Bytes | Files | Git | Reason | Reproducible | Dependency or archival risk |
| --- | ---: | ---: | --- | --- | --- | --- |
| `.cache/kwk05b-tools/ffmpeg-release-essentials.zip` | 119,467,219 | 1 | Ignored | All 45 ZIP files hash-match the extracted install | Payload recoverable from the retained installation. Exact ZIP requires the original distribution. | Retain the extracted version and its license files for production media QA. |

#### FFmpeg stream-copy intermediates

| Exact repository-relative path | Bytes | Files | Git | Reason | Reproducible | Dependency or archival risk |
| --- | ---: | ---: | --- | --- | --- | --- |
| `.cache/kwk02f1/episode.mp4` | 229,093,086 | 1 | Ignored | Full-tail video-only remux | Yes, stream copy from the protected unbranded master | Recreate before rerunning assembly or `-ReuseSegments`. Retain the assembly scripts and segment inputs. |
| `.cache/kwk02f1/prefix.mp4` | 227,173,300 | 1 | Ignored | Video-only prefix cut at the packet boundary | Yes, stream copy from the protected unbranded master | Recreate before rerunning assembly or `-ReuseSegments`. the retained scripts and segment inputs matter. |

#### Redundant preview media

| Exact repository-relative path | Bytes | Files | Git | Reason | Reproducible | Dependency or archival risk |
| --- | ---: | ---: | --- | --- | --- | --- |
| `renders/timing-test.mp4` | 25,670 | 1 | Ignored | Matches both retained timing smoke renders | Yes, copy the retained byte-identical file | Keep the counterpart in place. `npm run render:test` also produces the root smoke clip. |
| `renders/002-generations/diag/dbg2.png` | 951,416 | 1 | Ignored | Matches retained `renders/002-generations/diag/dbg.png` | Yes, copy the retained byte-identical file | Keep the counterpart in place. `npm run render:test` also produces the root smoke clip. |
| `renders/002-generations/diag/dbg3.png` | 4,061,184 | 1 | Ignored | Matches retained `renders/002-generations/stills/S01-f0060.png` | Yes, copy the retained byte-identical file | Keep the counterpart in place. `npm run render:test` also produces the root smoke clip. |

### Local Whisper decommissioning

| Component | Recoverable bytes |
| --- | ---: |
| Whisper medium and small model weights | 2,021,365,026 |
| Silero VAD model used by offline transcription | 885,098 |
| Extracted whisper.cpp release and matching installer ZIP | 29,043,085 |
| Derived audio decodes and excerpts for both episodes | 262,282,954 |
| **Whisper and transcription subtotal** | **2,313,576,163 (2.15 GiB)** |

#### Whisper weights, binaries and installer

| Exact repository-relative path | Bytes | Files | Git | Reason | Reproducible | Dependency or archival risk |
| --- | ---: | ---: | --- | --- | --- | --- |
| `.cache/kwk05b-tools/ggml-medium.bin` | 1,533,763,059 | 1 | Ignored | Downloaded multilingual Whisper weights | Yes, reacquire pinned model on explicit request | Offline fallback requires an explicit install or restore. Raw transcript outputs are retained. |
| `.cache/kwk05b-tools/ggml-small.bin` | 487,601,967 | 1 | Ignored | Downloaded multilingual Whisper weights | Yes, reacquire pinned model on explicit request | Offline fallback requires an explicit install or restore. Raw transcript outputs are retained. |
| `.cache/kwk05b-tools/ggml-silero-v6.2.0.bin` | 885,098 | 1 | Ignored | VAD weights used by historical offline ASR | Yes, reacquire pinned model on explicit request | Offline fallback requires an explicit install or restore. Raw transcript outputs are retained. |
| `.cache/kwk05b-tools/whisper/` | 20,848,640 | 37 | Ignored | Extracted whisper.cpp 1.9.2 Windows x64 release | Yes, reacquire the pinned release or rebuild as needed | Offline fallback requires an explicit install or restore. Raw transcript outputs are retained. |
| `.cache/kwk05b-tools/v1.9.2-whisper-bin-x64.zip` | 8,194,445 | 1 | Ignored | Official Windows x64 Whisper distribution ZIP | Yes, reacquire the pinned release or rebuild as needed | Offline fallback requires an explicit install or restore. Raw transcript outputs are retained. |

#### Derived transcription WAVs

| Exact repository-relative path | Bytes | Files | Git | Reason | Reproducible | Dependency or archival risk |
| --- | ---: | ---: | --- | --- | --- | --- |
| `renders/002-generations/audiogen/narration-decoded.wav` | 81,149,262 | 1 | Ignored | Stereo PCM decode of Episode 02 narration | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/decoded.wav` | 81,538,652 | 1 | Ignored | Full Episode 01 PCM decode | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/effort-end-187.4.wav` | 243,278 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/like-subscribe-194.85.wav` | 288,078 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/next-farewell-203.5.wav` | 282,958 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/om-middle-113.5.wav` | 224,078 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/opening.wav` | 384,078 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/part01.wav` | 320,078 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/part02.wav` | 444,878 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/part03.wav` | 244,878 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/part04.wav` | 320,078 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/part05.wav` | 343,438 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/part06.wav` | 390,478 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/part07.wav` | 454,478 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/part08.wav` | 510,798 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/part09.wav` | 314,318 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/part10.wav` | 501,198 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/part11.wav` | 519,758 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/part12.wav` | 416,718 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/part13.wav` | 369,038 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/part14.wav` | 610,638 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/part15.wav` | 381,198 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/part16.wav` | 375,438 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/part17.wav` | 278,798 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/s01-right-14.8.wav` | 294,478 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/s01-s03.wav` | 608,078 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/s01-support.wav` | 2,304,078 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/s04-s05.wav` | 2,496,078 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/s05-s06.wav` | 2,688,078 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/s06-s08.wav` | 3,264,078 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/s08-s09.wav` | 2,304,078 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/s09-s10.wav` | 2,496,078 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/s10-recap.wav` | 2,496,078 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/s10-s11.wav` | 2,688,078 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/s11-s12.wav` | 2,304,078 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/s12-close.wav` | 4,673,358 | 1 | Ignored | Episode 01 source-derived listening and ASR excerpt | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `renders/kwk05b/review/source-pcm.wav` | 40,769,358 | 1 | Ignored | Full Episode 01 PCM decode | Yes, decode or trim the retained MP3 | Keep matching raw ASR results, logs and timing metadata. |
| `.cache/kwk02e1r1/alpha.wav` | 528,078 | 1 | Ignored | Episode 02 source-derived ASR/VAD excerpt | Audio reproducible from original MP3. Use retained audit for excerpt context | Keep matching raw ASR results, logs and timing metadata. |
| `.cache/kwk02e1r1/devices.wav` | 384,078 | 1 | Ignored | Episode 02 source-derived ASR/VAD excerpt | Audio reproducible from original MP3. use retained audit for excerpt context | Keep matching raw ASR results, logs and timing metadata. |
| `.cache/kwk02e1r1/jobs.wav` | 224,078 | 1 | Ignored | Episode 02 source-derived ASR/VAD excerpt | Audio reproducible from original MP3. use retained audit for excerpt context | Keep matching raw ASR results, logs and timing metadata. |
| `.cache/kwk02e1r1/master-analysis.wav` | 13,284,942 | 1 | Ignored | 16 kHz mono analysis decode of Episode 02 | Audio reproducible from original MP3. use retained audit for excerpt context | Keep matching raw ASR results, logs and timing metadata. |
| `.cache/kwk02e1r1/s02.wav` | 1,030,478 | 1 | Ignored | Episode 02 source-derived ASR/VAD excerpt | Audio reproducible from original MP3. use retained audit for excerpt context | Keep matching raw ASR results, logs and timing metadata. |
| `.cache/kwk02e1r1/s03.wav` | 1,315,534 | 1 | Ignored | Episode 02 source-derived ASR/VAD excerpt | Audio reproducible from original MP3. use retained audit for excerpt context | Keep matching raw ASR results, logs and timing metadata. |
| `.cache/kwk02e1r1/s04.wav` | 1,610,958 | 1 | Ignored | Episode 02 source-derived ASR/VAD excerpt | Audio reproducible from original MP3. use retained audit for excerpt context | Keep matching raw ASR results, logs and timing metadata. |
| `.cache/kwk02e1r1/s04devices.wav` | 448,078 | 1 | Ignored | Episode 02 source-derived ASR/VAD excerpt | Audio reproducible from original MP3. use retained audit for excerpt context | Keep matching raw ASR results, logs and timing metadata. |
| `.cache/kwk02e1r1/s04work.wav` | 614,094 | 1 | Ignored | Episode 02 source-derived ASR/VAD excerpt | Audio reproducible from original MP3. use retained audit for excerpt context | Keep matching raw ASR results, logs and timing metadata. |
| `.cache/kwk02e1r1/s05.wav` | 608,974 | 1 | Ignored | Episode 02 source-derived ASR/VAD excerpt | Audio reproducible from original MP3. use retained audit for excerpt context | Keep matching raw ASR results, logs and timing metadata. |
| `.cache/kwk02e1r1/s06.wav` | 608,078 | 1 | Ignored | Episode 02 source-derived ASR/VAD excerpt | Audio reproducible from original MP3. use retained audit for excerpt context | Keep matching raw ASR results, logs and timing metadata. |
| `.cache/kwk02e1r1/s07.wav` | 816,078 | 1 | Ignored | Episode 02 source-derived ASR/VAD excerpt | Audio reproducible from original MP3. use retained audit for excerpt context | Keep matching raw ASR results, logs and timing metadata. |
| `.cache/kwk02e1r1/tail.wav` | 516,942 | 1 | Ignored | Episode 02 source-derived ASR/VAD excerpt | Audio reproducible from original MP3. use retained audit for excerpt context | Keep matching raw ASR results, logs and timing metadata. |

The whisper.cpp ZIP's 37 files hash-match the extracted `Release/`. The extracted tree is the project-local prebuilt distribution. No separate project-local whisper.cpp build tree or installed WebGPU model package was found. The analysis trees `renders/kwk05b/review/`, `renders/002-generations/audiogen/` and `.cache/kwk02e1r1/` are mixed-use. Only their named WAV entries appear above. The raw Groq JSON in the ignored audio-generation tree differs in bytes from the tracked raw JSON. Preserve both, the local ASR JSON/TXT/SRT results, VAD transcript outputs and settings, and timing evidence. The two identical VAD log files remain as records of their respective runs. Temporary audio from branded delivery QA has a separate purpose and stays with its evidence.

## REVIEW REQUIRED — potential recovery held out

These files could be useful for historical playback, archived mastering or exact parity checks. Their sizes are excluded from the proposed savings.

| Exact repository-relative path | Bytes | Files | Git | Reason | Reproducible | Dependency or archival risk |
| --- | ---: | ---: | --- | --- | --- | --- |
| `renders/002-generations/Generations-S01-preview.mp4` | 70,535,170 | 1 | Ignored | Superseded scene review render | Current scene preview can be rerendered. Historical exact output is uncertain. | Historical S01–S04 playback evidence. the ignored verification helper uses these names. |
| `renders/002-generations/Generations-S02-preview.mp4` | 25,817,642 | 1 | Ignored | Superseded scene review render | Current scene preview can be rerendered. Historical exact output is uncertain. | Historical S01–S04 playback evidence. the ignored verification helper uses these names. |
| `renders/002-generations/Generations-S03-preview.mp4` | 10,267,554 | 1 | Ignored | Superseded scene review render | Current scene preview can be rerendered. Historical exact output is uncertain. | Historical S01–S04 playback evidence. the ignored verification helper uses these names. |
| `renders/002-generations/Generations-S04-preview.mp4` | 9,745,203 | 1 | Ignored | Superseded scene review render | Current scene preview can be rerendered. Historical exact output is uncertain. | Historical S01–S04 playback evidence. the ignored verification helper uses these names. |
| `renders/002-generations/diag/video/` | 56,366,123 | 17 | Ignored | Exploratory rendered stills | Comparable frames can be generated from scene source. | Confirm whether they document an approval or a specific earlier picture baseline. |
| `.cache/kwk02f1/intro.mp4` | 4,183,897 | 1 | Ignored | Branding assembly or diagnostic intermediate | Possible with the retained source, tools and historical recipe. Exact parity unverified. | Retain while the earlier full-tail branded export is absent and parity or archival value is unresolved. |
| `.cache/kwk02f1/ending.mp4` | 1,295,604 | 1 | Ignored | Branding assembly or diagnostic intermediate | Possible with the retained source, tools and historical recipe. Exact parity is unverified. | Retain while the earlier full-tail branded export is absent and parity or archival value is unresolved. |
| `.cache/kwk02f1/final-gop.mp4` | 1,145,250 | 1 | Ignored | Branding assembly or diagnostic intermediate | Possible with the retained source, tools and historical recipe. Exact parity is unverified. | Retain while the earlier full-tail branded export is absent and parity or archival value is unresolved. |
| `.cache/kwk02f1/farewell.nut` | 3,110,804 | 1 | Ignored | Branding assembly or diagnostic intermediate | Possible with the retained source, tools and historical recipe. Exact parity is unverified. | Retain while the earlier full-tail branded export is absent and parity or archival value is unresolved. |
| `.cache/kwk02f-temp/verification-test-01.png` | 977,790 | 1 | Ignored | Temporary picture verification sample | Exact extraction settings unverified. | Retain until its evidentiary role is confirmed. |
| `.cache/kwk02f-temp/verification-test.raw` | 672,768 | 1 | Ignored | Temporary picture verification sample | Exact extraction settings unverified. | Retain until its evidentiary role is confirmed. |
| `.cache/kwk02f1-original.h264` | 1,163 | 1 | Ignored | Branding assembly or diagnostic intermediate | Possible with the retained source, tools and historical recipe. Exact parity is unverified. | Retain while the earlier full-tail branded export is absent and parity or archival value is unresolved. |
| `.cache/kwk02f1-intro-test.mp4` | 4,183,429 | 1 | Ignored | Branding assembly or diagnostic intermediate | Possible with the retained source, tools and historical recipe. Exact parity is unverified. | Retain while the earlier full-tail branded export is absent and parity or archival value is unresolved. |

## PROTECTED — retention inventory

### Masters, original audio and official branding

The following SHA-256 values were measured on the working files. The three MP4 master hashes match their production reports. The Episode 01 and shortened Episode 02 masters are the current branded deliveries. The unbranded Generations master is the verified picture and audio source for the historical FFmpeg assembly. Keep the shortened master checksum sidecar (121 bytes, ignored) and the entire current `exports/` tree.

| Repository-relative file | Bytes | Git | SHA-256 |
| --- | ---: | --- | --- |
| `exports/001-pillayar-suzhi/PillayarSuzhi-Final-1080p.mp4` | 46,227,343 | Ignored | `e1c59d8556337baa7fa38629a9a329b8b32a70439b1b50a81395e28c675fbe22` |
| `exports/002-generations/KWK-EP02-Generations-Final-Branded-Shortened-1080p.mp4` | 250,789,536 | Ignored | `f9db893a3a06e8249bfc0661219ef0ef32e161fc83a572e6c4498e3f5d5ef9b3` |
| `renders/002-generations/KWK-EP02-Generations-Final-1080p.mp4` | 245,870,637 | Ignored | `5b8801a5f56d119c98ad3bdecb45ec39d5282ec95b0b80d2839b2ba9caaea09f` |
| `public/episodes/001-pillayar-suzhi/Pillayar Suzhi Voice.mp3` | 8,496,045 | Tracked | `d526270ea72876914dbe06ce0e960b10e3dc61a50930385bbf38b3c00a6573ff` |
| `public/episodes/002-generations/narration.mp3` | 16,608,045 | Tracked | `4cf1e2371279e9dd2ccdbaccb09da451973362470db795fd165c5f3e8e046197` |
| `public/branding/intro.mp4` | 3,338,183 | Tracked | `397d728ef4720197963ffcbf7687881e097f66bd5d9e8aae2815b2d4f9c5cd7c` |
| `public/branding/outro.mp4` | 613,998 | Tracked | `aa2eefec875ce3e13881ee0c80282aff22a88a636892a6959c2d49a19993cac1` |

The earlier `exports/002-generations/KWK-EP02-Generations-Final-Branded-1080p.mp4` and its checksum sidecar are referenced in the production report but absent from this checkout. The report records 251,870,958 bytes and SHA-256 `c9e6237ef03c44feb8d0ed06ac041a71cd95dc013e51ee752f181b62dc699bae`. Verify any archived copy separately. The remote archive or publication metadata was outside the local audit. [Episode 01 delivery](../src/episodes/001-pillayar-suzhi/KWK-06A.md) · [Episode 02 delivery and archive references](../src/episodes/002-generations/KWK-02F-FINAL-PRODUCTION-REPORT.md)

### Source, dependencies and evidence

| Protected paths | Measured size | Git status and retention basis |
| --- | --- | --- |
| `public/branding/` | 9,679,493 bytes | Tracked. Official intro, outro, circular and standard logos, watermark and placeholder. |
| `public/episodes/001-pillayar-suzhi/` | 11,000,167 bytes | Tracked. Original narration and script, Ganesha and Pillayar Suzhi references, approved narration cue export. |
| `public/episodes/002-generations/` | 159,244,561 bytes | 22 tracked files and 47 untracked files. Original narration and all artwork, including concept refs, Time Machine art and the 46 untracked cinematic originals in the 115,333,311-byte `artwork/master-packs/`. |
| `artwork-inbox/KWK-EP02-Analog-Era-Master-Pack.zip` | 84,605,723 bytes | Ignored. ZIP hash matches the registry. All 34 image members match the extracted originals. Seven companion entries remain archive provenance. |
| `artwork-inbox/KWK-EP02-Digital-Era-Conclusion-Master-Pack.zip` | 24,305,927 bytes | Ignored. ZIP hash matches the registry. All 12 image members match the extracted originals. seven companion entries remain archive provenance. |
| `public/fonts/`, `public/shared/`, `public/assets/` | 9,732,107 bytes combined | Tracked. Tamil fonts and licenses, shared mascot revisions and asset placeholders. |
| `src/`, `scripts/`, `templates/`, `tests/`, `docs/` and root files | 4,553,285 bytes before audit | Tracked and untracked. Keep engines, scenes, registration, timing, manifests, tests, scripts, lockfile and production records. Includes all Episode 01/02 transcript, cue and review configuration files. |
| `src/episodes/002-generations/audio-sync/` | 354,366 bytes, included above | 7 tracked and 6 untracked files. Preserve raw Groq and Tamil exports, scene/subscene/visual cues, cue-to-artwork mapping, and review records. Also retain the episode-owned editor transcript, script and reviewer config. |
| `node_modules/` except the two named Webpack trees | 568,271,900 bytes | Ignored. Preserve the npm install, Windows compositor, studio dependencies and 317,682,502-byte local Chromium installation under `node_modules/.remotion/`. |
| `.cache/kwk05b-tools/ffmpeg/` | 345,175,907 bytes | Ignored. FFmpeg 9.1 standalone tools and notices used for historical verification and branded assembly. |
| `renders/002-generations/kwk02f/` and `renders/002-generations/kwk02f1/` | 25,227,007 bytes combined | Ignored. Delivery probes, waveform comparisons, cue and decode logs, joins, contact sheets and Studio samples. |
| `renders/` outside named safe and review rows | Retain by default | Tracked `renders/.gitkeep` and ignored evidence. Includes Episode 01 milestone renders and QA, Episode 02 focused comparisons and stills, the unbranded master, representative audio/visual diagnostics and all raw transcription files. |
| `.cache/` outside named safe and review rows | Retain by default | Ignored local QA and intake scripts, verification logs, props and manifests, assembly scripts and retained media, and raw speech evidence. Keep `.cache/kwk02f1/shorten.ps1`, `.cache/kwk02f1-assemble.ps1`, and the `.cache/kwk05d-*` QA helpers and input props. |
| `.git/` | 155,640,651 bytes | Git metadata. Preserve objects, refs, index, hooks and worktree records. |

The 46 extracted pack PNGs match their archive members byte for byte. No byte-identical files were found among the live PNG/JPEG/WebP/SVG artwork under `public/`. The packed manifests, QA reports and source snapshots establish provenance beyond the extracted images. The artwork registry, cue mapping, scene code and tests reference the production paths under `public/`. The generated bundle copies remain disposable. All 13 copies of the Generations MP3 in those bundles matched the canonical original. [Artwork intake report](../src/episodes/002-generations/artwork/KWK-02E2-ARTWORK-GAP-REPORT.md) · [Visual asset catalog](VISUAL-ASSET-CATALOG.md)

## Default transcription and offline fallback check

- Groq Whisper Large V3 is the project owner's default transcription backend. This checkout contains the Episode 02 Groq transcription outputs and their provenance. Searches of the project scripts, npm commands, render entry points, reviewer configuration, source and local production helpers found no Groq API client or credential/configuration entry point to verify here. Preserve any integration and configuration already maintained outside this checkout. - Static inspection found no local Whisper model download step in the normal setup, render, composition or narration-review entry points. The narration reviewer reads existing transcript JSON, source audio and approved cues. The documented Whisper recipe takes a preexisting model and executable. Remotion Studio has an optional caption-queue workflow that can download a model when invoked. Its `@remotion/openai-whisper` package is a transitive Studio dependency (17,190 bytes) and remains installed. `@remotion/whisper-webgpu` is declared as optional and was absent on disk. No exclusively retired npm dependency is proposed for removal.
- After approval, update the playbook and handoff to lead with Groq and point to the actual integration entry point once located. Keep the historical offline recipes and local audit helpers. Document downloading or rebuilding the pinned whisper.cpp release and acquiring only the needed weights when explicitly running the fallback. Keep any on-demand tool downloads in an ignored repository-local directory. Current production, reviewer and test scripts require no changes to avoid automatic model downloads. No offline or Groq transcription was run for this audit. [Playbook](PRODUCTION_PLAYBOOK.md#2-transcription-and-cue-proposals) · [Groq provenance](../src/episodes/002-generations/audio-sync/KWK-02A-audio-sync.md) · [Offline fallback and tool versions](../src/episodes/001-pillayar-suzhi/KWK-07-CleanupPlan.md#kwk-05b-transcript-provenance-and-reviewer)

## Recommended .gitignore treatment

The current rules already cover observed generated caches and binaries under `.cache/` and `node_modules/`, all review paths under `/renders/*` with the tracked `.gitkeep` exception, and default Remotion output under `/out/`. The working copy already includes `/artwork-inbox/` alongside `/exports/`, both of which hold protected local files. Ignore patterns provide Git hygiene and confer no deletion authorization. `git check-ignore` confirmed this coverage for sample paths.

- Add comments in a future approved edit explaining that `/exports/`, `/artwork-inbox/` and portions of `/renders/` and `/.cache/` hold protected archives, evidence or tools. Use the existing `.cache/` and `renders/` rules for new scratch areas.
- Root `/tmp/` and Python's `__pycache__/` outside `.cache/` currently have no dedicated rules. Prefer the existing scratch directory. Add those narrowly scoped rules if the fallback later uses root scratch or Python modules outside the existing ignored trees. `/dist/`, `/build/` and a root `/.remotion/` are also uncovered and currently absent. Add an anchored rule only if an adopted tool actually emits that tree.
- Avoid blanket media, model, ZIP or JSON extension rules. Source artwork, release checksums, transcripts and supplied archives can use those same extensions. The working `.gitignore` was inspected in place.

## Proposed post-cleanup verification

1. **Preflight after approval.** Close Remotion Studio, render workers, the narration reviewer and browser instances using any listed profile. Recheck each exact path, size, Git status and subtree contents. Hold any item that gained a new file, link, active process or production reference. Verify separate master backups against the measured SHA-256 values, including the still-open Episode 01 backup check from KWK-07. Back up untracked Episode 02 assets and source, the original narration and approved cues, raw ASR outputs, archives and local verification scripts. [KWK-07 archival report](../src/episodes/001-pillayar-suzhi/KWK-07.md)
2. **Verify the deletion boundary and storage.** Act only on the approved exact safe rows. Remeasure file lengths and available space and report net recovery separately from any newly regenerated cache. Confirm the review-required paths and protected files remain, and that neither Git nor the external worktree changed. Compare `git status --short --branch --untracked-files=all` and `git diff --check` against the pre-cleanup state. The user controls commits and pushes.
3. **Verify media and source.** Rehash the two delivery masters, sidecar, retained unbranded master, original narrations, official inserts and the 46 artwork originals. Probe the masters with the retained FFprobe for 1920 × 1080 H.264, 30 FPS and expected frame counts, with AAC audio. Check both cue/source pairings, raw Groq JSON, approved scene/subscene/visual maps, and local production report links. Record the already missing earlier branded delivery separately.
4. **Verify development and Studio.** Run `npm run typecheck`, `npm test` and `npm run compositions` with the existing dependency install and an empty workspace-local scratch directory if needed. Compare against the documented 48 compositions. At 1920 × 1080 and 30 FPS, expect `PillayarSuzhiEpisode` at 6,677 frames, `Generations-Content` at 12,455 frames and `Generations-Episode` at 12,536 frames. Confirm that normal commands do not recreate Whisper weights or binaries. The Episode 02 SHA-256 regression uses exact bytes for cue JSON. The current Windows working copies of `cue-scenes.json` and `transcript-raw.json` have CRLF, and their LF-normalized hashes match HEAD. Establish the pre-cleanup test baseline so line endings are not attributed to cleanup. A focused local render is only needed if a source or registration regression requires diagnosis.

The audit used read-only inventory, reference searches, byte hashes, ZIP member comparisons, and Git inspection. `git diff --check` passed for the existing working changes. The npm regression suite, Studio enumeration, media rendering and transcription are deferred to verification or explicitly requested work.
