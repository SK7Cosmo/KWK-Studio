# Pillayar Suzhi episode edit

Open **PillayarSuzhiEpisode** in Remotion Studio with `npm run studio`. The provisional edit is 4,712 frames at 30 FPS (2:37.07) with the supplied intro and outro. **PillayarSuzhiTransitionPreview** samples selected edits from the same timeline.

## KWK-04 closure

The developer accepted all 12 scenes for production, including the Royal Golden Ganesha animation, Pillayar Suzhi reference geometry, proposed handwriting motion, and conceptual reveals. Repository cleanup and the [visual asset catalog](../../../docs/VISUAL-ASSET-CATALOG.md) are complete. KWK-04 is closed. KWK-05 is awaiting the final narration recording.

## Edit the timeline

Edit [timing.ts](timing.ts) in narration order. Each scene has a duration in seconds and a narration reference from the [storyboard](STORYBOARD.md). Change `seconds` to the desired length. Change the incoming scene’s `transition.seconds` to set the overlap with its predecessor, or set it to zero for a cut. Remotion rounds each value at 30 FPS, derives scene start frames, and subtracts the overlaps from the total. Keep the combined incoming and outgoing overlaps shorter than each scene.

An optional `cueOffsetSeconds` holds the scene’s first frame for that long and delays its animation. The clip keeps its configured duration. Scrub the scene after adding an offset to make sure its main animation still finishes.

Use the `includeIntro` and `includeOutro` composition inputs to toggle the branding videos. Each supplied clip runs five seconds and is fitted inside the canvas with its original proportions. The official watermark appears over episode scenes. If the intro is omitted, S01 uses the square logo. If the outro is omitted, S12 uses the circular logo. Files absent from `public/branding/` are skipped, and the timeline adjusts when a video is absent.

## Narration and artwork review

Place the final recording in `public/episodes/001-pillayar-suzhi/` and set `narrationFile` to its filename. The optional `narrationStartSeconds` offsets playback relative to the start of S01. Playback ends at the start of the outro, or at the end of S12 with the outro disabled. Adjust timing and mix audio in KWK-05 once the recording is available.

S02 and S08–S10 share one [SVG trace](artwork/PillayarSuzhiMark.tsx) of the supplied JPG. The accepted S02 handwriting motion goes counterclockwise around the loop, then sweeps clockwise around the wider curve and continues along the main extension from left to right. It adds the two lower bars from top to bottom, each left to right. This is the approved artistic interpretation for this episode. The completed JPG records the intended appearance, and a traditional stroke order has not been independently verified.

The conceptual sequence follows the narration. S08 introduces the circle without beginning or end. S09 adds the widening curve as the action expands through divine grace. S10 adds the straight extension for uninterrupted continuation, then shows the two lower bars to complete the mark. The bars have no separate interpretation in the script.

S04 uses the supplied Royal Golden Ganesha artwork. Adjust the fractional reveal cues and lighting positions in [RoyalGoldenBlessings.tsx](RoyalGoldenBlessings.tsx). Edit the artwork-aligned mask paths in [RoyalGoldenGanesha.tsx](artwork/RoyalGoldenGanesha.tsx). The independent S04 preview defaults to the S04 duration in the episode timeline. The earlier vector artwork is archived in Git at `3c2a843`.

The KWK-04A coffee set appears in S01 on the morning table and in S12 on the evening table. S02 uses the original approved notebook and handwriting composition. See the [catalog](../../../docs/VISUAL-ASSET-CATALOG.md#reusable-filter-coffee-artwork) for the S01 and S12 still commands and the artwork's customization options.

## Local rendering

```powershell
npm run render:pillayar-preview
npm run render -- PillayarSuzhi-S04 renders/kwk04/PillayarSuzhi-S04-royal-golden-1080p.mp4
npm run render -- PillayarSuzhiStrokeApproval renders/kwk04/PillayarSuzhi-StrokeApproval-1080p.mp4
```

The preview command writes an 18.33-second, 960 × 540 transition reel for the provisional cut. After narration synchronization and production approval, `npm run render:pillayar -- renders/PillayarSuzhiEpisode.mp4` outputs 1920 × 1080 at 30 FPS using H.264, CRF 17, AAC for audio, native scale, and one worker.
