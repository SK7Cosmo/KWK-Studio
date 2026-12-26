# KWK character direction guide

**KWK content leads. Kamala guides the audience.** Start each new episode here before drawing the storyboard. Keep the approved narration, episode crux and storyboard in charge. The [episode workflow](../PRODUCTION_PLAYBOOK.md#episode-production-workflow) owns the approval gates. Use the [production registry](../../src/character/kamala.ts) and [crop manifest](../../public/shared/kamala/manifest.json) to select a drawing.

## Before opening Remotion

1. Read the episode brief, original narration and current storyboard. Listen to the entire track. Mark the exact phrase or scene ID, what changes, what the viewer should **look at** and what feeling the voice already conveys. Treat joke setups, punchlines, warnings, pauses and dense instructions separately. Keep unapproved cues as references until listening sign-off.
2. Block the essential picture, subtitles, Tamil labels, hands in a demonstration, numbers and any sensitive detail. Mark their normalized rectangles as protected. Give a crowded screen, quiet reveal or reading pause to the picture alone. Ask whether a viewer would miss anything by taking Kamala away.
3. Write one editorial purpose per decision, including important absences. Choose the role, image, side, scale, entry, hold and release. Give an artifact its own reason. Link each choice to the storyboard shot and the narrated phrase. Identify the strongest action when there is too little time to read both.
4. Review the scene data with the storyboard and listening cues. Record reviewer, source revision, accepted choices, reading holds and requested revisions in the episode storyboard. A storyboard edit replaces the relevant data, including an override to absent. Never change the story to reach a character percentage.
5. Compile against the approved cue export, inspect findings and render key moments. Revisit the plan if delivery layout, audio boundaries, editorial order or graphics change. Record viewed evidence before final rendering.

## Assign the viewer's attention

| Editorial job | Role | Typical treatment |
| --- | --- | --- |
| Establish trust, bridge ideas, address the viewer or close warmly | `presenter` | One medium portrait, centered or to the side of a short line. |
| Help the viewer follow a specific illustration or process | `companion` | A smaller upper-body gesture in the free lower corner. Point inward to the relevant item. |
| Let the audience notice a change in feeling | `reaction` | A held expression following the spoken reveal. Let the eyes carry the meaning. |
| Give the screen to a passage, calculation, demonstration or emotional silence | `absent` | Keep both the drawing and its artifact off the stage. Omitted scenes, omitted beats and unused parts of a cue are silent too. |

For a fact-heavy sequence give titles and diagrams the largest area. A single finger cue may suffice before the viewer reads alone. For humour, preserve the setup, delay a playful response until the reveal and save confetti for a genuine win. In a safety story, show doubt or concern briefly, then clear the frame for the instruction. For an emotional passage, a quiet smile with a longer hold may work better than animation. Rest can be a steady drawing without effects or a complete absence. The listening pass supplies the pace. **An empty plan is valid.**

## Approved source IDs

The [registry](../../src/character/kamala.ts) pairs each ID with the original manifest entry, bindi alignment and an SVG display outline. File names, dimensions and source sheet cells live in the [manifest](../../public/shared/kamala/manifest.json). Check actual hand direction in the image. Left and right in the filenames refer to Kamala's anatomy.

| Expressions | Expressions | Expressions |
| --- | --- | --- |
| E01 neutral | E06 thinking | E11 concerned |
| E02 warm smile | E07 surprised | E12 disappointed |
| E03 joyful | E08 amazed | E13 reassuring |
| E04 laughing | E09 confused | E14 explaining |
| E05 curious | E10 skeptical | E15 playful |

| Upper body | Upper body | Upper body |
| --- | --- | --- |
| G01 right open palm | G05 right present | G09 both cupped |
| G02 left open palm | G06 left present | G10 right explain |
| G03 right point | G07 right spoon | G11 left explain |
| G04 left point | G08 left spoon | G12 both relaxed |

Use the 15 expression PNGs and 12 upper-body PNGs only. The nine standing poses are outside the registry. Reserve the spoon for a literal kitchen action. Check the palm and the tool stay clear of the main information. The episode plan selects complete drawings. Never join a head to a separate torso or add extra hands. Do not mirror the sari or change the production PNGs. **KWK-06 uses Kamala alone. Exclude Davara, its body, rig, footage and character layer.** Use the independent scene accessories through this layer. Existing approved episode cuts retain their own direction.

## Stage to V5.1

At 1920 × 1080, the 320 × 320 expression uses a 640 × 640 display box (2×). The 352 × 360 gesture uses 528 × 540 (1.5×). These are the defaults and ceilings. Reduce the authored `scale` for a crowded shot. Preserve the hierarchy between shots. The [layout](../../src/character/presentation.ts) multiplies both dimensions uniformly by the smaller of width/1920 and height/1080 and registers the drawing horizontally on the bindi. Inspect any alternative format in its own render.

- Expressions default to `bottom-center`, gestures to `bottom-right`. Choose `bottom-left` or the opposite side for the target. Confirm a real eyeline, room for the bun, chin and glasses, and clear fingers, wrists, shoulders and utensils. The same pose can read differently near a number or caption.
- `edge` specifies the top of a foreground counter as a fraction of height. The default rests at the bottom of the view. An actual worktop at y = 924 in 1080p takes `edge: 924 / 1080`. Draw the foreground after the character. The layer masks the sheet boundary at source row 300 for portraits and 343 for gestures. Watch the lower hand and sari at entry and hold. Choose a different placement or absence if they compete with text.
- Each original PNG goes once through Remotion `<Img>` at the displayed size. The supplied crops have opaque RGB backgrounds. A geometric perimeter clip keeps the sheet out of the picture and preserves interior colours and any source alpha. Never key light pixels, read or rewrite colour channels, sharpen, use Canvas to clean a background, re-encode character crops or animate zoom. Review contours over the real background, especially hair wisps and gaps near the hands.
- Reuse [the reviewed scale reference](../../src/compositions/KamalaAdaptiveShowcaseV51/index.tsx) as a visual check. Production uses [the new shared layer](../../src/character/KamalaLayer.tsx) and episode-owned layouts. The kitchen, counter and storytelling cadence are choices for individual shots.

## Episode data and timing

New scaffolds start with an empty `characterDirection` in `timing.ts` and a layer in `scenes.tsx`. The scaffold's S01 clock is preview-only. Move the data to the episode's own `character-direction.ts` as it grows. Type it with [EpisodeDirection](../../src/character/direction.ts). The map key is the current approved scene ID. Choose **one** scene decision or a nonempty `beats` list with approved phrase IDs. Never copy or invent source times. Each decision records a `purpose` beside its `direction`. The following illustrative keys stand for listening-export IDs.

```ts
import type {EpisodeDirection} from "../../character/direction";

export const characterDirection = {
  SCENE_FROM_STORYBOARD: {
    tone: "serious", attention: "information",
    protectedAreas: [{id: "primary-copy", x: .36, y: .1, width: .59, height: .75}],
    beats: [
      {
        cueId: "EXPLANATION_FROM_EXPORT",
        purpose: "Guide the eye to the summary before the list fills the screen.",
        direction: {role: "companion", type: "gesture", asset: "G04",
          placement: "bottom-left", entry: "fade", exit: "fade"},
      },
      {
        cueId: "READING_FROM_EXPORT",
        purpose: "Leave the list alone while listeners read.",
        direction: {role: "absent"},
      },
    ],
  },
} satisfies EpisodeDirection;
```

Use `direction: {role: "reaction", type: "expression", asset: "E05", artifact: {kind: "question"}}` alongside a scene-level `purpose` for a curious beat. A scene edit replaces its map entry. Keep applicable protected rectangles and story context on the replacement. This separates scene choices from drawing selection, staging, mark placement and rendering.

- `at` and `duration` are seconds within the owning scene or phrase. Omit both to hold for that boundary. Use explicit offsets only after listening approval. Select `entry` as `cut`, `fade` or `settle`, and `exit` as `cut` or `fade`. Cuts are the default. Fade/settle entry takes 0.45 s, fade exit 0.35 s. Override with `enterSeconds` and `exitSeconds`. Keep enough time for a still hold. Settle moves down into position by at most 18 Full HD pixels of travel, beginning below the final position. It never changes scale.
- Use the approved scene export's `scenes` with `id, startSeconds, endSeconds` on the recording clock. For beats also pass the semantic cue export's `subScenes` with `sceneId, cueId, startMs, endMs, phrase`. Use the existing [choreography narration shape](../../src/mascot/mascot-choreography.ts). Compile once per input revision and format. The compiler rounds absolute boundaries at composition FPS before subtracting the scene origin. Keep intro, audio and delivery offsets in the existing episode assembly.
- Scene attention is `information`, `shared` or `emotion`. Tone is `serious`, `safety`, `playful`, `warm` or `neutral`. The compiler flags busy portraits, celebratory confetti against a warning and short artifact holds for review. These are suggestions. Resolve them in the storyboard. Protected rectangles use normalized top-left coordinates and dimensions. Include the entire caption or motion envelope. The conservative collision test reserves the sheet width, including the extended hand. Change the staging or direct absence if it conflicts.

## Remotion integration

```tsx
import {useMemo} from "react";
import {useVideoConfig} from "remotion";
import {compileCharacterDirection, type Narration} from "../../character/direction";
import {KamalaLayer} from "../../character/KamalaLayer";
import {characterDirection} from "./timing";

// In an actual episode compile once in the cut and pass each scene its track.
export function useCharacterReview(approved: Narration) {
  const {width, height, fps} = useVideoConfig();
  return useMemo(() => compileCharacterDirection(characterDirection, approved, {width, height, fps}),
    [approved, width, height, fps]);
}
```

Read `review.findings` at the storyboard gate. Inside each scene's existing Remotion Sequence put `<KamalaLayer track={review.scenes.get(scene.id) ?? []} />` above the primary art and below the foreground. Keep captions and instructional overlays in their episode layers. A missing plan or a deliberate absence draws nothing. The compiler rejects unknown scene references, mismatched phrase IDs, overlapping performances, invalid windows, unapproved drawings, unsafe sizing, off-screen effects and protected-area collisions. Use preview and production with the same compiled direction. No episode or Studio registration is created by the engine.

## Artifacts

Use at most one mark during a readable hold. Supply a narrative reason. The [adapter](../../src/character/artifacts.ts) reuses [KWK accessories](../../src/mascot/MascotAccessoryView.tsx) and [concept diagram arrows](../../src/engines/ConceptDiagram.tsx) for either drawing type. It never mounts the original mascot character. Preserve negative space around the glasses and fingertips.

| Kind | When it earns attention |
| --- | --- |
| `question` / `exclamation` | Genuine doubt or a single high-priority warning. Release it before the viewer reads. |
| `thought` / `bulb` | Reflection or an idea. Follow her gaze. |
| `heart` | Reassurance, affection or appreciation. |
| `sparkles` | Stars for a discovery or a presented result. |
| `confetti` | A rare, earned celebration, behind the character. Avoid it in safety explanations. |
| `book` | A reading reference in scene space. Drawings are static and cannot grip an added prop. |
| `magnifier` | Inspection cue beside a detail, held clear of the face and hands. |
| `arrow` | Direct attention toward a single clue. Author normalized `from` and `to` points clear of the finger and stop before the text. Check the entire line and its tip. |

Artifact `at` is relative to the appearance, independent of the scene and phrase clocks. Omit timing for the full settled hold. Set an optional shorter `duration` inside that hold. The default floating mark goes beside the drawing. Override with a normalized scene `position: {x, y}` and optionally reduce `size` in Full HD pixels. On a narrow canvas pick a smaller mark or a different layout. Confetti is a broad scene effect and can conflict with protected text. Arrows use their authored endpoints.

## KWK-06 banking scams • planning example

[Typed options for editorial review](examples/KWK-06.character-direction.ts) use conditional references only. No recording, financial instructions, scene numbers or durations are supplied. The example lives in documentation. It has no episode registration. Read the actual narration and storyboard before adopting any choice. A warning may carry a concerned portrait, a single suspicious detail may merit an arrow, and a dense safety checklist should get an uninterrupted reading hold. Skip any choice that competes with the recording. Kamala is the only character. Keep celebration and the historical mascot out of this episode.

## Release review

- Verify each cue against the spoken phrase and the storyboard at normal speed. Inspect entry, hold, artifact peak and release and the neighboring cuts at delivery resolution. Verify absence in reading holds and watch for a competing second character.
- Check the PNG against light and dark sets. Inspect the complete hairline, eyes, tooth highlights, chin, glasses, shoulders, raised fingers and foreground seam. Inspect the Tamil at full size. Check that artifacts read before the cut and respect protected information. A collision check does not replace watching the shot.
- Record approval, revision, frame references, findings and accepted limitations in the owning storyboard. Repeat after picture or cue changes. Run `node --test tests/character-*.test.ts`, `npm run typecheck`, `npm test` and `git diff --check`. Keep review media in `renders/`. [Render QA](../PRODUCTION_PLAYBOOK.md#5-qa-and-approval)
