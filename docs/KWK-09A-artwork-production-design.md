# KWK-09A · Artwork production design

**7 December 2026 · Design reference**

KWK-09A.2 implements a lean subset of this design. See the [implementation plan](KWK-09A-implementation-plan.md).

This document designs a sustainable, provider-independent artwork production workflow for future KWK episodes. It builds on the [visual intelligence audit](KWK-09A-visual-intelligence-audit.md) and includes the proposed artwork manifest extension (Task D). The benchmark cases and rubric are in the [provider benchmark specification](KWK-09A-provider-benchmark.md); sequencing is in the [implementation plan](KWK-09A-implementation-plan.md).

## 1. Design constraints

1. Artwork must combine cinematic quality with believable realism.
2. Tamil cultural, historical, religious and physical references must be accurate and reviewable.
3. Compositions must be diverse; the same plate, pose or palette should not recur unnoticed.
4. Episode themes and palettes stay customizable.
5. Programmatic visuals are preferred where they are more precise or efficient.
6. Multiple image providers must be usable without lock-in.
7. A human approves every master pack.
8. Paid subscriptions are minimized.
9. Approved Episode 01 and Episode 02 assets and compositions are preserved.

Additional repository constraints: local-only production, npm and Node, no backend, no database, no external AI API in routine production, no new UI dashboard, and no change to approved runtime compositions.

## 2. Design overview

Three file-based layers, all inside an episode's existing artwork directory:

| Layer | Question it answers | Proposed home |
| --- | --- | --- |
| **Creative specification** | What must this shot show, and how should it look? | `sceneSpecs` in the episode artwork registry |
| **Prompt and reference** | How is that specification expressed for a provider, and what evidence supports it? | `prompts` and `references` in the registry |
| **Asset and review** | What was produced, from which prompt, and was it approved? | existing `assets` plus `reviews` and `generations` |

The registry stays the single manifest. Runtime code keeps reading `registry.assets`; the new sections are data for people and scripts. Nothing in this design requires a service, a database, an API key in the repository, or a UI.

## 3. End-to-end workflow

### Stage 1 · Narration and visual cue ingestion

- **Input:** approved narration cue export and the episode's `visual-cues.json` / cue map, or an Episode 01-style storyboard and timing source.
- **Process:** read the existing files as-is. Do not re-time. Each cue already has a scene, frame window, concept, artwork ID, camera note and reusable components (Episode 02), or is authored in the storyboard and `visual-timing.ts` (Episode 01).
- **Output:** an immutable cue snapshot referenced by ID and hash in the artwork manifest.
- **Automation:** verify that every artwork set maps to at least one cue and every cue maps to a set; verify frame bounds are contiguous. `tests/generations-artwork.test.ts` already does the Episode 02 form of this.
- **Human gate:** the approved cue sheet is the authority. Artwork work does not reopen timing.

### Stage 2 · Scene-level visual requirements

- **Input:** cue snapshot, storyboard, narration excerpt and the existing production manifest prose.
- **Process:** write one `sceneSpec` per artwork set with objective, period, setting, required subjects, required props, required cultural details, camera/composition, aspect ratio, safe area, reuse constraints and an explicit avoid list.
- **Output:** structured `sceneSpecs` (see §5).
- **Automation:** completeness check: every set has a spec; every spec references existing cue IDs; every required detail has an ID.
- **Human gate:** the art director confirms the brief before prompts are written.

### Stage 3 · Cultural and factual reference research

- **Input:** scene spec and narration.
- **Process:** list every factual or cultural claim the picture must support (architecture, dress, technology period, religious symbol, Tamil script, food, occupation). For each, record a claim ID, a source reference, a confidence level and whether the claim is visually verifiable.
- **Output:** `requiredDetails[]` in the scene spec and reference records.
- **Automation:** every required detail has at least one reference or an explicit `unverified` flag; no claim is silently invented.
- **Human gate:** a subject-knowledgeable reviewer marks each claim `confirmed`, `needs-review` or `rejected`. For religious and historical content this reviewer is a person, not the generator.

### Stage 4 · Reference provenance and usage rights

- **Input:** collected references.
- **Process:** for each reference record title, kind, creator, publisher, source URL (or local file), access date, licence, rights status, intended usage, attribution text and restrictions.
- **Output:** `references[]` (see §5.4).
- **Automation:** no empty rights field; no reference with `rightsStatus: "unresolved"` may be linked from an approved master asset; URLs are optional and never invented.
- **Human gate:** the developer decides clearance. An unresolved reference may inform a private study but may not be shipped.

### Stage 5 · Episode-specific art direction

- **Input:** episode theme, registry, approved Episode 01/02 precedents.
- **Process:** record palette, period palette, lighting, camera language, texture, line quality, realism target, typography handoff and "same universe" constraints. Episode overrides never mutate shared presets.
- **Output:** `artDirection` block in `sceneSpecs`, with hex colours and named constraints.
- **Automation:** palette format and contrast checks; flag a scene whose palette is identical to a neighbouring scene.
- **Human gate:** developer approves the direction as part of the episode intake.

### Stage 6 · Provider-independent prompt specification

- **Input:** scene spec, required details, references, art direction.
- **Process:** write a canonical prompt object, not a provider string. It contains subject, setting, period, composition, camera, lighting, palette, style, realism, required detail IDs, avoid list, text policy, aspect ratio and reference roles.
- **Output:** `prompts[].canonical`.
- **Automation:** every required detail ID is included; every avoid term is present in the avoid list; text policy is explicit; aspect ratio is one of the supported formats.
- **Human gate:** the art director reviews the canonical prompt before adaptation.

### Stage 7 · Provider-specific prompt adaptation

- **Input:** canonical prompt and a registered adapter.
- **Process:** a pure template renders provider syntax. The adapter declares an ID, version and placeholder map. Provider parameters are added only when documented and verified. The canonical prompt remains the source of truth.
- **Output:** `prompts[].adaptations[]` with `adapterId`, `templateVersion`, `renderedPrompt` and optional parameters.
- **Automation:** rendering is deterministic and snapshot-tested; no credential, endpoint or account data is allowed in an adapter; unknown placeholders fail validation.
- **Human gate:** none for rendering; the developer chooses which adapter to use for a generation.

### Stage 8 · Image generation or manual artwork import

- **Input:** rendered prompt, references, chosen provider or manual artist.
- **Process:** generation happens outside the repository through the provider's own interface or a local tool. The resulting file is imported through a script that preserves bytes, verifies the PNG/JPEG header, dimensions and hash, and records the generation.
- **Output:** a candidate file plus a `generations[]` record (provider, model, date, settings, prompt ID, reference IDs, output hash, outcome, cost if known).
- **Automation:** file signature, decode, dimensions, hash, duplicate check, alpha statistics, provider-mark check.
- **Human gate:** the developer selects candidates. No API key or billing data enters the repository.

### Stage 9 · Reference accuracy validation

- **Input:** candidate, scene spec, references.
- **Process:** automatic checks cover what can be measured from metadata and prompt data. A human checklist covers depicted facts, period, dress, architecture, iconography, script and anatomy, each tied to a claim ID and a reference.
- **Output:** `reviews[].checks.referenceAccuracy` with per-claim results and reviewer notes.
- **Automation:** see §8.
- **Human gate:** required for every cultural or religious claim.

### Stage 10 · Visual diversity validation

- **Input:** the candidate set for a scene, and the episode registry.
- **Process:** automatic near-duplicate and repeated-motif checks; human contact-sheet review for composition, pose, palette and staging variety.
- **Output:** `reviews[].checks.diversity` plus a short note.
- **Automation:** see §9.
- **Human gate:** the art director judges whether a repeat is intentional.

### Stage 11 · Human approval

- **Input:** all checks.
- **Process:** a reviewer moves the asset through the state machine in §10. Approval names the reviewer, date, scope and any waiver. Rejection requires a reason code and note.
- **Output:** `reviews[]` and an approved asset version.
- **Automation:** cannot approve; it can only block or warn.
- **Human gate:** mandatory. This is the preserved approval requirement.

### Stage 12 · Artwork master pack assembly

- **Input:** approved assets for an episode.
- **Process:** a script verifies that every included asset is approved (or explicitly waived), has a current hash, a cleared rights status where required, and no open critical defect. It writes a master-pack record listing asset IDs, versions, hashes, approval IDs and the pack scope.
- **Output:** `master-pack.json` and the existing directory layout under `public/episodes/<id>/artwork/`.
- **Automation:** refuses to assemble with any unapproved or hash-mismatched asset.
- **Human gate:** the developer signs the master-pack record. This is the formal artwork approval.

### Stage 13 · Integration with Remotion compositions

- **Input:** assembled master pack.
- **Process:** the existing `artwork.ts` resolver maps `assetId` to a registry path; scenes use `staticFile()` through `AnalogArtwork`, `DigitalScene` or direct imports. New manifest sections are ignored by runtime code.
- **Output:** unchanged composition interfaces; Studio previews and focused stills for review.
- **Automation:** typecheck, tests, composition enumeration, focused renders.
- **Human gate:** picture approval remains with the developer, as today.

## 4. Automatically verifiable versus subjective

| Property | Automatic | Human | How |
| --- | --- | --- | --- |
| File exists, decodes, is the declared format | Yes | — | Header and decode check |
| Dimensions, colour mode, alpha presence | Yes | — | Intake script |
| SHA-256 and exact duplicates | Yes | — | Intake script |
| Near-duplicate images | Partly | Yes | Perceptual hash (P1) plus contact sheet |
| Every cue maps to a set and back | Yes | — | Manifest validator |
| Every prompt includes required detail IDs | Yes | — | Prompt validator |
| Every required detail has a reference | Yes | — | Manifest validator |
| Every reference has a rights status | Yes | — | Manifest validator |
| Approved master contains only approved assets | Yes | — | Assembly gate |
| Rejection has a reason code | Yes | — | Review schema |
| Tamil text is shaped and legible | Partly | Yes | Render inspection |
| Depicted architecture, dress, period, technology | No | Yes | Claim checklist against references |
| Religious iconography is correct and respectful | No | Yes | Subject reviewer |
| Factual claims are true | No | Yes | Cited reference review |
| Composition is artistically strong | No | Yes | Art director |
| Visual diversity is meaningful | Partly | Yes | Metrics plus contact sheet |
| Cultural authenticity | No | Yes | Tamil cultural reviewer |
| Prompt adherence | Partly | Yes | Element checklist |
| Provider reliability and cost | Yes, from recorded runs | Decision | Benchmark log |

## 5. Manifest design (Task D)

### 5.1 Assessment of the existing registry

| Required capability | Existing support | Evidence | Verdict |
| --- | --- | --- | --- |
| Asset identifiers | `assetId` | 46 unique IDs | Supported |
| Scene identifiers | `sceneId`, `parentAssetSetId` | S01–S10 | Supported |
| Visual cue mappings | Registry stores sets; mapping lives in `cue-artwork-map.json` | 97 rows | Supported indirectly, not in the manifest |
| Reference sources and provenance | `source`, `path`, `originalPaths` | Free text and paths only | Partial |
| Required factual details | None | Prose in the production manifest | Missing |
| Art direction | None structured | Prose in the production manifest | Missing |
| Canonical and provider-specific prompts | None | No prompt files | Missing |
| Provider and model metadata | `source`, `visibleProviderMark` | `Gemini`, `ChatGPT`, `uploaded S02 archive` | Partial |
| Image dimensions | `width`, `height` | 6 size combinations | Supported |
| File hashes | `sha256` | Verified by tests | Supported |
| Reuse relationships | `parentAssetSetId`, set `components`, `originalPaths` | 25 sets | Partial |
| Review status | `status`, `use`, `presentation`, `reviewNote` | Mixed axes | Partial |
| Human approval | None | No approver or date | Missing |
| Rejection reasons | Free-text `reviewNote` only | No decision record | Partial |
| Regeneration history | None | Only the winning file is kept | Missing |

### 5.2 Proposed extension

Add optional top-level sections to the existing episode registry. Nothing is renamed or removed. `artwork.ts` and the current tests keep working because they read only `assets`, `sets` and `archives`.

```json
{
  "schemaVersion": "2.0.0-draft",
  "episodeId": "002-generations",
  "archives": [],
  "sets": [],
  "assets": [],
  "cueSnapshot": {
    "visualCues": "audio-sync/visual-cues.json",
    "cueMap": "audio-sync/cue-artwork-map.json",
    "sha256": "<recorded at snapshot time>"
  },
  "sceneSpecs": [
    {
      "setId": "GEN-02-VILLAGE",
      "sceneId": "S02",
      "objective": "Walkable rural Tamil village linked to a cultivated field and a shaded work veranda.",
      "period": "Mid-20th-century rural Tamil Nadu",
      "aspectRatio": "16:9",
      "safeArea": "Keep the lower-right 30% clear for titles.",
      "artDirection": {
        "palette": ["#8a6a45", "#4f6b3a", "#d9c39a"],
        "lighting": "Morning side light",
        "camera": "Side drift with local crops",
        "style": "Cinematic painted realism",
        "texture": "Dry earth, mud plaster, terracotta"
      },
      "requiredDetails": [
        {
          "id": "GEN02-VIL-F01",
          "claim": "Tiled-roof houses with a raised thinnai veranda and a swept courtyard.",
          "referenceIds": ["REF-VIL-ARCH-01"],
          "verification": "human",
          "status": "needs-review"
        }
      ],
      "avoid": ["North Indian village tropes", "turbans", "modern plastics"],
      "diversity": {
        "motifTags": ["village", "paddy", "veranda", "joint-family"],
        "mustDifferFrom": ["GEN-02-FAMILY"],
        "paletteFamily": "earth-morning"
      }
    }
  ],
  "references": [
    {
      "referenceId": "REF-VIL-ARCH-01",
      "title": "Period photograph of a Tamil Nadu village street",
      "kind": "photograph",
      "creator": "<recorded>",
      "publisher": "<recorded>",
      "sourceUrl": null,
      "localPath": "public/episodes/002-generations/artwork/generations/references/silent.png",
      "accessed": "2026-12-07",
      "license": "unknown",
      "rightsStatus": "unresolved",
      "usage": ["architecture", "period"],
      "attribution": "<recorded>",
      "restrictions": "Reference study only until clearance is confirmed."
    }
  ],
  "prompts": [
    {
      "promptId": "GEN-02-VILLAGE-v1",
      "setId": "GEN-02-VILLAGE",
      "sceneId": "S02",
      "version": 1,
      "canonical": {
        "subject": "A lived-in rural Tamil village street with a paddy field behind.",
        "period": "Mid-20th century",
        "composition": "Eye-level establishing wide, figures small in the mid-ground.",
        "camera": "35 mm equivalent, gentle side drift composition.",
        "lighting": "Morning side light, long soft shadows.",
        "palette": ["#8a6a45", "#4f6b3a", "#d9c39a"],
        "style": "Cinematic painted realism, consistent with the episode.",
        "realism": "Believable materials and anatomy; no painterly faces.",
        "requiredDetailIds": ["GEN02-VIL-F01"],
        "referenceRoles": [
          { "referenceId": "REF-VIL-ARCH-01", "role": "architecture" }
        ],
        "avoid": ["North Indian village tropes", "turbans", "modern plastics"],
        "textPolicy": "No generated text. Tamil copy is an editable layer in Remotion.",
        "aspectRatio": "16:9"
      },
      "adaptations": [
        {
          "adapterId": "generic",
          "templateVersion": 1,
          "renderedPrompt": "...",
          "parameters": {}
        }
      ]
    }
  ],
  "reviews": [
    {
      "reviewId": "REV-GEN-02-VILLAGE-BG-01-2",
      "assetId": "GEN-02-VILLAGE-BG-01",
      "assetVersion": 2,
      "reviewer": "<developer name>",
      "reviewedAt": "2026-12-07",
      "status": "approved",
      "checks": {
        "technical": "pass",
        "referenceAccuracy": "pass",
        "culturalAccuracy": "pass",
        "diversity": "pass",
        "tamilText": "not-applicable",
        "rights": "cleared"
      },
      "decision": "approved",
      "reasonCodes": [],
      "notes": "Approved for the master pack.",
      "waivers": []
    }
  ],
  "generations": [
    {
      "generationId": "GEN-02-VILLAGE-BG-01-g2",
      "assetId": "GEN-02-VILLAGE-BG-01",
      "promptId": "GEN-02-VILLAGE-v1",
      "adapterId": "generic",
      "provider": "<recorded>",
      "model": "<recorded>",
      "toolVersion": "<recorded>",
      "generatedAt": "2026-12-07",
      "settings": {},
      "referenceIds": ["REF-VIL-ARCH-01"],
      "outputSha256": "<recorded>",
      "outcome": "accepted",
      "supersedes": "GEN-02-VILLAGE-BG-01-g1",
      "cost": null,
      "notes": ""
    }
  ]
}
```

### 5.3 Field rules

- **Identity is immutable.** `assetId`, `setId`, `sceneId` and `generationId` are never reused. A changed image gets a new generation and an asset version.
- **Hashes are canonical.** A review or approval names the exact SHA-256 it approved. A byte change invalidates it.
- **Rights are explicit.** `rightsStatus` is `cleared`, `reference-only`, `public-domain`, `licensed` or `unresolved`. Approval of a master asset requires a non-unresolved status.
- **Approval is separate from technical status.** `status` remains the technical/creative inventory field; `reviews[].decision` is the human decision.
- **Provider data is on the generation, not the prompt.** The same canonical prompt can be run through any adapter.
- **No secrets.** Adapters and generation records contain no API keys, tokens, account IDs or billing details.
- **Free text is allowed but not load-bearing.** `notes` is for people; `reasonCodes` and check values are what scripts read.

### 5.4 Backward compatibility and migration

1. Add `schemaVersion` and the optional sections. Existing readers ignore them.
2. Backfill Episode 02: references from the pack READMEs, prompts marked `not-recorded`, reviews marked `legacy-not-recorded`, generations marked `unknown-source` with the existing `source` value preserved.
3. Do not fabricate missing prompts or approvals. A `not-recorded` marker is honest and useful.
4. Keep `public/episodes/002-generations/artwork/time-machine/manifest.json` as historical evidence. Future additions use the registry; the old manifest is linked, not deleted.
5. If the registry grows too large for the Remotion bundle, add a runtime projection later. Do not split pre-emptively.

Why not a competing manifest: the registry already owns asset identity, hashes, dimensions, scenes and reuse, and runtime code already reads it. A second format would duplicate identity and drift, as the Time Machine manifest and the Markdown production manifest already demonstrate. The only justified split is a future runtime-only projection generated from the registry.

## 6. Provider-independent prompt pipeline

```text
sceneSpec + requiredDetails + references + artDirection
        │
        ▼
canonical prompt object ────► adapter template ────► rendered prompt (text)
        │                                              │
        └──────── stored with version ─────────────────┘
                                                       │
                                             external generation
                                                       │
                                                       ▼
                                          imported candidate + hash
```

Adapter contract:

```ts
export type CanonicalPrompt = {
  subject: string;
  period?: string;
  composition: string;
  camera?: string;
  lighting: string;
  palette: string[];
  style: string;
  realism: string;
  requiredDetailIds: string[];
  referenceRoles: { referenceId: string; role: string }[];
  avoid: string[];
  textPolicy: string;
  aspectRatio: "16:9" | "9:16" | "4:5" | "1:1";
};

export type PromptAdapter = {
  adapterId: string;
  templateVersion: number;
  placeholders: readonly string[];
  render(spec: CanonicalPrompt, details: Record<string, string>): {
    prompt: string;
    negativePrompt?: string;
    parameters?: Record<string, string | number | boolean>;
    notes?: string[];
  };
};
```

Rules:

- Adapters are pure functions or JSON templates, not SDK clients.
- A provider is added by adding an adapter record, not by changing the canonical prompt or the scene.
- Provider parameters are entered only from verified documentation or a recorded benchmark run.
- The repository never calls a provider API in routine production. Generation stays a manual/external step, matching the repository's local-only policy.
- No provider is named as "supported" until a real run is recorded.

## 7. Scripts

Small Node scripts, in the style of `scripts/scaffold-episode.mjs` and `scripts/review-narration.mjs`. They are proposed, not implemented in this phase.

| Script | Responsibility | Writes | Priority |
| --- | --- | --- | --- |
| `scripts/validate-artwork.mjs` | Validate manifest schema, IDs, cue coverage, prompt/detail/reference links, rights fields, review decisions and hash consistency | Report only | P0 |
| `scripts/import-artwork.mjs` | Copy a candidate byte-for-byte, verify header/dimensions/hash, detect duplicates, append a generation draft | Master pack + registry draft | P0 |
| `scripts/prompt-export.mjs` | Render canonical prompts through adapters to text files for manual use | `renders/<episode>/prompts/` | P0 |
| `scripts/assemble-master-pack.mjs` | Gate on approvals, hashes and rights; write `master-pack.json` | Manifest record | P1 |
| `scripts/benchmark-score.mjs` | Validate a filled score sheet and compute weighted totals; refuse critical defects | Score report | P1 |
| `scripts/artwork-contact-sheet.mjs` | Build a labelled contact sheet from registry entries for review | Review image | P2 |

All scripts are local, dependency-light and read/write repository files only. None starts a server.

## 8. Reference accuracy validation

Automatic:

- Every `requiredDetail` has a `referenceIds` entry and a verification method.
- Every referenced ID exists and has a rights status.
- Every canonical prompt includes all required detail IDs and all avoid terms.
- No prompt contains a banned term from the episode's avoid list.
- Every approved asset has a review whose `referenceAccuracy` is `pass` or a documented waiver.
- Text policy is present; generated-text assets are flagged.

Human checklist per asset:

| Check | Evidence |
| --- | --- |
| Architecture, dress, tools and technology match the stated period | Claim ID → reference → crop |
| Religious symbol and script are correct | Subject reviewer note |
| Tamil glyphs are correct and legible in the actual render | Still frame |
| Anatomy, hands, faces and object physics are plausible | Reviewer note |
| Depicted community is portrayed respectfully | Cultural reviewer note |
| No anachronism or impossible object | Claim checklist |
| No invented caption or factual claim inside the image | Text policy check |

A claim is never "verified" because the model produced it. It is verified by a cited reference and a person.

## 9. Visual diversity validation

Automatic (manifest level, P0):

- Exact duplicate hashes are rejected (already enforced).
- Flag a set whose `motifTags` are identical to the immediately preceding set in the same scene.
- Flag a palette identical to a neighbouring set.
- Flag more than one cue in a row that reuses the same asset ID and camera note.
- Require at least three distinct motif tags per scene.

Automatic (image level, P1):

- Perceptual hash (dHash) from a downscaled grayscale image to catch near-duplicates. This can use the optional local FFmpeg already documented in the playbook, or a small decoder dependency if the developer approves one.
- Dominant-colour extraction to compare palettes.
- Aspect-ratio and subject-scale statistics.

Human (mandatory):

- Contact sheet per scene reviewed for repeated pose, framing, subject, palette, facial type and prop arrangement.
- Intentional repetition (a returning room, a recurring device) is recorded as intentional in the spec rather than treated as a defect.

What the automatic checks cannot do: judge artistic diversity. They catch mechanical repetition and leave meaning to the reviewer.

## 10. Human approval workflow

```text
draft ──► technical-review ──► creative-review ──► approved
  │              │                   │              │
  │              ▼                   ▼              ▼
  └────────► rejected ◄────────── rejected      superseded
                 │                                  ▲
                 └──────── regenerated ─────────────┘
```

Rules:

- `approved` requires reviewer, date, hash, scope and all mandatory checks resolved.
- `rejected` requires at least one reason code (`factual`, `cultural`, `composition`, `technical`, `rights`, `prompt-drift`, `duplicate`) and a note.
- A waiver records the check, reason, approver and date. Visible provider marks are an example of a waivable item; factual errors are not.
- A new generation supersedes an old one; history is retained.
- Master-pack assembly accepts only `approved` assets. The episode master-pack record itself requires a separate developer signature.

## 11. Master pack assembly

`master-pack.json` (proposed):

```json
{
  "episodeId": "002-generations",
  "manifest": "src/episodes/002-generations/artwork/artwork-registry.json",
  "manifestSha256": "<recorded>",
  "approvedAt": "2026-12-07",
  "approvedBy": "<developer>",
  "scope": "Artwork master pack for Episode 02",
  "assets": [
    {
      "assetId": "GEN-02-VILLAGE-BG-01",
      "version": 2,
      "sha256": "<recorded>",
      "reviewId": "REV-GEN-02-VILLAGE-BG-01-2",
      "rightsStatus": "cleared"
    }
  ],
  "waivers": [
    {
      "check": "visibleProviderMark",
      "reason": "Developer accepted the visible Gemini mark for this delivery.",
      "approvedBy": "<developer>",
      "approvedAt": "2026-12-07"
    }
  ]
}
```

Assembly is refused if any asset is missing, unapproved, hash-mismatched, rights-unresolved without a waiver, or referenced by a broken prompt/generation link.

## 12. Integration with Remotion

- `src/episodes/<id>/artwork/artwork.ts` keeps its current resolver shape (`resolveGenerationsArtwork`, `resolveAnalogArtwork`, `resolveDigitalArtwork`). New sections do not change runtime behavior.
- `AnalogArtwork` and `DigitalScene` keep using `staticFile(asset.path)` and their existing fallbacks.
- Programmatic components remain the first choice for precise, editable visuals. The workflow decides "generate versus draw" per beat: if the subject is geometric, typographic, diagrammatic or needs frame-level control, draw it; if it is photographic or materially rich, generate or import it.
- New manifests are excluded from the Remotion bundle unless the runtime imports them. The registry is already imported; if its size becomes a problem, a generated runtime projection can replace the import later without changing the resolver API.
- No composition ID, prop, frame count or approved output changes.

## 13. Failure modes and mitigations

| Failure | Mitigation |
| --- | --- |
| Manifest grows into an unreadable dumping ground | Enforce the field rules; keep prose in notes; one manifest per episode |
| Prompt text is provider-specific | Canonical object is the source; adapters are pure renderers |
| Rights fields are rubber-stamped | Assembly gate rejects unresolved rights without a named waiver |
| Approval is implied by technical status | `reviews` is the only approval authority; tests check it |
| Diversity checks become box-ticking | Metrics catch duplicates; the contact sheet and art director judge meaning |
| Factual claims are trusted from the model | Claim register requires a cited reference and a human reviewer |
| Legacy assets get fabricated history | Backfill with explicit `not-recorded` / `unknown-source` markers |
| Benchmark results are misreported | Provider results are only written from a recorded run with provider, model, date, settings and output evidence |
| New dependencies creep in | Scripts use Node built-ins; image metrics use optional local tools or an approved decoder |

## 14. Non-goals

- No new UI dashboard or artwork reviewer UI.
- No mascot development.
- No database, backend or cloud service.
- No paid API call in routine production.
- No automated creative approval.
- No change to approved Episode 01/02 assets, compositions, timings or branding.
- No video-generation workflow in this phase.
- No claim that any provider supports a feature until a benchmark run demonstrates it.

## 15. Task D conclusion

The existing registry supports identity, dimensions, hashes, scenes and basic reuse. It does not support provenance, prompts, approval or regeneration history. A backward-compatible extension with optional sections is sufficient. No competing manifest format is justified. The proposed extension keeps the runtime contract intact and gives the planned scripts something precise to validate.
