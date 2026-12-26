# __TITLE__ | episode storyboard

Status: scaffold placeholder for episode `__EPISODE_ID__`. Complete this table during episode intake, using the [Pillayar Suzhi storyboard](../001-pillayar-suzhi/STORYBOARD.md) as the structural example.

| Scene | Narration reference | Concept and animation style | Artwork and engines | Editorial transition cue | Cultural and factual review |
| --- | --- | --- | --- | --- | --- |
| S01 | Add the approved narration for this scene. | Describe the visual concept. | List the reused engines or episode-owned artwork. | Describe the transition into the next scene. | Record approvals and attribution. |

## Character direction

Read the [Kamala production guide](../../../docs/production/KWK_CHARACTER_DIRECTION_GUIDE.md) and [approved drawings](../../character/kamala.ts) before blocking. Listen to the complete narration. Put the episode's own decisions in [timing.ts](timing.ts) or link a dedicated episode plan. An empty plan shows the artwork alone. Use approved scene or semantic phrase IDs. Record the reason for each appearance and deliberate absence. No quota.

| Storyboard / listening cue | Spoken turn and tone | Main attention target and protected area | Role, drawing, side and scale | Entry, hold, artifact and release | Editorial reason, revision and evidence |
| --- | --- | --- | --- | --- | --- |
| S01 | Await listening approval. | Reserve the reading area. | Absent pending direction. | None. | Link the decision and viewed excerpt. |

Approve the character plan with the storyboard. Review compiler findings. Before the final render check delivery-size eyes, hands, caption clearance, artifacts, entrances and exits against the audio. Record who viewed the excerpt, the revision, frames and decision. Where an existing mascot performance is explicitly commissioned, use the [legacy workflow](../../../docs/PRODUCTION_PLAYBOOK.md#narration-aligned-choreography) for that track.

## Remotion review

Run `npm run studio` and open the **__PREFIX__** folder. **__PREFIX__-S01** previews independently at 1920 × 1080 and 30 FPS. Set the composition's `seconds` input to adjust its duration.

```powershell
npm run render -- __PREFIX__-S01 renders/__EPISODE_ID__/__PREFIX__-S01-540p.mp4 --scale=0.5
```
