# Production playbook

Use this workflow for each Koffee with Kamala episode. The developer approves the recording and creative decisions and performs the publication. [Episode registry](EPISODE_REGISTRY.md)

## Local setup

Use Git, Node.js 24 or later and the npm lockfile. Start with an LTS Node release that satisfies [package.json](../package.json). This project pins Remotion, its CLI and its font package to the same version. React, React DOM, TypeScript and esbuild are declared in npm. The first dependency and browser setup may require downloads. Production then runs locally using the installed Remotion browser and compositor.

```powershell
npm ci
npm exec -- remotion browser ensure
npm run typecheck
npm test
npm run compositions
```

Run from the repository root. Keep a working existing install for routine work. Use `npm.cmd` when Windows PowerShell blocks `npm.ps1`. Separate Windows FFmpeg/FFprobe, whisper.cpp and model files are optional tools for transcription and media analysis. Python, NumPy and Pillow were used for historical media audits and are only needed to rerun those helpers. See the [archival recipe](../src/episodes/001-pillayar-suzhi/KWK-07-CleanupPlan.md#kwk-05b-transcript-provenance-and-reviewer) for the versions and local tool layout. [Node.js release lines](https://nodejs.org/en/about/previous-releases)

## 1. Episode intake

Start a new episode with the scaffold initializer unless the episode already has an approved directory. The command validates the episode ID and composition prefix, refuses existing or duplicate IDs and registered composition IDs without writing files, and creates the episode-owned source and public directories.

```powershell
npm run scaffold:episode -- 002-generations "Generations"
npm run scaffold:episode -- 002-generations "Generations" --register
```

- The episode ID uses a three-digit sequence and a lower-case slug (`NNN-topic-slug`, for example `002-generations`). The composition prefix is PascalCase and is derived from the title, or set explicitly with `--composition-prefix <Prefix>`.
- Without `--register`, the command prints the exact `src/Root.tsx` lines to mount the preview folder. With `--register`, it patches `src/Root.tsx` for you. The generated preview composition is `<Prefix>-S01` inside a `<Prefix>` Studio folder.
- Generated source lives in `src/episodes/<episode-id>/` with the reviewer config, storyboard, timing and a placeholder scene; public media goes in `public/episodes/<episode-id>/`; review renders go in `renders/<episode-id>/` and delivery exports in `exports/<episode-id>/`.
- Preview independently with `npm run render -- <Prefix>-S01 renders/<episode-id>/<Prefix>-S01-540p.mp4 --scale=0.5`.
- Rerunning for an existing ID, or with a composition prefix already registered by another episode, fails with a validation error and leaves the working tree unchanged.

1. Confirm an unused episode ID and composition ID, the title, category, script, Mother's original MP3 or WAV, intended format, and the approved assets or references. Establish a visual treatment and palette for the subject. Record required acknowledgments or clearance with the supplied assets.
2. Add `src/episodes/<episode-id>/` and `public/episodes/<episode-id>/`. Keep the source recording, script and episode-specific media in the matching public directory, and the production guide, storyboard, transcript and review config in the source directory. Preserve the received original and record its SHA-256. Keep generated previews and exports outside these source directories.
3. Register the production status in the [episode registry](EPISODE_REGISTRY.md). Use the [Pillayar Suzhi storyboard](../src/episodes/001-pillayar-suzhi/STORYBOARD.md) as a structural example. Establish scene IDs, expected spoken beats, visual intent, transitions, approved references and decision owners.

**Approval checkpoint:** confirm the script, original recording, episode scope and initial visual direction before locking timings.

## 2. Transcription and cue proposals

`npm run transcribe` is the episode-independent transcription workflow. Groq Whisper Large V3 (`whisper-large-v3`) is the default backend. It reads the original narration without modifying it, records its SHA-256 and byte count, and writes the raw provider response, normalized millisecond/frame timestamps and a provenance record. Keep `GROQ_API_KEY` in the shell environment; never write credentials to the repository.

```powershell
# Prepare the request and hash the narration without network access.
npm run transcribe -- --audio public/episodes/<episode-id>/<original-audio>.mp3 --out renders/<episode-id>/transcription

# Make the paid Groq call after developer approval. --execute is the approval gate.
npm run transcribe -- --audio public/episodes/<episode-id>/<original-audio>.mp3 --out renders/<episode-id>/transcription --execute

# Normalize an existing raw response offline (the tests use mocked responses this way).
npm run transcribe -- --validate path/to/transcript.raw.json --raw-format groq --duration-ms <decoded-ms> --out renders/<episode-id>/transcription
```

The command validates segment ordering, malformed or reversed segments, narration coverage, leading and trailing silence and gaps. Tamil text is preserved verbatim; minor spelling variations are not corrected. Validation errors leave the raw and normalized output in place for review and exit non-zero. There is no automatic fallback: a failed Groq request is preserved under `transcript.error.json` and reported. Pass `--ffprobe <exe>` or set `FFPROBE_PATH` when ffprobe is not on `PATH`; the normalized output and provenance label whether duration was independently measured, supplied, or taken from provider metadata. Store approved raw, normalized and provenance files with the episode when they become production evidence. [Episode 02 transcription provenance](../src/episodes/002-generations/audio-sync/KWK-02A-audio-sync.md)

Use the decoded recording's start as zero and measure its decoded duration. For MP3, check delay and decoded sample count when container metadata disagrees. Use the source recording to establish duration and compare unclear phrases against the source and script, especially Tamil and English code-switching.

Use whisper.cpp only as an explicit offline fallback. The workflow never downloads executables or model weights and runs it only when `--backend whisper-cpp` is selected:

```powershell
npm run transcribe -- --audio public/episodes/<episode-id>/<original-audio>.mp3 --out renders/<episode-id>/transcription-whisper `
  --backend whisper-cpp --whisper-cli .cache/kwk05b-tools/whisper/Release/whisper-cli.exe `
  --whisper-model .cache/kwk05b-tools/ggml-medium.bin --execute
```

Restore or acquire the pinned whisper.cpp 1.9.2 Windows x64 release and only the required model weights manually in the ignored `.cache/kwk05b-tools/` directory. Pass extra decoder flags with repeated `--whisper-arg`. The normal npm workflow and narration reviewer use existing inputs without provisioning local Whisper. Retain the raw ASR output as review evidence. [Pillayar Suzhi transcript provenance](../src/episodes/001-pillayar-suzhi/KWK-05B.md) · [Offline tool versions and recipes](../src/episodes/001-pillayar-suzhi/KWK-07-CleanupPlan.md#kwk-05b-transcript-provenance-and-reviewer)

Prepare an edited transcript in the [review input format](../src/episodes/001-pillayar-suzhi/KWK-05B-transcript.json). Include `language`, `decodedDurationMs`, `timelineProposal.fps`, the audio `sourceSha256` where available, timed text `segments` tagged by `sceneIds`, and ordered scene rows with `narrationStartMs` and `narrationEndMs`. Use one unique ID per storyboard scene and allow natural pauses between speech intervals. The reviewer requires at least one frame per speech interval. The Whisper command generates ASR output. Editing transcript text and assigning scene IDs and cue proposals are manual steps.

## 3. Listening approval and storyboard timing

Copy the shape of the [review config](../src/episodes/001-pillayar-suzhi/narration-review.json). Set the episode ID, title, repo-relative audio and transcript paths, optional `scriptPdf`, and a `scriptCue` for every scene. Launch the reviewer on its default port or assign a distinct port for simultaneous work.

```powershell
npm run review:narration
npm run review:narration -- "src/episodes/<episode-id>/narration-review.json" --port 4174
```

Open the localhost URL printed by the command. Play each scene and listen around both boundaries. Compare the approved script and the actual words, adjust time in frame or tenth-second steps, and keep linked edges on when preserving an inter-scene pause. A changed edge resets the impacted approvals. Browser progress follows the input revision, browser profile and local URL. Once all cues are approved, export JSON and save it as the episode's `narration-cues.approved.json`. Use the exported source checksum, decoded duration, FPS and exact ticks as canonical input.

**Approval checkpoint:** the developer signs off each cue after listening. Update the storyboard with the agreed visual beats and phrase anchors. Place picture overlaps in approved pauses and allow a planned hold after the final spoken word.

## 4. Build and preview the composition

Pick engines and artwork from the [visual asset catalog](VISUAL-ASSET-CATALOG.md). Prefer existing SVG, CSS and programmatic visuals or appropriate supplied media. Author episode scenes and palette locally. Use the shared stage and Tamil fonts, and tag Tamil DOM text with `lang="ta"`. Add the episode registration to [Root.tsx](../src/Root.tsx) with a stable composition ID and metadata that covers the complete cut.

Convert approved cue ticks using the composition FPS and translate phrase positions to the enclosing `Sequence`'s local time. Put the original voice on a continuous track at source speed and gain. Place approved branding in its own sequences with its embedded audio as applicable. Changes to the voiceover or addition of background music require explicit approval. Scrub in Studio and export focused scenes or reduced-size previews for approval.

```powershell
npm run studio
npm run compositions
npm run render -- LandscapePreview renders/landscape-preview.mp4
npm exec -- remotion still src/index.ts TamilTypographyPreview renders/tamil-typography.png --frame=30
```

Use the new episode's registered ID and unique output path instead of the sample ID and path. Pass `--scale=0.5` for a smaller review or `--frames=0-59` for an inclusive sample on an output with at least 60 frames. For Pillayar Suzhi, use its [episode preview recipes](../src/episodes/001-pillayar-suzhi/EPISODE.md#local-rendering).

## 5. QA and approval

```powershell
npm run typecheck
npm test
git diff --check
```

- If registration or metadata changed, run `npm run compositions`. If visuals changed, inspect a local sample render of the affected compositions. `npm run render:test` provides a small default smoke test at `renders/timing-test.mp4`. Use a fresh path for checks when retaining existing evidence.
- Review Tamil glyphs, safe areas, motion and held frames. Check the first and last words, scene and phrase alignment, muted and branded preview behavior as applicable, and transitions and logo fallbacks. Audition the narration and branding junctions at normal speed.
- Check that the preview actually comes from the approved input hashes, that the full narration and last picture remain present, and that a shared change preserves the approved episode. Record approval, app versions, changed props and exact commands with the episode.

**Approval checkpoint:** obtain approval of the picture and audio from the rendered review before making a delivery master.

## 6. Delivery and publishing preparation

Register new long-form delivery compositions with the shared [BrandedEpisode wrapper](../src/components/BrandedEpisode.tsx). Supply the approved content cut, its frame count and its silent closing picture. Use `productionBrandingTimeline` for composition duration. The wrapper adds both official clips by default with their embedded audio, cuts from the intro to the first content frame, then holds and dissolves the closing picture into the outro after the complete episode. Keep independent scenes and the content cut available for review.

Use the branded production composition with both official clips enabled and a fresh delivery path under `exports/<episode-id>/`. Record the composition ID, effective props, encoding flags and exact content start offset for chapter preparation. Episode 02 demonstrates the shared wrapper and the separate assembly of an approved MP4. Episode 01 retains its approved delivery recipe. [KWK-02F.1 production workflow](../src/episodes/002-generations/KWK-02F-FINAL-PRODUCTION-REPORT.md#production-workflow) · [KWK-06A recipe](../src/episodes/001-pillayar-suzhi/KWK-06A.md#regenerate-the-production-mp4)

Generate delivery-relative timestamps and chapter candidates from an episode timing manifest. The manifest holds the assembly frame counts and body-relative scene bounds; the report keeps body and final-video values in separate fields.

```powershell
npm run delivery:timing -- --input renders/<episode-id>/delivery-timing/input.json --out renders/<episode-id>/delivery-timing/report.json --chapters renders/<episode-id>/delivery-timing/chapters.md
```

The JSON records intro, content, hold, picture handoff and outro frames, narration offsets, scene and subscene boundaries and the frame-rounding rules. The Markdown list is a candidate set only: it starts at 00:00, is chronological, and enforces YouTube's ten-second minimum by skipping boundaries. Titles come from the manifest and require editorial approval. Keep generated timing outside Git unless the episode adopts it as approved evidence.

Probe the export with local FFprobe and check duration, dimensions, FPS, frame count and audio stream. Decode with FFmpeg and investigate gaps, unexpected black frames, clipping or lost first/last words. Confirm Tamil captions, approved artwork and branding in encoded frames. Record SHA-256, file size, media facts and the output used for developer approval. Checksums identify exact bytes. Different browser or encoder builds can produce different files from the same project.

Prepare the title, description, source credits and any requested thumbnail or timestamp metadata for the developer to review. The user publishes after approving the master and handles portrait teasers and reels manually. When the user confirms the publication link/date, record them in the registry. Keep platform credentials outside the repository.

## Storage and troubleshooting

| Symptom or storage question | Action |
| --- | --- |
| Webpack rejects a Windows temp path containing `!` | Use a writable workspace-local temp folder. In PowerShell run `New-Item -ItemType Directory -Force .cache/kwk-remotion-temp`, set `$env:TEMP = (Resolve-Path .cache/kwk-remotion-temp).Path` and `$env:TMP = $env:TEMP` in that shell, then retry. The path itself must be free of `!`. [Bundle fallback](ANIMATION-ENGINES.md#render-locally) |
| Remotion bundles but cannot connect to Chromium | Check that the installed local browser starts and the execution environment permits localhost loopback. `EACCES` on a Chromium WebSocket in a sandbox indicates a local access issue. Run in a shell with loopback permission. |
| Media probe fails, or CLI cannot find a tool | Check `npm exec -- remotion ffmpeg -version`. Use an installed standalone FFmpeg and FFprobe for media analysis if the bundled command fails. Use `npm exec -- remotion browser ensure` when Chromium is missing. |
| Reviewer shows the wrong episode, lost progress, or a busy port | Pass the correct repo-relative config and reopen the same browser profile, input revision and port. Pass `--port <number>` for another concurrent session. Keep completed approvals in the exported JSON. |
| Audio mismatch or cue drift | Compare the audio hash to the transcript and cue export, verify decoded duration and time origin, then re-audition transitions. Update the dependent artifacts and obtain fresh approval when inputs change. |
| Render exhausts memory | Start with the configured single worker and crop the frame range or reduce preview scale. Raise concurrency only when local memory supports it and the episode render needs it. |
| Fresh checkout lacks the master, review evidence or tools | Tracked source and fixtures live in `src/` and `public/`. `renders/`, `exports/`, `out/`, `.cache/` and `node_modules/` are ignored, with `renders/.gitkeep` retained. Restore required approved files and local helpers from the archive, verify backup checksums and use the documented setup to recreate regenerable artifacts. |
| Cache or review data needs cleanup | Close active media jobs, inspect exact candidate paths and dependencies, verify the master backup and obtain approval before removing files. Preserve source media, approval JSON, the exact approved master and selected evidence. [KWK-07 cleanup plan](../src/episodes/001-pillayar-suzhi/KWK-07-CleanupPlan.md) |
