# KWK-09A · Implementation plan

**7 December 2026 · KWK-09A.2 lean revision**

This plan replaces the earlier full-manifest sequence with a benchmark-first approach. The audit and design remain the reference, but no manifest infrastructure is implemented before actual provider benchmarks produce evidence.

## 1. Principle

Learn what providers actually do, then build only the bookkeeping the proven workflow needs.

The order is fixed:

1. Run the benchmark.
2. Extend the manifest lightly.
3. Record prompt and reference provenance for future artwork.
4. Add generic manual intake.
5. Add human approval and rejection records.
6. Add contact sheets and master-pack validation.

Nothing later in the list justifies delaying the benchmark.

## 2. Priorities

| Priority | Meaning |
| --- | --- |
| **P0** | Required now. Benchmark first, then the minimum bookkeeping for future artwork. |
| **P1** | Useful after the P0 evidence exists. |
| **Deferred** | Explicitly out of scope for this phase. |

## 3. P0 items

### P0-1 · Run the provider benchmark

- **Outcome:** the six cases (B01–B06) and the three-composition diversity test (D1–D3) are run manually on at least one provider, scored with the rubric and recorded.
- **Specification:** [Provider benchmark](KWK-09A-provider-benchmark.md). Prompts, cases, rubric and workflow are ready.
- **Why first:** every later choice (which provider fields matter, which adapter is useful, whether a plate or a programmatic composite wins) depends on observed output.
- **Acceptance:** at least one provider run per case with three attempts, saved candidates, evidence fields, a human score and no fabricated result. A failed provider run is still a recorded result.
- **Complexity:** Medium per provider, plus human review time.
- **Blocker:** the developer must supply provider access and approve any paid usage. Reference images must be collected and their rights recorded.

### P0-2 · Lightweight manifest extension

- **Outcome:** the existing `artwork-registry.json` gains only four optional top-level sections: `prompts`, `references`, `reviews` and `generations`, plus `schemaVersion`. No scene-spec or cue-snapshot layer yet; art direction stays in the existing production manifest.
- **Why light:** the current registry already holds identity, scene, path, hash, dimensions, reuse and provider-mark fields. Only provenance and approval are missing.
- **Acceptance:** existing readers and tests are unchanged; a small validator checks IDs, links and required fields; an unknown optional field is tolerated; a broken link fails with a clear message.
- **Complexity:** Small to Medium (S–M).

### P0-3 · Prompt and reference provenance

- **Outcome:** each future asset can record a canonical prompt object (subject, period, composition, lighting, palette, required details, avoid list, text policy, aspect ratio, reference roles) and each reference records creator, source, date, licence and rights status. One generic text adapter renders the prompt; no provider SDK.
- **Why:** no prompt or rights record exists for any Episode 02 asset today. Future artwork should not repeat that.
- **Acceptance:** rendering is deterministic; no credential or endpoint appears; an unresolved reference cannot be attached to an approved asset without a named waiver; no URL or creator is invented.
- **Complexity:** Small (S).

### P0-4 · Generic manual image intake

- **Outcome:** `scripts/import-artwork.mjs` copies a candidate byte-for-byte, verifies the image header, dimensions and SHA-256, rejects exact duplicates and appends a draft generation record.
- **Why:** intake is where provenance is captured or lost.
- **Acceptance:** imported hash matches the source; duplicates and non-images are refused; the registry draft validates; no network access.
- **Complexity:** Small to Medium (S–M).

### P0-5 · Human approval and rejection records

- **Outcome:** per-asset review records with reviewer, date, approved hash, checks, decision, reason code, waiver and supersession.
- **Why:** "production-ready" is a technical label. A master pack must name who approved what.
- **Acceptance:** no approval without reviewer, date and hash; rejection requires a reason code; a new generation supersedes rather than overwrites; no backfilled approval is invented.
- **Complexity:** Small (S).

### P0-6 · Contact sheets and master-pack validation

- **Outcome:** a labelled contact sheet per scene or case, and an assembly check that refuses unapproved, hash-mismatched or rights-unresolved assets.
- **Why:** visual review needs a compact view, and a master pack needs a gate.
- **Acceptance:** every asset and cue is labelled; missing files are shown as missing; assembly writes a `master-pack.json` listing asset IDs, hashes, review IDs and waivers.
- **Complexity:** Medium (M).

## 4. P1 items

| Item | Outcome | Complexity | Trigger |
| --- | --- | --- | --- |
| Scaffold artwork starter | The episode scaffold creates a starter manifest with one prompt and reference placeholder | S | After P0-2 |
| Diversity metrics | Manifest motif/palette checks plus a perceptual-hash near-duplicate report | M | Only if the benchmark shows repetition the human review missed |
| Additional prompt adapters | Adapters for providers actually used in the benchmark | S each | After P0-1 |
| Score summariser | Reads run JSON and prints the weighted table | S | After the first benchmark round |

## 5. Deferred

| Item | Reason |
| --- | --- |
| Historical Episode 01 and Episode 02 backfills | Add no new artwork value and risk fabricated provenance. Legacy assets stay as they are. |
| Automated semantic image analysis | Heavy dependency and a second model to trust; human review covers meaning. |
| Provider-specific API integrations | Routine production is deliberately local and API-free. |
| Reviewer interface or dashboard | A UI is not justified before the manifest workflow is proven painful. |
| Mascot development | Out of scope for KWK-09A. |
| Video generation, fine-tuning, cross-episode asset index | No measured need. |

## 6. Sequence

```text
P0-1 benchmark (manual, developer access + references)
        │
        ▼
P0-2 lightweight manifest ──► P0-3 provenance
        │                        │
        ▼                        ▼
P0-4 manual intake ────────► P0-5 approval records
                                 │
                                 ▼
                        P0-6 contact sheet + master-pack gate
```

P0-1 is the gate. P0-2 and P0-3 can start once the benchmark records exist; P0-4 to P0-6 follow.

## 7. Verification

```powershell
npm run typecheck
npm test
git diff --check
npm run compositions
```

Expected after implementation: typecheck passes; the existing tests plus the new manifest/intake tests pass; the composition count and IDs are unchanged (48 at this baseline); focused stills of unchanged Episode 01 and Episode 02 scenes match the pre-change baseline; no approved asset hash changes; `git status` shows only intended files.

Benchmark verification is separate: a recorded run with provider, model, version, date, settings, attempts, candidate hashes and a human score. No benchmark result is valid without those.

## 8. Complexity summary

| Scope | Estimate |
| --- | --- |
| P0-1 benchmark execution | M per provider + review |
| P0-2 manifest extension | S–M |
| P0-3 provenance | S |
| P0-4 intake | S–M |
| P0-5 approval | S |
| P0-6 contact sheet + master pack | M |
| Overall lean P0 after benchmarking | **Small to Medium** |

## 9. Risks

| Risk | Handling |
| --- | --- |
| No provider access | Benchmark stays `not run`; do not substitute opinion |
| Reference rights unclear | Record `unresolved`; use locally for study only |
| Cultural review capacity | Keep claims `needs-review`; do not approve without a reviewer |
| Manifest scope creep | Only four sections; no scene-spec layer in this phase |
| Benchmark results overgeneralized | Record provider, model, date and settings; no general claims |

## 10. Readiness

- **Benchmark execution: READY to run, BLOCKED on provider access, paid-usage approval and cleared references.**
- **Manifest and tooling implementation: NOT READY until at least one benchmark round is recorded**, per the revised priorities.
- Existing approved Episode 01 and Episode 02 assets remain unchanged throughout.
