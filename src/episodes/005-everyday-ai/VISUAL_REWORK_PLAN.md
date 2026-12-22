# EP05 visual storytelling rework plan

**KWK-EP05-03 · 21 December 2026 · Proposed, owner review pending**

Scope: `KWK-EP05-ChoreographyReview`, the full 21,726-frame cut on the existing source
clock. Narration, seams, samples, scene order, demonstration content and the Mascot V2
plan are preserved. This plan changes picture direction inside existing shots.

## Audit baseline

- Branch `feature/kwk-ep05-everyday-ai`; EP05 is untracked work in progress beside the
  committed mascot rig refinement (`bf1e185`). Nothing is staged, committed or pushed.
- The full cut already has: source-exact narration, seven inserts, ten narrative scenes,
  six scripted demonstrations, 43 mascot decisions and three QA advisories.
- The staticness is concentrated in the downstream fallback layouts. S01-S03 have the
  V2 picture system (full-bleed plates, populated phone, phrase-timed examples,
  interactive D01). S04-S10 mostly reuse one generic `Editorial`/`Cinematic` card with
  a single slow push, so a 27-second budget shot and a 17-second boutique shot look like
  the same slide with a different photograph.
- The longest visually unchanged stretches are S06a (26.6 s), S07a (26.9 s),
  S08a (20.2 s), S08d (21.2 s), S09a (19 s) and S10b-S10e (about 70 s of near-identical
  coffee-table framing).
- Reusable motion already exists in principle (`reveal`, frame-driven transforms,
  shot-local `Sequence` clocks) but not as named patterns, which is why each fallback
  repeats the same push.

## Principles applied

1. One narrative development every 4-8 seconds; holds where reading or emotion needs them.
2. Different visual rhythms per scene: a lateral browse for shopping, a working ledger
   for money, a quiet table for wellness, a keepsake dissolve for the birthday.
3. Reveal information when narration reaches it, never a fully populated board upfront.
4. Motion is motivated: camera moves only when a scene is being scanned or a thought is
   settling. Emotional stills stay still.
5. No new artwork, no new dependency, no shared-engine change. All work is episode-owned.

## Reusable patterns (new episode-owned module)

`StoryVisuals.tsx` provides:

| Pattern | Use |
| --- | --- |
| `Stage` with named plate motions (`push`, `pull`, `left`, `right`, `rise`, `settle`, `still`) | Different camera language per scene instead of one global push |
| `CrossPlate` | Motivated dissolves inside a shot (night room to keepsakes, day recall) |
| `Caption`, `Chip`, `Panel`, `Rule` | Staged Tamil text and information surfaces on one shared type scale |
| `CountValue`, `Meter` | Budget figures and progress that update as they are explained |
| `PoseBadge`, `PhoneCard` | Small, consistent interface furniture for prompts and warnings |

All patterns read Remotion's shot-local frame and `useVideoConfig()`; no wall clock,
CSS animation or unseeded randomness.

## Scene plan

| Scene | Current visual problem | Proposed progression | Assets | Mascot |
| --- | --- | --- | --- | --- |
| S01 Opening | Good V2 opening; no change required | Retain full-bleed greeting, populated phone, montage | A01-A05, A12-A24 | Retain existing cues |
| S02 Understanding AI | Definition and cat analogy work; the tool-name handoff is already phrase-timed | Retain V2; no rework beyond shared polish | A05-A08 | Retain existing cues |
| S03 Cooking | V2 ingredient narration and interactive D01 already develop | Retain V2 and D01 | A01, A02, A19-A22 | Retain existing cues |
| S04 Shopping | Boutique is a single still card; blouse prompt is a static editorial; bought-saree beat has no progression | Boutique: lateral pan with கலர் / டிசைன் / பட்ஜெட் chips arriving with the count-three beat. Blouse: image plus an attach chip and three prompt clauses. Bought: full-bleed green saree with a selection check and playful follow-up. | A09, A10, A11 | Keep G10, G05, G08 windows |
| S05 Learning | Homework friction is one wide photo; learner return repeats the same photo | Homework: slow over-shoulder push with a small "homework" question card. Explanation: three level chips beside the book. Return: workbook fraction sketch matching D03. | A03, A12 | Keep rest and G06 |
| S06 Budget | The ledger card stays nearly identical for 46 seconds across S06a/S06b | S06a: receipts-and-wallet problem shot; a paper ledger rises with six faded category rows and `?` amounts, ending on "AI-யிடம் கேட்போம்". S06b: same ledger fills amount by amount with a running ₹37,000 total, then ₹3,000 savings and the ₹5,000 target. S06c: navy security card with masked PIN/OTP fields and a lock, no comic artifact. | A04, A05 | Keep G04 caution |
| S07 Wellness | One still-life image and a repeated card across 60 seconds | S07a: gentle left pan with சாப்பாடு / உடற்பயிற்சி / சருமம் motifs in sequence. S07b: two-line breakfast prompt. S07c: food-variety filmstrip cycling the meal plates. S07d: cool, quiet medical reminder with a single line, held still. | A13, A14, A26-A31 | Keep G06, concerned nod |
| S08 Birthday | Night room, keepsakes and montage share one static treatment; poem card is plain | S08a: night room dissolves to keepsakes on the photo beat, with a 25-year badge. S08b: prompt over keepsakes with clauses in order. S08c: poem typeset on the real greeting card, active line highlighted at the existing narration onsets. S08d: three-task montage (கடிதம், சுற்றுலா, ஒரே கேள்வி) over keepsake/phone plates. | A15-A17, A05 | Keep surprise, G03 heart |
| S09 Prompt education | Comparison is a single photo of ingredients; definition and follow-ups are generic cards | S09a: two-card comparison, short question versus constrained prompt with four constraint chips and a check. S09b: bilingual Prompt definition on a navy input card. S09c: two follow-up chips and a revision loop. | A02, A05 | Keep G04, G06 |
| S10 Closing | Four consecutive coffee-table shots with almost no visual change | S10a: three-panel day recall (சமையல், கல்வி, வாழ்த்து) entered in sequence. S10b: coffee hero with three idea motifs and the "மந்திரம் அல்ல" line. S10c: caution screen cools to neutral and resolves to one decision line. S10d: warm takeaway with the உதவியாளர் title and the family/AI choice. S10e: closing CTA chips, then a clean farewell frame with the wave. | A01, A05, A11, A12, A17, A18 | Keep V02, G10, G07 |

## Demonstration plan

No content change. Shared interaction staging is improved in `AIDemonstration.tsx`:

- D02-D06 prompt lines now type as complete Tamil words instead of appearing fully formed.
- A processing state and progress meter run between submit and response.
- D03 recaps whole → half → quarter in step with the existing five-second narrated example.
- D06 lets the four greeting lines arrive in order during the four-second insert.
- D02 steps a soft comparison ring across the three saree pairings; D04 counts the savings and total figures.
- D01 keeps the approved `CookingDemoV2` interaction, audio and timing.

## Timing and technical constraints

- All staging derives from the shot's own `Sequence` frame. No narration retiming.
- The poem keeps the existing line onsets (2.9 s, 5.58 s, 8.52 s after the shot start).
- Budget figures are the owner-confirmed ₹40,000 / ₹37,000 / ₹3,000 / ₹5,000 with the
  illustrative ₹2,000 reduction always labelled as a suggestion.
- New layouts keep primary text and faces clear of the mascot's authored stage side.
- `ChoreographyPicture` continues to reserve space only during a performance.
- Composition IDs, `Root.tsx` registration and the source clock do not change.

## Files likely to change

- `src/episodes/005-everyday-ai/StoryVisuals.tsx` (new, episode-owned patterns and scenes)
- `src/episodes/005-everyday-ai/PilotVisualsV2.tsx` (wire revised scenes)
- `src/episodes/005-everyday-ai/AIDemonstration.tsx` (progressive prompt and response staging)
- `src/episodes/005-everyday-ai/timeline.ts` (shared typed-word and response-mark helpers)
- `src/episodes/005-everyday-ai/STORYBOARD.md`, `EPISODE.md`, `docs/VISUAL-ASSET-CATALOG.md`
  (record the revision after validation)

## Risks and controls

| Risk | Control |
| --- | --- |
| Tamil text becomes unreadable under the 0.62 choreography scale | Keep captions large, high contrast and short; verify frames with a performance active |
| New motion competes with narration | One development per beat, long holds after each reveal |
| Budget figures imply guaranteed savings | Persistent "இவை பரிந்துரைகள்" wording and no before/after claim outside D04 |
| Poem desynchronises | Reuse the existing line thresholds, change only presentation |
| Layout regressions in 21k frames | Typecheck, tests, mascot QA, sampled stills at each scene, then a full render |

## Approval gate

The existing pilot gate still applies: owner approves motion, Tamil display and the
seven narration seams. This plan does not assert visual approval from automated checks.
