# KWK Studio handoff

KWK Studio is the local, reusable video-production workspace for **Koffee with Kamala**, a Tamil YouTube channel whose approved branding names spirituality, cooking, home hacks, history and more. Pillayar Suzhi established the production workflow with a spiritual topic. The engine should support future topics and palettes without carrying that episode's creative decisions forward as defaults. [Channel branding inventory](VISUAL-ASSET-CATALOG.md#asset-directory-inventory-and-attribution)

## Start a fresh session

1. Read [AGENTS.md](../AGENTS.md). Run `git status --short --branch`, `git log -5 --oneline` and `git worktree list` in the supplied checkout. Use the current branch and files as evidence for the task.
2. Read the guides below. Choose [KWK-ENG](KWK_ENG_BOOTSTRAP.md) for shared infrastructure or [KWK-EP](KWK_EP_BOOTSTRAP.md) for an individual episode.
3. When using a different account, confirm it has access to the repository. Check for the episode's tracked inputs and any required local archives. A fresh checkout has source, fixtures and approved Pillayar Suzhi inputs. The delivery MP4, installed tools, browser review drafts and generated evidence may require a separate restore or setup. [Production playbook](PRODUCTION_PLAYBOOK.md)

| Source | What it owns |
| --- | --- |
| [Engine architecture](ENGINE_ARCHITECTURE.md) | Source layout, composition registration, rendering and data contracts |
| [Production playbook](PRODUCTION_PLAYBOOK.md) | Setup, repeatable episode production, command recipes, approval and QA gates |
| [Engine roadmap](ENGINE_ROADMAP.md) | Priorities, dependencies and acceptance criteria for proposed work |
| [Visual asset catalog](VISUAL-ASSET-CATALOG.md) and [engine guide](ANIMATION-ENGINES.md) | Studio IDs, assets, supported props, reuse examples and engine techniques |
| [Episode registry](EPISODE_REGISTRY.md) | Episode status, publication evidence, approved decisions and outstanding work |
| [Pillayar Suzhi episode guide](../src/episodes/001-pillayar-suzhi/EPISODE.md), [storyboard](../src/episodes/001-pillayar-suzhi/STORYBOARD.md) and linked milestone reports | Episode-specific inputs, timing, approvals and delivery evidence |

## Baseline on 5 December 2026

Before the handoff edits, the working tree was clean and `master` and the local `origin/master` tracking ref both pointed to `45917f2`, tagged `v1.0.0`. The configured remote is `https://github.com/SK7Cosmo/KWK-Studio.git`. This is a local Git snapshot. The first release tag describes successful end-to-end production and publication. The npm package is private and has its own version in [package.json](../package.json).

The engine has completed one approved long-form release. It has reusable visual primitives and a reusable cue reviewer, with manual episode assembly and release QA. A second episode is the next opportunity to verify the reuse boundaries.

### Verification on 5 December 2026

- `npm run typecheck` and all 17 `npm test` tests passed on Windows with Node 26.3.0 and npm 11.16.0. `npm run compositions` listed 36 compositions, including the branded canonical cut at 1920 × 1080, 30 FPS and 6,677 frames. Windows verification used a workspace-local temp directory and Chromium loopback access. [Troubleshooting](PRODUCTION_PLAYBOOK.md#storage-and-troubleshooting)
- The local delivery file matched the recorded SHA-256, passed a full read-only FFmpeg decode, and matched the expected picture and audio metadata. The narration MP3 matched the cue export checksum. Existing render evidence confirmed the branding handoffs, coffee placement and S05 trunk orientation. The developer-confirmed publication is recorded in the [episode registry](EPISODE_REGISTRY.md).
- Local Markdown paths and heading links, npm script references, all 36 catalog IDs and Git whitespace checks passed. All 15 catalog TSX examples type-checked. The handoff work touched documentation only. Approved sources and the delivery master were checked in place.

## Completed milestones

| Milestone | Evidence and outcome |
| --- | --- |
| KWK-01 | `2f6d6e6` established local Remotion, the two canvas formats, frame-based animation, Tamil fonts, theme presets and optional branding. |
| KWK-02 | `4efce3a` and `92b060e` added eight shared animation engines, previews and timing tests. |
| KWK-03 | `79790a7` implemented the first episode's twelve scenes. [Storyboard](../src/episodes/001-pillayar-suzhi/STORYBOARD.md) |
| KWK-04 and KWK-04A | `3c2a843` and `813a302` assembled and finalized the approved visual review cut. `04e8a2f` added the approved reusable coffee set in S01/S12. `75da015` corrected S05's trunk orientation. Tags `kwk-04-complete` and `kwk-04a-complete` mark the corresponding baselines. |
| KWK-05 series | The shared local reviewer turned transcript proposals into 12 listening-approved outer cues. Narrated expansions, optional branding integration and final QA are recorded in [KWK-05B](../src/episodes/001-pillayar-suzhi/KWK-05B.md), [KWK-05C.1](../src/episodes/001-pillayar-suzhi/KWK-05C.1.md), [KWK-05C.2](../src/episodes/001-pillayar-suzhi/KWK-05C.2.md), [KWK-05D](../src/episodes/001-pillayar-suzhi/KWK-05D.md) and [KWK-05F](../src/episodes/001-pillayar-suzhi/KWK-05F.md). The developer skipped KWK-05E, the planned audio treatment. |
| KWK-06A and v1 | The developer approved the 1080p master. The local master matches the delivery SHA-256 in the [production report](../src/episodes/001-pillayar-suzhi/KWK-06A.md). Commit `45917f2` captured the release source and reports. See the registry for publication evidence. |
| KWK-07 archival and handoff | The [episode archival report](../src/episodes/001-pillayar-suzhi/KWK-07.md) and [inventory](../src/episodes/001-pillayar-suzhi/KWK-07-Inventory.csv) record retention and cleanup preflight. Backup checksum verification and approved cleanup remain open. This handoff establishes the repository entry points and workstream boundaries. |

## Capability matrix

| Capability | Status | Current behavior and boundary |
| --- | --- | --- |
| Episode scaffold and isolation | Verified implementation | `npm run scaffold:episode -- <episode-id> <title>` creates `src/episodes/<id>/` and `public/episodes/<id>/` with a validated, collision-checked `<Prefix>-S01` preview composition, reviewer config, storyboard and episode-owned outputs. Duplicate IDs, reused episode numbers and registered composition prefixes are rejected without writing files. See the [playbook intake](PRODUCTION_PLAYBOOK.md#1-episode-intake) and the [engine roadmap](ENGINE_ROADMAP.md). |
| Local preview and render | Verified implementation | Studio, composition enumeration, MP4 and stills through Remotion. Landscape and portrait foundations exist. Pillayar Suzhi's production and review compositions are landscape. |
| Reusable graphics | Verified implementation | Eight frame-driven engines plus stage, Tamil type, programmatic orbit and filter-coffee illustrations. Episode artwork and complete scenes are mostly episode-local. `src/scenes/` has only a placeholder. |
| Themes | Verified implementation, partial coverage | Shared presets merge overrides. Pillayar Suzhi has local brown-and-gold treatments and expansion-only color props, with fixed colors in some scenes and art. A reusable whole-episode palette contract is proposed. |
| Branding | Verified implementation | Supplied marks and clips are tracked. The shared [production wrapper](../src/components/BrandedEpisode.tsx) adds both official clips around an approved content cut. Shared [episode assembly](../src/utils/episode-assembly.ts) owns the frame arithmetic for the intro, body, hold, picture handoff and outro. Pillayar Suzhi retains its independently optional branding inputs and logo fallbacks. |
| Tamil narration and transcription | Verified implementation for normalization and provenance; live provider call pending credentials | `npm run transcribe` defaults to Groq Whisper Large V3, preserves the raw response, normalized timestamps and provenance, and validates ordering, coverage and gaps. whisper.cpp is an explicit offline fallback; nothing is downloaded automatically and there is no silent fallback. A local reviewer consumes existing transcripts and exports approved cues. A paid live call needs `GROQ_API_KEY` and `--execute`. |
| Storyboard synchronization | Verified implementation for Pillayar Suzhi | The 12 approved speech intervals drive the outer timeline. Internal visual beats and phrase accents are authored in TypeScript and reviewed against the voiceover. New episodes wire their own timelines. |
| Asset discovery and generation | Verified implementation, manual discovery | Markdown catalog, supplied references and TSX artwork. Permissions and attribution for reused source art must be checked. There is no asset generator, searchable index or paid service dependency in routine production. |
| QA and release packaging | Verified implementation, partial coverage | Type checking, 54 unit/regression tests, focused renders and release audit evidence. Media and visual checks are manual or depend on local historical helpers. |
| Publication and derivatives | Approved workflow and pending verification | The user publishes, handles portrait teasers and reels manually, and supplies publication details. Landscape and portrait thumbnail tooling is proposed. See the [episode registry](EPISODE_REGISTRY.md). |

## Parallel workstreams

| Workstream | Owns | Coordinates |
| --- | --- | --- |
| **KWK-ENG** | Shared `src/engines/`, `src/components/`, `src/compositions/`, `src/utils/`, `src/theme/`, `src/illustrations/`, shared reviewer, tooling, common tests and render configuration | Changes that affect an established episode's defaults, output, IDs, props, fonts, media paths or review format require compatibility checks. Obtain explicit approval for any intentional change to approved output. |
| **KWK-EP** | `src/episodes/<id>/`, `public/episodes/<id>/`, episode tests, approved copy and cues, episode visuals and local outputs | Add the episode registration in `src/Root.tsx` and update the registry/catalog. Raise shared changes with KWK-ENG and keep the episode moving on the available stable APIs. |

- Suggested branches are `codex/kwk-eng/<task-slug>` and `codex/kwk-ep/<episode-id>`. Start both from the same user-reviewed baseline. Keep shared edits narrow in `src/Root.tsx`, the catalog and the registry. Coordinate before changing shared media, dependency locks, render defaults or the reviewer schema.
- For simultaneous Codex sessions, separate Git worktrees are beneficial. Each gets its own branch, checkout, tool state, local output paths and dependencies. Use separate listening-review ports with a stable URL per session. Share an approved archive or input copy as read-only data where practical. For sequential work, one checkout is sufficient. This handoff uses the existing checkout.
- Keep composition IDs, supported props and defaults, approved cue semantics, and frame and audio behavior compatible. Engine changes should be additive or explicitly opted into by a new episode. When a new episode requires shared work, make the smallest compatible dependency explicit and sequence it ahead of integration. Keep unrelated engine work off the episode's critical path.
- Before integration, inspect the diff for cross-workstream edits, run the [common QA checks](PRODUCTION_PLAYBOOK.md#5-qa-and-approval) and recheck registered compositions. When a shared change affects rendered output, inspect a focused before/after render of the approved episode and check narration, branding, timing and Tamil legibility as applicable. KWK-EP obtains approval for inputs, cues, picture and the release master. KWK-ENG documents compatibility and obtains approval before any intentional change to the published baseline. The user decides when to integrate and performs all commits and pushes.

## KWK-09B production pipeline automation · current phase

**7 December 2026 · implemented, awaiting developer review.** Branch `feat/kwk-09b-production-automation` from `288d484`. No approved artwork, branding asset, episode composition or narration changed.

- **Implemented:** `npm run transcribe` (Groq Whisper Large V3 default; raw, normalized and provenance output; ordering, coverage and gap validation; explicit whisper.cpp fallback with no downloads; no automatic fallback; `GROQ_API_KEY` from the environment). Shared [episode assembly](../src/utils/episode-assembly.ts) now owns the branded frame arithmetic used by the production wrapper. `npm run delivery:timing` converts body timestamps into final-video timestamps and writes a JSON report plus chapter candidates.
- **Files changed:** `package.json`; `src/utils/production-branding.ts` and `src/utils/timing.ts`; new `src/utils/episode-assembly.ts`, `src/utils/delivery-timing.ts` and `src/utils/transcription.ts`; new `scripts/transcribe.mjs` and `scripts/delivery-timing.mjs`; new `tests/episode-assembly.test.ts`, `tests/delivery-timing.test.ts` and `tests/transcription.test.ts`; this handoff, the playbook and the architecture guide.
- **Reusable commands:**
  ```powershell
  npm run transcribe -- --audio <original-audio> --out <output-dir>
  npm run transcribe -- --audio <original-audio> --out <output-dir> --execute
  npm run transcribe -- --validate <raw.json> --raw-format groq --duration-ms <ms> --out <output-dir>
  npm run delivery:timing -- --input <timing.json> --out <report.json> --chapters <chapters.md>
  ```
- **Verification:** `npm run typecheck` passed. `npm test` passed 54 tests in 10 files. `npm run compositions` listed 48 compositions with unchanged durations (`PillayarSuzhiEpisode` 6,677, `Generations-Content` 12,455, `Generations-Episode` 12,536). The tracked Episode 02 Groq response normalized with 0 errors, 1 expected trailing-silence warning and 24 sub-threshold gaps. The Generations delivery report reproduced intro 150, content 12,230, hold 6, outro start 12,386 and total 12,536 frames, with 10 valid chapter candidates. No paid API call was made.
- **Closure checks (KWK-09B.2):** The Groq request was inspected against the Episode 02 response shape. No prior request parameters were recorded, so exact parity is not provable, but the endpoint, `whisper-large-v3`, Tamil language, `verbose_json`, segment timestamps and multipart upload are compatible. `GROQ_API_KEY` is read only from the environment; it is absent from this session and from Git. ffprobe exists in the retained FFmpeg 9.1 build and independently measures the narration at 415.152000 s against the provider's 415.15199872 s. The CLI accepts `--ffprobe` or `FFPROBE_PATH` and labels provider-sourced duration in normalized output and provenance instead of treating it as measured. The current narration equals the HEAD blob and the only historical blob (`4CF1E237…`); its audio correlates 0.9995 at zero lag with the approved branded master (`F9DB893A…`). The older `9F6807AB…` record has no matching artifact and remains unexplained. Branded smoke renders covered intro-to-content and hold-to-dissolve-to-outro, and the final frame rendered.
- **Outstanding blockers:** a live Groq call needs `GROQ_API_KEY` and paid-usage approval. Actual artwork-provider benchmarking remains the separate KWK-09A work.
- **Exact next steps:** (1) review the diff and commands; (2) run one live Groq transcription on a short approved clip when credentials are available; (3) adopt a `delivery:timing` manifest per episode as needed; (4) continue the KWK-09A benchmark independently.

## KWK-09A visual intelligence · accepted baseline

**7 December 2026 · KWK-09A.2 benchmark preparation complete, awaiting developer approval.** The KWK-09A.1 audit was accepted as the working baseline. No production source, approved artwork, composition or timing changed.

- **Documents:** [audit](KWK-09A-visual-intelligence-audit.md), [production design](KWK-09A-artwork-production-design.md), [provider benchmark](KWK-09A-provider-benchmark.md), [implementation plan](KWK-09A-implementation-plan.md). The existing architecture guide, playbook, catalog and registry remain the primary references; do not create parallel documentation.
- **Verified at this phase:** `npm run typecheck` passed; `npm test` passed 33 tests in 7 files; `npm run compositions` listed 48 compositions; no tracked file changed.
- **Decisions:** benchmark actual providers before building manifest infrastructure; limit the manifest extension to `prompts`, `references`, `reviews` and `generations`; defer Episode 01/02 backfills, semantic image analysis, provider API integrations and reviewer interfaces; keep benchmark candidates under the ignored `renders/kwk09a-benchmark/` so Git does not grow; use approved SVG/TSX assets for precise religious symbols and composite them in Remotion rather than trusting generative geometry.
- **Pending:** developer approval of the KWK-09A.2 preparation; provider access and paid-usage approval; cleared reference material; at least one recorded benchmark round.
- **Exact next steps:** (1) approve the benchmark prompts and rubric; (2) supply provider access and references; (3) run B01–B06 and D1–D3 manually, three attempts each; (4) record scores in the benchmark document; (5) only then implement the lightweight manifest and tooling.
- **Agent continuity:** free coding agents rotate by availability; Codex is reserved for critical episode delivery and essential intervention. This handoff entry and the four KWK-09A documents are the continuation record.

## KWK-10B.1 mascot identity brief · current phase

**8 December 2026 · Prototype audit and identity brief complete, awaiting developer review.** No mascot runtime, production artwork, dependency or approved episode changed. The 22 existing prototype files under [public/shared/mascot/](../public/shared/mascot/) were audited read-only and remain byte-identical.

- **Documents:** [prototype audit](KWK-10B1-mascot-prototype-audit.md), [canonical identity brief](KWK-10B1-canonical-identity-brief.md) and [concept evaluation rubric](KWK-10B1-concept-evaluation-rubric.md).
- **Prototype finding:** V1 is a flat sprite set with baked faces, V2 is a complete pose pack (not a rig), and V3 is a partial layer pack with limb sprites far smaller than the bodies. None supports independent blink, eye tracking, parametric expression and limb gestures together. They remain `legacy-prototype`; no runtime use, no promotion.
- **Creative directions:** four categories are proposed for KWK-10B.2 exploration: rounded ceramic (A), brass filter-coffee tumbler (B), ceramic-and-brass heritage hybrid (C) and terracotta/handcrafted (D). The brief recommends exploring C first, A as the clean control, B as material/cultural reference and D as texture reference. This is a recommendation, not an approval.
- **Rubric:** ten weighted criteria, with cuteness and visual appeal at 30/100 and a hard floor of 4/5. A technically easy but unattractive concept cannot pass G1. The human reviewer retains final authority.
- **Contact sheet:** local review artifact at `renders/kwk10b1/contact-sheet.png` (Git-ignored; regenerate with the scripts beside it). It is not production media.
- **Blocked on:** developer review of the brief and rubric; cleared filter-coffee references or accepted study-only references with recorded rights; G1 availability. No concept generation has been performed.
- **Exact next steps:** (1) review the three documents; (2) resolve or acknowledge the open creative decisions; (3) collect references and record provenance; (4) run KWK-10B.2 concept boards manually; (5) score with the rubric and hold G1.

## KWK-10A mascot system · design reference

**7 December 2026 · Design complete, awaiting developer review.** No production code, dependency, generated asset or episode changed. The mascot direction is approved: an original, cute, anthropomorphic coffee cup inspired by South Indian filter-coffee culture, serving as the silent animated co-host. Its exact cup shape, material, palette, face and name remain pending human approval.

- **Documents:** [system design](KWK-10A-mascot-system-design.md), [implementation roadmap](KWK-10A-mascot-implementation-roadmap.md) and [character artwork specification](KWK-10A-character-artwork-specification.md). The existing architecture guide, playbook, catalog and registry remain the primary references for their domains.
- **Verified baseline:** `npm run typecheck` passed; `npm test` passed 54 tests in 10 files; `npm run compositions` listed 48 compositions.
- **Repository findings:** [public/shared/mascot/](../public/shared/mascot/) holds 22 tracked prototype files (v1 sprites, v2 complete poses, v3 layered parts) with no runtime component, registry or approval; they are preserved as legacy exploration. KWK-09A remains design-only: its benchmark has not run and its proposed registry extension is not implemented. KWK-09B transcription and delivery-timing automation is implemented separately.
- **Proposed architecture:** a shared `src/mascot/` component system and registry, approved master assets under `public/shared/mascot/characters/`, episode-specific usage in the episode, and a hybrid 2.5D renderer (layered SVG, optional transparent PNG/WebP texture layers, procedural steam, deterministic Remotion animation).
- **Approval gates:** G1 canonical concept, G2 reconstruction fidelity, G3 expression/gesture quality, G4 animation/personality, G5 cinematic integration, G6 production readiness. Human visual approval is mandatory.
- **Pending:** developer review of the style definition and open decisions; G1 inputs (references with rights, brief, reviewer); no generation before that.
- **Exact next steps:** (1) review the three documents; (2) resolve or acknowledge the open decisions; (3) collect cleared filter-coffee references; (4) start KWK-10B concept exploration only after approval.

## Resume work

- **KWK-ENG:** The [second-episode scaffold and isolation contract](ENGINE_ROADMAP.md) is implemented and validated against the released baseline with a disposable example. The next engine task is [portable production QA](ENGINE_ROADMAP.md#portable-production-qa). Coordinate with the episode session only where it needs a shared contract.
- **KWK-EP:** Episode 02 Generations has user-approved S01–S10 content and a verified Full HD delivery with the official KWK intro and outro. The [production report](../src/episodes/002-generations/KWK-02F-FINAL-PRODUCTION-REPORT.md) links the branded MP4, original master and join verification.
- **KWK-08B:** The [cleanup report](KWK-08B-cleanup-report.md) records removed scratch artifacts, retained production evidence and checksum verification. See the [transcription workflow](PRODUCTION_PLAYBOOK.md#2-transcription-and-cue-proposals) for the preferred backend and explicit offline fallback.

## Documentation maintenance

- Use **Verified implementation** for behavior checked against source or tools, and cite the evidence. Use **Approved decision** for developer-approved policy or creative choices, with the approval record when available. Use **Proposed improvement** for backlog work and **Pending verification** for evidence still needed. Use **Blocked** with the dependency and the condition for resuming. Use **Deprecated** with the supported replacement and any retained compatibility or review use.
- Update this handoff for material changes in maturity, milestones, current work or handoff requirements. Update architecture for source boundaries or contracts, the playbook for workflow and commands, the roadmap for priorities and delivery status, and the registry for episode inputs, approval, release or archival changes. Update the [catalog](VISUAL-ASSET-CATALOG.md#maintain-the-catalog) when visual interfaces, assets, composition IDs, episodes or supported render commands change.
- Keep the source of truth with its owner. Link timing code, the cue export and release evidence from summary pages. Date baseline observations, identify the branch or tag where relevant, and capture concise decisions and open items. Keep session transcripts and credentials out of repository documentation.
- Preserve historical evidence in place. For example, the KWK-05B cue proposals and centered audio suggestion were superseded by the listening-approved cue sheet and source-audio decision. The silent KWK-04 transition reel remains a supported visual reference. The [registry](EPISODE_REGISTRY.md#001-pillayar-suzhi) points to the active production cut.
