# KWK-10A · Mascot implementation roadmap

**7 December 2026 · Design only · No implementation phase has started**

This roadmap sequences the mascot system from design to production integration. It accompanies [the mascot system design](KWK-10A-mascot-system-design.md) and [the character artwork specification](KWK-10A-character-artwork-specification.md). Every phase below is **proposed** until the developer approves it.

The approved mascot direction is an original, cute, anthropomorphic coffee cup inspired by South Indian filter-coffee culture, serving as the silent animated co-host of Koffee with Kamala. Its exact shape, material, palette, face and name are not approved.

## 1. Sequencing principles

1. **Identity before assets.** Do not reconstruct components before a human approves one canonical concept.
2. **Assets before animation.** Do not animate parts that have not passed G2.
3. **Expressions before cinematic integration.** A scene cannot hide an unreadable face.
4. **Integration last.** Do not touch a production episode until the mascot passes its standalone gates.
5. **Human visual approval at every gate.** Passing tests is necessary but never sufficient.
6. **Lightweight first.** Add rig parts, gestures or effects only when an approved need exists.
7. **No regression.** Every phase keeps the existing suite green and leaves approved episodes byte-identical.

## 2. Phase overview

| Phase | Name | Primary output | Gate | Status |
| --- | --- | --- | --- | --- |
| KWK-10A | Architecture and design | Three design documents and handoff references | Design acceptance | This phase |
| KWK-10B | Mascot concept generation and canonical identity approval | Approved concept, identity brief and reference candidate | **G1** | Not started |
| KWK-10C | Layered mascot reconstruction and component assets | Component rig, reference sheet, registry and master pack draft | **G2** | Not started |
| KWK-10D | Expression and animation engine | Parametric expressions, gestures, idle/blink/look, previews | **G3**, **G4** | Not started |
| KWK-10E | Cinematic demonstrations and visual QA | 2–3 integrated demo shots, contact sheets, render evidence | **G5** | Not started |
| KWK-10F | Production integration, documentation and agent handoff | Optional episode usage, usage guide, catalog/handoff updates | **G6** | Not started |

## 3. Approval gates

| Gate | Name | What the human inspects | Evidence required | Blocks |
| --- | --- | --- | --- | --- |
| **G1** | Canonical character concept approval | 3–5 concept candidates; silhouette, face, palette, material, personality read; cultural plausibility | Candidate files with hashes, canonical prompts, reference provenance, a written comparison and a signed decision naming the chosen concept | Any identity finalization or reference-sheet production |
| **G2** | Programmatic reconstruction and visual fidelity approval | Component rig stills versus the approved concept; proportions, face, material, colour, silhouette, expression range | Expression/pose contact sheet, part inventory, anchor map, side-by-side comparison, registry records | Animation work on unapproved parts |
| **G3** | Expression and gesture quality approval | Expression grid and gesture key poses at 540p and 1080p; readability, charm, consistency | Contact sheets, short clips, identity checklist, reviewer notes | Expanding the gesture library or integrating into scenes |
| **G4** | Animation fluidity and personality approval | Idle, blink, look, wave, point, bounce, entrance/exit clips; easing, overlap, holds, restraint | Short MP4 demonstrations with frame numbers, determinism test, animation-principles checklist | Cinematic integration |
| **G5** | Cinematic scene integration approval | 2–3 demo shots in real KWK-style environments with lighting, grade, shadow, occlusion and narration context | Rendered stills and clips, before/after context, performance notes, no-narration-change evidence | Production integration |
| **G6** | Production readiness and reusability approval | Registry/master pack completeness, documentation, previews, optional episode usage, handoff quality | Validation report, master-pack record, usage guide, catalog/handoff updates, regression evidence | Declaring the mascot production-ready |

A gate is passed only by a named human reviewer with a date and a recorded decision. A waiver is allowed only for a specific non-factual issue, with a written reason and approver.

## 4. Phase details

### KWK-10A · Architecture and design

**Objective:** Establish a provider-independent, repository-grounded design for the mascot system.

**Deliverables:**

- [Mascot system design](KWK-10A-mascot-system-design.md)
- This roadmap
- [Character artwork specification](KWK-10A-character-artwork-specification.md)
- Handoff and engine-roadmap references

**Acceptance criteria:**

- [ ] The three documents are reviewed and accepted by the developer.
- [ ] Open decisions in the design document are acknowledged.
- [ ] No code, dependency, asset or episode changed.
- [ ] `npm run typecheck`, `npm test` and `git diff --check` pass.

**Complexity:** Small (documentation only).

**Next:** KWK-10B may not start until the developer reviews the appearance brief and supplies references.

---

### KWK-10B · Mascot concept generation and canonical identity approval

**Objective:** Turn the approved direction into one human-approved canonical concept without committing to an unapproved appearance.

**Prerequisites:** KWK-10A accepted; developer available to choose; reference material collected with rights recorded.

**Work items:**

1. Write the identity brief from the [character specification](KWK-10A-character-artwork-specification.md), marking every open field.
2. Collect South Indian filter-coffee references (tumbler, davara, filter apparatus, coffee surface, household context) and record provenance/rights.
3. Write the canonical concept prompt and the Gemini/ChatGPT text adaptations.
4. Generate 3–5 concept candidates manually through at least one provider or a human artist. Keep all attempts, including failures.
5. Score candidates on cuteness, distinctiveness, cultural specificity, silhouette at thumbnail size, expression potential, animation feasibility and adult/child appeal.
6. Review existing `public/shared/mascot/v1–v3` prototypes only as prior exploration; record whether any informs the chosen concept.
7. Obtain **G1** approval and freeze the chosen concept as the canonical reference.

**Deliverables:**

- Identity brief with resolved and open decisions.
- Reference register with rights status.
- Canonical concept prompt and provider adaptations.
- Candidate files (ignored workspace) plus a tracked contact sheet or summary if approved.
- G1 decision record naming the approved concept, reviewer, date and rationale.
- Identity record draft with `status: "concept-approved"`.

**Acceptance criteria:**

- [ ] At least three candidates were inspected.
- [ ] The chosen concept is clearly a coffee cup, clearly cute, and not a generic emoji or clipart.
- [ ] It reads as South Indian filter-coffee culture, not a generic Western coffee shop.
- [ ] It is plausible as a multi-expression, multi-gesture rig.
- [ ] The face and silhouette are distinctive enough for brand recognition.
- [ ] G1 is signed.
- [ ] No production asset is in `public/` yet unless the developer approves tracking the reference.

**Out of scope:** Component reconstruction, code, animation, episode use.

**Complexity:** Small to medium, dominated by human review and manual generation.

**Verification:** Candidate hashes and dimensions recorded; contact sheet inspected; G1 record present.

---

### KWK-10C · Layered mascot reconstruction and component assets

**Objective:** Reconstruct the approved concept as a reusable component rig and approve its visual fidelity.

**Prerequisites:** G1; approved reference; identity record draft.

**Work items:**

1. Produce the canonical reference sheet: front and 3/4 views, expression range, colour key, proportion chart, face close-up and material callouts.
2. Decompose the character into the component inventory: body, optional handle, coffee surface/foam, eyes/pupils/eyelids, brows, mouth, cheeks/highlights, arms/hands, optional legs/feet, steam, shadow/reflection, accessories.
3. Define the design-space viewBox, anchors, transform hierarchy and layer order.
4. Author SVG parts first; add transparent PNG/WebP texture or shading layers only where they materially improve quality.
5. Build expression parameter presets and the first pose set.
6. Register assets in `src/mascot/mascot-registry.json` with hashes, dimensions, alpha statistics, provenance, references, reviews and generations.
7. Add a validator test for IDs, links, hashes, dimensions, anchors and part coverage.
8. Render still previews and a side-by-side comparison with the approved concept.
9. Obtain **G2** approval and assemble the master-pack draft.

**Deliverables:**

- Reference sheet and colour key.
- `src/mascot/` component skeleton and registry resolver.
- Registered component assets under `public/shared/mascot/characters/KWK-CH-001/`.
- Expression presets (parameters, not images).
- Validator test and preview stills.
- G2 decision record and master-pack draft.

**Acceptance criteria:**

- [ ] Every MVP component exists or has a documented, approved omission.
- [ ] All parts share the design space and anchors; swapping a part does not misalign the face.
- [ ] The rig reproduces the approved concept's silhouette, face, material and palette at 1080p.
- [ ] No expression requires a new generated image.
- [ ] Registry hashes match files; no duplicate paths; alpha edges are clean.
- [ ] The validator fails on a broken ID/link/hash.
- [ ] G2 is signed.
- [ ] Existing compositions and episodes are unchanged.

**Out of scope:** Full animation engine, cinematic demos, episode integration.

**Complexity:** Medium to large (art and component engineering).

**Verification:** `npm run typecheck`, `npm test`, registry validation, focused stills, side-by-side contact sheet, G2 record.

---

### KWK-10D · Expression and animation engine

**Objective:** Make the approved rig perform naturally and expressively with deterministic Remotion animation.

**Prerequisites:** G2; registered components; expression parameters.

**Work items:**

1. Implement the declarative `Mascot` performance props and timing helpers.
2. Implement idle: breathing, sway, micro eye movement and steam.
3. Implement blink, eye tracking and expression transitions.
4. Implement gestures: wave, point, tilt, bounce, with anticipation, overlap and follow-through.
5. Implement entrance/exit transitions.
6. Add squash-and-stretch and secondary motion rules.
7. Build Studio previews: expression grid, gesture tests, idle loop and a short performance reel.
8. Add tests for deterministic frames, FPS independence, bounds/clamping and missing-asset fallback.
9. Obtain **G3** and **G4** approval.

**Deliverables:**

- `src/mascot/Mascot.tsx` and supporting modules (proposed names).
- Expression presets and gesture data.
- Registered preview compositions.
- Determinism and fallback tests.
- Short animation demonstrations.
- G3 and G4 decision records.

**Acceptance criteria:**

- [ ] The same frame renders identically on repeated runs.
- [ ] Motion is derived from FPS and frame, not wall-clock time or CSS animation.
- [ ] Blink, look, expression, wave, point, tilt, bounce, entrance and exit work with documented limits.
- [ ] Expressions read at 540p and 1080p.
- [ ] Motion feels alive but restrained; no constant bouncing or robotic intervals.
- [ ] Missing or unapproved assets fail safely (placeholder or documented fallback), never crash a scene.
- [ ] G3 and G4 are signed.
- [ ] Existing suite and compositions remain green.

**Out of scope:** Walking cycles, object interaction, contextual steam, multiple mascots, lip sync.

**Complexity:** Medium to large.

**Verification:** `npm run typecheck`, `npm test`, `npm run compositions`, focused renders, frame-determinism check, G3/G4 records.

---

### KWK-10E · Cinematic demonstrations and visual QA

**Objective:** Prove the mascot works inside real KWK visual environments, not only on a neutral preview stage.

**Prerequisites:** G4; a scene or stand-alone demo composition that uses existing engines and a representative KWK background.

**Work items:**

1. Build 2–3 demo shots: a narration reaction, a question introduction and a transition/branding-adjacent moment.
2. Integrate with `Stage`, `LayeredIllustration`, `AmbientEffects`, `Transition` and Tamil typography where appropriate.
3. Apply scene lighting, grade, contact shadow, occlusion and safe-area placement.
4. Check that the mascot never covers Tamil copy or essential narration visuals.
5. Render 540p review clips and selected 1080p stills.
6. Measure render time and note any filter/layer cost.
7. Run visual QA for identity, charm, readability, motion, colour and cultural tone.
8. Obtain **G5** approval.

**Deliverables:**

- Demo compositions (episode-local or a dedicated mascot demo folder).
- Contact sheets and MP4 review clips under `renders/`.
- QA checklist with issues and resolutions.
- Performance notes.
- G5 decision record.

**Acceptance criteria:**

- [ ] The mascot reads as the same character across all demo shots.
- [ ] Lighting and grade sit naturally in each scene.
- [ ] No Tamil text is obscured; safe margins are respected.
- [ ] No narration, cue or approved episode visual is changed.
- [ ] Render time is measured and acceptable for the documented settings.
- [ ] The mascot is context-sensitive, not forced into every beat.
- [ ] G5 is signed.

**Out of scope:** Full episode assembly, delivery master, branding changes.

**Complexity:** Medium.

**Verification:** `npm run typecheck`, `npm test`, `npm run compositions`, inspected stills and clips, G5 record.

---

### KWK-10F · Production integration, documentation and agent handoff

**Objective:** Make the mascot safely reusable by future episodes and future agents.

**Prerequisites:** G5; a developer-approved pilot scene.

**Work items:**

1. Integrate the mascot in one optional scene of a future episode, or register a production-ready demo if no episode is ready. Do not alter an approved episode's output.
2. Add a usage guide: props, supported expressions/gestures, placement, timing, costume, limitations and examples.
3. Update the [visual asset catalog](VISUAL-ASSET-CATALOG.md), [handoff](KWK_HANDOFF.md), [engine roadmap](ENGINE_ROADMAP.md) and [episode registry](EPISODE_REGISTRY.md) as applicable.
4. Finalize the master pack and registry approval records.
5. Record known limitations and deferred work.
6. Run the full regression and composition enumeration.
7. Obtain **G6** approval and write the agent handoff.

**Deliverables:**

- Production-ready mascot package and master pack.
- Usage guide and API documentation.
- Updated canonical documentation.
- Optional pilot scene with approval record.
- Regression report.
- G6 decision record and handoff notes.

**Acceptance criteria:**

- [ ] The mascot can be added to a new scene by following the usage guide alone.
- [ ] All registry assets are approved or explicitly waived; hashes match.
- [ ] Existing episodes, compositions, narration and branding are unchanged.
- [ ] `npm run typecheck`, `npm test`, `git diff --check` and `npm run compositions` pass.
- [ ] Documentation matches source paths, IDs and commands.
- [ ] G6 is signed.
- [ ] The final report states what is reusable, what is limited and what is deferred.

**Out of scope:** A second mascot, walking cycles, lip sync, 3D, branding-clip changes.

**Complexity:** Medium.

**Verification:** Full suite, composition enumeration, focused render of the pilot, documentation link check, G6 record.

## 5. Dependency graph

```text
KWK-10A design
      │
      ▼
KWK-10B concept ──► G1
      │
      ▼
KWK-10C reconstruction ──► G2
      │
      ▼
KWK-10D expression + animation ──► G3 ──► G4
      │
      ▼
KWK-10E cinematic demos ──► G5
      │
      ▼
KWK-10F integration + handoff ──► G6
```

KWK-10B can run in parallel with unrelated KWK-09 work, but it must not consume KWK-09 benchmark slots or pretend the KWK-09A manifest extension exists. KWK-10C's registry schema should stay compatible with KWK-09A's proposed field names.

## 6. Verification per phase

Common checks for every phase:

```powershell
npm run typecheck
npm test
git diff --check
npm run compositions   # when registration or metadata changes
```

Additional evidence:

- **KWK-10B:** candidate hashes, contact sheet, G1 record.
- **KWK-10C:** registry validation, part inventory, side-by-side stills, G2 record.
- **KWK-10D:** frame determinism, FPS independence, preview renders, G3/G4 records.
- **KWK-10E:** integrated stills/clips, performance measurement, G5 record.
- **KWK-10F:** full regression, pilot render, documentation link check, G6 record.

A phase is not complete because its code compiles. It is complete when its acceptance criteria and gate are satisfied.

## 7. Risks specific to the roadmap

| Risk | Phase | Mitigation |
| --- | --- | --- |
| Concept approval stalls on subjective taste | 10B | Prepare a scored comparison; allow a second exploration round; keep appearance open until G1 |
| Reconstruction loses the concept's charm | 10C | Side-by-side at 1080p; iterate before G2; do not animate unapproved parts |
| Expression system feels generic | 10D | Parameter authoring from the reference sheet; G3 review; asymmetry and personality |
| Animation looks mechanical | 10D | Overlap, anticipation, holds, squash/stretch; G4 review of short clips |
| Scene integration reveals scale/lighting problems | 10E | Test at final scale in real environments before G5 |
| Mascot distracts from narration | 10E/10F | Restraint rules, optional usage, safe-area checks, developer review |
| Scope creep into 3D/voice/multi-character | All | Deferred list; gate any new capability behind a new approved phase |
| Existing prototype files confuse the identity | 10B/10C | `legacy-prototype` label; no runtime wiring; explicit disposition |
| Registry and docs drift | 10C/10F | Validator, catalog update, link check |

## 8. Deferred beyond KWK-10F

Do not build these without a new approved phase:

- Walking, hopping or travel cycles.
- Lip synchronization or a mascot voice.
- Automatically generated expressions from narration.
- Contextual steam shapes (question mark, heart, light bulb).
- Advanced accessory and costume systems.
- Multiple recurring characters interacting.
- Object interaction and occlusion-heavy scenes.
- 3D rigging or a 3D renderer.
- Provider API integration.
- Branding-clip modifications.
- A mascot management UI or database.

## 9. Handoff checklist for the next agent

Before starting KWK-10B:

1. Read [AGENTS.md](../AGENTS.md), [the handoff](KWK_HANDOFF.md), [engine architecture](ENGINE_ARCHITECTURE.md), [production playbook](PRODUCTION_PLAYBOOK.md), [engine roadmap](ENGINE_ROADMAP.md) and [visual asset catalog](VISUAL-ASSET-CATALOG.md).
2. Read all three KWK-10A documents.
3. Check `git status`, branch and recent commits; preserve any uncommitted work.
4. Confirm the developer has approved G1 inputs: references, rights, reviewer and the appearance brief.
5. Do not implement the renderer, install dependencies or generate production assets during KWK-10A follow-up unless the phase explicitly says so.
6. Record every provider, model, date and setting for a generation; never invent a result.
7. Keep the existing mascot prototype files untouched.
8. Run the common checks before and after the change.

## 10. Readiness

| Item | State |
| --- | --- |
| KWK-10A design | Complete, awaiting developer review |
| KWK-10B concept generation | Ready to brief; blocked on developer reference/rights input and G1 availability |
| KWK-10C reconstruction | Not ready (needs G1) |
| KWK-10D animation engine | Not ready (needs G2) |
| KWK-10E cinematic demos | Not ready (needs G4) |
| KWK-10F production integration | Not ready (needs G5 and a pilot episode/scene) |

The recommended next phase is **KWK-10B**, starting with the identity brief, reference collection and rights record. No generation should begin until the developer confirms the brief.
