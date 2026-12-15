# __TITLE__ | episode storyboard

Status: scaffold placeholder for episode `__EPISODE_ID__`. Complete this table during episode intake, using the [Pillayar Suzhi storyboard](../001-pillayar-suzhi/STORYBOARD.md) as the structural example.

| Scene | Narration reference | Concept and animation style | Artwork and engines | Editorial transition cue | Cultural and factual review |
| --- | --- | --- | --- | --- | --- |
| S01 | Add the approved narration for this scene. | Describe the visual concept. | List the reused engines or episode-owned artwork. | Describe the transition into the next scene. | Record approvals and attribution. |

## Mascot choreography

After listening and meaningful cue segmentation, review the entire narration against the [capability reference](../../../docs/MASCOT_CAPABILITY_REFERENCE.md). Link the semantic cues, episode choreography JSON and utilization report here. Include a purpose for each performance, rest or absent beat, and record missed opportunities or artifact proposals in the cue notes.

Record storyboard approval with reviewer, date, revision and decisions. Before the final render, link a viewed excerpt and update each performance's planned, implemented or visually verified status. Record timing, visibility, variety and any accepted limitations. Follow the [production workflow and template](../../../docs/PRODUCTION_PLAYBOOK.md#narration-aligned-choreography).

## Remotion review

Run `npm run studio` and open the **__PREFIX__** folder. **__PREFIX__-S01** previews independently at 1920 × 1080 and 30 FPS. Set the composition's `seconds` input to adjust its duration.

```powershell
npm run render -- __PREFIX__-S01 renders/__EPISODE_ID__/__PREFIX__-S01-540p.mp4 --scale=0.5
```
