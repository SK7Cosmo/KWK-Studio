# Episode 003 narration and creative direction

**KWK-EP · Production complete · Final branded master human-approved**

The final production composition is [KWK-EP03-CinematicStaging](Episode003Staging.tsx). The [creative freeze](#kwk-12d3c-creative-freeze) records approval of the R2 opening and D.3B performances. The [master registry](../../../docs/EPISODE_REGISTRY.md#ep03-final-master-registry) records the subsequent human approval of the encoded delivery. Publication is unconfirmed.

## Source recording and transcription

[Mother’s original MP3](../../../public/episodes/003-mascot-intro/Mascot%20Intro%20Audio.mp3) is the authority. FFprobe n7.1 reads MPEG Layer III, 48 kHz stereo, about 320 kb/s, 4,742,445 bytes and 118.536 s in the container, with stream start at 0.023021 s. FFmpeg decodes 5,688,000 samples per channel, or **118.500 s** on the zero-based decoded clock. SHA-256 `cfd0f1c5673ece2a0d3ad9d434059f3280f934d52974792482c950657f8e0377`.

Using 20 ms RMS windows at −40 dBFS, the first sustained rise appears at ~0.420 s and the last significant energy falls off around ~118.450 s. These quiet margins contain room tone and remain in the cut. The original Groq transcript reports zero leading silence and 36 ms after its last segment relative to the container duration. That is interval arithmetic on the ASR output. [Gap and boundary evidence](audio-sync/gap-report.json)

The archived [Groq Whisper Large V3 raw Tamil response](audio-sync/transcript.raw.json), [verbatim normalization](audio-sync/transcript.normalized.json) and [provenance](audio-sync/transcription.provenance.json) match the source checksum and the stored output hashes. The response has 35 segments. Its 102.800–112.600 s gap contains speech-level audio. The 39-segment [timestamped Tamil draft](audio-sync/transcript.ta.json) uses whisper.cpp v1.9.2 and the multilingual Large V3 Turbo Q5 model to restore the closing material. Retain both readings for human listening, particularly the welcome wording near 107 s, code-switching and the sign-off. Preserve the spoken colloquial Tamil.

The offline farewell excerpt starts at 100.000 s. Keep Groq segments 1–32, with segment 32 ending at the local 102.640 s handoff. Use the offline closing sequence after that handoff, including the laugh line, which overlaps Groq's late sign-off timestamp. The additional offline clips corroborate the reveal order, separate the six personality clauses at editorial granularity, and corroborate the spoken topic list. Their timing and spelling remain estimates in the transcription evidence. [Offline excerpt offsets and evidence paths](audio-sync/gap-report.json)

## Intro insertion and delivery timing

The approved intro starts at source **00:28.800**, frame **864** at 30 fps. Normalized Groq #7 starts at 28.820 s and reads <span lang="ta">அடை அண்டாச்சா</span>. The intended cue is <span lang="ta">அட வந்தாச்சா</span>. The audio is relatively quiet after ~28.380 s, with a sustained rise around 29.040 s. The cut leaves about 0.24 s before that rise. [Creative freeze](#kwk-12d3c-creative-freeze)

| Delivery segment | Source time (s) | Composition time (s) | Frame interval |
| --- | ---: | ---: | --- |
| Early peek, hospitality and face reveal | 0–28.800 | 0–28.800 | `[0, 864)` |
| Official intro | — | 28.800–33.800 | `[864, 1014)` |
| Physical entrance through final words | 28.800–118.500 | 33.800–123.500 | `[1014, 3705)` |
| Silent closing picture | — | 123.500–123.700 | `[3705, 3711)` |
| Official outro | — | 123.700–128.700 | `[3711, 3861)` |

Both official clips probe at exactly **5.000 s / 150 frames** with embedded AAC. The [branded delivery hold and dissolve](../../utils/production-branding.ts) use the first 15 outro frames for the 0.5 s dissolve, ending at 124.200 s. The locked runtime is **2:08.700**, or **3,861 frames**. The post-cut source timeline maps to composition time by adding 5 s. The scene and subscene files use exclusive frame ends. The pre-cut range ends at frame 864 and the post-cut range starts at composition frame 1014.

## Story and performance

The narration is the source clock. Use the linked scene and subscene JSON for both clocks. The cut list and staging code own the exact picture boundaries inside those windows.

| Scene | Final narration-to-picture mapping |
| --- | --- |
| S01 · Welcome and hospitality | A jamb peek makes eye contact during the greeting. Chair, doorway, copper coffee serving, seating and conversation establish hospitality. The mascot returns beside the jamb, acknowledges the viewer and reveals both eyes and its smile before the official intro. |
| S02 · Physical entrance and greeting | The right-side composition resumes after the intro. The full figure takes two planted steps, joins its palms, bows and relaxes into a warm response to Kamala. The 54-frame walk spans the nominal S02-01/02 cue edge. |
| S03 · Personality | The stationary coffee set and anchored notebook direct gaze. In Rich Mode the mascot nods, leans in, opens its hands, ponders, discovers the answer with one bulb, recoils on surprise, chuckles and takes three steps toward the notebook. |
| S04 · Imagination | The notebook opens a route through E07. Stories, interesting facts, spirituality, science, life and experiences appear one at a time in fixed positions. The mascot stays at the right in Supporting Mode and follows the tiles. All six Tamil labels persist through the gathered grid before the return to the tabletop. |
| S05 · Naming | A small folded card establishes that the guest is unnamed. A brief thought trail and question resolve into the live Tamil lines <span lang="ta">என்ன பேர் வைக்கலாம்?</span> and <span lang="ta">ஒரு அழகான பேரை கமெண்ட்ல சொல்லுங்க!</span>. A point, nod and brief confetti accompany the request and selection. |
| S06 · Farewell | Two steps and an audience nod lead into an open invitation. The two Tamil slogan lines <span lang="ta">லைட்டா சிரிப்போம்,</span> and <span lang="ta">டீப்பா யோசிப்போம்!</span> arrive with the chuckle and ponder. A wave leads into the last joined-palms thank-you, then the settled picture holds and dissolves over the outro. |

[Six editorial scenes](audio-sync/cue-scenes.json) · [29 narration subscenes](audio-sync/cue-subscenes.json) · [Delivery visual index](audio-sync/visual-cues.json) · [Opening cuts](opening-shots.ts) · [Final mascot staging](staging-timing.ts) · [Artwork and capability disposition](ARTWORK-PRODUCTION-MANIFEST.md#final-artwork-and-capability-use)

## Approved Episode 003 performance contract

Episode 003 introduces the mascot as the protagonist. It should feel alive, attentive and responsive to Kamala's narration. Future integration should provide a reusable rich performance mode for character-focused content and a restrained supporting-character mode for regular episodes.

- Keep unintended stillness within three seconds. Aim for a meaningful change in gaze, blink, brows, gesture, body tilt or weight within two to three seconds. An expression can hold through subtle secondary acting. Steam alone cannot carry the hold. Preserve intentional quiet beats.
- Give major actions readable anticipation, execution and recovery. Keep steps purposeful, subtle and grounded. Check for planted feet, sliding, exaggerated bounce and marching cadence.
- Time effects to the actual spoken cues. Usually let one prominent accessory dominate, and use it to support the acting. Supplement the performance with purposeful camera choreography and reframe only when the beat earns it.
- Preserve Mother's original Tamil narration at source speed and gain and the approved branded edit policy. The episode performance uses narration only, with no added music or effects.

This contract governs the later rig and episode integration. [Intake checkpoint and evidence](KWK-11B3C1-asset-intake-report.md)

## KWK-11B cinematic review

Historical rehearsal. The original KWK-11B review covers the interior intro and branded close. Its choreography uses a short offset entrance, bilateral Vanakkam, a two-step move into the personality framing, and optional reactions keyed to the spoken beats. [Base rehearsal cue sheet](audio-sync/mascot-cues.json) · [Original review](KWK-11B-implementation-and-review.md) · [KWK-11B.2 performance review](KWK-11B1-correction-report.md#kwk-11b2-final-performance-review)

## KWK-11A baseline validation

> Historical checkpoint retained. Current production status and timing are in the [final narration-to-picture map](#story-and-performance).

- The existing reviewer schema accepts the source hash and timing. A loopback smoke check returns HTTP 200 for the reviewer page and HTTP 206 for an original MP3 byte range. The episode checks pass for six scenes, 29 subscenes, 39 Tamil transcript segments, six artwork IDs, complete source picture coverage, and 3,861 contiguous delivery frames. The sole interior time jump is the planned 150-frame intro. The expanded cue sheets account for the closing hold and the outro without an extra dissolve duration.
- Offline normalization of the original Groq response exits successfully with zero errors and the original 9.8-second gap warning. The offline closing draft addresses that gap. Exact wording remains a listening decision.
- The existing mascot rehearsal passes for landscape and portrait, with the expected deferred-book rejection. All five Episode 003 landscape plans and 17 current-runtime performances pass the same compiler. Vanakkam and the walk remain proposed choreography.
- `npm run typecheck` and `git diff --check` pass. `npm test` has 108 passes and two existing historical mascot checks pointing to `public/branding/mascot_assets/mascot-v1-rig-details.png`. The tracked copy is at [the v01 source path](../../../public/shared/mascot/characters/KWK-CH-001/v01/source/mascot-v1-rig-details.png). The scaffold reservation check includes Episode 003 and passes.

## Human approval

> Historical checkpoint retained. Current production status and timing are in the [final narration-to-picture map](#story-and-performance).

The following listening items were recorded during development. The [creative freeze](#kwk-12d3c-creative-freeze) governs the final edit.

The local [reviewer configuration](narration-review.json) loads Mother's original recording and the proposed cue sheet.

```powershell
npm run review:narration -- src/episodes/003-mascot-intro/narration-review.json
```

- Listen across 26–34 s and confirm phrase wording, quiet cut point, mascot onset and the invitation to greet. Review the compressed Groq timestamps for spirituality and science and the inferred personality subbeats.
- Listen through 102.3–118.5 s. Confirm the recovered welcome line, <span lang="ta">லைட்டா சிரிப்போம்</span>, the English/Tamil sign-off and readable caption wording for the naming invitation. Approve the cue sheet before locking shots.
- Confirm the reveal, bilateral Vanakkam contact and bow, minimal lower-right walk, placement beside captions, artwork style and proposed palette.
- Record the applicable mascot production gates, final cinematic decision and clearance for public use in the existing [approval records](../../../docs/KWK_HANDOFF.md#kwk-10f-approval-and-provenance).

## KWK-12A production readiness

> Historical checkpoint retained. Current production status and timing are in the [final narration-to-picture map](#story-and-performance).

**READY FOR EP03 CINEMATIC DIRECTION REVIEW** · KWK-EP · 11 December 2026

| State | Evidence and disposition |
| --- | --- |
| Complete | Mother's original recording, 35-segment Groq response and normalization, 39-segment Tamil draft with offline closing recovery, six scene cues, 29 subscene cues, visual cue IDs, A01–A06 artwork plan, and the existing branded rehearsal and focused performance excerpts. The MP3 matches transcription provenance. The tracked Groq files match their archived hashes with LF line endings. Keep the input media and timing proposals as the basis for listening review. [Source and transcript evidence](#source-recording-and-transcription) · [Cue table](audio-sync/cue-scenes.json) |
| Approved baseline | Start with canonical v02/R2, `artworkPack="cinematic-v1"` and `cinematicPolish` opt-ins. The retained 65-second KWK-11B.3C.3R1 MP4 matches the approved registry SHA-256 `0CD37999EBD21BEEE923D791E239FA4D3427F2E5868B74194514408FBFCBE03F`. The topic and room art, final audio edit, and EP03 picture have their own review. [Human approval](KWK-11B3C2-integration-report.md#kwk-11b3c3r1-final-cinematic-polish) · [Capability registry](../../mascot/mascot-registry.json) |
| Superseded for production planning | The wait-for-narration checkpoint, the original KWK-11B greeting and walk treatments, the pre-intake hand/effect generation queue, and the older accessory-heavy rehearsal staging. Retain them as review history. The KWK-11B review composition is an excerpt montage. [Review history](KWK-11B-implementation-and-review.md) · [Current asset disposition](ARTWORK-PRODUCTION-MANIFEST.md#kwk-12a-artwork-audit-and-missing-assets) |
| Pending human review | Listen across the proposed intro seam and the closing joins. Confirm the personality clauses, short topic windows, recovered welcome near 107 s, sign-off and Tamil invitation. Review the blocking, audience eye line, single discovery cue and artwork choices. The two unchanged review exports provide a starting point for the seam and greeting. [Listening checklist](#human-approval) · [Original seam and branded close excerpt](KWK-11B-implementation-and-review.md#cinematic-review) |
| Pending production and release | Approve direction, build the episode-local artwork and full edit, review focused excerpts and approve picture/audio before delivery. Record mascot public-use clearance and applicable formal approvals before public use. [Approval and provenance ledger](../../../docs/KWK_HANDOFF.md#kwk-10f-approval-and-provenance) |

### Verified branded timeline

The [delivery table above](#intro-insertion-and-delivery-timing) covers **3,861 frames at 30 fps (2:08.700)**. FFprobe decoded frame counts and FFmpeg PCM independently reproduce **5,688,000 samples per channel (118.500 s at 48 kHz)** from the SHA-256-verified MP3. Its container duration is 118.536 s. Mediabunny packet inspection of the actual official intro and outro finds **150 video packets each**, spanning 0.000–5.000 s at 1920 × 1080, with 48 kHz stereo AAC and a 5.000 s presentation end in each file. The existing outro policy adds a six-frame silent hold and overlays the settled closing picture for the first 15 outro frames. The outro's audio begins at frame 3711. The dissolve ends at frame 3726 without extending the runtime. [Branding policy](../../utils/production-branding.ts) · [Playback wrapper](../../components/BrandedEpisode.tsx)

- Source `[0, 864)` maps to delivery `[0, 864)`. Source `[864, 3555)` maps to delivery `[1014, 3705)`. In the resumed narration, add **150 frames** to each source cue. Split any overlay that spans the cut at the same boundary. Brand clips and the closing hold have no narration source frame. Keep Mother at source speed and gain and keep the embedded branding audio. Verify the final audio joins and source coverage in a later focused render.
- **00:28.800 / frame 864** is exactly on the source grid and precedes the Groq #7 anchor at 00:28.820 by 20 ms. The fresh decoded PCM check measures **−45.1 dBFS RMS** over frame 864. In 20 ms windows, the level drops below −40 dBFS at 00:28.400 and the sustained rise begins at 00:29.040. That supports keeping the cut before the candidate reading <span lang="ta">அட வந்தாச்சா</span>. The phrase reading, prior consonant release and feel of the cut through both branding joins still need a human listen. If listening changes the cut, move it by whole source frames, preserve both contiguous source slices and remap all affected cues. [Archived waveform and ASR evidence](audio-sync/gap-report.json) · [Review watch points](KWK-11B-implementation-and-review.md#cinematic-review)
- In the archived KWK-11B excerpt, zero-lag PCM correlations against the current sources were **0.999959** before the intro, **0.999924** after narration resumes, and **0.999906** for the last 1.5 s of source narration through its decoded end. Samples inside the intro and outro matched their clips at **0.997950 or higher**. The six-frame hold in the AAC review measures roughly −89 dBFS RMS. These spot checks verify the existing review's alignment at the joins. The final episode still needs its own focused audio QA.
- The six-scene order is opening hook, official intro, reveal and Vanakkam, personality and future topics, audience naming invitation, farewell, and official outro after the settled hold. Use source frames from the JSON for seeks and edit placement. Decimal subscene times are editorial anchors and can differ from the exact frame edge by up to half a frame. [Scene and branded frames](audio-sync/cue-scenes.json) · [Subscene frames](audio-sync/cue-subscenes.json)

### Proposed implementation sequence after approval

1. Listen and lock the seam, spoken anchors and Tamil CTA. Use the existing reviewer inputs, recovered closing evidence and the archived branded excerpt. Leave the original MP3 and archived transcriptions intact.
2. Build the episode-local room and topic field, CTA and farewell staging. Compare the room mockup and the full six-motif frame at 1080p. The [missing artwork list](ARTWORK-PRODUCTION-MANIFEST.md#kwk-12a-artwork-audit-and-missing-assets) sets the production and optional generation scope.
3. Author episode-local performance cues against the source clock. Start with the greeting and settled walk, then the personality chain, topic gaze, naming and farewell. Validate protected areas across the projected camera frames. Approve the bulb against the spoken answer or use the smile-only fallback. [Choreography and capability assessment](ARTWORK-PRODUCTION-MANIFEST.md#kwk-12a-cinematic-cue-plan)
4. Integrate the full body with the existing branded wrapper and preserve the final posed frame under the closing hold and dissolve. Register the episode composition when implemented, then check Studio metadata, title-safe placement and Tamil typography. Render focused approval excerpts for both intro joins, Vanakkam and the walk, discovery and topics, the CTA and the final handoff.
5. After the excerpt review, obtain picture and audio approval, record provenance and applicable clearances, and then prepare the branded 1080p delivery in its own phase.

## KWK-12D.3A opening storyboard

> Historical storyboard retained. Exact final picture and cue placement are in the [final narration-to-picture map](#story-and-performance).

**Previous review cut.** The human decision and active storyboard proposal are recorded under [KWK-12D.3A-R1](#kwk-12d3a-r1-narration-first-opening-reconstruction).

The reconstructed hook borrows EP02’s sequence of actions. The Time Machine appears during the greeting, then controls, gears and the departure vortex advance the story. Here the steam makes the first event, the hostess’s question sends the viewer looking for a clue, and the empty place at the table sets up the reveal. The room has a consistent view of the table, with dedicated crops for the notebook, coffee and card. [EP02 opening](../002-generations/scenes/S01Opening.tsx) · [EP03 shot cuts](opening-shots.ts)

| Source frames (end exclusive) | Narration and visual action |
| --- | --- |
| 0–243 · 00:00.000–00:08.100 | <span lang="ta">வணக்கங்க … உங்களை வரவேற்கிறேங்க</span>. Establish a quiet Koffee Corner and an empty space on the right. A passing shadow dims the room and the coffee steam draws a glowing question mark. The curl starts around 1.75 s and reads as a full question mark by about 3.4 s. The vapor clears as the channel welcome finishes. |
| 243–406 · 00:08.100–00:13.533 | <span lang="ta">நம்ம வீட்டுக்கு யாராவது விருந்தாளி வந்தா என்ன பண்ணுவோம்?</span> Cut to the notebook and spectacles. A lens glint gives the viewer a small clue to notice while the coffee waits at the other side of the insert. |
| 406–544 · 00:13.533–00:18.133 | <span lang="ta">ஒரு கப் காப்பி கொடுத்து … கொஞ்ச நேரம் பேசுவோம் இல்லையா</span>. Give the first cup its own hospitality insert. The camera holds as the vapor rises, and a rim highlight accents the offer. |
| 544–715 · 00:18.133–00:23.833 | <span lang="ta">ஆனால் இன்னிக்கு … ஒரு வித்தியாசமான விருந்தாளி</span>. Cut to the empty name card as it lifts into its folded stance. A shadow crosses it. Hold long enough for the viewer to see that the card is blank. |
| 715–786 · 00:23.833–00:26.200 | <span lang="ta">என்ன வித்தியாசம் என்று கேட்கிறீங்களா?</span> Return to the table. Three thought spheres lead the eye from the card into a large gold question mark over the empty guest position. |
| 786–864 · 00:26.200–00:28.800 | <span lang="ta">வாங்க நீங்களே பாருங்க</span>. Cut to the reveal framing. A final shadow approaches and clears, leaving the empty position for the match across branding. |
| Delivery 864–1014 · 00:28.800–00:33.800 | Play the complete official intro with its embedded audio. |
| Source 864–1099 · delivery 1014–1249 · 00:33.800–00:41.633 delivery | <span lang="ta">அட வந்தாச்சா … எல்லாருக்கும் ஒரு வணக்கம் சொல்லப் பாக்கலாம்</span>. Return to the matched frame. The v02/R2 mascot lands, greets with the approved joining of palms and bow, then takes the opening two steps as Kamala reacts. |

### Official intro placement recommendation

**Keep the source seam at 00:28.800 for this review.** The invitation gives the audience a reason to return after branding, and the resumed <span lang="ta">அட வந்தாச்சா</span> pays off the empty-place match. The original MP3’s 20 ms RMS windows fall below −40 dBFS from **28.400 to 29.040 s** on the decoded clock. The proposed seam falls inside this interval. The shot cut and frame-accurate preview preserve the original narration order and branding assembly.

An earlier audition at **00:07.800** (source frame 234) could bring the brand in right after the welcome and the steam event. The measured quiet span is **7.460–8.180 s**, between the channel welcome and the hospitality question. This timing would suit a brand-first cut if review still finds the cold open long. It would separate the first clue from the spoken setup and leave the eventual invitation and reveal without the branding break. The **12.960–13.620 s** pause falls between a question and its answer, and the **26.280–26.720 s** pause falls before the direct invitation. Both are weaker story seams. These are waveform-supported listening candidates, with wording and consonant releases still for human listening approval. [Original source and prior seam review](#intro-insertion-and-delivery-timing)

## KWK-12D.3A-R1 narration-first opening reconstruction

> Historical storyboard retained. Exact final picture and cue placement are in the [final narration-to-picture map](#story-and-performance).

**Option C approved for implementation.** · KWK-EP · 11 December 2026

Human review declined the rendered opening and reveal. The corrected prop spacing is the staging reference. The new story is a welcome that the guest almost answers too early. A brass tumbler peeks at the audience on Kamala’s greeting, withdraws while she describes ordinary hospitality, then looks back when she invites us to see what is unusual. The tumbler walks to its mark and greets the audience when called. The narration supplies curiosity about the kind of guest, and the character supplies the answer. The naming question belongs to the later invitation.

In EP02 the Time Machine is visible during the opening greeting and becomes the means of travel when the narration gets there. The Pillayar Suzhi callback, control activation, letter and WhatsApp beats each give the audience something new to understand. In EP03, the audience first glimpses a visitor and sees how Kamala welcomes people. The brass tumbler then looks back at the viewer and returns the greeting. [EP02 storyboard](../002-generations/STORYBOARD.md) · [Opening cue sheet](../002-generations/audio-sync/cue-subscenes.json) · [Approved delivery verification](../002-generations/KWK-02F-FINAL-PRODUCTION-REPORT.md#episode-integration-and-picture)

### Tamil narration to picture for option C

Times below are **decoded source seconds**, rounded for storyboarding. The checked-in Groq and offline transcript evidence establishes the phrase order. A local whisper.cpp Large V3 Turbo pass on the first 42 seconds of decoded PCM and a 20 ms RMS scan refine the internal clause estimates. The Tamil is a readable working transcription of the recording. Exact welcome wording, the arrival interjection, the greeting reaction and individual onset frames await human listening approval. [Mother’s original MP3](../../../public/episodes/003-mascot-intro/Mascot%20Intro%20Audio.mp3) · [Timestamped Tamil draft](audio-sync/transcript.ta.json) · [Reveal corroboration](audio-sync/whisper-reveal-from-25000.raw.json)

| Source time, approx. | Spoken phrase | What happens in the shot |
| --- | --- | --- |
| 00:00.4–00:01.7 | <span lang="ta">வணக்கங்க</span> | At the greeting, a brass rim and one eye lean into a visitor-height frame from the right. The eye meets ours by about 00:01.2, then the guest pulls back. The two actions read as a premature attempt to say hello. |
| 00:01.7–00:05.6 | <span lang="ta">Coffee with Kamala அப்படிங்கிற YouTube Channelக்கு</span> | Cut from the disappearing rim to a single room view that locates the right-side entry and the table. This is Kamala’s space, and the small movement happened beside the table. |
| 00:05.6–00:07.5 | <span lang="ta">உங்களை வரவேற்கிறேங்க</span> | Cut to the visitor’s side of the table as an empty chair is angled toward the viewer. Kamala’s welcome gives the viewer a place in the room. |
| 00:08.2–00:12.0 | <span lang="ta">பொதுவா, நம்ம வீட்டுக்கு யாராவது விருந்தாளி வந்தா</span> | Stage an ordinary arrival from the guest’s point of view. The doorway opens toward the place just offered. Keep the same room axis and right-side entry. |
| 00:12.1–00:13.0 | <span lang="ta">என்ன பண்ணுவோம்?</span> | The visitor’s view lands on the place being prepared. Hold the eyeline through the small pause so the next action answers the question. |
| 00:13.6–00:15.2 | <span lang="ta">ஒரு கப் காப்பி கொடுத்து</span> | One short insert shows the ordinary copper tumbler and davara slide into their established contact at the offer. Cut on the settle. The serving action can come from just outside the shot. |
| 00:15.3–00:16.4 | <span lang="ta">உட்கார வச்சு</span> | A cut from standing height to the seated guest’s eyeline shows the invitation accepted. The coffee remains in the same position on the table. |
| 00:16.6–00:18.2 | <span lang="ta">கொஞ்ச நேரம் பேசுவோம் இல்லையா?</span> | Lift the seated guest’s sightline from the cup to Kamala’s offscreen eyeline. We hear her in the role of host and the room makes space for a visitor to answer. |
| 00:18.9–00:21.4 | <span lang="ta">ஆனால் இன்னிக்கு நம்ம வீட்டுக்கு</span> | The viewer’s attention returns to the right entry as the brass rim from the greeting comes back into view. The ordinary cup stays put, making the two vessels distinct. |
| 00:21.5–00:24.0 | <span lang="ta">ஒரு வித்தியாசமான விருந்தாளி வந்திருக்காங்க</span> | At the edge of the same setup, an eye above that brass rim follows Kamala’s voice and shifts its attention toward the viewer. The vessel is listening. |
| 00:24.5–00:26.3 | <span lang="ta">என்ன வித்தியாசம் என்று கேட்கிறீங்களா?</span> | Stay with the character’s response. It catches the viewer looking, leans a little farther in and waits. Its behavior answers the question without a symbol. |
| 00:26.7–00:28.4 | <span lang="ta">வாங்க நீங்களே பாருங்க</span> | The eyes and smile come into view, confirming who the guest is. The body remains partly outside the shot. Use the end of this beat for a weight shift toward the table mark. |
| 00:28.800 | Natural pause after the invitation | Insert the complete official intro at the existing seam. Return to the same side of the table and pick up the established direction of travel. |
| 00:29.0–00:30.6 | <span lang="ta">அட வந்தாச்சா</span> (proposed reading) | From the cut back, the guest follows through with two short steps. The medium shot reveals the full silhouette and both foot plants as the character settles into audience eye contact. |
| 00:30.8–00:33.9 | <span lang="ta">எல்லாருக்கும் ஒரு வணக்கம் சொல்ல பாக்கலாம்</span> | Once the feet settle, use the approved palms-together approach, gentle bow and hold. Frame the face, wrists and both feet together. |
| 00:34.0–00:36.8 | <span lang="ta">என்ன அழகா வணக்கம் சொல்லுது, பாத்தீங்களா?</span> (working reading) | Hold the bow just long enough to receive Kamala’s praise. The character rises, releases its hands and acknowledges the audience with a small, pleased smile. |
| 00:37.1–00:41.1 | <span lang="ta">நம்மள மாதிரியே இதுக்கும் காப்பின்னா ரொம்ப பிடிக்குமாங்க</span> (working reading) | Follow the existing coffee-affection cue with a look from the mascot to the stationary copper set and back to the audience. This is the first time the cup matters again. |

### Three storyboard alternatives

| Option | Shot progression | Timing, advantage and limitation |
| --- | --- | --- |
| **A · Keep the existing intro seam, save the character for the arrival** | On the first <span lang="ta">வணக்கங்க</span>, the door opens to welcome the viewer within the first two seconds. Go from the host’s welcome to the guest’s view of the coffee being served, sitting and turning toward the host. On the unusual-guest line, a moving shadow stops at the edge of that same table. On “come see,” shift our eyeline to where the guest will enter. After the intro, two steps and a planted stop pay off the anticipation, then Vanakkam. | Keep source **00:28.800 / frame 864**, intro **00:28.800–00:33.800 delivery**. Entrance starts after the return, with the full body settled by **~00:35.600 delivery**. The reveal is a clean surprise and both sides of the existing brand break have a purpose. The protagonist still has to wait more than half a minute to appear, so hospitality and an offscreen arrival carry the cold open. |
| **B · Put the official intro after the channel welcome** | Open the door on the greeting and offer the viewer the empty chair by the end of the welcome. Play the intro. Stepping back into the guest’s point of view, show the coffee offer and seated glance. The ordinary serving cup holds its place as someone approaches. Start two grounded steps on “come see,” clear the edge of frame on the arrival line and go straight into Vanakkam. | Candidate **00:07.800 source / frame 234** within the measured **00:07.460–00:08.180** quiet span. Intro **00:07.800–00:12.800 delivery**. Entrance starts **~00:26.700 source / 00:31.700 delivery**, with full silhouette by **~00:29.100 source / 00:34.100 delivery**. The question, answer and greeting play without a brand break. The audience spends the early branded beat with the room before meeting the protagonist. Both joins and remapped cue offsets need human approval. |
| **C · Let the guest peek before the formal entrance** | The guest peeks and withdraws on the first greeting. Take the viewer through the familiar visit, then return to the living tumbler on the unusual-guest line. Reveal the face on “come see,” hold the direction of the next move across the intro, then pay it off with the full-body walk and bow. | First peek by **~00:01.200**. Face reveal **~00:26.700–00:28.400**. Keep source **00:28.800 / frame 864**, intro **00:28.800–00:33.800 delivery**, grounded entrance **00:33.800–~00:35.600 delivery**. The guest helps tell the story early, and the later payoff is the personality and greeting. Some viewers will recognize the mascot at the first peek. Match pose, travel direction and eyeline across the brand break so that it does not feel like a second entrance. |

### Recommended direction and picture constraints

- **Choose C.** Its first action belongs to Kamala’s greeting and establishes a character within three seconds. The coffee offer, returned gaze and formal greeting build on one another. The unusual guest stays part of the narration, while the long search for an unidentified guest ends. Use the existing five-second intro seam and the current mapping of source frames to delivery. B is the stronger alternative if the human listening review prefers the greeting sequence to play straight through.
- **Use a physical entrance.** Match the close face before the intro to a medium shot on the return. Pick up the leading foot mid-action with the guest already partly in the medium frame at the right edge. This leaves a short walk from the edge to the mark, about 90 px on the E02 plane as a starting estimate based on the existing two-step cue. Keep the rig fully opaque at fixed scale and ground height, maintain the right-to-left travel, and plant and settle before the bow. The contact shadow tracks the footfalls. Review stride length, plate and safe-area clearance, and the room match at both intro joins. Use the existing v02/R2 `move.steps` and Vanakkam performance. The approved rig supports planted short walks, with body turns and heel-to-toe roll deferred. [Table coordinates](tabletop.ts) · [Existing two-step cue](audio-sync/mascot-cues.json) · [Approved locomotion limits](KWK-11B3C2-integration-report.md#accepted-limitations-and-future-work)
- **Keep the corrected geometry.** Preserve the E02 contact line and prop spacing, with the copper set behind and left of the mascot lane. The coffee settles into its established mark at the end of the offer. Books and notebook can dress the edge of the establishing view. Keep the folded card for the later naming invitation and take its timing from the scene cues. Use one room view for geography, one service insert for the offer, and reaction and entrance frames for the guest. The welcome, question and reveal work through action and gaze. Reserve thought bubbles, question marks and confetti for later spoken beats that warrant them. [Scene cues](audio-sync/cue-scenes.json) · [Corrected tabletop spacing evidence](ARTWORK-PRODUCTION-MANIFEST.md#tabletop-coordinate-and-framing-contract)
- **Approve a clean room background for every EP03 return to this set.** Start from the repository’s independently authored [TamilCoffeeRoom](../../illustrations/TamilCoffeeRoom.tsx) as the visual candidate. Use its architectural layers, with the supplied E02 tabletop, established light direction and current prop contacts. Use a simple episode-local SVG door edge and chair profile where the welcome action needs them. Preserve E01 byte for byte as source and review evidence. The revised runtime uses a different background, with no cropping, painting over, blurring or masking of the Gemini mark. Intentional table-only inserts can use E02 against clean surroundings. If the authored room fails the look review, the sole external artwork requirement is an independently supplied 16:9 clean wall and doorway plate with compatible perspective and light, recorded provenance and permitted uses, and explicit picture approval. Existing mascot, props, six topic PNGs and official branding cover the rest. [E01 intake and provenance](ARTWORK-PRODUCTION-MANIFEST.md#environment-artwork-intake)

Mother’s recording, speed, gain, cue files and official branding stay in the current timeline. A and C retain the existing source split. B would move only the placement of the intact official intro after explicit human approval. With either seam, the two contiguous narration slices total **118.500 s** and delivery stays **2:08.700** with the existing hold and outro. Review the proposed storyboard, chosen seam and clean room direction before making another complete opening render.
## KWK-12D.3B remaining performance storyboard

> Historical storyboard retained. Exact final picture and cue placement are in the [final narration-to-picture map](#story-and-performance).

The approved R2 opening and reveal end immediately before S03. Times below are on Mother’s source recording, with five seconds added on the branded delivery clock. The [transcript](audio-sync/transcript.ta.json), [subscene grid](audio-sync/cue-subscenes.json), and [offline acting](audio-sync/whisper-acting-from-36000.raw.json), [topics](audio-sync/whisper-topics-from-70000.raw.json) and [farewell](audio-sync/whisper-farewell-from-100000.raw.json) passes supply the phrase windows. Fine onsets inside the coarser groups are working timings. The supplied Tamil CTA and signature lines are the screen copy.

Like R2’s coffee offer and EP02’s trip through the [Time Machine](../002-generations/STORYBOARD.md), give the viewer one object to follow across the change of setting. Here the notebook draws the mascot’s attention, becomes the doorway to the six discoveries and brings the viewer back to the same table.

| Cue · approximate source time | Spoken anchor | Performance, picture and handoff |
| --- | --- | --- |
| S03-01 · 36.64–41.00 | <span lang="ta">நம்மள மாதிரியே … காப்பின்னா ரொம்ப பிடிக்குமாங்க</span> | Pick up the planted greeting pose. Eyes find the copper coffee set as the frame settles, then a small nod and a pleased audience look share the preference. |
| S03-02 · 41.00–47.00 | <span lang="ta">புதுசு புதுசா விஷயங்களை … அவ்வளவு ஆர்வங்க</span> | Keep both guest and notebook in the wide shot. The cover opens on the discovery line while the guest leans in. On the emphasis about curiosity, the guest turns the discovery into an open-handed invitation to follow. |
| S03-03 · 47.00–51.00 | <span lang="ta">ஏதாவது ஒரு கேள்வி கேட்டா … உடனே யோசிக்க</span> | Favor the face and hands. A question mark leads into a short chain of thoughts as the hand approaches the chin. Hold the considering expression into the answer. |
| S03-04 · 51.00–55.00 | <span lang="ta">பதில் தெரிஞ்சிட்டா … முகத்தில் வர சந்தோஷத்தை பாருங்களே</span> | Let the conclusion land before the bulb peaks. The eyes find the light, then a full smile turns to the audience on the call to look. |
| S03-05 · 55.00–60.00 | <span lang="ta">நாம சொல்ற விஷயத்தை கேட்டு … ரொம்ப ஆச்சரியப்படுங்க</span> | Listen off-axis in a medium shot. Cut in on the surprise with raised brows and a short recoil. The exclamation stays clear of the face and fades before the character looks back. |
| S03-06 · 60.00–63.76 | <span lang="ta">சில நேரம் நம்முடன் சேர்ந்து சிரிக்கும்</span> | Give the shared laugh a close view, then open to a wide shot as the guest looks down to the notebook and crosses the table in three small steps. |
| S04-01 · 63.76–71.56 | <span lang="ta">இனிமேல் நம்ம காபி வித் கமலா பயணத்துல … இந்த செல்ல விருந்தாளியும்</span> | Acknowledge the invitation, then follow the notebook’s thought trail into E07. Settle the mascot in its right-side supporting position before the first object enters. |
| S04-02 · 71.56–73.64 | <span lang="ta">நம்ம பேசுற கதைகள்</span> | The storybook takes the top-left slot and receives the first look and short nod. Its Tamil label stays in place as the next topics arrive. |
| S04-03 · 73.64–75.68 | <span lang="ta">சுவாரசியமான தகவல்கள்</span> | The facts illustration joins the top row. Carry the eye line along the connecting path. |
| S04-04 · 75.68–76.64 | <span lang="ta">ஆன்மீகம்</span> | Let the lamp take the top-right slot with a warm expression and a quiet body. |
| S04-05 · 76.64–77.44 | <span lang="ta">அறிவியல்</span> | The path drops into the lower row for science. A brisk change in gaze follows the orbital motif while the lamp and its label stay available. |
| S04-06 · 77.44–78.44 | <span lang="ta">வாழ்க்கை</span> | Gaze travels along the lower row to the life illustration with softer brows. |
| S04-07 · 78.44–82.60 | <span lang="ta">அனுபவங்கள் … எல்லாத்தையும் நம்ம கூட சேர்ந்து ரசிக்கப் போறாங்க</span> | Finish the path with experiences. Settle all six tiles to the same weight while the guest looks out and nods. The field contracts to the open notebook. |
| S05-01 · 82.60–88.24 | <span lang="ta">ஒரு சின்ன பிரச்சனை … நம்ம புது நண்பருக்கு இன்னும் பேர் வைக்கல</span> | Return to the room in the same screen direction. Bring the guest forward in frame and let the eye line discover the folded card when Kamala says the guest lacks a name. |
| S05-02 · 88.24–92.46 | <span lang="ta">என்ன பேர் வைக்கலாம்? அதை நீங்களே முடிவு பண்ணுங்களே</span> | Think in a medium two-field shot. The brief question mark clears as the guest opens their hands and meets the audience. The first line of the invitation lands on “you decide.” |
| S05-03 · 92.46–97.08 | <span lang="ta">நம்ம செல்ல குட்டிக்கு ஒரு அழகான பேரை கமெண்ட்ல சொல்லுங்க!</span> | Look and point to the second line as it appears. Return the gaze to the viewer for the comment request. |
| S05-04 · 97.08–102.64 | <span lang="ta">நீங்க சொல்ற பேர்ல இருந்து … ஒரு பொருத்தமான பேரை தேர்ந்தெடுக்கலாம்</span> | Keep both lines steady for reading. Give the audience a nod and a smile on the agreement to choose, with a short confetti accent near the end. |
| S06-01 · 102.64–109.78 | <span lang="ta">உங்களுக்கும் புது நண்பர் ரொம்ப புடிச்சிருக்கும் …</span> and the audience welcome | Widen back to the table. Listen toward Kamala, shift left with two grounded steps, then nod toward the audience. The recovered welcome wording remains uncertain. |
| S06-02 · 109.78–112.02 | <span lang="ta">இனிமேல் எல்லாரும் சேர்ந்து</span> | Share an open-handed invitation as the room establishes the space for the signature. |
| S06-03 · 112.02–113.44 | <span lang="ta">லைட்டா சிரிப்போம்,</span> | Cut closer for the laugh and its first line of type. Let the shoulders and eyes finish the chuckle together. |
| S06-04 · 113.44–115.10 | <span lang="ta">டீப்பா யோசிப்போம்!</span> | Reframe slightly wider on the thinking hand and up-left gaze. Complete the two-line slogan. |
| S06-05 · 115.10–118.50 | <span lang="ta">மீண்டும் மீண்டும் சந்திப்போம் … நன்றி, வணக்கம்</span> | Leave room for the audience wave on the promise to meet again. Ease back for joined palms on the thanks, then carry the settled picture into the six-frame hold and official outro. |

For future uses of the signature, the authored sequence is an audience-directed open-hand beat, chuckle, up-left pondering, then wave and joined palms. Let the phrase lengths determine the gesture timing and leave the final gesture time to settle. This sequence lives in [EP03’s cue arrangement](staging-timing.ts).

## KWK-12D.3C creative freeze

On 11 December 2026 the developer confirmed approval of the R2 opening and reveal and the D.3B performance clippings. That decision locks the narration-first opening, early peek, physical entrance, Vanakkam, personality and expressions, six-topic sequence, invitation, farewell, artwork and authored room. The original Tamil narration, embedded branding audio, approved watermark treatment and established branded timeline carry into the master. [R2 approval](ARTWORK-PRODUCTION-MANIFEST.md#kwk-12d3a-r2-revised-opening-and-reveal) · [D.3B approved clippings](ARTWORK-PRODUCTION-MANIFEST.md#kwk-12d3b-remaining-performance-review) · [Final integration and master](ARTWORK-PRODUCTION-MANIFEST.md#kwk-12d3c-and-kwk-12e-final-integration-and-master)
