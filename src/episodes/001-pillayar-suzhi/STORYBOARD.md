# Pillayar Suzhi | பிள்ளையார் சுழி

The reference is the [supplied narration script](../../../public/episodes/001-pillayar-suzhi/Koffee%20with%20Kamala%20-%20Pillaiyar%20Suzhi%20Script.pdf). On-screen Tamil is condensed for reading while the narration keeps its conversational phrasing. The table records the twelve KWK-04 scene approvals. See [the expanded storyboard](KWK-05C.1.md#3-proposed-expanded-storyboard), [review implementation](KWK-05C.2.md) and [visual timing](visual-timing.ts) for the subsequent narrated review.

| Scene | Narration reference | Concept and animation style | Artwork and engines | Editorial transition cue | Cultural and factual review |
| --- | --- | --- | --- | --- | --- |
| S01 | “வணக்கங்க” and thanks for the support on the introductory video | Morning light through an arched window. The camera moves into a filter coffee still life as steam curls upward and the greeting settles. | Reusable brass tumbler and davara, froth, woven cloth, distant hills. LayeredIllustration, KineticTypography. | Cut from the coffee table to a similarly lit writing desk. | Use a qualitative thank-you. |
| S02 | The elders’ advice to begin by writing Pillayar Suzhi | A ruled notebook opens and the traced mark is written below the Tamil title. | Sketchbook, fountain pen and common SVG trace. PaperAnimation and StrokeDrawing. | Match the notebook ink to the first question’s underline. | The developer accepted the handwriting motion as an artistic interpretation for production. |
| S03 | Why do we draw it? What does it mean? | Kinetic Tamil typography leads with “ஏன்”, then places the second question on a new baseline. | Ink underline, paper grain and animated punctuation. KineticTypography, StrokeDrawing. | Cut from bright paper to the quiet shrine palette. | Captions keep the spoken “அதோட”. |
| S04 | We begin by seeking Vinayagar’s blessings for a smooth undertaking | Warm light reveals the supplied golden Ganesha artwork. The rim, face and trunk come into view, then light passes over the crown, jewellery and floral border. The Tamil caption accompanies the finished artwork. | Royal Golden Ganesha JPEG, artwork-aligned SVG masks, AmbientEffects and KineticTypography. | Crossfade from the portrait to the line study. | The Royal Golden Ganesha animation is approved for production. |
| S05 | The speaker sees a resemblance between Ganesha’s face and Om | Ganesha’s trunk curls toward the viewer’s left. Curved guides draw attention to the visual echo with Om. | Ganesha face study and Tamil Om glyph ௐ. StrokeDrawing and frame-driven SVG guides. | Cut from the Om study to the sound diagram. | Treat the resemblance as the speaker’s observation. |
| S06 | “அகரம் + உகரம் + மகரம்” and the speaker’s focus on the middle sound | The three terms appear in reading order on a teal field. A gold ring frames உகரம் at the emphasis cue. | Open diagram, timing marks, plus signs and Tamil labels. ConceptDiagram. | Cut to parchment turning into view. | Label this as one spiritual interpretation. Keep any historical or linguistic origin claim out of the captions. |
| S07 | “வேற ஒரு தத்துவம் கூட…” | A turned page introduces “இன்னொரு விளக்கம்”. | Parchment, drawn corner rules and ornament. PaperAnimation. | The page’s color and ruled details carry into S08. | Introduce a second interpretation without changing the narration’s framing. |
| S08 | The circle is read as representing the divine without beginning or end | The traced loop closes on the shared drafting field. | Common SVG trace and KineticTypography. | Match the drafting field. The loop holds as the curve begins. | The concept follows the narrator's interpretation. |
| S09 | The curve represents an undertaking expanding through divine grace | The outer curve grows from the same loop and turns into the lower bend. | Common SVG trace and KineticTypography. | Match the drafting field and retain the loop and curve. | The concept follows the narrator's interpretation. |
| S10 | The line represents uninterrupted continuity. Recap of the three ideas. | The straight extension draws out from the bend. The two lower bars complete the mark. The captions change to தொடக்கம், விரிவு, தொடர்ச்சி. | Common SVG trace and KineticTypography. | Cut from the recap to the seed and the upward direction of growth. | The narrator interprets the connected extension. The two lower bars carry no assigned meaning. |
| S11 | The practical takeaway is to keep making an effort | Roots spread through the soil, the stem breaks the surface, and leaves open in sunlight. | Paper-cut landscape, seed, roots, stem and leaves. ShapeAnimation, LayeredIllustration, AmbientEffects, KineticTypography. | Return to coffee in warmer light for the sign-off. | Preserve the emphasis on our own continuing effort. |
| S12 | Like and subscribe, a different topic next time, and “மீண்டும் சந்திப்போம்” | Return to the evening coffee setting for the sign-off, then bring in small engagement icons. | Reusable brass tumbler and davara with softer highlights and slower steam, plus original engagement pictograms. LayeredIllustration, KineticTypography. | Leave a beat on the closing tableau. The edit can then cut to the supplied outro. | Use the existing branding asset for the outro when assembling the episode. |

## Artwork and references

- S01 and S12 use the [reusable filter coffee set](../../../docs/VISUAL-ASSET-CATALOG.md#reusable-filter-coffee-artwork) in the morning and evening table layouts. S02 uses the approved notebook, title, pen and handwriting composition.

- Original episode SVG and CSS artwork is in [artwork](artwork). Coffee and fountain pen are standalone components. S04 uses the supplied [Royal Golden Ganesha JPEG](../../../public/episodes/001-pillayar-suzhi/ganesha-golden.jpg). S05 uses the existing Ganesha line study. The plant artwork is organized into paper-cut layers. The paper grain and all ambient motion are deterministic.
- The Metropolitan Museum of Art’s Tamil Nadu sculpture was consulted for iconographic context for the original Ganesha line study. [Met collection reference](https://www.metmuseum.org/art/collection/search/37397)
- The [revised Ganesha and Om reference](../../../public/episodes/001-pillayar-suzhi/ganesha-om-reference.png) guides S05's trunk direction and comparison curves. The scene uses the animated [SVG line study](artwork/Ganesha.tsx).
- The Tamil Om glyph uses U+0BD0. The shared font loader uses repository copies of Noto Serif Tamil and Noto Sans Tamil, with their licenses under [public/fonts](../../../public/fonts). [Unicode Tamil chart](https://www.unicode.org/charts/collation/chart_Tamil.html)
- The [supplied reference JPG](../../../public/episodes/001-pillayar-suzhi/pillayar-suzhi-reference.jpg) shows the finished mark. The shared trace and staged reveals in S02 and S08–S10 are accepted for production. The approved drawing motion remains the episode's artistic interpretation.
- S12 leads into the optional [outro.mp4](../../../public/branding/outro.mp4) in the assembled cut.

## Remotion review

Run `npm run studio` and open the **PillayarSuzhi** folder. **PillayarSuzhi-S01** through **PillayarSuzhi-S12** each preview independently at 1920 × 1080 and 30 FPS. Set the composition’s `seconds` input to adjust its duration. Choreography scales on shorter cuts and holds its final state on longer cuts. [Scene preview registration](previews.tsx)

Open **PillayarSuzhiEpisode** for the assembled narrated edit, **PillayarSuzhiTransitionPreview** for the silent KWK-04 transition reel, or **PillayarSuzhiStrokeApproval** for the accepted handwriting and conceptual reveals. The [episode guide](EPISODE.md#local-rendering) lists the current episode preview commands.

```powershell
npm run render:pillayar-preview
npm run render -- PillayarSuzhi-S04 renders/kwk04/PillayarSuzhi-S04-royal-golden-1080p.mp4
npm exec -- remotion still src/index.ts PillayarSuzhi-S05 renders/kwk04/PillayarSuzhi-S05-left-trunk-1080p.png --frame=94
```
