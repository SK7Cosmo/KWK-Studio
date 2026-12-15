# KWK Studio handoff

KWK Studio is the local, reusable video-production workspace for **Koffee with Kamala**, a Tamil YouTube channel whose approved branding spans spirituality, cooking, home hacks, history and more. Pillayar Suzhi established the workflow with a spiritual topic. The engine supports future topics and palettes without carrying that episode's creative decisions forward as defaults.

## Start here

1. Read [AGENTS.md](../AGENTS.md) and this handoff. Check the current branch, dirty files and worktrees before editing: `git status --short --branch`, `git log -5 --oneline`, `git worktree list`.
2. Read only the sections of the other living documents that the task needs. Choose the **KWK-ENG** workstream for shared infrastructure or **KWK-EP** for an individual episode.
3. When using a different account, confirm repository access. Check for the episode's tracked inputs and local archives. A fresh checkout has source, fixtures and approved Pillayar Suzhi inputs; the delivery MP4, installed tools, browser review drafts and generated evidence may need a separate restore or setup.

| Source | What it owns |
| --- | --- |
| [Architecture](ARCHITECTURE.md) | Source boundaries, composition registration, engines, rendering, data contracts and mascot system architecture |
| [Production playbook](PRODUCTION_PLAYBOOK.md) | [Episode workflow and approval gates](PRODUCTION_PLAYBOOK.md#episode-production-workflow), [reusable templates](PRODUCTION_PLAYBOOK.md#reusable-production-templates), setup, transcription, artwork, mascot workflow and QA |
| [Visual asset catalog](VISUAL-ASSET-CATALOG.md) | Studio IDs, reusable assets, scene references, branding, mascot identity/provenance and supported customization |
| [Episode registry](EPISODE_REGISTRY.md) | Per-episode status, publication evidence, approved decisions and outstanding work |
| [EP03 final narration and production guide](../src/episodes/003-mascot-intro/KWK-11A-narration-and-direction.md), [artwork manifest and closure](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#kwk-12f-closure) | EP03 source and delivery clocks, approved staging, artwork and capability disposition, reproduction and archive evidence |
| [Pillayar Suzhi episode guide](../src/episodes/001-pillayar-suzhi/EPISODE.md), [storyboard](../src/episodes/001-pillayar-suzhi/STORYBOARD.md) and linked reports | Episode-specific inputs, timing, approvals and delivery evidence |

## Shared production baseline · 11 December 2026

**Production-ready · temporarily in maintenance mode.** KWK-13A closes planned development and records the workflow for the next episode.

- The production baseline is `master` at `3c90d4e` (PR #7, approved EP03 implementation and KWK-12F closure). GitHub `master` matched at the start of KWK-13A, and the EP03 feature branch was absent on GitHub. [Closure audit](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#kwk-12f-closure)
- EP01 is released, EP02 has approved content with verified branded delivery, and EP03 is production complete with its human-approved encoded master. In KWK-13A, all three exports and their corresponding archive copies matched the registered SHA-256 values. The registry owns master locations and publication records. [Episodes](EPISODE_REGISTRY.md)
- Stable capabilities include the episode scaffold, local Remotion Studio and rendering, reusable illustration and typography engines with Tamil fonts, listening cue review, official branding assembly, and delivery timing reports. [Architecture](ARCHITECTURE.md#input-and-output-flow) · [Shared assets and components](VISUAL-ASSET-CATALOG.md#choose-assets-for-a-new-episode)
- EP03 uses the authored Tamil room, E02 tabletop and E07 route, the reusable six-topic pack and canonical v02/R2 mascot. Use the final scene map for the peek, hospitality, face reveal before branding, staged greeting, rich personality, supporting topic grid, naming and farewell. [Narration-to-picture map](../src/episodes/003-mascot-intro/KWK-11A-narration-and-direction.md#story-and-performance) · [Final artwork and capability use](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#final-artwork-and-capability-use)
- Use the project scripts and original narration for local production. Groq Whisper Large V3 is the default transcription backend and whisper.cpp is the explicit offline option. The CLI, raw outputs and provenance are documented. [Transcription workflow](PRODUCTION_PLAYBOOK.md#2-transcription-and-cue-proposals)
- Keep originals, approved masters, review anchors, and transcripts with their archive records. Generate new renders into review paths or a separate reproduction folder. Reclaim verified scratch caches after checking active inputs and retained evidence. [EP03 reproduction](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#reproduce-the-full-hd-render) · [EP03 cleanup](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#kwk-12f-closure)

## Historical project baseline · 8 December 2026

- Earlier snapshot on `master`, HEAD `b71cc32` ("docs: define KWK mascot architecture and canonical identity brief"). Remote `https://github.com/SK7Cosmo/KWK-Studio.git`. The working tree holds uncommitted mascot documentation, prepared and reconstructed mascot assets, the mascot runtime and previews, mascot validators, a branding reference, and this documentation consolidation. Nothing was staged or committed at that snapshot.
- **Verification:** `npm run typecheck` passed; `npm test` passed **69 tests in 12 files**; `npm run compositions` listed **50 compositions** with unchanged key durations: `PillayarSuzhiEpisode` 6,677 frames, `Generations-Content` 12,455, `Generations-Episode` 12,536, plus the new `KWK-Mascot-Neutral` 180 and `KWK-Mascot-RigDemo` 360. `git diff --check` passed after the documentation edits.
- The engine has completed one approved long-form release (Pillayar Suzhi, tag `v1.0.0`) and Episode 02 Generations has an approved content cut and verified branded Full HD delivery. Episode 02 already tests reuse boundaries; the next episode should test the scaffold and palette contracts.
- Baseline environment notes: Node 26.3.0 / npm 11.16.0 were used for the December verification on Windows. Windows rendering used a workspace-local temp directory and Chromium loopback access. See [troubleshooting](PRODUCTION_PLAYBOOK.md#storage-and-troubleshooting).

### KWK-09B transcription evidence (uncommitted closure checks)

- The Groq request was inspected against the Episode 02 response shape. No prior request parameters were recorded, so exact parity is not provable, but the endpoint, `whisper-large-v3`, Tamil language, `verbose_json`, segment timestamps and multipart upload are compatible. `GROQ_API_KEY` is read only from the environment and is absent from this session and Git.
- ffprobe from the retained FFmpeg 9.1 build independently measures the narration at 415.152000 s versus the provider's 415.15199872 s. The CLI accepts `--ffprobe` or `FFPROBE_PATH` and labels provider-sourced duration in normalized output and provenance instead of treating it as measured.
- The current narration equals the HEAD blob and the only historical blob (`4CF1E237…`); at zero lag its audio correlates 0.9995 with the approved branded master (`F9DB893A…`). The older `9F6807AB…` record has no matching artifact and remains unexplained.
- Branded smoke renders covered intro-to-content, hold-to-dissolve-to-outro, and the final frame.

## Completed milestones

| Milestone | Evidence and outcome |
| --- | --- |
| KWK-01–03 | `2f6d6e6` established local Remotion, two canvas formats, frame-based animation, Tamil fonts, theme presets and optional branding. `4efce3a`, `92b060e` added eight shared animation engines, previews and timing tests. `79790a7` implemented the twelve Pillayar Suzhi scenes. |
| KWK-04 / 04A | `3c2a843`, `813a302` assembled and finalized the approved visual review cut; `04e8a2f` added the reusable coffee set; `75da015` corrected S05 trunk orientation. Tags `kwk-04-complete`, `kwk-04a-complete`. |
| KWK-05 series | Shared reviewer produced 12 listening-approved outer cues; narrated expansions, optional branding and final QA recorded in [05B](../src/episodes/001-pillayar-suzhi/KWK-05B.md), [05C.1](../src/episodes/001-pillayar-suzhi/KWK-05C.1.md), [05C.2](../src/episodes/001-pillayar-suzhi/KWK-05C.2.md), [05D](../src/episodes/001-pillayar-suzhi/KWK-05D.md), [05F](../src/episodes/001-pillayar-suzhi/KWK-05F.md). KWK-05E audio treatment was skipped by decision. |
| KWK-06A / v1 | Developer approved the 1080p master; local master matched the delivery SHA-256 in the [production report](../src/episodes/001-pillayar-suzhi/KWK-06A.md). `45917f2` captured release source and reports; tag `v1.0.0`. |
| KWK-07 / 08 | [Archival report and inventory](../src/episodes/001-pillayar-suzhi/KWK-07.md); approved cleanup removed 119 paths / 6.54 GB of build, preview, Whisper and derived audio, retained production evidence and verified masters/sources by SHA-256. |
| KWK-09A / 09B | 09A visual-intelligence audit, production design, benchmark specification and lean plan accepted as a design baseline (benchmark not run; no manifest extension). 09B `npm run transcribe` and `npm run delivery:timing` implemented and merged (PR #3): Groq Whisper Large V3 default, raw/normalized/provenance output, validation, explicit whisper.cpp fallback, chapter conversion. |
| KWK-10A/B.1/B.3/C | Mascot system design, roadmap, artwork specification, prototype audit, identity brief and rubric complete. Canonical identity 1.0.0 visually approved; G1 administration open. Component plan complete; KWK-10C.2 preparation complete pending human review. KWK-10C.3 review-only hybrid 2.5D runtime reconstruction implemented with two preview compositions; G2 not opened. |
| KWK-11B.3C.3R1 | **COMPLETE — HUMAN APPROVED** on 11 December 2026. The approved 65-second reel is the canonical mascot performance reference. [Approval and closure](../src/episodes/003-mascot-intro/KWK-11B3C2-integration-report.md#kwk-11b3c3r1-final-cinematic-polish) |
| KWK-12D.3C / KWK-12E | The developer approved the EP03 review clippings and froze the edit on 11 December 2026. The integrated Full HD publishing master and its checksum are registered. [EP03 master registry](EPISODE_REGISTRY.md#ep03-final-master-registry) |
| KWK-12F / KWK-13A | EP03 cues and archival evidence reconciled. KWK-13A completed the retrospective and adopted narration-first pre-production with a human pre-artwork gate. [Closure audit](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#kwk-12f-closure) · [Retrospective](#production-retrospective) |
| KWK-14A | EP04 Banking KYC intake, narration analysis, art assessment and cinematic storyboard approved for production. [Checkpoint and approvals](../src/episodes/004-banking-kyc/EPISODE.md#creative-review-gate) |
| KWK-14B | EP04 visual kit and Full HD showcase implemented on the existing episode branch. Owner approved the 75.5-second visual review. [Approval record](../src/episodes/004-banking-kyc/EPISODE.md#kwk-14b-visual-review-gate) |
| KWK-14C | EP04 assembled on the approved source clock and held at the full episode human review gate. [Episode review and verification](../src/episodes/004-banking-kyc/EPISODE.md#kwk-14c-episode-review-gate) |
| KWK-14C.1 | EP04 cinematic revision with a human-led opening, twenty artwork plates and a distributed mascot performance. [Creative approval gate](../src/episodes/004-banking-kyc/EPISODE.md#kwk-14c1-human-creative-approval-gate) |
| KWK-14C.2 | EP04 mascot choreography and expression refinement on the approved KWK-10H rig. The owner deferred watermark resolution and retained all twenty originals. [Performance coverage and approval gate](../src/episodes/004-banking-kyc/EPISODE.md#kwk-14c2-human-creative-approval-gate) |
| KWK-14C.3 | Superseded Cloudflare experiment. Reference-image generation and integration succeeded. Later review found anatomical defects. [Experiment evidence](../src/episodes/004-banking-kyc/EPISODE.md#kwk-14c3-superseded-cloudflare-experiment) |
| KWK-14C.4 | The owner selected the Gemini KWK-14C.2 cut. Source artwork and framing were restored, and the existing branded master was verified. Final owner approval is pending. [Production closure](../src/episodes/004-banking-kyc/EPISODE.md#kwk-14c4-production-closure) |

## Current workstreams

| Workstream | State | Next |
| --- | --- | --- |
| **KWK-ENG** | KWK-15B.2 is complete on `feat/kwk-15b-mascot-v2`. The owner visually approved the choreography demo on 15 December 2026 and requested more breathing room and a slightly slower, narration-driven cadence in episodes. The workflow uses the existing cue layer and the approved V2 pack. | Ready for manual commit and merge. Apply the [episode pacing guideline](PRODUCTION_PLAYBOOK.md#narration-aligned-choreography) in future production. [Approval and verification](VISUAL-ASSET-CATALOG.md#narration-aligned-choreography-demo-kwk-15b2) |
| **KWK-EP** | EP04 Banking KYC is production complete and published per the owner. PR #9 merged at `aa0f9d1`. | Record the public watch URL and date when supplied. [EP04 closure](../src/episodes/004-banking-kyc/EPISODE.md#kwk-14c4-production-closure) |
| **Mascot provenance (KWK-10)** | V1.0 uses the approved R2 face. Historical formal G1–G4 and G6 records and public-use clearance remain open. | Record those decisions in their existing ledger when applicable. [Approval and provenance](#kwk-10f-approval-and-provenance) |
| **Visual intelligence (KWK-09A)** | Design only; benchmark blocked. | Provider access, paid approval and cleared references, then run B01–B06/D1–D3. |
| **Publication** | User publishes manually. Episode 01 watch URL/date still unverified; Episode 02 publication metadata may be pending. | Record confirmed URLs and dates in the registry. |

## Post-EP04 roadmap

- **KWK-15A** Opening Hook & Creative Direction is deferred until the next episode's content is final.
- **KWK-15B.1** The v02 opt-in arm track covers G01–G14 and V01–V02. The master includes both sides for one-handed gestures, mirrored placement, combined expression and accessory performances, and an episode-size passage. [Architecture and coverage](ARCHITECTURE.md#modular-hand-and-arm-gestures--kwk-15b1) · [Review status](VISUAL-ASSET-CATALOG.md#mascot-v2-master-showcase)
- **KWK-15B.2** Use the [required narration pass and utilization review](PRODUCTION_PLAYBOOK.md#narration-aligned-choreography) in future episodes. The demo uses existing art and the local Remotion track. Extend the library only for a concrete episode cue.
- **Artwork tooling** The Cloudflare experiment remains archived with EP04. [Experiment record](../src/episodes/004-banking-kyc/EPISODE.md#kwk-14c3-superseded-cloudflare-experiment)

## Production retrospective

The developer's governing lesson from EP03 is to give priority to the episode's crux and sketch the overall flow before generating artwork. The episodes show several successful ways to put this into practice.

| Work | Documented evidence | Production lesson inferred from the record |
| --- | --- | --- |
| **EP01 · Pillayar Suzhi** | Reference-traced geometry and staged reveals supported the narrated explanation. The same coffee set framed morning and evening. Listening approval established 12 outer cues, later phrase-level expansion added picture beats, and the approved renderer carried into the branded master. Review corrected the S05 trunk orientation and checked the correction in the encoded output. [Storyboard](../src/episodes/001-pillayar-suzhi/STORYBOARD.md) · [Narrated assembly](../src/episodes/001-pillayar-suzhi/KWK-05D.md) · [Master verification](../src/episodes/001-pillayar-suzhi/KWK-06A.md#picture-and-branding-verification) | Treat supplied cultural references and listening decisions as durable anchors. Reuse illustration and review compositions. Inspect the defining visual details early, then confirm them in the master. |
| **EP02 · Generations** | The opening introduces the workshop and the Pillayar Suzhi callback, gives the audience letters and WhatsApp as concrete contrasts, then operates the Time Machine to reach 1928. Portal transitions orient the viewer across cohorts. The familiar workshop and controls return for 2026 and the workshop hosts the closing prompts. The art plan reused the approved opening pack and SVG layouts while specifying new layers where needed. [Storyboard](../src/episodes/002-generations/STORYBOARD.md) · [Opening implementation](../src/episodes/002-generations/scenes/S01Opening.tsx) · [Artwork plan](../src/episodes/002-generations/artwork/ARTWORK-PRODUCTION-MANIFEST.md) · [Encoded picture review](../src/episodes/002-generations/KWK-02F-FINAL-PRODUCTION-REPORT.md#episode-integration-and-picture) | The Time Machine gave the audience a reason to move between eras and a familiar visual place to return to. That storytelling device provided a clear brief for controls, transitions and period artwork and made reuse part of the story. |
| **Mascot and cinematic capability** | The v02/R2 appearance and continuous performance reel established an approved reference. Human review targeted the greeting hand transfer and discovery lighting. The approved capability set covers gaze, facial expression, short grounded walks, gestures and selective accessories, with Rich and Supporting modes. Held book, complex prop handling and body turns were deferred. [Approved performance and limits](../src/episodes/003-mascot-intro/KWK-11B3C2-integration-report.md#kwk-11b3c3r1-final-cinematic-polish) | Use the reel and a cue-specific preview for shared changes. Select performance and accessories for a spoken beat, and carry approved fallbacks forward when they serve it. |
| **EP03 · Opening and staging remediation** | Review accepted improved spacing but declined an opening with a question mark, repeated wide views, static inserts, a blank-card hold and a fade-based entrance. The next storyboard tied the peek, hospitality and reveal to the spoken welcome and saved the naming question for later. R2 used an authored room after the visible Gemini mark on E01 was flagged. Shared table coordinates grounded the coffee, notebook and card and kept the mascot's foot lane clear. [Opening review and overlap audit](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#kwk-12d3a-opening-and-composition-review) · [Narration-first revision](../src/episodes/003-mascot-intro/KWK-11A-narration-and-direction.md#kwk-12d3a-r1-narration-first-opening-reconstruction) · [R2 review](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#kwk-12d3a-r2-revised-opening-and-reveal) | Lock what the viewer should discover and when before commissioning or animating the opening. Block with actual art early enough to catch perspective, contact, gesture clearance, watermark and text issues. An art pack can be reusable even when one plate fails the needs of a specific shot. |
| **EP03 · Performance review and closure** | Review of four clippings isolated personality, imagination, naming and farewell. Corrections included Tamil wrapping, gesture and foot framing, prop clearance and persistent topic labels. The creative freeze fixed the R2 opening and approved clippings. Final QA compared the encode with those picture references and source audio. KWK-12F reconciled the cue records, verified master copies and removed disposable bundles and scratch. [Performance audit](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#visual-engagement-and-spatial-audit) · [Creative freeze](../src/episodes/003-mascot-intro/KWK-11A-narration-and-direction.md#kwk-12d3c-creative-freeze) · [Master and closure](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#kwk-12d3c-and-kwk-12e-final-integration-and-master) | Give reviewers a focused excerpt and the exact decision to make. Verify Tamil at delivery size and retain approved excerpts with hashes. Reuse art and acting capabilities and reserve generation for the remaining shot requirements. Targeted previews and free-first routine agent work can reduce AI credit use. The records do not quantify credit savings. |
| **EP04 · Artwork fallback and closure** | The Cloudflare reference experiment produced a complete alternate cut. Later anatomical review led the owner to choose the existing Gemini cut. [Artwork findings](../src/episodes/004-banking-kyc/artwork/ARTWORK-PRODUCTION-MANIFEST.md#kwk-14c4-lessons-from-the-experiment) · [Closure](../src/episodes/004-banking-kyc/EPISODE.md#kwk-14c4-production-closure) | Keep generation and selection human-controlled, inspect each image individually at full resolution and regenerate only failed plates. Keep engine experiments off the delivery schedule. Prioritize the opening hook and narration-aligned beats over artwork count. Give the mascot a specific job in each beat and keep the educational content clear. |

## Mascot KWK-CH-001

Identity version **1.0.0**: an original anthropomorphic South Indian filter-coffee tumbler nested with a davara, warm brushed brass, expressive brown eyes, gentle smile, two arms with rounded hands, two short legs, coffee/foam and curling steam. Name deferred. The developer selected **Filter Coffee Classic → Faithful Recreation → the standalone master reference** for historical design `v01`.

- **G1 is NOT administratively closed.** Visual approval is recorded separately. Of 10 checklist items, 1 is satisfied. Open: named reviewer, review date, completed rubric or signed rationale, visual-appeal floor evidence or written override, Tamil cultural note or written `needs-review` acceptance, rights/provenance (creator, owner, licence, permitted uses), explicit watermark disposition, no unresolved critical defect, signed `approved` decision. Reference rights are unresolved and the C2PA-recorded visible watermark is preserved. No score, cultural clearance or licence has been invented.
- **KWK-10C.2 preparation** remains pending human review: 15 review plates (1 body, 4 vessel, 10 rig) from three developer-supplied sheets, 1,562,622 bytes, manifest at `public/shared/mascot/characters/KWK-CH-001/v01/prep/manifest.json`, validated by six tests. The candidate plates still have no semantic role, anchor or z-order in the prep manifest.
- **KWK-10C.3 review-only runtime reconstruction** is implemented in `src/mascot/`: registry `mascot-registry.json` (`kwk-mascot-registry/1`, status `review-only`, G2 `not-opened`), hybrid component `KWKCh001Mascot.tsx`, pure performance helpers `mascot-animation.ts`, and previews `KWK-Mascot-Neutral` (180 frames) and `KWK-Mascot-RigDemo` (360 frames) at 1920 × 1080, 30 FPS. Nine derived RGBA plates (449,492 bytes) sit under `public/shared/mascot/characters/KWK-CH-001/v01/reconstruction/`. Nineteen anchors are recorded; davara front/back share canvas and `davaraCenter`; hands are separate from arms. The rest pose recomposes to the neutral plate with mean alpha difference 0.005. Idle, seeded blink, right-arm wave, davara settle and procedural steam are frame-driven. Rights remain unresolved and no G2 approval is claimed.
- **KWK-10D animation showcase** is implemented for human G3/G4 review on local branch `feat/kwk-mascot`, based on `a461f9e`. The standalone review reel and stills are under `renders/kwk10d/`. [The catalog](VISUAL-ASSET-CATALOG.md#animation-showcase-kwk-10d) records the Studio ID, render command and visual changes. Expression and animation approvals are pending. Typecheck, 71 regression tests and registration of 51 compositions passed. The 36-second MP4 was verified at 960 × 540 and 30 FPS; 1080p stills and sampled motion cover both backgrounds.
- **KWK-10E cinematic integration and G5.** On 8 December 2026 the developer approved all KWK-10E visual capabilities except the handheld book. The handheld book is **deferred and unapproved** after visual review. The runtime permits the existing book artwork as a scene illustration and skips legacy hand-anchored book cues. The shared hand rig and approved magnifier remain available. The magnifier replaces the book in the cinematic lesson. [The catalog](VISUAL-ASSET-CATALOG.md#cinematic-integration-kwk-10e) links the final lesson clip, portrait preview and earlier review media.
- **KWK-10F readiness.** The shared cue layer, 11 presets, CLI validation and two-format rehearsal are implemented. The synthetic timing exercise records a deferred-book rejection and applies the prop-free explanation fallback. G6 is ready for human review and the character remains review-only. [Workflow](PRODUCTION_PLAYBOOK.md#8-mascot-production-workflow) · [Rehearsal evidence](VISUAL-ASSET-CATALOG.md#production-rehearsal-kwk-10f)
- **Final G5 verification.** Typecheck, all 80 tests and `git diff --check` passed. The corrected cinematic lesson rendered as a 6-second silent excerpt at 960 × 540 and 30 FPS. The review frame shows the magnifier secured in one hand while the other points.
- **KWK-10R master reference.** `KWK-Mascot-MasterShowcase` assembles the registered mascot performances and corrected magnifier in one silent Full HD composition with official KWK bookends. The [catalog](VISUAL-ASSET-CATALOG.md#master-mascot-reference-showcase-kwk-10r) records the verified render, checksum, contact sheet, coverage and PowerShell reproduction command. This is internal review material pending formal decisions and rights clearance.
- **KWK-10G facial acting.** The developer accepted all 15 R1 facial performances for cinematic integration. D2 coordinates their onset, hold and release with the original cinematic choreography, plus five supplementary beats. The new Full HD cut and timestamped index are in the [catalog](VISUAL-ASSET-CATALOG.md#final-cinematic-integration-kwk-10g-d2). Future episodes can select the vocabulary via the existing opt-in narration cue field. Record the final human picture decision before replacing the original master.

- The KWK-10H freeze retired the legacy prototype pack from the runtime tree. The earlier review files remain in Git history.
- Canonical reference: `public/shared/mascot/characters/KWK-CH-001/v01/reference/KWK-CH-001-master-reference-v01.png`, SHA-256 `eee109bd1986b408215186e8b5863f97cb71a9f9001563d8e29ee07cf25128e4`.
- Full identity, provenance, prepared inventory and open reconstruction tasks: [catalog](VISUAL-ASSET-CATALOG.md#mascot-kwk-ch-001). System design: [architecture](ARCHITECTURE.md#mascot-system-kwk-ch-001). The detailed [canonical identity record](KWK-10B3-canonical-mascot-identity.md), [G1 approval record](KWK-10B3-G1-approval-record.md) and [KWK-10C component asset plan](KWK-10C-component-asset-plan.md) are retained as the active mascot records because they are uncommitted evidence and the reference metadata points to them.

### KWK-10H canonical redesign

The developer chose [the new supplied reference](../public/branding/Mascot%20Reference.png) for future episodes. `v02` is the default for new uses and `v01` reproduces historical mascot compositions. The existing 15 emotions, 12 scenarios, gesture choreography and accessory coverage feed the redesigned rig. The original story book remains a standalone illustration. **Ready for human redesign review.** Typecheck, 100 tests, Studio registration and the review-media checks passed. [Asset provenance and review package](VISUAL-ASSET-CATALOG.md#canonical-redesign-kwk-10h)

**KWK-10H-R1 ready for facial realism review.** The focused `v02` candidate adds reference-derived surface texture and an anatomical limit on the lip envelope. Review the five requested poses and their transitions beside the reference before tuning the rest of the acting vocabulary. The Full HD master awaits the redesign decision. [Review package](VISUAL-ASSET-CATALOG.md#facial-realism-review-kwk-10h-r1)

**KWK-10H-R2 visually approved by the developer.** The developer accepted the R1 eye realism and nose-to-mouth spacing. R2 restores the canonical width and sculpted lip thickness and applies it across all 15 expressions. The earlier R1 review stays reproducible. [R2 measurements and review package](VISUAL-ASSET-CATALOG.md#canonical-lip-proportions-kwk-10h-r2)

**KWK Mascot V1.0.** The baseline uses `v02` with the approved R2 face and the established cue, accessory and choreography capabilities. Use the human-approved 1,950-frame KWK-11B.3C.3R1 performance reel for future picture comparisons. The 2,925-frame master remains the earlier capability showcase. [Canonical performance reference](VISUAL-ASSET-CATALOG.md#kwk-11b3c3-continuous-performance-review) · [Production cue workflow](PRODUCTION_PLAYBOOK.md#episode-03-cue-configuration)

### KWK-10F approval and provenance

| Record | Verified state | Developer or reviewer action |
| --- | --- | --- |
| G1 · Identity | Visual selection recorded. Formal checklist open. Original Gemini reference retains its visible watermark and C2PA metadata. | Name and date the reviewer. Record the rubric or signed acceptance rationale, appeal evidence or override, Tamil cultural review or written risk acceptance, watermark disposition, resolution of critical defects and signed decision. Confirm creator, owner, licence and permitted uses. [G1 checklist](KWK-10B3-G1-approval-record.md#5-g1-closure-checklist) |
| G2 · Reconstruction | Review-only runtime, derived from the supplied sheets. 15 prepared plates await assignments and human review. | Record a named, dated fidelity decision on the neutral and clean body sources, alignment, anchors, occlusion, edge cleanup, vessel partition, prepared roles and cultural treatment. Resolve open rig/art acceptance issues or record a signed waiver. [Reconstruction notes](VISUAL-ASSET-CATALOG.md#runtime-reconstruction-kwk-10c3) |
| G3 · Expression and gesture | KWK-10D progressed visually. Formal decision unrecorded. | Name and date the reviewer and record the expression and gesture decision, including accepted ranges and hand shapes. |
| G4 · Animation and personality | KWK-10D progressed visually. Formal decision unrecorded. | Name and date the reviewer and record the motion and personality decision against the [animation showcase](VISUAL-ASSET-CATALOG.md#animation-showcase-kwk-10d). |
| G5 · Cinematic integration | Developer approved the visual scope on 8 December 2026 with handheld book deferred. | Retain that scope and record the reviewer's name if needed for the formal gate ledger. The magnifier remains within approved scope. [G5 evidence](VISUAL-ASSET-CATALOG.md#cinematic-integration-kwk-10e) |
| G6 · Production readiness | Workflow implemented and rehearsal ready for review. Human decision pending. | Review timing, layout, fallback and motion in both formats. Record named reviewer, date, decision and any explicit waiver with its reason. [Rehearsal evidence](VISUAL-ASSET-CATALOG.md#production-rehearsal-kwk-10f) |
| Artwork release rights | The reference metadata records Gemini and C2PA, with model, prompt, seed and generation date unrecorded. Three component sheets are developer-supplied with source origin and rights unrecorded. Runtime plates derive from those sheets. | Record the origin, creator, owner, licence, permitted uses and required attribution for each source used by the runtime. Confirm rights for derivatives and public episode, Short and Reel use, or replace any uncleared input and re-review it. G6 technical acceptance and public release clearance require separate decisions. [Reference metadata](../public/shared/mascot/characters/KWK-CH-001/v01/reference/KWK-CH-001-master-reference-v01.json) · [Component manifest](../public/shared/mascot/characters/KWK-CH-001/v01/prep/manifest.json) |

## Active blockers and open decisions

**Mascot approval and rights**

1. G1 administrative items above, owned by the developer and a named reviewer. Do not silently resolve them.
2. Human review of the 15 prepared plates: assign semantic roles, then anchors and z-order against the reference.
3. Decide whether RIG-02–RIG-05 tiles are rig parts or detail panels; separate or accept baked shadows; decontaminate edge colour if needed; confirm davara front/back split and occlusion order. The 10C.3 reconstruction uses a horizontal rim partition and does not claim an independently authored davara front/back drawing.
4. Decide whether to continue with the supplied sheets or use reference-aligned extraction. 10C.3 proceeded with the neutral complete plate as appearance authority and the clean body as the accepted primary body source; both decisions need G2 review.
5. Registry-schema open questions: whether the davara is recorded as an identity companion or a layered body part, the final view set, texture budget, expression ranges, hand-shape set, and the named G2 reviewer/cultural note owner.
6. Human G2 review of the 10C.3 previews: fidelity, eyelid anchor accuracy, limb pivots, davara offset fill (ΔE proxy ~13) and the rights question. Review media is in `renders/kwk10c3/` (Git-ignored).

**Artwork pipeline**

7. Provider access, paid-usage approval, cleared reference material and a recorded benchmark round. Until then KWK-09A stays design-only and no manifest tooling should be built.

**Transcription and media evidence**

8. A live Groq call needs `GROQ_API_KEY` and paid-usage approval. No paid call has been made. The older narration checksum record `9F6807AB…` has no matching artifact and remains unexplained; the current narration matches `4CF1E237…` and correlates 0.9995 with the branded master `F9DB893A…`.
9. Verify separately stored backup copies by SHA-256 before approved archive cleanup. The earlier full-tail branded Generations delivery and sidecar were absent in the cleanup audit.
10. The Groq CLI entry point is [scripts/transcribe.mjs](../scripts/transcribe.mjs). [Transcription setup and backend policy](PRODUCTION_PLAYBOOK.md#2-transcription-and-cue-proposals)
11. Episode 01's public watch URL and exact publication date remain unverified. The release tag date is a Git event, not the publication date.

**Production**

12. Character name, exact colour tokens, approved view set, texture budget, expression ranges, hand set, named G2 reviewer and cultural note owner remain open.
13. EP03 exercises the shared mascot, tabletop and topic artwork contracts. Validate broader scene-template and palette reuse in a future episode.

## Roadmap and next work

The implemented scaffold stays available. Proposed engine work stays deferred during maintenance and resumes only when the developer reopens the workstream or an approved episode calls for it.

| Priority | Item | State |
| --- | --- | --- |
| P0 | Episode scaffold and isolation | Implemented and validated with a disposable fixture and the Pillayar baseline. |
| P0 | Portable production QA | Deferred. Proposed checks cover scene and cue mismatches, missing assets, truncated narration, invalid media metadata, Studio registration, branding combinations and selected visual regression samples. |
| P1 | Episode palette contract | Test with a second episode; shared components, safe margins, unchanged Pillayar defaults. |
| P1 | Reusable scene templates and asset discovery | Extract shared layouts after a second episode proves the interface. |
| P1 | Voiceover-to-storyboard synchronization | Link storyboard IDs, approved cue bounds and optional phrase cues; human listening approval remains mandatory. |
| P1 | Cache and archival tooling | Report sizes, verify backup fingerprints, dry-run cleanup with approval for deletion. |
| P2 | Landscape/portrait thumbnails, rendering efficiency, publishing preparation | After layout/palette contracts; portrait teasers and reels stay manual. |
| P2 | Mascot reuse | Dedicated development complete. Future refinements are incremental and episode-driven. Require a concrete narration cue and direction, reuse the approved capability set first, and validate any shared extension against the episode beat and canonical reel. [Approved baseline and accepted limits](../src/episodes/003-mascot-intro/KWK-11B3C2-integration-report.md#kwk-11b3c3r1-final-cinematic-polish) |

**Mascot baseline:** KWK-11B.3C.3R1 completes the dedicated development sequence. Preserve the approved appearance and existing cue defaults. The older KWK-10 formal gate and rights records remain in the [approval ledger](#kwk-10f-approval-and-provenance). [Episode-driven workflow](PRODUCTION_PLAYBOOK.md#8-mascot-production-workflow)

**Accepted limits.** The mascot's approved short walks use front-facing steps with planted ankles. Body turns, independent knee and foot-roll articulation and complex handheld interactions remain deferred. EP03 retains the accepted shallow room depth in wide shots and estimated fine Tamil phrase onsets. [Mascot limitations](../src/episodes/003-mascot-intro/KWK-11B3C2-integration-report.md#accepted-limitations-and-future-work) · [EP03 final QA](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#final-quality-assurance)

**Artwork tooling.** KWK-09A stays design-only. If explicitly resumed, obtain provider access, paid approval and cleared references, then run the manual benchmark before considering a manifest extension. [Artwork policy](PRODUCTION_PLAYBOOK.md#7-artwork-production-and-provenance)

## Resume production

1. For the next episode, check the current reviewed baseline, select KWK-EP and use Stage A to agree on the crux. Preserve the original recording and record its hash on intake. [Episode workflow and templates](PRODUCTION_PLAYBOOK.md#episode-production-workflow)
2. Sketch the hook, narrative progression, defining moments and close. Obtain human approval of that rough flow before generating episode-specific artwork. Then map the narration, plan and review the mascot choreography, select reusable assets and follow the remaining stages at the level of detail the episode needs. [Rough flow template](PRODUCTION_PLAYBOOK.md#rough-narrative-flow-b)
3. During maintenance, retain approved masters, their verified archives, source inputs and the canonical mascot reel. Record confirmed publication metadata and public-use decisions in their owning records when available. [Episode registry](EPISODE_REGISTRY.md) · [Mascot approval and provenance](#kwk-10f-approval-and-provenance) · [Archival policy](PRODUCTION_PLAYBOOK.md#production-and-archival-policies)

## Parallel workstreams

| Workstream | Owns | Coordinates |
| --- | --- | --- |
| **KWK-ENG** | Shared `src/engines/`, `src/components/`, `src/compositions/`, `src/utils/`, `src/theme/`, `src/illustrations/`, shared reviewer, tooling, common tests and render configuration | Changes affecting an established episode's defaults, output, IDs, props, fonts, media paths or review format need compatibility checks. Obtain explicit approval for an intentional change to approved output. |
| **KWK-EP** | `src/episodes/<id>/`, `public/episodes/<id>/`, episode tests, approved copy and cues, episode visuals and local outputs | Add the episode registration in `src/Root.tsx` and update the registry/catalog. Raise shared changes with KWK-ENG and keep the episode moving on stable APIs. |

- Suggested branches: `codex/kwk-eng/<task-slug>` and `codex/kwk-ep/<episode-id>`, both from the same user-reviewed baseline. Keep shared edits narrow in `src/Root.tsx`, the catalog and the registry. Coordinate before changing shared media, dependency locks, render defaults or the reviewer schema.
- For simultaneous sessions, separate Git worktrees are beneficial: each gets its own branch, checkout, tool state, output paths and dependencies. Use separate listening-review ports with a stable URL per session. Share an approved archive or input copy as read-only data. Sequential work can use one checkout.
- Keep composition IDs, supported props/defaults, approved cue semantics and frame/audio behaviour compatible. Engine changes should be additive or explicitly opted into by a new episode. Sequence the smallest shared dependency ahead of integration and keep unrelated engine work off the episode's critical path.
- Before integration, inspect the diff for cross-workstream edits, run the [common QA checks](PRODUCTION_PLAYBOOK.md#5-qa-and-approval) and recheck registered compositions. For shared changes that affect output, inspect a focused before/after render of the approved episode for narration, branding, timing and Tamil legibility. KWK-EP obtains approval for inputs, cues, picture and release master; KWK-ENG documents compatibility and obtains approval before changing the published baseline.

## Git and agent policy

- The user performs all commits, pushes, merges, pull requests and publication manually. Provide scoped commands for review. Do not commit or push unless the user explicitly directs the workflow.
- Use capable free coding agents for routine implementation and documentation. Reserve premium Codex usage for critical creative implementation, difficult debugging and important delivery. Keep decisions portable across agents in the repository. [Production policies](PRODUCTION_PLAYBOOK.md#production-and-archival-policies)
- Routine production stays local and npm-driven, independent of backends, databases, external AI APIs and cloud rendering. Get developer approval before adding a paid dependency or publishing anything.
- Preserve Kamala's original narration and apply the approved audio and branding policy. [Production policies](PRODUCTION_PLAYBOOK.md#production-and-archival-policies)
- Preserve approved visuals, timing, media and deliverables unless the developer authorizes the specific change. Keep review media in `renders/` and delivery exports in `exports/`.

## Documentation maintenance

- Use **Verified implementation** for behaviour checked against source or tools, citing evidence. Use **Approved decision** for developer-approved policy or creative choices, with the approval record when available. Use **Proposed improvement** for backlog work, **Pending verification** for missing evidence, **Blocked** with the dependency and resume condition, and **Deprecated** with the replacement and retained review use.
- Update this handoff for material changes in maturity, milestones, current work or blockers. Update architecture for source boundaries or contracts, the playbook for workflow and commands, the catalog for visual interfaces/assets/composition IDs/episodes/commands, and the registry for episode inputs, approval, release or archival changes.
- Keep the source of truth with its owner. Link timing code, cue exports and release evidence from summary pages. Date baseline observations, identify branch or tag where relevant, and record concise decisions and open items. Keep session transcripts and credentials out of repository documentation.
- Preserve historical evidence in place. Do not create a new document for each phase; Git history retains superseded phase records. For example, the KWK-05B cue proposals and centred-audio suggestion were superseded by the listening-approved cue sheet and source-audio decision, and the silent KWK-04 transition reel remains a supported visual reference.
- Context policy: read this handoff first, then only relevant sections; never auto-load every file; never dump large manifests, binary data or unnecessary tool output; keep handoffs concise and decisions durable. Source code and tests are the authority for implemented behaviour.

## Session bootstrap

New sessions start from [AGENTS.md](../AGENTS.md) and this handoff. Select the workstream from [Parallel workstreams](#parallel-workstreams), check the branch/dirty files/worktrees, read only the relevant document sections, and keep the original narration, approved episodes, shared contracts and release media intact. The user commits, pushes and publishes manually.
