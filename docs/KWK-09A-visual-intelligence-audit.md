# KWK-09A · Visual intelligence and artwork production audit

**7 December 2026 · Audit complete, design only · accepted as the KWK-09A.2 working baseline**

This audit covers the KWK-Studio checkout on `master` at `8df8ca4`, the merged Episode 02 work. It inspects the existing artwork workflow, manifests, cue mappings, asset directories, validation and documentation. It does not change production source, approved assets or compositions. The companion deliverables are the [artwork production design](KWK-09A-artwork-production-design.md), the [provider benchmark specification](KWK-09A-provider-benchmark.md) and the [implementation plan](KWK-09A-implementation-plan.md).

## 1. Executive assessment

KWK Studio already has a strong **asset-inventory and cue-mapping** layer for Episode 02 and a strong **programmatic visual** layer shared by both episodes. It does not yet have a **visual-intelligence layer**: there is no stored prompt, no structured reference provenance, no rights status, no human approval record, no rejection history, and no automated diversity or reference-accuracy check.

The practical consequence is visible in Episode 02. Forty-six raster assets came from at least three named sources, eighteen carry visible provider marks, and the repository cannot reconstruct the prompts or the creative decisions that produced any of them. The [Episode 02 artwork gap report](../src/episodes/002-generations/artwork/KWK-02E2-ARTWORK-GAP-REPORT.md) records that source licences and release clearance were not established. Picture approval is a separate manual act.

The recommended direction is a **thin, file-based extension of the existing artwork registry**, not a new service, database or dashboard. The registry already holds the right identity, hash, dimension and reuse fields. It needs optional prompt, reference, review and generation records, plus small validation scripts.

## 2. Baseline and method

Recorded at the start and end of this audit:

| Check | Observed |
| --- | --- |
| Branch and HEAD | `master`, `8df8ca4` (`Merge pull request #1 from SK7Cosmo/codex/kwk-ep/002-generations`) |
| Working tree | Clean before the audit (`git status --porcelain` empty) |
| Tags | `v1.0.0`, `kwk-04-complete`, `kwk-04a-complete` |
| Remote | `https://github.com/SK7Cosmo/KWK-Studio.git` |
| Tracked files | 273 |
| Registered compositions | 48 (`npm run compositions`) |
| Type check | `npm run typecheck` passed |
| Tests | `npm test` passed: 33 tests, 0 failures (7 test files) |

Final status after writing this audit and its companion documents: `git status --porcelain` lists only the four new untracked KWK-09A documents. No tracked source, asset, manifest or production configuration changed. The audit added documentation only.

Evidence was read from the files themselves: episode source, `public/` artwork, JSON registries and mappings, tests, and the documents in `docs/`. Counts and schema facts below were extracted from those files, not copied from earlier reports. Where an existing document disagrees with the current tree, the audit records the drift.

## 3. Existing artwork production workflow

### 3.1 Episode 01 · Pillayar Suzhi

Episode 01 is a **vector-first, in-repository** workflow.

1. The developer supplies narration, a Tamil script PDF, a Pillayar Suzhi reference JPG, a Ganesha JPEG and a Ganesha/Om reference PNG under `public/episodes/001-pillayar-suzhi/`.
2. Artwork is authored by hand in TypeScript/SVG under [`src/episodes/001-pillayar-suzhi/artwork/`](../src/episodes/001-pillayar-suzhi/artwork/): `Coffee.tsx`, `Ganesha.tsx`, `Growth.tsx`, `Paper.tsx`, `PillayarSuzhiMark.tsx`, `RoyalGoldenGanesha.tsx`. Reusable illustration comes from [`src/illustrations/FilterCoffeeSet.tsx`](../src/illustrations/FilterCoffeeSet.tsx).
3. Shared engines animate the art: `StrokeDrawing`, `LayeredIllustration`, `ShapeAnimation`, `PaperAnimation`, `AmbientEffects`, `KineticTypography`, `ConceptDiagram` and `Transition`.
4. S04 overlays SVG masks on the supplied Ganesha JPEG; S02 and S08–S10 share one trace of the supplied Pillayar Suzhi JPG.
5. Review is manual in Remotion Studio and focused renders. The developer approves the picture, then the delivery master is assembled and QA'd.

There is **no artwork manifest** in Episode 01. Creative and technical decisions live in prose: the [storyboard](../src/episodes/001-pillayar-suzhi/STORYBOARD.md), the [episode guide](../src/episodes/001-pillayar-suzhi/EPISODE.md), the [visual asset catalog](VISUAL-ASSET-CATALOG.md) and the [episode registry](EPISODE_REGISTRY.md).

The KWK-05C.1 expansion proposal is explicit that no generated assets were needed: "**None.** Every storyboard row uses the currently available art, Tamil glyphs or type, and existing programmatic shapes. Image generation prompts are unnecessary for this proposal." ([KWK-05C.1](../src/episodes/001-pillayar-suzhi/KWK-05C.1.md), section 5).

### 3.2 Episode 02 · Generations

Episode 02 is a **raster-master-pack plus programmatic-overlay** workflow.

1. The developer supplies two ZIP master packs outside Git in the ignored `artwork-inbox/` directory (`.gitignore` line 18). The [artwork registry](../src/episodes/002-generations/artwork/artwork-registry.json) records them as `KWK-EP02-Analog-Era-Master-Pack.zip` (41 entries, 34 images) and `KWK-EP02-Digital-Era-Conclusion-Master-Pack.zip` (19 entries, 12 images), each with a SHA-256.
2. The 46 PNG originals are imported **byte for byte** into `public/episodes/002-generations/artwork/master-packs/S02…S09/GEN-…/`. The [intake report](../src/episodes/002-generations/artwork/KWK-02E2-ARTWORK-GAP-REPORT.md) records CRC, path, decode, alpha, hash and duplicate checks.
3. Each original is catalogued in the registry with identity, parent set, scene, pack, path, source, hash, dimensions, colour mode, alpha extrema, zero-alpha percentage, PNG chunks, status, use, presentation, visible provider mark and a free-text review note.
4. Separately supplied Time Machine plates are catalogued in [`public/episodes/002-generations/artwork/time-machine/manifest.json`](../public/episodes/002-generations/artwork/time-machine/manifest.json) and documented in its README.
5. Concept boards and panel crops sit in `public/episodes/002-generations/artwork/generations/references/` (11 files) and `time-machine/references/`.
6. Cue-to-artwork assignments are maintained in [`visual-cues.json`](../src/episodes/002-generations/audio-sync/visual-cues.json) (97 cues) and consolidated in [`cue-artwork-map.json`](../src/episodes/002-generations/audio-sync/cue-artwork-map.json) (97 rows).
7. Scenes compose raster plates through `AnalogArtwork`/`DigitalScene` and programmatic SVG components through `PeriodFigure`, `DigitalDevices`, `GenerationTitle`, `CinematicBackdrop` and related components.
8. Review is manual in Studio and focused renders. The developer accepted visible Gemini marks and waived additional analog refinement and provider-usage checks ([episode registry](EPISODE_REGISTRY.md#002-generations)). Release clearance remains open in the gap report.

### 3.3 Episode 01 versus Episode 02

| Dimension | Episode 01 | Episode 02 |
| --- | --- | --- |
| Primary artwork origin | Hand-authored TSX/SVG in the repository | Externally generated raster master packs, imported unchanged |
| Raster reference use | 3 supplied reference images guide hand-authored art and one masked overlay | 46 raster originals are the picture, plus Time Machine plates and concept boards |
| Artwork manifest | None | `artwork-registry.json` (25 sets, 46 assets), Time Machine `manifest.json`, a Markdown production manifest |
| Cue mapping | Storyboard prose plus `visual-timing.ts` phrase cues and `visual-previews.tsx` registry | `visual-cues.json`, `cue-artwork-map.json`, `cue-scenes.json`, `cue-subscenes.json`, `gap-report.json` |
| Provider metadata | None beyond "developer-supplied" | `source` is `uploaded S02 archive` (21), `Gemini` (18) or `ChatGPT` (7); 18 assets carry a visible Gemini mark |
| Prompt record | Not applicable | Absent for all 46 assets |
| Reference provenance | Prose notes in catalog/storyboard | Prose notes in catalog and pack READMEs; no structured record |
| Approval record | Registry prose plus delivery reports | Registry prose; per-asset `status` is technical/creative reference state, not human approval |
| Validation | Timing, cues, branding, scenes (shared suite) | Registry hashes/dimensions, cue coverage, frozen baselines, fallback safety |

## 4. Reference-image handling

Reference images are ordinary tracked files under `public/episodes/<id>/` and are referenced by prose or by `staticFile()` in scene code.

- Episode 01: `pillayar-suzhi-reference.jpg` (traced), `ganesha-golden.jpg` (S04 raster base), `ganesha-om-reference.png` (S05 guidance only).
- Episode 02: Time Machine plates and references, plus 11 concept boards under `artwork/generations/references/`.

What exists: file presence, Git tracking, dimensions and usage notes in two manifests. What does **not** exist: creator, source URL, licence, rights status, clearance state, allowed usage, expiry, or a link from a reference to the asset that used it. The [visual asset catalog](VISUAL-ASSET-CATALOG.md#asset-directory-inventory-and-attribution) records the rights gaps in prose: "The repository records no creator credit or license grant for the reference images" and "No creator credit or license record is stored; confirm rights before reuse." The maintenance instruction at the end of that section asks the developer to record provider, creator, source and licence in episode documentation, but no schema or test enforces it.

## 5. Artwork manifest schemas

### 5.1 Episode 02 artwork registry

Top-level keys, read from [`artwork-registry.json`](../src/episodes/002-generations/artwork/artwork-registry.json):

| Section | Fields | Count |
| --- | --- | --- |
| `episodeId` | string | 1 |
| `archives` | `id`, `filename`, `sha256`, `entries`, `images` | 2 |
| `sets` | `id`, `sceneId`, `title`, `originalPaths`, `components`, `programmatic`, `remainingNeeds`, `missingEssentials` | 25 |
| `assets` | `assetId`, `parentAssetSetId`, `sceneId`, `pack`, `relativePath`, `source`, `sha256`, `width`, `height`, `mode`, `alphaExtrema`, `zeroAlphaPercent`, `pngChunks`, `path`, `status`, `use`, `presentation`, `visibleProviderMark`, `reviewNote` | 46 |

Observed value distributions:

- `status`: `cinematic-reference` 24, `technical-remediation` 9, `production-ready` 13.
- `use`: `analog-preview` 21, `reference-only` 13, `digital-edit` 12.
- `presentation`: `plate` 27, `layer` 6, `reference` 13.
- `visibleProviderMark`: absent/empty for 28, `Gemini` for 18.
- `source`: `uploaded S02 archive` 21, `Gemini` 18, `ChatGPT` 7.
- Six dimension combinations: 1672 × 941 (15), 1536 × 1024 (8), 1376 × 768 (18), 1024 × 1536 (2), 1448 × 1086 (2), 1312 × 1199 (1).

The three classification axes overlap: `status` mixes technical readiness and creative state, `use` mixes runtime role with pack identity, and `presentation` describes composition. There is no `approved` value. "Production-ready" is explicitly technical usability only, not picture approval ([KWK-02E.2 report](../src/episodes/002-generations/KWK-02E2-IMPLEMENTATION-REPORT.md), line 13).

### 5.2 Time Machine manifest

[`manifest.json`](../public/episodes/002-generations/artwork/time-machine/manifest.json) records `episode`, `fps`, an `assets` array with `file`, `width`, `height`, `mode` and `usage`, and a `programmatic` string array. It duplicates registry-style facts in a second shape and does not share IDs with the registry.

### 5.3 Markdown production manifest

[`ARTWORK-PRODUCTION-MANIFEST.md`](../src/episodes/002-generations/artwork/ARTWORK-PRODUCTION-MANIFEST.md) has 25 set sections matching the registry IDs. Each section lists cues and prose for subject/composition, period/context, colour/lighting, foreground/background, aspect/transparency, camera/animation and production/reuse. It carries the actual **art direction**, but in unparsed prose. Titles and descriptions also duplicate registry `sets[].title`, so the two can drift.

### 5.4 Cue mappings

| File | Shape | Role |
| --- | --- | --- |
| [`visual-cues.json`](../src/episodes/002-generations/audio-sync/visual-cues.json) | `conventions`, `sourceFiles`, `narration`, `cues[97]`. Cue fields include `cueId`, `sceneId`, `layer`, `implementationStatus`, `sourceTranscriptReferences`, `narrationExcerptTa`, `conceptEn`, `startMs`/`endMs`, `startFrame`/`endFrameExclusive`, `timingConfidence`, `timingEvidence`, `visualConcept`, `artworkId`, `artworkDescription`, `animationOrCamera`, `transitionOrHold`, `reusableComponents` | Creative source of truth for picture beats |
| [`cue-artwork-map.json`](../src/episodes/002-generations/audio-sync/cue-artwork-map.json) | `episodeId`, `timingSource`, `cues[97]` with `cueId`, `setId`, `status`, `artworkIds`, `picture`, optional `repositoryPaths` | Join between cue and artwork set/asset |
| [`cue-scenes.json`](../src/episodes/002-generations/audio-sync/cue-scenes.json) | `episodeId`, `fps`, silence offset, durations, `scenes[10]` with frame/ms bounds and titles | Approved scene boundaries |
| [`cue-subscenes.json`](../src/episodes/002-generations/audio-sync/cue-subscenes.json) | `count`, `subScenes[34]` with `cueId`, `sceneId`, `type`, `phrase`, bounds | Phrase-level sub-windows |
| [`gap-report.json`](../src/episodes/002-generations/audio-sync/gap-report.json) | `leadingSilenceOffsetMs`, `candidateCount` (16), `note`, `gaps[]` | Silence candidates for manual SFX review, not permission to insert sound |

The cue sheet has 96 primary and 1 overlay cue. `timingConfidence` is `VERIFIED` 43, `ESTIMATED` 46, `NEEDS_REVIEW` 8. `implementationStatus` is `LOCKED_REFERENCE` 8 (S01) and `PROPOSED` 89. This is a timing-confidence system, not an artwork-confidence system.

## 6. Reusable artwork and programmatic visual engines

Verified present in the current tree:

| Layer | Reusable inventory |
| --- | --- |
| Animation engines (`src/engines/`) | `AmbientEffects`, `ConceptDiagram`, `KineticTypography`, `LayeredIllustration`, `PaperAnimation`, `ShapeAnimation`, `StrokeDrawing`, `Transition` |
| Shared illustrations (`src/illustrations/`) | `FilterCoffeeSet` (material palettes, coffee level, froth, steam, reveal), `OrbitStudy` |
| Shared components (`src/components/`) | `Stage`, `Branding`, `BrandedEpisode` |
| Theme (`src/theme/`) | `parchment`/`neutral`/`cinematic` presets, animation styles, Tamil font loader |
| Utilities (`src/utils/`) | `video` formats, `timing`, `typography`, `production-branding`, `episode-scaffold` |
| Episode 02 episode-local components | `AnalogArtwork` (`ArtworkShot`, `ArtworkBox`, `PlateScreen`), `DigitalScene`, `DigitalDevices`, `PeriodFigure`, `GenerationTitle`, `CinematicBackdrop`, `SceneCanvas`, Time Machine components, editable document/phone/UI components |
| Episode 01 episode-local components | Coffee room/table, Ganesha line study, growth landscape, paper grain and pen, traced Pillayar Suzhi mark, Royal Golden Ganesha masks |

The reusable boundary is documented in [ENGINE_ARCHITECTURE.md](ENGINE_ARCHITECTURE.md): shared components live in `src/components`, `src/engines`, `src/illustrations` and `src/utils`; episode visuals live under `src/episodes/<id>/`. `src/scenes/` is still only a placeholder.

## 7. Manual steps and production bottlenecks

| Step | Current practice | Bottleneck |
| --- | --- | --- |
| Concept and prompt authoring | External to the repository; no prompt is stored | Cannot reproduce, compare providers, or learn from a past asset |
| Generation | External provider tools (three named sources appear in the registry) | Provider lock-in is implicit; no canonical brief survives |
| Selection and curation | Human choice among generated outputs | Decision rationale is lost; only the winner is kept |
| Cutout/alpha assessment | Human records `alphaExtrema` and `zeroAlphaPercent` | Manual, per file; no automated remediation |
| Reference collection | Prose links and loose boards | No provenance, rights or usage record |
| Cue-to-artwork mapping | 97 rows maintained by hand across two JSON files | Duplication and drift risk between cue sheet and map |
| Visual QA | Studio scrubbing and focused renders | No contact sheet, no checklist, no diversity check |
| Picture approval | Developer judgement recorded in prose | No per-asset approval record, no rejection reason, no regeneration history |
| Rights clearance | Open question in reports | No field or gate to stop an uncleared asset reaching a master pack |
| Documentation | Long Markdown reports | Accurate but expensive to maintain; titles duplicate the registry |

## 8. Existing validation mechanisms

| Test file | What it protects |
| --- | --- |
| `tests/foundation.test.ts` | Formats, theme override merging, frame-based motion |
| `tests/animation.test.ts` | Timing, drawing slots, FPS proportionality, seeded variation, Tamil tokenisation |
| `tests/narration-review.test.ts` | Cue input loading, edits, approval round-trip and export gating |
| `tests/visual-expansion.test.ts` | Approved cue round-trip, branding room, 29 beats, branding/audio intervals |
| `tests/production-branding.test.ts` | Production branding assets and handoff timings |
| `tests/scaffold.test.ts` | Episode ID/prefix validation, scaffold contract, collision detection, Root registration |
| `tests/generations-artwork.test.ts` | Registry resolution, unique byte-preserved files (PNG signature, dimensions, SHA-256), 25 sets, 46 assets, 97 cue mappings, contiguous scene/cue bounds, frozen source and narration hashes, S04 device animation, missing-artwork fallbacks, digital wiring and closing hold |

What the suite **does not** validate: reference provenance or rights, prompt presence or quality, human approval, rejection reasons, regeneration history, factual accuracy, cultural accuracy, visual diversity, or the difference between "technically usable" and "approved". The registry's `status` field is not a substitute.

## 9. Missing capabilities

| ID | Missing capability | Evidence |
| --- | --- | --- |
| M-01 | No prompt record or canonical prompt specification | No prompt field in the registry, cue sheet or production manifest; no prompt files anywhere under `src/` or `public/` |
| M-02 | No provider abstraction | Provider names are free-text `source` values; no adapter, model or settings record |
| M-03 | No reference provenance or rights record | Catalog prose says no creator credit or licence grant; registry has no reference section |
| M-04 | No structured scene-level visual requirements | Art direction exists only as Markdown prose |
| M-05 | No factual/cultural claim register | Storyboard has a review column, but no claims, sources or verification state |
| M-06 | No human approval record | No approver, date, decision or waiver per asset; `status` is technical/creative state |
| M-07 | No rejection reasons or regeneration history | Only `reviewNote` free text and the winning file |
| M-08 | No diversity validation | No near-duplicate, motif, palette or composition check |
| M-09 | No reference-accuracy validation | No check that required details are present |
| M-10 | No artwork QA report or benchmark | No rubric, score sheet or provider comparison |
| M-11 | No unified manifest | Registry, Time Machine manifest and Markdown manifest overlap without shared IDs |
| M-12 | No approval gate in master-pack assembly | Assets are grouped by directory, not by an approved manifest |

## 10. Reuse opportunities

- **Extend the existing registry instead of replacing it.** `artwork.ts` reads only `registry.assets`; optional top-level sections are backward compatible, and the existing intake hashes, dimensions, alpha and provider-mark fields stay valid.
- **Keep the cue sheet as the picture source of truth.** `visual-cues.json` already has scene, frame, concept, artwork ID, camera and reusable components per beat. Scene-level visual requirements can be derived from it instead of retyped.
- **Reuse the intake test pattern.** `tests/generations-artwork.test.ts` already proves byte preservation, unique hashes and cue coverage. A generic manifest test can add provenance, prompt and approval invariants in the same style.
- **Reuse the scaffold.** `npm run scaffold:episode` already creates `artwork/.gitkeep`; the template can gain a starter artwork manifest later.
- **Reuse existing programmatic art first.** The eight engines, `FilterCoffeeSet`, `PeriodFigure`, `DigitalDevices` and the editable document components cover many beats without generating anything.
- **Keep the review local.** The narration reviewer demonstrates the repository's pattern: a local Node/browser tool, JSON export and human approval. An artwork reviewer can follow the same pattern only if a UI is ever justified; the design deliberately does not add one.

## 11. Documentation drift found during the audit

These do not block production, but they show why the audit verifies against files rather than earlier summaries.

| Document | Statement | Current evidence |
| --- | --- | --- |
| [KWK_HANDOFF.md](KWK_HANDOFF.md) | "all 17 `npm test` tests passed" and "36 compositions" (baseline 5 December) | 33 tests and 48 compositions at `8df8ca4` |
| [KWK_HANDOFF.md](KWK_HANDOFF.md) | "The engine has completed one approved long-form release… A second episode is the next opportunity" | Episode 02 content is approved and its branded Full HD delivery is verified ([registry](EPISODE_REGISTRY.md#002-generations)) |
| [KWK-02F production report](../src/episodes/002-generations/KWK-02F-FINAL-PRODUCTION-REPORT.md) | "47 registered" compositions | 48 at the current HEAD |
| [ENGINE_ROADMAP.md](ENGINE_ROADMAP.md) | Reusable scene templates, asset discovery and an episode palette contract are proposed | Still proposed; none is implemented in the current tree |

## 12. Audit conclusion

- **Current workflow assessment:** capable and well-evidenced at the technical level, but artwork decisions are largely external, prose-recorded and unverifiable. The repository can prove an asset's bytes; it cannot prove where its prompt, references, rights or approval came from.
- **Existing reusable capabilities:** the eight engines, two shared illustrations, stage/branding/theme utilities, the episode scaffold, the registry resolver, the cue sheet, and the intake/byte-preservation test pattern.
- **Identified gaps:** M-01 to M-12 above. The highest-value gaps are prompt specification (M-01/M-02), reference provenance and rights (M-03), human approval (M-06) and validation (M-08/M-09).
- **What should not change:** approved Episode 01 and Episode 02 assets, compositions, cue timings and runtime code. The design is additive and local.
