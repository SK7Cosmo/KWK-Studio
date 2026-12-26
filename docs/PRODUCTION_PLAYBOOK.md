# Production playbook

Use this workflow for each Koffee with Kamala episode. The developer approves the recording and creative decisions and performs publication. [Episode registry](EPISODE_REGISTRY.md) records the per-episode state. [Architecture](ARCHITECTURE.md) covers source boundaries and engine contracts.

## Episode production workflow

**First character pass for new episodes.** Read the [character direction guide](production/KWK_CHARACTER_DIRECTION_GUIDE.md) and [approved asset IDs](../src/character/kamala.ts) before blocking. Listen across the whole narration. Record who owns the viewer’s attention and why for each scene. Use the new episode's character plan and approved phrase IDs. Keep dense content clear. The existing mascot-specific rig checklist applies to approved mascot performances only. Preserve already approved cuts. KWK-06 uses Kamala alone.

**Story first. Artwork second. Animation third.** Give priority to the crux of the episode and sketch the overall flow before generating artwork. Environments, props, mascot performance and technical effects serve the story. Keep the initial plan brief enough to revise during review.

| Stage | Work and decision |
| --- | --- |
| **A · Narration and episode crux** | Understand the topic and audience. Identify the central message, intended emotional or intellectual takeaway and primary engagement objective. Listen to the supplied recording when available and obtain human alignment on the crux. |
| **B · Rough creative flow** | Sketch the opening hook, storytelling concept, progression, two or three defining visual moments, conclusion and audience interaction. Identify the beats where Kamala earns a role or gives the art the screen. A few bullets are enough. **Mandatory pre-artwork gate:** obtain and record human approval of the rough flow before generating any episode-specific artwork. |
| **C · Narration-aligned visual screenplay** | Map meaningful visual events to spoken cues. Develop the defining moments first and keep supporting beats compact. Use listening-approved boundaries for production and mark estimated phrase timings where still uncertain. Complete the required [character direction pass](production/KWK_CHARACTER_DIRECTION_GUIDE.md) across the source narration. [Listening and storyboard timing](#3-listening-approval-and-storyboard-timing) |
| **D · Artwork planning and approval** | Check the catalog and existing episode assets first. Specify only the gaps serving the approved flow, with the layers, aspect ratio, alpha, lighting, perspective and continuity each shot needs. Use asset-specific prompts and consistent visual references. Before integration, check dimensions, quality, artifacts, watermarks, provenance, public-use status and animation suitability. Record the human artwork decision. [Asset catalog](VISUAL-ASSET-CATALOG.md#choose-assets-for-a-new-episode) · [Artwork intake and provenance](#7-artwork-production-and-provenance) |
| **E · Asset-based storyboard** | Block representative compositions with the approved artwork. Check scale, spatial relationships, foreground/background separation, prop placement and contact, text readability, hierarchy, safe areas, occlusion, unintended overlaps and continuity. Review scene-specific character decisions, reading holds and protected areas with the storyboard and record the human decision before full animation. |
| **F · Animated pilot** | For a new or complex visual concept, preview the opening hook (about 10–30 seconds) and one defining or complex scene (about 10–15 seconds). Start with established capabilities. A simple episode using established compositions can use a lightweight preview instead of separate pilots. Resolve the human decision on the central concept before full production. |
| **G · Full production** | Implement the approved screenplay in Remotion, React and TypeScript with existing shared components. Add capabilities when a specific episode beat requires them. Preserve the original narration and official branding. Review meaningful scene groups and seam excerpts as work progresses. [Build and preview](#4-build-and-preview-the-composition) |
| **H · Final QA and closure** | Check rendered character timing, visibility, variety and limitations before final rendering. Verify the encoded master and record the human approval and SHA-256. Reconcile active cue documentation with the final edit, retain approvals and essential assets, and verify archives before cleaning disposable artifacts. Update the episode registry, production manifests and handoff. Record publication independently. [QA](#5-qa-and-approval) · [Delivery](#6-delivery-and-publishing-preparation) |

### Reusable production templates

Copy the relevant fields into the episode's existing guide, storyboard and artwork manifest. Link the canonical cues and assets where they already carry a field. For straightforward episodes, combine the brief and rough flow in a few bullets, fold the screenplay and storyboard into one table and record the lightweight preview with it. For complex episodes, break defining scenes into subscenes and attach blocking stills, excerpt ranges and decisions. Keep the required approvals visible in either format.

#### Creative brief and crux (A)

- Episode and format · topic · intended audience · recording or script reference.
- Central message · intended emotional or intellectual takeaway · primary audience engagement objective.
- Human alignment · reviewer, date, decision and any requested change.

#### Rough narrative flow (B)

- Opening hook · storytelling concept · ordered progression in a few beats.
- Two or three defining visual moments · conclusion and audience interaction.
- Mascot role and purpose, where applicable.
- **Pre-artwork approval** · reviewer, date, approved revision and decision. Start episode-specific artwork generation after approval.

#### Narration-aligned visual screenplay (C)

| Scene or subscene and narration anchor | Narrative purpose, visual event and emotional tone | Environment, characters, props and artwork IDs | Composition, camera, character performance, motion and transition | Visual acceptance criteria |
| --- | --- | --- | --- | --- |
| Cue ID, spoken phrase or time range and timing confidence | What the viewer understands or feels | Link reusable assets or list gaps | Include focal point and movement as applicable | Describe what the reviewer should be able to see or read |

Link the [Kamala direction plan](production/KWK_CHARACTER_DIRECTION_GUIDE.md) and the compiler findings to this storyboard. Review editorial purpose, protected content, roles, effects and absence before animation. For a commissioned legacy performance, link that track's choreography JSON and utilization report here.

#### Artwork requirements and approval (D)

| Asset ID, cue and purpose | Reuse, adapt or create | Delivery and continuity | Source and public-use record | Intake and approval |
| --- | --- | --- | --- | --- |
| Environment, character, prop, background or foreground | Existing asset/version or asset-specific prompt and shared visual reference | Layers, dimensions, aspect ratio, alpha, perspective, lighting and continuity | Creator, source, licence, attribution, permitted uses and generation provenance as applicable | Check dimensions, edges/alpha, defects, watermark and animation fit. Record file/hash, reviewer, date, decision and any waiver |

#### Storyboard and animated pilot review (E–F)

- Representative frame, cue and approved asset IDs · check scale, contact, spatial relationships, layering, placement, hierarchy, Tamil text, safe area, occlusion and continuity.
- Pilot or lightweight preview · link the opening and defining scene ranges where applicable · check the hook, timing, performance and transitions against the narration.
- Record the storyboard and preview decisions with reviewer, date, revision, approved ranges, fixes or accepted limitations. Retain approved excerpts when they will serve as the final picture reference.

#### Final production QA and closure (H)

- **Encoded master** · check first/last words, narration sync and source speed/gain, visual storytelling, performance, composition, continuity, legible Tamil, artwork integrity, official marks and brand joins. Verify runtime, frame count, dimensions, FPS, codecs and stream/container duration. Record master path, SHA-256, approval reviewer/date and accepted limitations.
- **Records and archive** · reconcile source and delivery cues with the final edit, mark superseded creative specifications and retain the historical decisions. Record composition, props and reproduction recipe. Archive the approved master, original media, reusable artwork, transcripts, approved cues and essential review evidence. Verify backup hashes and obtain approval before removing disposable artifacts.
- **Handoff** · update episode registry, production and artwork manifests, and handoff. Record publication and public-use clearance separately using confirmed evidence.

### Production and archival policies

- Kamala's original narration is the primary audio for main episodes at source speed and gain. Changes to the voiceover or additions of background music or sound effects require explicit human approval. Promotional social media content may follow a separate approved audio policy. Use the official marks, intro and outro with their approved timing and embedded audio.
- Keep source and delivery cue clocks distinct and synchronized with the final implementation. Preserve approved masters, reusable assets, provenance, approvals and reproducible source. Keep review media under `renders/` and delivery under `exports/`. [Storage and troubleshooting](#storage-and-troubleshooting)
- Use capable free coding agents for routine implementation and documentation. Reserve premium Codex usage for critical creative implementation, difficult debugging and important delivery tasks. Reuse approved artwork, components and capabilities. Generate only after the rough-flow gate and review targeted excerpts to limit repeated rendering. Preserve portable decisions in the repository. The human owns commits, pushes, merges and publication. [Git and agent policy](KWK_HANDOFF.md#git-and-agent-policy)

## Local setup

Use Git, Node.js 24 or later and the npm lockfile. Start with an LTS Node release that satisfies [package.json](../package.json). This project pins Remotion, its CLI and its font package to the same version. React, React DOM, TypeScript and esbuild are declared in npm. The first dependency and browser setup may require downloads. Production then runs locally using the installed Remotion browser and compositor.

```powershell
npm ci
npm exec -- remotion browser ensure
npm run typecheck
npm test
npm run compositions
```

Run from the repository root. Keep a working existing install for routine work. Use `npm.cmd` when Windows PowerShell blocks `npm.ps1`. Separate Windows FFmpeg/FFprobe, whisper.cpp and model files are optional tools for transcription and media analysis. Python, NumPy and Pillow were used for historical media audits and the mascot preparation pipeline; they are only needed to rerun those helpers. See the [archival recipe](../src/episodes/001-pillayar-suzhi/KWK-07-CleanupPlan.md#kwk-05b-transcript-provenance-and-reviewer) for versions and the local tool layout. [Node.js release lines](https://nodejs.org/en/about/previous-releases)

Essential commands: `npm run studio`, `npm run compositions`, `npm run render -- <ID> <path>`, `npm run render:test`, `npm run review:narration`, `npm run scaffold:episode`, `npm run transcribe`, `npm run delivery:timing`, `npm run typecheck` and `npm test`.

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

1. Confirm an unused episode ID and composition ID, the title, category, script, Kamala's original MP3 or WAV, intended format and supplied assets or references. Use the creative brief and rough flow to establish direction before choosing the visual treatment and palette. Record required acknowledgments or clearance with the supplied assets.
2. Add `src/episodes/<episode-id>/` and `public/episodes/<episode-id>/`. Keep the source recording, script and episode-specific media in the matching public directory, and the production guide, storyboard, transcript and review config in the source directory. Preserve the received original and record its SHA-256. Keep generated previews and exports outside these source directories.
3. Register the production status in the [episode registry](EPISODE_REGISTRY.md). Use the [Pillayar Suzhi storyboard](../src/episodes/001-pillayar-suzhi/STORYBOARD.md) as a structural example. Establish scene IDs, expected spoken beats, visual intent, transitions, approved references and decision owners.

**Approval checkpoint** · Confirm the script, original recording and episode scope before locking timings. Record human approval of the rough flow before generating episode-specific artwork. [Stages A–B](#episode-production-workflow)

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

The command validates segment ordering, malformed or reversed segments, narration coverage, leading and trailing silence and gaps. Tamil text is preserved verbatim; minor spelling variations are not corrected. Validation errors leave the raw and normalized output in place for review and exit non-zero. There is no automatic fallback: a failed Groq request is preserved under `transcript.error.json` and reported. Pass `--ffprobe <exe>` or set `FFPROBE_PATH` when ffprobe is not on `PATH`; normalized output and provenance label whether duration was independently measured, supplied or taken from provider metadata. Store approved raw, normalized and provenance files with the episode when they become production evidence. [Episode 02 transcription provenance](../src/episodes/002-generations/audio-sync/KWK-02A-audio-sync.md)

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

Convert approved cue ticks using the composition FPS and translate phrase positions to the enclosing `Sequence`'s local time. Put the original voice on a continuous track at source speed and gain. Place approved branding in its own sequences with its embedded audio as applicable. Scrub in Studio and export focused scenes or reduced-size previews for approval. [Audio policy](#production-and-archival-policies)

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

- If registration or metadata changed, run `npm run compositions`. If visuals changed, inspect a local sample render of the affected compositions. `npm run render:test` provides a small default smoke test at `renders/timing-test.mp4`. Use a fresh path when retaining existing evidence.
- Review Tamil glyphs, safe areas, motion and held frames. Check the first and last words, scene and phrase alignment, muted and branded preview behavior as applicable, and transitions and logo fallbacks. Audition the narration and branding junctions at normal speed.
- Check that the preview actually comes from the approved input hashes, that the full narration and last picture remain present, and that a shared change preserves the approved episode. Record approval, app versions, changed props and exact commands with the episode.

For an interior brand break, review both joins in a focused excerpt. For a major picture revision, inspect representative shots for room scale, contact, safe area, glyph shaping, and contrast before rendering the long cut. Retain the old review to compare the same delivery frames. [EP03 opening and brand-join evidence](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#kwk-12d3a-r2-revised-opening-and-reveal)

**Approval checkpoint:** obtain approval of the picture and audio from the rendered review before making a delivery master.

## 6. Delivery and publishing preparation

Register new long-form delivery compositions with the shared [BrandedEpisode wrapper](../src/components/BrandedEpisode.tsx). Supply the approved content cut, its frame count and its silent closing picture. Use `productionBrandingTimeline` for composition duration. The wrapper adds both official clips by default with their embedded audio, cuts from the intro to the first content frame, then holds and dissolves the closing picture into the outro after the complete episode. Keep independent scenes and the content cut available for review.

Use the branded production composition with both official clips enabled and a fresh delivery path under `exports/<episode-id>/`. Record the composition ID, effective props, encoding flags and exact content start offset for chapter preparation. Episode 02 demonstrates the shared wrapper and the separate assembly of an approved MP4. Episode 01 retains its approved delivery recipe. [KWK-02F.1 production workflow](../src/episodes/002-generations/KWK-02F-FINAL-PRODUCTION-REPORT.md#production-workflow) · [KWK-06A recipe](../src/episodes/001-pillayar-suzhi/KWK-06A.md#regenerate-the-production-mp4)

Episode 03 renders the approved interior intro, source-clock performance, hold and outro in one composition. Use the approved review excerpts to compare the finished picture and the original source media to compare the audio. [EP03 delivery recipe](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#kwk-12d3c-and-kwk-12e-final-integration-and-master)

Generate delivery-relative timestamps and chapter candidates from an episode timing manifest. The manifest holds the assembly frame counts and body-relative scene bounds; the report keeps body and final-video values in separate fields.

```powershell
npm run delivery:timing -- --input renders/<episode-id>/delivery-timing/input.json --out renders/<episode-id>/delivery-timing/report.json --chapters renders/<episode-id>/delivery-timing/chapters.md
```

The JSON records intro, content, hold, picture handoff and outro frames, narration offsets, scene and subscene boundaries and the frame-rounding rules. The Markdown list is a candidate set only: it starts at 00:00, is chronological, and enforces YouTube's ten-second minimum by skipping boundaries. Titles come from the manifest and require editorial approval. Keep generated timing outside Git unless the episode adopts it as approved evidence.

Probe the export with local FFprobe and check duration, dimensions, FPS, frame count and audio stream. Decode with FFmpeg and investigate gaps, unexpected black frames, clipping or lost first/last words. Confirm Tamil captions, approved artwork and branding in encoded frames. Record SHA-256, file size, media facts and the output used for developer approval. Checksums identify exact bytes; different browser or encoder builds can produce different files from the same project.

Prepare the title, description, source credits and any requested thumbnail or timestamp metadata for the developer to review. The user publishes after approving the master and handles portrait teasers and reels manually. When the user confirms the publication link/date, record them in the registry. Keep platform credentials outside the repository.

## 7. Artwork production and provenance

For the developer-supplied KWK Topic Artwork Pack V1, copy the six approved originals into the versioned shared location and verify every SHA-256 against the intake source. Keep visual padding in the manifest's presentation bounds and inspect the art against the target scene colors and at small sizes. Preserve the intake source files and keep derivatives for review under `renders/`. [Shared pack](../public/shared/artwork/topics/v1/manifest.json) · [EP03 intake evidence](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#kwk-12b-artwork-intake-and-visual-staging)

Use Stage D for episode artwork planning and approval. KWK-09A's benchmark and manifest extension remain design proposals. The existing Episode 02 registry (`episodeId`, `archives`, `sets`, `assets`) is the implemented schema.

- **Workflow** · Approved rough flow → narration-aligned scene requirements → reuse inventory → cultural and factual references, provenance and usage rights → asset-specific prompt and provider text adaptation where needed → generation or manual intake → technical and visual validation → human artwork approval → asset-based storyboard → Remotion production. [Stages C–E](#episode-production-workflow)
- **Benchmark first.** Before building manifest infrastructure, run the six benchmark cases (B01–B06) and the three-composition diversity test (D1–D3) manually on at least one provider, three attempts per case, and score them with the recorded rubric. Keep runs under the Git-ignored `renders/kwk09a-benchmark/`. A result is valid only with provider, model, version, date, settings, attempts, candidate hashes and a human score. Never fabricate an unrun cell.
- **Manifest extension (proposed, not implemented):** add only `schemaVersion` and the optional top-level `prompts`, `references`, `reviews` and `generations` sections to `artwork-registry.json`. Keep existing readers and tests working. Do not add a scene-spec or cue-snapshot layer in this phase.
- **Provenance rules:** a canonical prompt is provider-independent; adapters are pure text renderers, not SDK clients. Record provider data on the generation, never on the prompt. Reference records carry creator, source, date, licence and `rightsStatus` (`cleared`, `reference-only`, `public-domain`, `licensed`, `unresolved`). An approved master cannot carry an unresolved reference without a named written waiver. No credentials, account IDs or billing data in the repository.
- **Human-controlled artwork.** The owner directs generation, selects candidates and approves production files. Codex integrates approved artwork and checks hashes and provenance. Review every artwork individually at full resolution before approval. Use contact sheets to compare visual continuity and coverage. Regenerate specific failed plates and retain approved ones. [EP04 artwork review findings](../src/episodes/004-banking-kyc/artwork/ARTWORK-PRODUCTION-MANIFEST.md#kwk-14c4-lessons-from-the-experiment)
- **Human approval is separate from technical status.** A review names the exact SHA-256, reviewer, date, checks, decision, reason code and any waiver. A byte change invalidates the approval. `production-ready` is a technical label, not picture approval.
- **Hybrid artwork rule.** Use approved SVG/TSX or programmatic overlays for the Pillayar Suzhi mark, Om glyph, KWK mark, Tamil lettering, diagrams, device controls and year digits. Use generation or manual artwork for environments, light, materials, people and period props. Compose both in Remotion and review each layer separately. A generative model never supplies a precise religious symbol; composite the approved trace instead.
- **Text and marks.** Tamil copy is never generated inside an image; it is an editable Remotion layer with `lang="ta"`. Runtime artwork must not contain baked text, logos, signatures or provider watermarks unless a written waiver exists.
- **Deferred:** backfilling Episode 01/02 prompts or approvals, automated semantic image analysis, provider API integrations, a reviewer dashboard, video generation, fine-tuning and a cross-episode asset index. Legacy assets stay as they are; do not invent provenance.
- **Blocked on:** provider access, paid-usage approval, cleared reference material and at least one recorded benchmark round. The full KWK-09A audit, production design, benchmark specification, rubric anchors and lean plan remain recoverable from Git history at commit `4d57655`; the living documents keep the decisions and the working policy.

## 8. Mascot production workflow

For new Kamala-led content use [episode-specific direction](production/KWK_CHARACTER_DIRECTION_GUIDE.md) and the scaffold's empty plan. The rig, presets, machine-readable choreography review and legacy approval instructions below apply when that particular performer is commissioned. Kamala uses the same narration clock and shared artifacts with her own production renderer. Keep the banking scams example in [planning](production/examples/KWK-06.character-direction.ts) until a reviewed storyboard supplies real references.

Start with the human-approved KWK-11B.3C.3R1 baseline. Use Rich Mode for a mascot-led beat and Supporting Mode where narration and illustrations lead. Apply an existing preset or cue adjustment first. Propose a shared enhancement only for a concrete episode need with a supplied narration cue and direction. Keep the change incremental, review it in the episode and compare the affected capability with the canonical reel before recording approval. The historical KWK-10 approval and artwork clearance records remain separate. [Canonical reference and render command](VISUAL-ASSET-CATALOG.md#kwk-11b3c3-continuous-performance-review) · [Architecture](ARCHITECTURE.md#mascot-system-kwk-ch-001)

1. **Concept and identity (KWK-10B, G1).** Collect references with recorded rights, write the canonical prompt, generate candidates manually, score with the ten-criterion rubric (cuteness weight 30, hard floor 4; pass total ≥ 80 with no critical defect; Tamil cultural note or written `needs-review` acceptance), and sign G1. Current state: visual identity approved; G1 administration open.
2. **Component reconstruction (KWK-10C, G2).** Build the reference-aligned component set, anchors, registry and validator. Compare against the reference with the acceptance checks in [Architecture](ARCHITECTURE.md#mascot-system-kwk-ch-001). Current state: KWK-10C.2 preparation complete pending human review; KWK-10C.3 review-only runtime reconstruction implemented with `KWK-Mascot-Neutral` and `KWK-Mascot-RigDemo`, pending human G2 review. Render review stills with `npx remotion still src/index.ts KWK-Mascot-Neutral renders/kwk10c3/KWK-Mascot-Neutral-light.png --frame=30` and the demo with `npx remotion render src/index.ts KWK-Mascot-RigDemo renders/kwk10c3/KWK-Mascot-RigDemo-540p.mp4 --scale=0.5`.
3. **Expression and animation (KWK-10D, G3/G4).** Parameterized expressions, blink, look, gestures, idle, entrance/exit; deterministic frame tests; 540p and 1080p readability.
4. **Cinematic demos (KWK-10E, G5).** Review the three landscape shots and portrait technical preview at the [catalog paths](VISUAL-ASSET-CATALOG.md#cinematic-integration-kwk-10e). Check raised shoulders on dark backgrounds, gaze and pointing through both filter cues, magnifier contact, foreground overlap, and safe-area spacing in both formats. Record the reviewer, date and decision before production integration. The [G5 decision](KWK_HANDOFF.md#mascot-kwk-ch-001) defers the handheld book and retains the artwork for standalone scenes.
5. **Production integration and handoff (KWK-10F, G6).** The shared cue layer and both rehearsal formats are ready for human G6 review. Use the [approval and provenance checklist](KWK_HANDOFF.md#kwk-10f-approval-and-provenance) before authorizing production or release.

### Narration-aligned choreography

After transcription, segment and listen to the whole narration. Review hooks, questions, emotional changes, problems and solutions, explanations, facts, discoveries, recommendations, warnings, lists, jokes, appreciation, celebrations, transitions and the close. Start with the [capability reference](MASCOT_CAPABILITY_REFERENCE.md#production-capability-reference) and choose a job for the silent co-host. Consider different combinations before choosing a pose. A glance or short lean may carry a beat. Reserve full gestures and effects for moments that benefit from them, and mark quiet rest or deliberate absence where the story needs the screen.

The owner approved the compact pacing of the KWK-15B.2 review demo. Give actual episodes a slightly slower, narration-driven cadence. Let the audience see a gesture form, hold its peak long enough to register the expression and hand shape, give props and artifacts time to read, and release naturally. Listen while viewing at episode size and account for the audience following the narration and primary artwork at the same time. Leave breathing room between expressive performances. If a short cue can support only one clear action, choose it and let the other ideas go. Set the timing cue by cue, without a global duration target or pressure to increase utilization.

Use the listening export's `scenes` and the semantic cue export's `subScenes`. The latter supplies `sceneId`, `cueId`, `startMs`, `endMs` and the narrated `phrase`, all on the recording clock. Keep timing in those files. In the episode's choreography JSON, use `schemaVersion: 1` and one `beats` row per semantic cue. Refine segmentation where the narration has distinct beats with enough time for each chosen performance. Copy the [example plan](../src/mascot/choreography-demo.plan.json) and review these fields.

| Plan field | Direction to record |
| --- | --- |
| `cueId`, optional `shotId` | Link the semantic subscene and, when different, the storyboard shot. |
| `decision`, `purpose` | Choose `perform`, `rest` or `absent` and say what the audience gains. |
| `performance` | For perform/rest use a unique runtime cue with scene-local `at`, `duration`, ground `position`, `scale` and `preset`. Set facial `acting`, either a legacy `gesture` or `modularGesture`, optional `accessory` or `effect`, and any `move`. Set appearance `enter` and `exit` and align the gesture hold and effect onset to the spoken phrase. |
| `protectedAreas`, `notes` | Reserve critical art and captions. Record gesture direction, grip/contact or overlap constraints, estimated phrase timings, reasons for longer holds, and unresolved or missed opportunities as applicable. |
| `proposedArtifact` | Describe the story need, the existing alternatives considered, and the smallest reusable addition worth reviewing. |
| `status`, `evidence` | A performance begins `planned`. Once wired, record `implemented` with a source or Studio reference. After viewing, use `visually-verified` with the rendered file and viewed range. Record the human approval of the storyboard and render separately. |

Run the same validator before storyboard approval and before final rendering. Omit `--markdown` for machine-readable JSON. Use `--capabilities` to export the planning vocabulary.

```powershell
npm run mascot:qa -- --capabilities
npm run mascot:qa -- --choreography path/to/mascot-plan.json path/to/cue-scenes.json path/to/cue-subscenes.json landscape 30 --markdown
```

Review scene coverage, repeated combinations, extended holds, missed opportunities, effects density and cue peaks alongside the storyboard. Record reviewer, date, plan revision and accepted limitations. Implement the approved performers using the validated plans on the narration clock inside the composition. Inspect an actual excerpt at delivery viewing size. Listen for the gesture's peak against the words. Check formation, peak hold, prop and artifact visibility, and release while the primary artwork and captions are on screen. Check adjacent beats for repetitive reactions and long static holds. Capture findings in the plan and storyboard and rerun QA. There is no usage quota.

For an artifact, first choose existing artwork and time its onset, hold and exit. Set its size and anchor to reinforce the beat and check it against the face, hands and protected areas across motion. Keep bursts sparse and use the background layer where it preserves focus. For a concrete gap propose a procedural SVG or CSS overlay keyed to frames, with a local clock, normalized or body-relative anchor, size envelope, layer, compatibility notes and review frames. Use generated art only for a documented need that existing and procedural assets cannot meet. Register the implementation and review at episode size before reuse. [Available art and limitations](MASCOT_CAPABILITY_REFERENCE.md#production-capability-reference)

### From narration to a mascot cue

1. Transcribe and listen for scene and phrase boundaries. In visual planning, choose where the silent mascot adds to the narration and leave the remaining scenes without appearances. Start from the approved cue export. Pass the matching `scenes` entry directly as `plan.scene`. If the episode owns millisecond cues, map `sceneId` to `id` and divide `startMs` and `endMs` by 1,000.
2. Read the [capability registry](../src/mascot/mascot-registry.json) and [presets](../src/mascot/mascot-presets.ts). Choose an expression and gesture by preset, align `at` to the spoken phrase, then shorten or extend `duration` for the beat. `gestureAt` delays motion within the appearance. In `investigation`, the magnifier rests in a hand. Supply `pointAt` for an active indication with the other hand. Keep any book artwork in the scene itself.
3. Add a format-specific `protectedAreas` rectangle for each essential illustration, caption or overlay, including its full movement range during the cue. Use normalized ground position and gaze/point coordinates in the final video and reference-space scale. Set `safeMargins` to theme or platform insets if they exceed the registry defaults. Author separate placements for landscape and portrait. Mount `<MascotCueLayer plan={plan} />` between artwork and captions inside the narration-aligned scene sequence. For a picture scene with overlaps or holds, give the layer a nested sequence that starts at the narration boundary and spans its exact frame window.
4. Run technical QA at the target format and FPS. Fix reported timing, unsupported capability, gesture compatibility, or placement errors. Review the actual image and motion, then consolidate technical results, representative stills, the shortest useful motion excerpt, visual findings and any fallback for human review before the final render.

This scene plan uses recording-relative scene seconds and a local appearance start. The point targets the protected artwork. The mascot and its prop stay outside the reserved rectangles.

```json
{
  "scene": { "id": "S02", "startSeconds": 12.4, "endSeconds": 18.3 },
  "protectedAreas": [
    { "id": "artwork", "x": 0.56, "y": 0.15, "width": 0.35, "height": 0.58 },
    { "id": "captions", "x": 0.08, "y": 0.87, "width": 0.84, "height": 0.05 }
  ],
  "cues": [
    {
      "id": "indicate-filter", "preset": "investigation", "at": 0.8, "duration": 3.2,
      "position": { "x": 0.29, "y": 0.78 }, "scale": 0.64,
      "pointAt": { "x": 0.6, "y": 0.46 }, "gestureAt": 0.5, "intensity": 0.8
    }
  ]
}
```

```powershell
npm run mascot:qa -- path/to/scene-plan.json landscape 30
npm run mascot:qa -- --rehearsal
```

### Canonical mascot selection (KWK-10H)

Episode 03 and later episodes get KWK Mascot V1.0 by default through `MascotCueLayer` or `KWKCh001Mascot`. The default is design `v02` with the approved R2 face. Use the narration cue schema and review placement in the episode's actual scene and format. Pin `design="v02"` when freezing an approved episode and use `design="v01"` when reproducing an earlier rig. Track final cinematic, formal production, and rights decisions in their existing records before public mascot use.

The [catalog](VISUAL-ASSET-CATALOG.md#canonical-redesign-kwk-10h) links the visual evidence and commands. To rebuild the plates, run `python scripts/prepare-mascot-redesign.py` from the repository root with Pillow and NumPy. The script verifies the untouched supplied reference by SHA-256, then prepares the masks and checksummed straight-alpha layers locally. Eye, lid, iris, pupil, mouth and steam geometry live in the runtime. Use the still, four-scale sheet and silent previews to review fidelity, readability, attachment and occlusion before authorizing the Full HD showcase.

For the KWK-10H-R1 gate, review the reference alongside Neutral, Greeting, Surprise, Discovery and Sadness before broad pose tuning. Check the static lip clearance and advance through the motion preview to inspect lips, eyes, and eyelids during transitions. `realismReview` is an opt-in for the `v02` component during this gate. [Review outputs and render commands](VISUAL-ASSET-CATALOG.md#facial-realism-review-kwk-10h-r1)

The R1 and R2 review compositions remain available for reproducing the approval evidence. New episode work uses the frozen design and the registered capabilities. Make future mascot enhancements in response to a specific episode requirement. [R2 approval evidence](VISUAL-ASSET-CATALOG.md#canonical-lip-proportions-kwk-10h-r2)

### Episode 03 cue configuration

Episode 003 demonstrates the approved mascot reference and topic pack in a final branded composition. Use the source-clock subscene index and opening shot list to map picture on both sides of the interior intro. Keep the decoded source grid, delivery offset and estimated phrase onsets documented separately. [EP03 final narration and timing](../src/episodes/003-mascot-intro/KWK-11A-narration-and-direction.md#intro-insertion-and-delivery-timing)

Start with the [validated example plan](MASCOT_CAPABILITY_REFERENCE.md#narration-aligned-production-cue-example). Choose a preset and a registered accessory, and supply `gesture`, `gestureAt` and `gestureDuration` when the scene needs an explicit body move such as Peekaboo or a longer point. Use normalized `position`, `scale`, `gaze` and `pointAt` for staging. Use `duration` for the cue window and `acting` for facial intensity, onset, hold and release. A scene that uses the book places it independently as illustration. Validate the plan at the episode's output size and confirm the result in a representative local render.

Use a source-clock `MascotCueLayer plans={plans}` when a performance crosses scene boundaries. Set `continuation: true` on contiguous beats and carry the preceding placement or move endpoint into each linked cue. Use `enter` and `exit` at appearance boundaries, and leave a gap for an intentional absence. Use `move` with a target position, scale and duration for reframing. Add `steps: 2` or `3` for a short v02 walk on a level ground line at a consistent scale. Use `gesture: "vanakkam"` with an authored duration and warm acting. Use `effect` to select one timed, mascot-relative reaction graphic. `acting.audience` keeps the expression's eye target toward the viewer. [Episode 003 base rehearsal cues](../src/episodes/003-mascot-intro/audio-sync/mascot-cues.json) · [Final staging track](../src/episodes/003-mascot-intro/staging-timing.ts) · [Expression effect fields](MASCOT_CAPABILITY_REFERENCE.md#kwk-11b1-production-motion-and-expression-effects)

Configure supporting, performance and hero framing with `position` and `scale`. Keep the framing fixed during a planted walk and make any scale transition outside the steps. Configure the Episode 003 interior intro on the source frame grid and validate the base rehearsal sheet with `npm run mascot:qa -- src/episodes/003-mascot-intro/audio-sync/mascot-cues.json landscape 30`. The production track is also compiled in the EP03 staging regression. Use the approved excerpts and final master for the greeting, walk, expressions, both intro joins and branded farewell. [Staging examples](MASCOT_CAPABILITY_REFERENCE.md#kwk-11b2-body-gestures-and-staging) · [Final performance review](../src/episodes/003-mascot-intro/KWK-11B1-correction-report.md#kwk-11b2-final-performance-review) · [Original review](../src/episodes/003-mascot-intro/KWK-11B-implementation-and-review.md)

Use `KWK-Mascot-CinematicV1Review` to inspect the internal artwork integration at 1080p. Compare the early and late greeting frames as well as the joined hold, and check live eye magnification in both stage orientations. Use the review's `backdrop` prop to verify bulb transmission and confetti contrast before choosing an episode setting. [Cinematic review commands and props](VISUAL-ASSET-CATALOG.md#kwk-11b3c2-cinematic-integration-review)

For continuous narration-aligned acting, set a mode on each continued cue. Start with the narrative intent and use the existing preset, gaze, acting, gesture and travel fields to direct that beat. Reserve intervals for hand contact or lens pickup and release before starting another walk. Use camera cues around those intervals and put captions or essential content in screen space. Run `npm run mascot:qa -- --performance-review` for the review's sampled framing and motion checks. Look at contact and walk excerpts at playback speed and record separately any approved dramatic hold. [Review configuration](../src/mascot/mascot-performance-review.ts) · [Performance modes](MASCOT_CAPABILITY_REFERENCE.md#kwk-11b3c3-continuous-performance)

### Facial acting (KWK-10G)

Use `acting: {}` in a narration cue to select the corresponding preset emotion, or supply an emotion explicitly. This example uses observation for a face-only reaction. `gaze` is a normalized scene point and combines with the expression's own gaze. Use the existing preset, `gestureAt`, `pointAt` and `accessory` fields to coordinate body motion or props.

```json
{
  "id": "understands-the-cue",
  "at": 0.7,
  "duration": 2.4,
  "preset": "observation",
  "gaze": { "x": 0.64, "y": 0.38 },
  "acting": { "from": "thinking", "emotion": "realization", "intensity": 1, "onset": 0.95, "hold": 1.1, "release": 0.28 }
}
```

| Option | Default and meaning |
| --- | --- |
| `emotion` | Preset emotion in a narration cue, or `neutral` in a direct mascot call. |
| `from` | `neutral`. Use a previous pose for an authored geometry transition. |
| `intensity` | 1. Range 0–1.25, with 0 neutral, 0.5 subtle and 1.25 exaggerated. The top-level `intensity` controls body motion separately. |
| `onset` | Emotion-specific seconds. Surprise takes 0.13 s, Discovery 0.31 s and Realization 0.95 s by default. |
| `hold` | Seconds at the target or settling pose. Defaults to the time between onset and release. |
| `release` | 0.28 s to return to neutral. Set 0 to hold the target through the end of the appearance. |

Explicit phases must fit the cue. The sampler proportionally shortens the envelope if the available frame window is shorter. A cue that omits `acting` uses the legacy pose.

Supported emotions are Neutral (`neutral`), Greeting (`warm`), Happiness (`happy`), Curiosity (`curious`), Thinking (`thinking`), Confusion (`confusion`), Investigation (`investigation`), Realization (`realization`), Surprise (`surprised`), Discovery (`discovery`), Concern (`concern`), Sadness (`sadness`), Amusement (`amusement`), Celebration (`excited`) and Satisfaction (`satisfaction`).

Choose the emotion from the narration's meaning and the mascot's role in the moment. For a question, curiosity usually follows the object of interest. Thinking can hold an upward glance while the narrator works through the answer. For an insight, begin the gradual Realization before a nod or bulb. Use Surprise for sudden shock and Discovery for the pleasure of finding something. In a quiet or sad passage, use a restrained face and a stable body to give the narration room.

Start around 0.5–0.75 facial intensity for a supporting reaction or 1 for a prominent beat. Adjust after seeing the face at its actual screen size. Place `gaze` on the story object while the character examines it, or omit it when the emotion's default gaze tells the story. Set `gestureAt` where the gesture should follow the emotional onset, and reserve a release before the next appearance. Keep gestures and accessories within the registry's pairings. Review the face on the narration cue, at its hold and as it releases, with the final picture and voice timing. [D2 scenario, gesture and asset index](VISUAL-ASSET-CATALOG.md#final-cinematic-integration-kwk-10g-d2)

To add an emotion, author its pose and onset in [mascot-acting.ts](../src/mascot/mascot-acting.ts), register its ID in [the capability registry](../src/mascot/mascot-registry.json), and update the blind order in [mascot-expression-review.ts](../src/mascot/mascot-expression-review.ts). Re-run checks and regenerate the focused assets. Record a viewer's guesses before consulting the separate answer key. Review the onset and settling alongside the held poses. The 15 R1 emotions are accepted for cinematic integration. The revised D2 master awaits a separate human picture decision. [Review assets and commands](VISUAL-ASSET-CATALOG.md#facial-expression-review-kwk-10g)

### Visual self-review and corrections

Render one still for each distinct performance and sample prop contact before, during and after the gesture. Start at half scale. Use a full-scale still or a crop when a hand, text or edge needs closer inspection. Render only the affected frame range for motion. Use the [catalog commands](VISUAL-ASSET-CATALOG.md#production-rehearsal-kwk-10f) and combine the stills with `python scripts/mascot-contact-sheet.py <output.png> <still1.png> <still2.png> ...` when Pillow is available. Save review outputs under `renders/`.

Visually check whether the hand grips the prop throughout motion, layers cross naturally, anatomy and character identity stay consistent, gaze and gestures support the spoken beat, and captions and important artwork remain clear. Check Tamil text in the actual frame when used. Check whether the treatment fits the cultural context and the episode's art direction. Record frame or time references for issues. Technical QA covers the declared bounds and parameters. Report visual QA as pending when the reviewer cannot inspect the images or motion.

Implement and self-review. Make one targeted correction when needed, then one alternative correction if the issue persists. If both attempts fail, explicitly choose a registered fallback, validate it and review it, or defer the interaction. A held-book request falls back to a prop-free explanation when there is a point target, or quiet observation when there is none. Escalate an essential storytelling defect, a missing approved fallback, a significant identity change, unresolved cultural or rights questions, or an agreed resource budget overrun. Retain validated additions with evidence and the relevant approval record before making them selectable. Use the [handoff checklist](KWK_HANDOFF.md#kwk-10f-approval-and-provenance) for gate decisions.

Rules: the mascot is silent and never replaces Mother's narration; keep it optional and context-sensitive; no new dependency, image generation per expression or 3D path without explicit approval; each gate needs a named human reviewer, date and recorded decision; a permanent-anchor change creates a new identity version.

The future **KWK-10S** 20–25 second introduction can sequence expressions, props and transitions with the same cue and accessory tracks at portrait dimensions. Author its official branding and any audience naming prompt with the short's own production decisions.

## 9. Documentation and context policy

The living documentation set is the root [README](../README.md), [ARCHITECTURE](ARCHITECTURE.md), this playbook, the [VISUAL-ASSET-CATALOG](VISUAL-ASSET-CATALOG.md) and [KWK_HANDOFF](KWK_HANDOFF.md). The [episode registry](EPISODE_REGISTRY.md) is an exempt registry; [AGENTS.md](../AGENTS.md) is the required agent instruction file. Episode-owned guides, storyboards, approval records and machine-readable manifests stay with their episode.

- Read `KWK_HANDOFF.md` first for current state and blockers. Then read only the sections of other documents relevant to the task.
- Do not load every document automatically, and do not dump large manifests, binary data or unnecessary tool output into context.
- Source code and tests are the authority for implemented behaviour; documentation records contracts, decisions and state.
- Update an existing living document instead of creating a new milestone file. Keep handoffs concise and actionable, and preserve decisions without repeating whole specifications.
- Historical phase documents are recoverable from Git history. Do not create archive directories containing copies of them.

## Storage and troubleshooting

| Symptom or storage question | Action |
| --- | --- |
| Webpack rejects a Windows temp path containing `!` | Use a writable workspace-local temp folder. In PowerShell run `New-Item -ItemType Directory -Force .cache/kwk-remotion-temp`, set `$env:TEMP = (Resolve-Path .cache/kwk-remotion-temp).Path` and `$env:TMP = $env:TEMP` in that shell, then retry. The path itself must be free of `!`. If it still fails, bundle with `npm exec -- remotion bundle src/index.ts --out-dir=.cache/remotion-bundle` and pass the bundle's absolute path as the entry to `remotion compositions`, `render` or `still`. |
| Remotion bundles but cannot connect to Chromium | Check that the installed local browser starts and the execution environment permits localhost loopback. `EACCES` on a Chromium WebSocket in a sandbox indicates a local access issue. Run in a shell with loopback permission. |
| Media probe fails, or CLI cannot find a tool | Check `npm exec -- remotion ffmpeg -version`. Use an installed standalone FFmpeg and FFprobe for media analysis if the bundled command fails. Use `npm exec -- remotion browser ensure` when Chromium is missing. |
| Reviewer shows the wrong episode, lost progress, or a busy port | Pass the correct repo-relative config and reopen the same browser profile, input revision and port. Pass `--port <number>` for another concurrent session. Keep completed approvals in the exported JSON. |
| Audio mismatch or cue drift | Compare the audio hash to the transcript and cue export, verify decoded duration and time origin, then re-audition transitions. Update dependent artifacts and obtain fresh approval when inputs change. |
| Render exhausts memory | Start with the configured single worker and crop the frame range or reduce preview scale. Raise concurrency only when local memory supports it and the episode render needs it. |
| Fresh checkout lacks the master, review evidence or tools | Tracked source and fixtures live in `src/` and `public/`. `renders/`, `exports/`, `out/`, `.cache/` and `node_modules/` are ignored, with `renders/.gitkeep` retained. Restore required approved files and local helpers from the archive, verify backup checksums and use the documented setup to recreate regenerable artifacts. |
| Cache or review data needs cleanup | Close active media jobs, inspect exact candidate paths and dependencies, verify the master backup and obtain approval before removing files. Preserve source media, approval JSON, the exact approved master and selected evidence. [KWK-07 cleanup plan](../src/episodes/001-pillayar-suzhi/KWK-07-CleanupPlan.md) |
