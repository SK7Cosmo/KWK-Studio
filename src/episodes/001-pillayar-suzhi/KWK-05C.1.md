# KWK-05C.1 — Narration-Driven Visual Expansion Planning

**Developer approval requested.** Keep the 12 primary scenes and build the longer passages from the approved coffee, portrait, line study, handwriting and paper artwork. Use separate visual beats when the narration changes what the viewer should look at. The proposed cut runs **03:42.567 with both branding clips** and **03:33.067 with both disabled**, at 30 FPS. The proposed edit requires zero new standalone assets.

## 1. Approved cue sheet validation

| Check | Result |
| --- | --- |
| Export | [narration-cues.approved.json](../../../public/episodes/001-pillayar-suzhi/narration-cues.approved.json) in the episode media directory. Schema version 1 matches the reviewer export, including the recording-relative timestamp basis. |
| Episode identity | `001-pillayar-suzhi` and one ordered row for each ID from S01 through S12. The order matches the review configuration, linked transcript and production timeline. |
| Audio and transcript references | Both configured paths resolve. The original is [Pillayar Suzhi Voice.mp3](../../../public/episodes/001-pillayar-suzhi/Pillayar%20Suzhi%20Voice.mp3). The MP3 SHA-256 equals the export and transcript hashes, `d526270ea72876914dbe06ce0e960b10e3dc61a50930385bbf38b3c00a6573ff`. Local FFmpeg decoding confirms **212.340 s**, 48 kHz stereo. |
| Approval | **12 of 12** rows carry `listeningVerified: true` and valid UTC `approvedAt` timestamps dated December 3, 2026. The export records the completed human listening review of the scene intervals. |
| Frame arithmetic | 30 FPS and 30,000 ticks/s produce exactly 1,000 ticks/frame. All edge ticks are safe integers and match their seconds fields. All intervals are ordered, disjoint, at least one frame long and within 6,370,200 decoded audio ticks. |
| Coverage | First speech at **00:00.350**, final speech through **03:31.870**. The source has 0.350 s of lead-in, 4.310 s between cues and 0.470 s after the final cue. The approved intervals total **207.210 s** and occupy **6,228** frame cells under the coverage rule below. The uninterrupted recording needs **6,371 frames**. |

Use the export as the timing authority. Its 12 scene edges happen to equal the estimate fields in the linked KWK-05B transcript. The isolated scene previews and the earlier visual schedule serve as the baseline for the audit. The original MP3 stays as supplied and plays at 1×.

Frame ranges are zero-based and half-open. For approved speech coverage, floor the start tick and ceil the end tick after dividing each by 1,000. This covers both partly occupied edge frames. Frame counts in the coverage audit use that rule. The storyboard snaps each proposed internal split once to the nearest 30 FPS frame and uses that frame on both sides of the split. The duration column pairs the source interval in seconds with the resulting frame count.

[Reviewer export schema](../../narration-review/cues.ts) · [Review configuration](narration-review.json) · [Linked Tamil transcript](KWK-05B-transcript.json) · [Current assembly](timing.ts)

## 2. Visual coverage audit

The baseline is the current assembled episode's **scene clip length before transition overlap**. Independent Studio previews generally default to 3.65 s, with S04 using the episode's 13 s setting. The signed delta measures approved speech coverage against the current clip length. The planned picture mounts in section 6 include lead-in, transitions and tail.

| Scene | Approved interval | Speech duration and coverage | Current visual duration | Speech coverage delta | Classes |
| --- | --- | ---: | ---: | ---: | --- |
| S01 | 00:00.350–00:31.420 | 31.07 s · [10, 943) · 933 f | 23.00 s · 690 f | +8.07 s · +243 f | B, C, D |
| S02 | 00:31.680–00:41.120 | 9.44 s · [950, 1234) · 284 f | 8.00 s · 240 f | +1.44 s · +44 f | B |
| S03 | 00:41.890–00:52.030 | 10.14 s · [1256, 1561) · 305 f | 10.00 s · 300 f | +0.14 s · +5 f | B |
| S04 | 00:52.480–01:04.380 | 11.90 s · [1574, 1932) · 358 f | 13.00 s · 390 f | −1.10 s · −32 f | A, B |
| S05 | 01:04.670–01:34.430 | 29.76 s · [1940, 2833) · 893 f | 11.00 s · 330 f | +18.76 s · +563 f | B, C, D |
| S06 | 01:34.910–01:59.900 | 24.99 s · [2847, 3597) · 750 f | 14.00 s · 420 f | +10.99 s · +330 f | B, C, D |
| S07 | 02:00.320–02:03.710 | 3.39 s · [3609, 3712) · 103 f | 5.00 s · 150 f | −1.61 s · −47 f | A, B |
| S08 | 02:04.160–02:16.360 | 12.20 s · [3724, 4091) · 367 f | 10.00 s · 300 f | +2.20 s · +67 f | B, C, D |
| S09 | 02:16.590–02:29.250 | 12.66 s · [4097, 4478) · 381 f | 9.00 s · 270 f | +3.66 s · +111 f | B, C, D |
| S10 | 02:29.590–02:59.950 | 30.36 s · [4487, 5399) · 912 f | 20.00 s · 600 f | +10.36 s · +312 f | B, C, D |
| S11 | 03:00.190–03:11.650 | 11.46 s · [5405, 5750) · 345 f | 12.00 s · 360 f | −0.54 s · −15 f | B |
| S12 | 03:12.030–03:31.870 | 19.84 s · [5760, 6357) · 597 f | 19.00 s · 570 f | +0.84 s · +27 f | B, C, D |

**A** Existing composition sufficient. **B** Existing animation timing adjustment. **C** Additional animation beats. **D** Nested sub-scenes using existing assets. **E** New visual assets or compositions required. No scene is classified E.

| Scene | Existing animation beats | Coverage gap and static-hold risk | Reuse and expansion |
| --- | --- | --- | --- |
| S01 | Morning window, slow camera push, brass coffee and steam, channel title, greeting and thank-you. | The early title stack covers welcome and general thanks. The introductory video's reception, viewers' support and the choice of a first topic lack dedicated visual beats. The text settles around 2.3 s, leaving about 21 s of one layout in the current clip. | Keep `Coffee`, `FilterCoffeeSet`, `LayeredIllustration` and `KineticTypography`. Reuse the closing's engagement icons once as acknowledgments and bring in a crop of the existing notebook to set up the topic. |
| S02 | Notebook opens, title wipes on, underline draws, slight push, five-part mark trace and fountain pen. | The completed mark already carries the idea of a good opening. It needs to land on that thought. The current trace leaves roughly 2 s of final hold. | Retime the existing `PaperAnimation`, ink reveal and `PillayarSuzhiMark` windows. Keep the approved trace, pen and order. |
| S03 | First question reveals word by word with animated punctuation and ink underline, then the meaning question appears below. | Both questions have visual coverage. The offer to share what the speaker knows currently lands on a long settled layout. The middle and late renders match. | Give each question its own spoken onset. Keep both readable while the second question and existing underline carry the invitation into the answer. |
| S04 | Atmosphere, rim, face and trunk, details, crown and jewellery sweep, caption and slow zoom. | The portrait already carries the blessing and the wish for a smooth undertaking. The final hold is brief. At the shorter duration, protect the portrait reveal and caption read. | Fit the fractional marks in `RoyalGoldenBlessings` to the narration using the existing mask alignment, JPEG and `AmbientEffects`. |
| S05 | Face lines draw simultaneously, ௐ fades up, and paired comparison guides appear. | The character question and the ear-to-ear path down to the trunk curl need separate visual attention. The side-by-side settles by about 3.3 s and holds for nearly 8 s even in the shorter cut. | Stage the question, reveal the existing face and glyph, and emphasize existing ear and trunk paths in spoken order. Settle on the two silhouettes for the comparison. |
| S06 | Diagram reveals three names and plus signs, highlights the center with a ring and shows ஓம். The baseline uses a teal field. | The current diagram groups the named sounds and the middle emphasis in the first 3.3 s. It needs a distinct spoken-letter reading, combination into Om and a final middle-sound explanation. The final diagram holds for roughly 11 s. | Reuse `ConceptDiagram`, the ring, typography and shared mark. Use episode brown and gold overrides on the existing diagram layout. |
| S07 | Single parchment page turn and the title <span lang="ta">இன்னொரு விளக்கம்</span>. | The existing title covers the whole spoken idea. The current page settles early and holds for about 3 s. | Shorten `PaperAnimation` and carry its paper value and rules into S08. |
| S08 | The trace closes the loop, then shows the circle's name and meaning. | The finished loop is visible early. The recording distinguishes the zero form from the idea of the divine with neither beginning nor end. Current imagery settles for about 8 s. | Time one loop reveal, then shift attention from its name to the complete, unmarked loop and its meaning. Keep the same mark registration into S09. |
| S09 | Retains S08's loop, draws the wider curve and lower bend, then displays its name and meaning. | The current draw covers the shape, while the action moving from its source to the next stage needs a distinct emphasis. The final state holds for roughly 7 s. | Use the loop as a fixed origin and let the approved curve open on the spoken next-stage idea. Time the curve label to the named form. |
| S10 | Extends the main straight line, draws the two bars, and switches all three labels together. | The early recap leaves roughly 15 s on one layout. The viewer needs time to distinguish line continuity from the three-part synthesis and the return to why one writes the mark. | Draw the existing extension with the narration, finish the bars in order and keep them visually neutral. Emphasize the loop, curve and extension once each and resolve to the whole mark. |
| S11 | Roots spread, stem rises, leaves open, light and particles continue and the Tamil takeaway appears. | The final plant appears before the narration finishes contrasting a beginning with sustained effort and success. The middle and late renders show the same growth state. | Distribute the existing root, stem and leaf windows across those phrases. Keep the paper-cut landscape and avoid another camera move. |
| S12 | Evening coffee, slow camera drift, farewell and topic line, then Like and Subscribe icons. | The visuals lead with goodbye and show both requests early. The voice first checks whether the explanation helped, asks for each action, contrasts today's topic with the next episode, and says goodbye. Text and icons finish around 2.7 s, leaving about 16 s of unchanged content. | Keep the evening layout and time the existing icons, topic label and farewell independently. Give the final line a quiet hold into the audio tail. |

The observations above use source choreography and 36 locally rendered baseline stills, three per scene. Tamil type, mark registration and the leftward trunk curl were visible in the sampled frames. The hold estimates distinguish a settled composition from continuing steam, light or camera drift.

[Scene source](scenes.tsx) · [S04 portrait choreography](RoyalGoldenBlessings.tsx) · [Scene previews](previews.tsx) · [Approved visual storyboard](STORYBOARD.md)

## 3. Proposed expanded storyboard

The outer timestamps in each heading come from the approved JSON and are locked for the proposal. The internal splits and trigger examples are editorial estimates from the KWK-05B Tamil transcript and local passage analysis. The Tamil excerpts identify what to listen for. They are condensed cue text and should be checked against the recording before phrase-level animation is locked.

Keep brown, brass and gold as the episode's visual through-line, with warm parchment for explanation and the original landscape colors in S11. Keep approved Ganesha imagery, the Pillayar Suzhi outline and mask order, the `FilterCoffeeSet` model, and the existing brand artwork. The nested sequences change focus within each scene. Use brief holds for comprehension and keep the typography and important artwork within safe margins and clear of the brand mark.

### S01 — Welcome and first topic · 00:00.350–00:31.420

| ID | Narration window · duration | Tamil cue | Picture, motion and handoff |
| --- | --- | --- | --- |
| S01A | 00:00.350–00:10.000 · 9.65 s / 290 f | <span lang="ta">வணக்கங்க … உங்க எல்லார் கூடயும் மறுபடியும் பேசுறதுல ரொம்ப சந்தோஷங்க.</span> | Open on the approved morning wide shot. Reveal the existing greeting on the first word and place channel identity with its spoken name. Make one modest push toward the coffee while the speaker reconnects with viewers. Reuse `Coffee`, `FilterCoffeeSet` and `KineticTypography`. |
| S01B | 00:10.000–00:16.000 · 6.00 s / 180 f | <span lang="ta">இந்த சேனல் ஆரம்பிச்சு நான் போட்ட என்னுடைய introductory வீடியோ நல்லாவே reach ஆயிருந்துச்சுங்க.</span> | Shift the left-side focus from the greeting to a small title built with the existing channel lettering and the text <span lang="ta">அறிமுக வீடியோ</span>. Keep the cup fixed on the right and let the title settle as the speaker mentions its reach. Keep the acknowledgment qualitative and retain the usual corner branding. |
| S01C | 00:16.000–00:23.900 · 7.90 s / 237 f | <span lang="ta">நிறைய பேர் பாத்துட்டு like பண்ணியிருக்கீங்க, subscribe கூட பண்ணியிருக்கீங்க.</span> | Replace the intro-video label with the existing thank-you. Introduce the existing Like and Subscribe pictograms beside it once as each form of support is mentioned. Use the warm coffee wide shot and keep the camera still while the focus moves between the two icons. |
| S01D | 00:23.900–00:31.420 · 7.52 s / 226 f | <span lang="ta">இன்னிக்கு முதல் முறையா ஒரு டாபிக் … என்ன டாபிக் எடுத்து பேசலாம்னு யோசிச்சேங்க.</span> | Clear the thank-you and bring an unmarked corner of the existing ruled notebook into the left foreground. Reframe gently from the tabletop to the page on the topic question. Match the paper edge and light into S02's notebook opening. |

### S02 — A good beginning · 00:31.680–00:41.120

| ID | Narration window · duration | Tamil cue | Picture, motion and handoff |
| --- | --- | --- | --- |
| S02 | 00:31.680–00:41.120 · 9.44 s / 284 f | <span lang="ta">பிள்ளையார் சுழி போட்டு செயல் எதையும் தொடங்குன்னு பெரியவங்க சொல்லுவாங்க … நல்ல தொடக்கமா இருக்கும்.</span> | Open the paper from S01's matched edge. Use the original title, underline, pen, grain and five-part trace. Stage the writing under the elders' advice and let the completed mark settle near the good-opening phrase around 00:38.3. Match the ink underline into the first question. |

### S03 — Why and what does it mean? · 00:41.890–00:52.030

| ID | Narration window · duration | Tamil cue | Picture, motion and handoff |
| --- | --- | --- | --- |
| S03 | 00:41.890–00:52.030 · 10.14 s / 305 f | <span lang="ta">ஏன் சொன்னாங்க? அதனோட அர்த்தம் என்ன? எனக்குத் தெரிஞ்ச ஒரு சில விஷயத்தை share பண்ணிக்கிறேங்க.</span> | Reveal the first question, then its punctuation. Bring the second question in on its spoken onset near 00:46.9, using the existing typography and ink stroke. Let the questions read while the narrator offers to share her explanation. Transition from parchment into the shrine's dark brown. |

### S04 — An undertaking with blessings · 00:52.480–01:04.380

| ID | Narration window · duration | Tamil cue | Picture, motion and handoff |
| --- | --- | --- | --- |
| S04 | 00:52.480–01:04.380 · 11.90 s / 358 f | <span lang="ta">விநாயகப் பெருமானோட அருளால நல்லபடியா நடக்கணும் … நாம பிள்ளையார் சுழி போட்டு ஆரம்பிக்கிறோம்.</span> | Keep the accepted reveal. Bring the atmosphere up under the undertaking, reveal the face and trunk on the invocation, and sweep gold across the existing detail masks as she speaks of a smooth beginning. Land <span lang="ta">விநாயகர் அருளுடன்</span> while the image is fully visible. Crossfade from the portrait toward S05's paper study. |

### S05 — From the character question to the Om resemblance · 01:04.670–01:34.430

| ID | Narration window · duration | Tamil cue | Picture, motion and handoff |
| --- | --- | --- | --- |
| S05A | 01:04.670–01:11.000 · 6.33 s / 190 f | <span lang="ta">சரி, அது எப்படி உங்கிற ஒற்றை எழுத்து பிள்ளையார் சுழி ஆச்சு? தெரிஞ்சுக்கலாமா?</span> | Put the typed <span lang="ta">உ</span> on the existing sketch field with a short question drawn from the line. Hold the field steady. Fade the question out as the narrator introduces the face, leaving room for the two comparison panels. |
| S05B | 01:11.000–01:18.680 · 7.68 s / 230 f | <span lang="ta">பிள்ளையாரோட முக அமைப்பே பிரணவ மந்திரமான ஓம்ங்கிற மாதிரிதாங்க இருக்கும்.</span> | Draw the approved face with `StrokeDrawing`, then reveal the bundled ௐ glyph when Om is named. Retain <span lang="ta">ஒரு வடிவ ஒற்றுமை</span> and the existing two-panel layout. Establish both images before moving to a closer view. |
| S05C | 01:18.680–01:25.000 · 6.32 s / 190 f | <span lang="ta">பிள்ளையாரோட இடது காதுல ஆரம்பிச்சு வலது காது வரைக்கும் வந்து…</span> | Ease in slightly on the face panel. Highlight the two existing ear contours separately at their spoken cues, following Ganesha's anatomical left then right, which reads viewer-right then viewer-left on the frontal art. Keep the opposite panel muted but visible. |
| S05D | 01:25.000–01:31.000 · 6.00 s / 180 f | <span lang="ta">அப்படியே தும்பிக்கையோட அடிபாகத்துல சுருண்டிருக்குற இடம் வரைக்கும்…</span> | Carry the highlight down the existing trunk contour toward the lower curl on the viewer's left. Use the existing path as a mask or selectively redraw its emphasis. Settle the framing at the curl, then bring up the corresponding guide beside ௐ. |
| S05E | 01:31.000–01:34.430 · 3.43 s / 103 f | <span lang="ta">ஓம்ங்கிறது நமக்கு நல்ல தெளிவா தெரியுங்க.</span> | Return to the original two-panel registration. Let the two silhouettes and guide strokes read as the narrator's visual observation. Carry the visible ௐ through the dissolve into the sound diagram. |

### S06 — Three sounds, one combined sound and the middle term · 01:34.910–01:59.900

| ID | Narration window · duration | Tamil cue | Picture, motion and handoff |
| --- | --- | --- | --- |
| S06A | 01:34.910–01:41.000 · 6.09 s / 183 f | <span lang="ta">ஓம் அப்படிங்கிறது அகரம், உகரம், மகரம் மூணும் சேர்ந்ததுதாங்க.</span> | Lead with the same ௐ in an episode-brown `ConceptDiagram` field. Bring in the three existing labels and operators one at a time in reading order between roughly 01:36.5 and 01:39.3. Keep equal emphasis initially. |
| S06B | 01:41.000–01:46.000 · 5.00 s / 150 f | <span lang="ta">அந்த அ, உ, ம் … மூணு எழுத்தும்…</span> | Give each spoken sound one distinct active state. Set the corresponding <span lang="ta">அ / உ / ம்</span> directly with the Tamil font, under its existing name. Use contrast and weight while keeping the three slots fixed. |
| S06C | 01:46.000–01:50.000 · 4.00 s / 120 f | <span lang="ta">ஒண்ணா சேர்ந்து சொன்னா ஓம்ங்கிற ஒலி வருங்க.</span> | Join the three slots with the existing diagram rules and bring the combined ௐ into full gold at the combined sound. Keep all three sources legible so the viewer can follow the combination. |
| S06D | 01:50.000–01:54.000 · 4.00 s / 120 f | <span lang="ta">அந்த மூணு எழுத்துகள்ல மையமா இருக்குற உ…</span> | Move the focus from the result back to the three fixed slots. Bring the existing ring onto the middle slot on the spoken middle-sound cue, with <span lang="ta">அகரம்</span> and <span lang="ta">மகரம்</span> still visible for context. |
| S06E | 01:54.000–01:59.900 · 5.90 s / 177 f | <span lang="ta">உகரம்தாங்க நாம பிள்ளையார் சுழியா போடுறோம். இது ஒரு விளக்கம்.</span> | Emphasize <span lang="ta">உகரம்</span> on its repetition near 01:54.7. Pair it with the completed approved trace and hold both under <span lang="ta">ஒரு ஆன்மிக விளக்கம்</span>. Keep this as the speaker's interpretation. Use S07's page transition to introduce the second reading. |

### S07 — A second interpretation · 02:00.320–02:03.710

| ID | Narration window · duration | Tamil cue | Picture, motion and handoff |
| --- | --- | --- | --- |
| S07 | 02:00.320–02:03.710 · 3.39 s / 103 f | <span lang="ta">வேற ஒரு தத்துவம் கூட இந்த பிள்ளையார் சுழிக்கு இருக்குங்க.</span> | Use the existing parchment turn, frame rules, ornament and <span lang="ta">இன்னொரு விளக்கம்</span> title. Let the turn finish early enough for the title to read. Match paper tone and ruled layout into S08. |

### S08 — The circle · 02:04.160–02:16.360

| ID | Narration window · duration | Tamil cue | Picture, motion and handoff |
| --- | --- | --- | --- |
| S08A | 02:04.160–02:11.000 · 6.84 s / 206 f | <span lang="ta">ஒரு முதலும் முடிவும் இல்லாத பூஜ்ய வடிவத்துல ஆரம்பிக்குதுங்க.</span> | Use the existing `Forms` drafting field and approved loop mask. Begin the reveal on the zero-form explanation around 02:08 and close on the spoken shape. Set <span lang="ta">வட்டம்</span> when the contour reads. Keep the camera and path registration fixed. |
| S08B | 02:11.000–02:16.360 · 5.36 s / 161 f | <span lang="ta">ஆதியும் அந்தமும் இல்லாத இறைவனைக் குறிக்கிறதா நாம எடுத்துக்கணும்.</span> | Hold the closed loop and move emphasis from its name to the existing meaning line, <span lang="ta">முதலும் முடிவும் இல்லை</span>. Let the full contour read at equal weight. Carry its exact position into S09. |

### S09 — The curve · 02:16.590–02:29.250

| ID | Narration window · duration | Tamil cue | Picture, motion and handoff |
| --- | --- | --- | --- |
| S09A | 02:16.590–02:23.000 · 6.41 s / 193 f | <span lang="ta">இறைவன் அருளால அந்த பூஜ்யத்துல இருந்து நாம் ஆரம்பிக்கிற செயலானது…</span> | Enter with S08's completed loop in the same coordinates. Shift focus to the loop-to-curve join as the speaker says <span lang="ta">அந்த பூஜ்யத்துல இருந்து</span>. Start the existing curve mask from that join at the approach to the next stage. |
| S09B | 02:23.000–02:29.250 · 6.25 s / 188 f | <span lang="ta">அடுத்த நிலைக்குப் போகுறத … அந்த பூஜ்ய வடிவத்துல இருந்து வர்ற அந்த வளைவு.</span> | Let the existing curve grow outward through the next-stage phrase and finish the bend around the named <span lang="ta">வளைவு</span>. Use <span lang="ta">அருளால் விரியும் செயல்</span> after the curve reads. Hold both existing paths in registration into S10. |

### S10 — The straight line and the three-part interpretation · 02:29.590–02:59.950

| ID | Narration window · duration | Tamil cue | Picture, motion and handoff |
| --- | --- | --- | --- |
| S10A | 02:29.590–02:37.400 · 7.81 s / 235 f | <span lang="ta">அந்த செயலானது இறைவன் அருளால எந்த தங்குதடையும் இல்லாம தொடர்ந்து நடந்துகிட்டே இருக்கணும்.</span> | Keep the loop and bend fixed. Lead the eye into the horizontal extension on the uninterrupted-action phrase. Progress left to right once along the approved mask, keeping the tip clear so the continuity reads. |
| S10B | 02:37.400–02:40.910 · 3.51 s / 105 f | <span lang="ta">அப்படிங்கிறதை உணர்த்துதாங்க அந்த நேர்க்கோடு.</span> | Complete the line and reveal <span lang="ta">நேர்கோடு</span> on its spoken name. After the phrase, write the two lower bars in approved top-to-bottom order, left to right, spanning the handoff into the recap. Keep their ink neutral and leave both outside the meaning labels. |
| S10C | 02:40.910–02:45.000 · 4.09 s / 123 f | <span lang="ta">ஆக மொத்தம், இறைவன் அருளால ஆரம்பிக்கப்பட்டு…</span> | With the completed mark in place, move the focus to the loop and reveal <span lang="ta">தொடக்கம்</span> on the beginning clause. A single contrast shift makes it clear that this is a recap of the first part. |
| S10D | 02:45.000–02:47.670 · 2.67 s / 80 f | <span lang="ta">அவன் அருளால விரிவடைந்து…</span> | Move the contrast to the existing curve and reveal <span lang="ta">விரிவு</span>. Keep the earlier label readable at a secondary weight. |
| S10E | 02:47.670–02:58.600 · 10.93 s / 328 f | <span lang="ta">எந்த தடையும் இல்லாம … நல்ல காரியம் தொடர்ந்துகிட்டே இருக்கணும் … பிள்ளையார் சுழி போட்டு எந்த ஒரு செயலையும் தொடங்குறோம்.</span> | Emphasize the extension with <span lang="ta">தொடர்ச்சி</span>, then resolve all three labels to equal weight. On the concluding reason for writing it, let the existing notebook ruling reappear behind the completed mark, with the same mark position. This ties the interpretation back to the opening practice. |
| S10F | 02:58.600–02:59.950 · 1.35 s / 41 f | <span lang="ta">இப்போ புரியுதாங்க?</span> | Hold the whole mark through the question. Match the brown paper tone into S11's soil as the narrator shifts from interpretation to practice. |

### S11 — Sustained effort · 03:00.190–03:11.650

| ID | Narration window · duration | Tamil cue | Picture, motion and handoff |
| --- | --- | --- | --- |
| S11 | 03:00.190–03:11.650 · 11.46 s / 345 f | <span lang="ta">இறைவன் அருளால ஆரம்பிச்சாலும் நம்மோட முயற்சி தொடர்ந்துகிட்டே இருந்தால்தாங்க … வெற்றி நிச்சயமா கிடைக்கும்.</span> | In the existing `Growth` landscape, show the seed and roots under the beginning phrase, bring the stem above the soil with continuing effort, then open the leaves for the success line. Time <span lang="ta">முயற்சி தொடரட்டும்</span> to that emphasis. Match the warm light into the evening room. |

### S12 — Engagement, next episode and farewell · 03:12.030–03:31.870

| ID | Narration window · duration | Tamil cue | Picture, motion and handoff |
| --- | --- | --- | --- |
| S12A | 03:12.030–03:14.850 · 2.82 s / 86 f | <span lang="ta">இந்த விளக்கம் உங்களுக்கு பிடிச்சிருக்கும்னு நினைக்கிறேன்.</span> | Return to the approved evening coffee wide shot. Let the room, brass and quiet steam carry the brief reflection. Reserve the left column for the following requests. |
| S12B | 03:14.850–03:16.850 · 2.00 s / 60 f | <span lang="ta">பிடிச்சிருந்தா ஒரு like பண்ணுங்க.</span> | Bring in the existing Like icon and label on the request, near 03:15.1. Keep the composition still and let the icon settle. |
| S12C | 03:16.850–03:22.000 · 5.15 s / 154 f | <span lang="ta">தொடர்ந்து என்னுடைய பதிவுகளைக் கேட்கணும்னு நினைச்சீங்கன்னா subscribe பண்ணுங்க.</span> | Let the invitation to keep listening lead. Bring in the existing Subscribe icon and label on the spoken request near 03:20.5. Keep Like available at lower emphasis until both clear for the topic tease. |
| S12D | 03:22.000–03:28.450 · 6.45 s / 194 f | <span lang="ta">இன்னைக்கு ஆன்மிகம் … அடுத்த எபிசோட்ல வேற ஒரு விஷயத்தைப் பத்தி பேசலாம்னு யோசிக்கிறேங்க.</span> | Use the current caption treatment to move from <span lang="ta">இன்னைக்கு ஆன்மிகம்</span> to <span lang="ta">அடுத்த முறை, வேறொரு தலைப்பு</span> when the next episode is mentioned. Make one gentle reframe toward the cup. The teaser leaves the new topic open as spoken. |
| S12E | 03:28.450–03:31.870 · 3.42 s / 103 f | <span lang="ta">அதுவரைக்கும் bye. மீண்டும் மீண்டும் சந்திப்போம்.</span> | Settle the camera on the evening composition. Reveal the approved <span lang="ta">மீண்டும் சந்திப்போம்</span> caption on the farewell and let it read through the recorded tail. With the outro active, dissolve into the supplied branding after the full MP3 has finished. |

## 4. New nested sub-scenes

| Primary scene | Proposed nested sequences |
| --- | --- |
| S01 | **S01A** Welcome · **S01B** Introductory video · **S01C** Viewer thanks · **S01D** Choosing the first topic |
| S05 | **S05A** Character question · **S05B** Face and Om · **S05C** Ear-to-ear trace · **S05D** Trunk curl · **S05E** Resemblance |
| S06 | **S06A** Named sounds · **S06B** Spoken letters · **S06C** Combined sound · **S06D** Middle position · **S06E** Ukāram interpretation |
| S08 | **S08A** Loop closes · **S08B** Meaning of the circle |
| S09 | **S09A** Origin and join · **S09B** Expansion and curve |
| S10 | **S10A** Continuity · **S10B** Straight line and bars · **S10C** Beginning · **S10D** Expansion · **S10E** Continuation and synthesis · **S10F** Final question |
| S12 | **S12A** Reflection · **S12B** Like · **S12C** Subscribe · **S12D** Next topic · **S12E** Farewell |

This is **29 nested sequences across seven primary scenes**. S02, S03, S04, S07 and S11 use their existing scene components with retimed beats. Register the nested IDs as episode sequence names within S01–S12 and retain all existing Studio composition IDs.

## 5. Required new assets and generation prompts

**None.** Every storyboard row uses the currently available art, Tamil glyphs or type, and existing programmatic shapes. Image generation prompts are unnecessary for this proposal.

| Planned visual treatment | Existing source |
| --- | --- |
| Intro-video title and viewer acknowledgments | Channel title and optional supplied logo, existing `Engagement` SVGs, and the `Coffee` layout. |
| Notebook edge and recap ruling | Existing sketchbook surface, ruling and grain from `PaperAnimation` and the current notebook scene. |
| Ear and trunk emphasis and Om guides | Existing `ganeshaStudy` paths, the S05 comparison guides and the repository Tamil ௐ glyph. Reuse or mask the existing paths in place. |
| Sound grouping and three-part recap | Existing `ConceptDiagram` lines and ring, approved `PillayarSuzhiMark` paths and Tamil typography. |

[Visual asset catalog](../../../docs/VISUAL-ASSET-CATALOG.md) · [Approved Ganesha and Om reference](../../../public/episodes/001-pillayar-suzhi/ganesha-om-reference.png)

## 6. Planned edit and final duration

The proposed visual bridge at each scene change occupies only the whole frame cells between approved speech intervals. Keep the outgoing picture mounted through the bridge and begin the incoming picture in the same window. Start speech-driven reveals from their cue frames. The ranges below are relative to the recording start. Add 150 frames when the intro plays.

| Incoming scene | Transition window and treatment | Proposed picture mount | Visual duration | Change from current scene |
| --- | --- | --- | ---: | ---: |
| S01 | Cut from the optional intro to morning coffee at audio frame 0. First 10 whole frames are the opening lead-in. | [0, 950) | 950 f · 31.667 s | +260 f |
| S02 | [943, 950) · 7 f · Match the paper edge with a short paper reveal. | [943, 1256) | 313 f · 10.433 s | +73 f |
| S03 | [1234, 1256) · 22 f · Match the underline through a dissolve. | [1234, 1574) | 340 f · 11.333 s | +40 f |
| S04 | [1561, 1574) · 13 f · Existing ink transition into dark brown. | [1561, 1940) | 379 f · 12.633 s | −11 f |
| S05 | [1932, 1940) · 8 f · Dissolve from the portrait to the sketch field. | [1932, 2847) | 915 f · 30.500 s | +585 f |
| S06 | [2833, 2847) · 14 f · Carry ௐ through a matched dissolve. | [2833, 3609) | 776 f · 25.867 s | +356 f |
| S07 | [3597, 3609) · 12 f · Establish parchment, then finish the existing page turn in the scene. | [3597, 3724) | 127 f · 4.233 s | −23 f |
| S08 | [3712, 3724) · 12 f · Match paper and rules into the drafting field. | [3712, 4097) | 385 f · 12.833 s | +85 f |
| S09 | [4091, 4097) · 6 f · Blend labels only. Keep the paper and completed loop fixed. | [4091, 4487) | 396 f · 13.200 s | +126 f |
| S10 | [4478, 4487) · 9 f · Blend labels only. Keep paper, loop and curve fixed. | [4478, 5405) | 927 f · 30.900 s | +327 f |
| S11 | [5399, 5405) · 6 f · Match from paper brown to soil. | [5399, 5760) | 361 f · 12.033 s | +1 f |
| S12 | [5750, 5760) · 10 f · Dissolve from landscape light into the evening room. | [5750, 6392) | 642 f · 21.400 s | +72 f |

Narration starts at audio-relative frame 0. Its playback sequence uses `ceil(212.340 × 30) = 6371` frames. S12 holds through the recorded tail and six more frames. If enabled, the five-second outro starts at audio-relative frame 6377, overlaps the last 15 S12 picture frames, and ends at frame 6527. With the outro disabled, retain those 15 frames as a closing picture hold.

| Available branding enabled | Narration start | Narration end frame, exclusive | Final duration |
| --- | ---: | ---: | ---: |
| Neither | 0 | 6371 | **6392 f · 03:33.067** |
| Intro only | 150 | 6521 | **6542 f · 03:38.067** |
| Outro only | 0 | 6371 | **6527 f · 03:37.567** |
| Intro and outro | 150 | 6521 | **6677 f · 03:42.567** |

## 7. KWK-05C.2 implementation plan

1. **Lock the phrase cues with the approved recording.** Review the proposed internal splits against the MP3 at 1×, concentrating on the named ears and trunk curl, individual sounds, each geometry label, and the CTA and farewell. Refine the phrase triggers inside the approved intervals. Confirm the Tamil captions with the developer before rendering the review cut.
2. **Drive episode metadata and playback from the approved export.** Add the approved cue and proposed picture data to the episode's local timing path. Derive absolute frame positions from ticks and composition FPS, convert once to scene-local offsets, and derive segment and transition lengths by subtracting quantized boundaries. Keep the approved audio in one uninterrupted sequence with its full decoded duration, independent of the outro's visual overlap. Retain optional branding and handle a missing intro or outro as disabled. Check the existing narration props and the transition preview against the new timeline. The current provisional branded cut reserves 4,430 frames for narration at zero offset, which is 1,941 frames short. Fix that window before attaching the approved recording to the assembled cut.
3. **Implement the nested shots and the retimed scenes.** Keep every primary scene ID. Use `Sequence` for the named shots, with shared room or drafting layers held across internal cuts. For S02, S04 and S07, protect the accepted pen, mask and paper reveal choreography while fitting their cue slots. For S08–S10, carry the same `PillayarSuzhiMark` positions and progressively drawn parts across the shared field. For S05, highlight the existing contours while retaining the curl toward the viewer's left. Keep the three sounds legible in S06 and reuse the S01/S12 coffee and engagement treatments with episode-scoped colors.
4. **Keep theme and inputs reusable.** Resolve brown and gold through episode and scene overrides without mutating shared presets. Reuse repository Tamil fonts with `lang="ta"` and retain their notices. Verify the independent preview `seconds` input, default preview behavior, both brand toggles, optional brand files, and the logo versus watermark placements in the normal episode entry points. Keep rendering local.
5. **Render, listen and verify.** Run `npm run typecheck` and `npm test`. Add focused coverage for approved cue arithmetic, nested boundaries and tail preservation across all four branding states if existing tests miss those cases. Render a local 540p narration review cut and sample full-size Tamil and art frames. Scrub the short interscene bridges, all phrase-driven beats and the two S08–S10 shared-field handoffs. Listen for the first word and the full farewell and tail with branding on and off. If the developer approves the separate audio audition from KWK-05B, compare the centered derivative in the same timebase before selecting it. Store review media under `renders/`.
6. **Reconcile documentation with source.** Update the visual asset catalog for implemented scene changes, source paths, Studio IDs, render commands and supported props, and link the canonical timing configuration. Update the episode guide and storyboard to match the approved cut when implementation is ready for review.

The planning checks passed with `npm run typecheck`, all 12 tests, local decoding, the per-cue schema and frame assertions, and the rendered baseline review. The scope for developer approval is the seven nested scene treatments, the five retimed scenes, the proposed branding handoffs and the reuse-only asset list. Production edits begin in KWK-05C.2 after that approval.
