# Pillayar Suzhi episode edit

Run `npm run studio` and select **PillayarSuzhiEpisode** for the canonical 1920 × 1080, 30 FPS composition. It opens with the official intro, plays the 12 approved scenes and their 29 nested sequences over the continuous original Tamil narration, and closes with the official outro. See the [KWK-05D report](KWK-05D.md) for the verified runtimes and preview files.

## KWK-04 closure

The developer accepted all 12 scenes for production, including the Royal Golden Ganesha animation, Pillayar Suzhi reference geometry, proposed handwriting motion, and conceptual reveals. The [visual asset catalog](../../../docs/VISUAL-ASSET-CATALOG.md) records the approved compositions.

## KWK-05C.2 narrated review

Open **PillayarSuzhiNarrationReview** in Studio for the seven expanded scene previews and **PillayarSuzhiExpansionShowcase**. The showcase shares the [narrated cut](NarratedCut.tsx) with production and defaults to branding clips off. The [KWK-05C.2 report](KWK-05C.2.md) records the scene changes, review outputs and phrase cues accepted by the developer. **PillayarSuzhiTransitionPreview** remains the silent KWK-04 visual reference, and **PillayarSuzhi-S01** through **PillayarSuzhi-S12** remain independently adjustable.

## Edit the timeline

The [approved cue export](../../../public/episodes/001-pillayar-suzhi/narration-cues.approved.json) determines scene order, speech intervals and recording length. [Visual timing](visual-timing.ts) fits the picture overlaps inside the approved pauses and holds S12 after the narration. It also sets the internal phrase cues and nested sequences. [timing.ts](timing.ts) supplies branding clip lengths, transition styles and the earlier KWK-04 scene timings.

Use `includeIntro` and `includeOutro` to toggle the branding videos independently. Each supplied clip runs five seconds and plays with its original audio. The timeline adjusts if a branding clip is absent. `includeMarks` controls the corner artwork. If the intro is omitted, S01 uses the square logo when available. If the outro is omitted, S12 uses the circular logo when available. To customize the expanded scenes, pass an episode `theme` object such as `{"paper":"#f8e8ca","ink":"#613e31"}`.

## Narration and artwork review

The production composition always plays the original MP3 at source speed from the start of S01. The showcase and expanded scene reviews provide a `narration` toggle for visual inspection.

S02 and S08–S10 share one [SVG trace](artwork/PillayarSuzhiMark.tsx) of the supplied JPG. The accepted S02 handwriting motion goes counterclockwise around the loop, then sweeps clockwise around the wider curve and continues along the main extension from left to right. It adds the two lower bars from top to bottom, each left to right. This is the approved artistic interpretation for this episode. The completed JPG records the intended appearance, and a traditional stroke order has not been independently verified.

The conceptual sequence follows the narration. S08 introduces the circle without beginning or end. S09 adds the widening curve as the action expands through divine grace. S10 adds the straight extension for uninterrupted continuation, then shows the two lower bars to complete the mark. The bars have no separate interpretation in the script.

S04 uses the supplied Royal Golden Ganesha artwork. Adjust the fractional reveal cues and lighting positions in [RoyalGoldenBlessings.tsx](RoyalGoldenBlessings.tsx). Edit the artwork-aligned mask paths in [RoyalGoldenGanesha.tsx](artwork/RoyalGoldenGanesha.tsx). The independent S04 preview defaults to the S04 duration in the episode timeline. The earlier vector artwork is archived in Git at `3c2a843`.

The KWK-04A coffee set appears in S01 on the morning table and in S12 on the evening table. S02 uses the original approved notebook and handwriting composition. See the [catalog](../../../docs/VISUAL-ASSET-CATALOG.md#reusable-filter-coffee-artwork) for the S01 and S12 still commands and the artwork's customization options.

## Local rendering

The developer approved `PillayarSuzhi-Final-1080p.mp4` as the production master. The [KWK-06A production report](KWK-06A.md) records the delivery checksum, the branded regeneration command and the media checks. The developer intentionally skipped KWK-05E to preserve the original narration. The [KWK-07 archival report](KWK-07.md) covers local retention and regeneration.

```powershell
npm run studio
npm run compositions
npm run render:pillayar -- renders/kwk05d/PillayarSuzhiEpisode-Branded-540p.mp4 --scale=0.5
npm run render:pillayar -- renders/kwk05d/PillayarSuzhiEpisode-Opening-1080p.mp4 --frames=120-269
npm run render:pillayar -- renders/kwk05d/PillayarSuzhiEpisode-Closing-1080p.mp4 --frames=6370-6676
```

The focused previews use inclusive frame ranges from the default branded cut. `npm run render:pillayar-preview` renders the silent KWK-04 transition reel. `npm run render:pillayar` targets the canonical composition and uses the repository render settings.
