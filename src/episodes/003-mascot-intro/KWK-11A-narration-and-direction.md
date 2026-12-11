# Episode 003 narration and creative direction

**KWK-EP · Listening and creative review proposed · 10 December 2026**

## Source recording and transcription

[Mother’s original MP3](../../../public/episodes/003-mascot-intro/Mascot%20Intro%20Audio.mp3) is the authority. FFprobe n7.1 reads MPEG Layer III, 48 kHz stereo, about 320 kb/s, 4,742,445 bytes and 118.536 s in the container, with stream start at 0.023021 s. FFmpeg decodes 5,688,000 samples per channel, or **118.500 s** on the zero-based decoded clock. SHA-256 `cfd0f1c5673ece2a0d3ad9d434059f3280f934d52974792482c950657f8e0377`.

Using 20 ms RMS windows at −40 dBFS, the first sustained rise appears at ~0.420 s and the last significant energy falls off around ~118.450 s. These quiet margins contain room tone and remain in the cut. The original Groq transcript reports zero leading silence and 36 ms after its last segment relative to the container duration. That is interval arithmetic on the ASR output. [Gap and boundary evidence](audio-sync/gap-report.json)

The archived [Groq Whisper Large V3 raw Tamil response](audio-sync/transcript.raw.json), [verbatim normalization](audio-sync/transcript.normalized.json) and [provenance](audio-sync/transcription.provenance.json) match the source checksum and the stored output hashes. The response has 35 segments. Its 102.800–112.600 s gap contains speech-level audio. The 39-segment [timestamped Tamil draft](audio-sync/transcript.ta.json) uses whisper.cpp v1.9.2 and the multilingual Large V3 Turbo Q5 model to restore the closing material. Retain both readings for human listening, particularly the welcome wording near 107 s, code-switching and the sign-off. Preserve the spoken colloquial Tamil.

The offline farewell excerpt starts at 100.000 s. Keep Groq segments 1–32, with segment 32 ending at the local 102.640 s handoff. Use the offline closing sequence after that handoff, including the laugh line, which overlaps Groq's late sign-off timestamp. The additional offline clips corroborate the reveal order, separate the six personality clauses at editorial granularity, and corroborate the spoken topic list. Their timing and spelling still need listening approval. [Offline excerpt offsets and evidence paths](audio-sync/gap-report.json)

## Intro insertion and delivery timing

Propose source **00:28.800**, frame **864** at 30 fps. Normalized Groq #7 starts at 28.820 s and reads <span lang="ta">அடை அண்டாச்சா</span>. The intended cue is <span lang="ta">அட வந்தாச்சா</span>. The audio is relatively quiet after ~28.380 s, with a sustained rise around 29.040 s. The candidate leaves about 0.24 s before that rise. **Provisional, medium confidence.** Confirm the preceding word's release, the exact phrase and the perceived length of the pause by listening across both cuts. If the seam moves, keep it on the source frame grid and retain every source frame.

| Delivery segment | Source time (s) | Composition time (s) | Frame interval |
| --- | ---: | ---: | --- |
| Hook and anticipation | 0–28.800 | 0–28.800 | `[0, 864)` |
| Official intro | — | 28.800–33.800 | `[864, 1014)` |
| Reveal through final words | 28.800–118.500 | 33.800–123.500 | `[1014, 3705)` |
| Silent closing picture | — | 123.500–123.700 | `[3705, 3711)` |
| Official outro | — | 123.700–128.700 | `[3711, 3861)` |

Both official clips probe at exactly **5.000 s / 150 frames** with embedded AAC. Reuse the [existing branded delivery hold and dissolve](../../utils/production-branding.ts). The optional 0.5 s picture dissolve uses the first 15 outro frames and ends at 124.200 s. Proposed runtime is **2:08.700**, or **3,861 frames**. The post-cut source timeline maps to composition time by adding 5 s. The scene and subscene files use exclusive frame ends; the pre-cut range ends at frame 864 and the post-cut range starts at composition frame 1014.

## Story and performance

| Scene | Source (s) | Composition (s) | Direction |
| --- | ---: | ---: | --- |
| S01 · A visitor at the table | 0–28.800 | 0–28.800 | Warm welcome, familiar coffee hospitality, then the unusual guest. Hold one room and deepen the framing. Keep the character concealed. Let the voice invite the viewer to look before playing the official intro. |
| S02 · Reveal and greeting | 28.800–36.640 | 33.800–41.640 | Short audience-facing entrance on <span lang="ta">அட வந்தாச்சா</span>, warm smile, palms together, gentle bow and hold, then relax. The spoken response to the greeting supplies room to begin the corner move. |
| S03 · Getting to know the guest | 36.640–63.760 | 41.640–68.760 | Let the guest settle in the larger framing after its two steps. Build from curiosity to thinking, happiness at the answer, surprise and a restrained amused beat. Reframe to the supporting corner as the topic sequence approaches. |
| S04 · Future stories together | 63.760–82.600 | 68.760–87.600 | Reveal one motif at a time as the narration names stories, interesting facts, spirituality, science, life and experiences. Keep related motifs under one gentle progression. Drop the mascot briefly if the topic art needs the full canvas. |
| S05 · Help name the guest | 82.600–102.640 | 87.600–107.640 | Let the unnamed friend draw the eye. On the question, hold a curious half-tilt and a small question mark. Introduce the Tamil comment bubble on the request, then hold through the promise to choose a fitting name. |
| S06 · Invitation and goodbye | 102.640–118.500 | 107.640–123.500 | Return to the warm tabletop. Acknowledge the audience, give the laugh and thought lines small readable reactions, then wave on the final thanks. Leave the closing picture settled for the official outro. |

[Scene cues](audio-sync/cue-scenes.json) · [Subscene directions and Tamil](audio-sync/cue-subscenes.json) · [Mascot plans and worked movement proposals](audio-sync/mascot-cues.json) · [Visual cues](audio-sync/visual-cues.json) · [Artwork and reuse](ARTWORK-PRODUCTION-MANIFEST.md)

Use warmth across the entrance, Vanakkam and farewell. Give learning and naming a curious tilt and one question mark, thinking a raised hand and sequential dots, the happy answer a few golden sparkles, and surprise a brief exclamation. Give amusement a small body accent. Keep the character silent and use deterministic blink and light idle while it listens. Suggested Tamil CTA for approval, <span lang="ta">ஒரு அழகான பேரை கமெண்ட்ல சொல்லுங்க</span>.

## Approved Episode 003 performance contract

Episode 003 introduces the mascot as the protagonist. It should feel alive, attentive and responsive to Kamala's narration. Future integration should provide a reusable rich performance mode for character-focused content and a restrained supporting-character mode for regular episodes.

- Keep unintended stillness within three seconds. Aim for a meaningful change in gaze, blink, brows, gesture, body tilt or weight within two to three seconds. An expression can hold through subtle secondary acting. Steam alone cannot carry the hold. Preserve intentional quiet beats.
- Give major actions readable anticipation, execution and recovery. Keep steps purposeful, subtle and grounded. Check for planted feet, sliding, exaggerated bounce and marching cadence.
- Time effects to the actual spoken cues. Usually let one prominent accessory dominate, and use it to support the acting. Supplement the performance with purposeful camera choreography and reframe only when the beat earns it.
- Preserve Mother's original Tamil narration at source speed and gain and the approved branded edit policy. The episode performance uses narration only, with no added music or effects.

This contract governs the later rig and episode integration. [Intake checkpoint and evidence](KWK-11B3C1-asset-intake-report.md)

## KWK-11B cinematic review

The original KWK-11B review covers the interior intro and branded close. The active choreography uses a short offset entrance, bilateral Vanakkam, a two-step move into the personality framing, and optional reactions keyed to the spoken beats. [Active cue sheet](audio-sync/mascot-cues.json) · [Original review](KWK-11B-implementation-and-review.md) · [KWK-11B.2 performance review](KWK-11B1-correction-report.md#kwk-11b2-final-performance-review)

## KWK-11A baseline validation

- The existing reviewer schema accepts the source hash and timing. A loopback smoke check returns HTTP 200 for the reviewer page and HTTP 206 for an original MP3 byte range. The episode checks pass for six scenes, 29 subscenes, 39 Tamil transcript segments, six artwork IDs, complete source picture coverage, and 3,861 contiguous delivery frames. The sole interior time jump is the planned 150-frame intro. The expanded cue sheets account for the closing hold and the outro without an extra dissolve duration.
- Offline normalization of the original Groq response exits successfully with zero errors and the original 9.8-second gap warning. The offline closing draft addresses that gap. Exact wording remains a listening decision.
- The existing mascot rehearsal passes for landscape and portrait, with the expected deferred-book rejection. All five Episode 003 landscape plans and 17 current-runtime performances pass the same compiler. Vanakkam and the walk remain proposed choreography.
- `npm run typecheck` and `git diff --check` pass. `npm test` has 108 passes and two existing historical mascot checks pointing to `public/branding/mascot_assets/mascot-v1-rig-details.png`. The tracked copy is at [the v01 source path](../../../public/shared/mascot/characters/KWK-CH-001/v01/source/mascot-v1-rig-details.png). The scaffold reservation check includes Episode 003 and passes.

## Human approval

The local [reviewer configuration](narration-review.json) loads Mother's original recording and the proposed cue sheet.

```powershell
npm run review:narration -- src/episodes/003-mascot-intro/narration-review.json
```

- Listen across 26–34 s and confirm phrase wording, quiet cut point, mascot onset and the invitation to greet. Review the compressed Groq timestamps for spirituality and science and the inferred personality subbeats.
- Listen through 102.3–118.5 s. Confirm the recovered welcome line, <span lang="ta">லைட்டா சிரிப்போம்</span>, the English/Tamil sign-off and readable caption wording for the naming invitation. Approve the cue sheet before locking shots.
- Confirm the reveal, bilateral Vanakkam contact and bow, minimal lower-right walk, placement beside captions, artwork style and proposed palette.
- Record the applicable mascot production gates, final cinematic decision and clearance for public use in the existing [approval records](../../../docs/KWK_HANDOFF.md#kwk-10f-approval-and-provenance).
