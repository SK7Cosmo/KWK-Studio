# Episode registry

Record the approved source, production and publication state for each channel video. Update the entry when intake, approval, delivery, publication or archive verification changes.

| Identifier | Title | Category | Status |
| --- | --- | --- | --- |
| `channel-introduction` (registry label) | [Koffee with Kamala channel introduction](#channel-introduction) | Channel introduction | Earlier channel video referenced by episode 001. Release metadata pending verification. |
| `001-pillayar-suzhi` | [Pillayar Suzhi](#001-pillayar-suzhi) | Spirituality | First published content episode. Master approved and locally verified. Public URL/date pending verification. |
| `002-generations` | [Generations](#002-generations) | Generational history and culture | Episode content approved. Officially branded Full HD delivery verified. |
| `003-mascot-intro` | [Mascot Introduction](#003-mascot-intro) | Channel mascot introduction | Production complete. [Final branded master human-approved](#ep03-final-master-registry). Publication unconfirmed. |
| `004-banking-kyc` | [Basics of Banking — Know Your Customer](#004-banking-kyc) | Banking education | KWK-14C.2 Gemini master selected and verified in KWK-14C.4. Final owner approval pending. |

## Channel introduction

- **Production and publication:** The Pillayar Suzhi script, transcript comparison and S01 storyboard refer to an earlier introductory video and its audience response. The repository lacks its title metadata, standalone episode source, theme, narration, transcript, storyboard, composition, master and publication URL/date. [S01 storyboard](../src/episodes/001-pillayar-suzhi/STORYBOARD.md) · [Transcript comparison](../src/episodes/001-pillayar-suzhi/KWK-05B.md#script-versus-recording)
- **Branding:** The tracked `intro.mp4` and `outro.mp4` are approved branding inserts used by the Pillayar Suzhi cut. The repository provides no evidence that either clip is the earlier standalone introduction. [Shared branding assets](VISUAL-ASSET-CATALOG.md#asset-directory-inventory-and-attribution)
- **Outstanding:** Record the developer-confirmed title, URL, date and archive reference when available. Keep it separate from content episode numbering.

## 001-pillayar-suzhi

| Field | Record |
| --- | --- |
| Title and category | Pillayar Suzhi, <span lang="ta">பிள்ளையார் சுழி</span>. Spirituality. |
| Production and publication | First published content episode, confirmed by the project owner and recorded in the annotated `v1.0.0` tag. The public watch URL, exact publication date and platform metadata remain pending verification. |
| Theme | Episode-specific brown, cream and gold, with a parchment notebook, gold portrait and warm morning/evening coffee scenes. [Expansion palette](../src/episodes/001-pillayar-suzhi/expanded-scenes.tsx) · [Supported color overrides](VISUAL-ASSET-CATALOG.md#narration-driven-expansion-previews) |
| Script and recording | [Supplied Tamil script](../public/episodes/001-pillayar-suzhi/Koffee%20with%20Kamala%20-%20Pillaiyar%20Suzhi%20Script.pdf) · [Mother's original MP3](../public/episodes/001-pillayar-suzhi/Pillayar%20Suzhi%20Voice.mp3) |
| Transcript and listening cues | [Timestamped transcript](../src/episodes/001-pillayar-suzhi/KWK-05B-transcript.json) · [Tamil transcript text](../src/episodes/001-pillayar-suzhi/KWK-05B-transcript.ta.txt) · [Reviewer config](../src/episodes/001-pillayar-suzhi/narration-review.json) · [Approved cue export](../public/episodes/001-pillayar-suzhi/narration-cues.approved.json) |
| Storyboard and timing | [Storyboard](../src/episodes/001-pillayar-suzhi/STORYBOARD.md) · [Episode guide](../src/episodes/001-pillayar-suzhi/EPISODE.md) · [Canonical visual timing](../src/episodes/001-pillayar-suzhi/visual-timing.ts) |
| Entry point | `PillayarSuzhiEpisode` in [Episode.tsx](../src/episodes/001-pillayar-suzhi/Episode.tsx), using [NarratedCut.tsx](../src/episodes/001-pillayar-suzhi/NarratedCut.tsx). See the [catalog](VISUAL-ASSET-CATALOG.md#remotion-studio-and-local-rendering) for scene, expansion and legacy review IDs. |
| Approved render | Local, Git-ignored `exports/001-pillayar-suzhi/PillayarSuzhi-Final-1080p.mp4`. Verified at 1920 × 1080, 30 FPS, 6,677 H.264 video frames and stereo 48 kHz AAC. The exact checksum, encoding flags and delivery checks live in [KWK-06A](../src/episodes/001-pillayar-suzhi/KWK-06A.md). |

### Approved visual and audio decisions

- Preserve the default branded opening and closing, official clips and their embedded audio, corner marks, and S01/S12 fallback behavior for review modes where clips are absent. Preserve Mother's original continuous Tamil narration at source speed and gain. KWK-05E audio processing was skipped by decision. [Episode guide](../src/episodes/001-pillayar-suzhi/EPISODE.md) · [Final QA](../src/episodes/001-pillayar-suzhi/KWK-05F.md)
- Preserve the reference-traced geometry in S02 and S08–S10. The completed mark has the loop, widening curve, straight extension and two lower bars. S02 uses the approved artistic stroke order. Traditional stroke order remains unverified, and the lower bars have no separately assigned meaning in the script. [Mark source](../src/episodes/001-pillayar-suzhi/artwork/PillayarSuzhiMark.tsx) · [Artwork review](../src/episodes/001-pillayar-suzhi/EPISODE.md#narration-and-artwork-review)
- Keep the S04 Royal Golden Ganesha reveal and artwork-aligned masks. Preserve S05's trunk curl toward the **viewer's left** and the narration-led highlights across the face and Om comparison. [Episode scene catalog](VISUAL-ASSET-CATALOG.md#pillayar-suzhi-scene-catalog)
- Keep `FilterCoffeeSet` on S01's morning table and S12's evening table. Keep S02's approved notebook and handwriting composition. [Coffee artwork and placement](VISUAL-ASSET-CATALOG.md#reusable-filter-coffee-artwork)

### Outstanding

- **Pending verification:** record the confirmed YouTube watch URL and public date. The release tag date is a Git event.
- **Archive verified during KWK-12F.** The same-named copy under `1_Pillayarsuzhi` matched the approved master SHA-256. [Closure verification](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#verification-and-repository-review)
- **Pending verification for repurposing:** confirm clearance and attribution for supplied artwork or branding when reusing it outside the approved context. See the [attribution inventory](VISUAL-ASSET-CATALOG.md#asset-directory-inventory-and-attribution).

## 002-generations

- **Approved decision** S01 is locked and S02–S04 have picture approval. The developer accepts visible Gemini marks and waived additional analog refinement and provider-usage checks. The episode uses the original Tamil narration at zero offset, source speed and source gain. [Storyboard](../src/episodes/002-generations/STORYBOARD.md) · [Approved scene boundaries](../src/episodes/002-generations/audio-sync/cue-scenes.json)
- **Verified implementation** `Generations-Content` assembles S01–S10, one continuous narration track and the farewell hold. `Generations-Episode` wraps that cut in the official branding by default. All ten scenes retain independent Studio previews. [Studio IDs and artwork](VISUAL-ASSET-CATALOG.md#generations-scene-catalog)
- **Approved content and verified delivery** The user approved the complete episode content. The branded master retains all approved picture frames and the complete narration, with the official KWK intro and outro. [KWK-02F.1 production report and MP4](../src/episodes/002-generations/KWK-02F-FINAL-PRODUCTION-REPORT.md)
- **Archive and publication** The same-named shortened branded master under `2_Generations` matched the delivery SHA-256 during KWK-12F. The earlier full-tail delivery was absent from the checked locations. Publication metadata awaits confirmation. [Current delivery](../src/episodes/002-generations/KWK-02F-FINAL-PRODUCTION-REPORT.md#current-delivery-with-shortened-closing-pause) · [Closure verification](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#verification-and-repository-review)

## 003-mascot-intro

- **Verified intake:** [Mother’s original MP3](../public/episodes/003-mascot-intro/Mascot%20Intro%20Audio.mp3), with matching archived Groq response and offline evidence for the missing closing lines. [Timestamped Tamil draft](../src/episodes/003-mascot-intro/audio-sync/transcript.ta.json)
- **Approved decisions** The mascot leads the episode and responds to Kamala's narration. The developer visually approved 11 Gemini source images for the greeting and accessories. [Performance contract](../src/episodes/003-mascot-intro/KWK-11A-narration-and-direction.md#approved-episode-003-performance-contract) · [Artwork manifest](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#kwk-11b3c1-approved-source-intake)
- **Verified implementation** EP03 uses the canonical v02/R2 performer and opt-in cinematic pack. The final scene map records the pre-intro reveal, physical entrance, supporting topic performance, naming and farewell. Public-use clearance remains open. The diagnostic glass and filament layers and deferred held book remain documented in their existing scopes. [Final narration map](../src/episodes/003-mascot-intro/KWK-11A-narration-and-direction.md#story-and-performance) [Intake and diagnostics](../src/episodes/003-mascot-intro/KWK-11B3C1-asset-intake-report.md) · [Performance review](../src/episodes/003-mascot-intro/KWK-11B1-correction-report.md#kwk-11b2-final-performance-review)
- **Internal integration** The developer approved the cinematic-v1 derivatives for internal integration on 11 December 2026, subject to the wrist, shoulder, glass and confetti corrections. The focused KWK-11B.3C.2 preview uses the opt-in pack. Public-use clearance and held-book review remain open. [Implementation and review evidence](../src/episodes/003-mascot-intro/KWK-11B3C2-integration-report.md)
- **Approved mascot baseline** The silent KWK-11B.3C.3R1 reel received human cinematic approval on 11 December 2026. [Approval and canonical reference](../src/episodes/003-mascot-intro/KWK-11B3C2-integration-report.md#kwk-11b3c3r1-final-cinematic-polish)
- **Human visual approval** The R2 Option C opening and reveal are approved as of 11 December 2026. Delivery frames 0–1248 are locked. [R2 approval and audit](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#kwk-12d3a-r2-revised-opening-and-reveal)
- **Human creative approval** The developer approved the remaining D.3B performance clippings and froze the existing room and artwork on 11 December 2026. [Approval record](../src/episodes/003-mascot-intro/KWK-11A-narration-and-direction.md#kwk-12d3c-creative-freeze)

### EP03 final master registry

| Field | Record |
| --- | --- |
| Master file | Local, Git-ignored [`exports/003-mascot-intro/KWK-EP03-Mascot-Introduction-FullHD-Master.mp4`](../exports/003-mascot-intro/KWK-EP03-Mascot-Introduction-FullHD-Master.mp4). Restore from the local archive by checksum after a fresh checkout. |
| Composition | `KWK-EP03-CinematicStaging`, default `grade: "cool"` |
| Video | 1920 × 1080, constant 30 fps, 3,861 frames, 2:08.700. H.264 High at level 4.0, 8-bit full-range 4:2:0, 2,112,819 bit/s average. |
| Audio | AAC-LC, 48 kHz stereo, 317,384 bit/s average. Presentation duration 2:08.700. |
| File size | 39,241,275 bytes |
| SHA-256 | `cd787543a714f8f75eb099b60cd645cd90c95fa598a9034c98de708ce203103f` |
| QA and reproduction | [Production report](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#kwk-12d3c-and-kwk-12e-final-integration-and-master) · [FFprobe](../renders/kwk12e/ffprobe.json) |
| Approval and publication | The project owner confirmed the encoded master approval in the KWK-12F task. Production is complete and publication is unconfirmed. The existing public-use clearance record remains open. |
| Archive copy | The matching off-checkout copy is in `C:/SK7 Officials/YouTube Channel/3_Mascot_Intro/` under the same filename. Both copies matched the recorded SHA-256 during KWK-12F. |
| Retention | Keep all three local masters, EP03 approval clips and comparison evidence. Production source and shared artwork are tracked on the production baseline. [Closure and storage audit](../src/episodes/003-mascot-intro/ARTWORK-PRODUCTION-MANIFEST.md#kwk-12f-closure) |

## 004-banking-kyc

- **Intake.** KWK-14A verified the authoritative Tamil/Tanglish MP3, the rough reference PDF and all twelve owner-approved cinematic plates from the owner archive. [Source hashes and artwork inventory](../src/episodes/004-banking-kyc/EPISODE.md#source-intake)
- **Creative approval.** Owner approved the original narration, creative treatment, twelve plates, 44 cues, eight hero storyboards and source 00:47.500 intro insertion. Depict the spoken Form 60/61 reference with a generic unnumbered declaration. [Owner decision](../src/episodes/004-banking-kyc/EPISODE.md#creative-review-gate)
- **Visual checkpoint.** KWK-14B implemented the BankingVisualKit and registered one Full HD review composition. The owner approved the showcase and authorized full production. [Showcase and gate](../src/episodes/004-banking-kyc/EPISODE.md#kwk-14b-visual-review-gate)

- **Full episode review.** KWK-14C includes the complete owner narration, all 44 picture cues, both official clips, and the approved interior intro. The owner accepted the BankingVisualKit and requested a human-led opening, broader mascot participation and a cinematic revision. [Full episode review, scene sheet and QA](../src/episodes/004-banking-kyc/EPISODE.md#kwk-14c-episode-review-gate)

- **Creative revision.** KWK-14C.1 integrates eight more owner-supplied plates, stages the mascot across approximately 35.8% of the branded timeline, and preserves the narration, cue grid and official branding. [Revised review and owner gate](../src/episodes/004-banking-kyc/EPISODE.md#kwk-14c1-human-creative-approval-gate) · [Artwork and marks](../src/episodes/004-banking-kyc/artwork/ARTWORK-PRODUCTION-MANIFEST.md#kwk-14c1-artwork-presentation-and-provenance)
- **Mascot review.** KWK-14C.2 refines the narration-aligned expressions, gestures, eyelines and accessories. All twenty original plates remain in the asset registry. Watermark resolution is deferred by the owner. [Branded review and approval gate](../src/episodes/004-banking-kyc/EPISODE.md#kwk-14c2-human-creative-approval-gate)
- **Superseded experiment.** KWK-14C.3 demonstrated Cloudflare artwork integration. The owner superseded the cut after anatomical defects surfaced. Its request metrics, selected art, reference work and encode remain in the local experiment archive. [Historical artwork and provenance](../src/episodes/004-banking-kyc/artwork/ARTWORK-PRODUCTION-MANIFEST.md#kwk-14c3-cloudflare-artwork-replacement)
- **Selected publication master.** KWK-14C.4 restored the twenty original Gemini PNGs and their KWK-14C.2 framing. The existing branded encode passed full decode and matches the original delivery digest. Final owner approval and publication details are pending. [Publication MP4](../exports/004-banking-kyc/KWK-EP04-BankingKYC-KWK-14C.2-Master.mp4) · [Master checksum and closure QA](../src/episodes/004-banking-kyc/EPISODE.md#kwk-14c4-production-closure)

## 005-everyday-ai

- **KWK-EP05-01 intake and planning, 21 December 2026.** The dedicated `feature/kwk-ep05-everyday-ai` branch was created from verified master `bf1e185`. The original Tamil/Tanglish recording, source script, six-example demo pack and 31 supplied plates are preserved with hashes. [Episode guide and approval gate](../src/episodes/005-everyday-ai/EPISODE.md) · [Artwork intake](../src/episodes/005-everyday-ai/artwork/ARTWORK-PRODUCTION-MANIFEST.md)
- **Proposed direction.** A day in a Tamil household brings AI to cooking, shopping, learning, budgeting, wellness and personal messages. The cold open precedes the official interior intro near the first minute. [Storyboard](../src/episodes/005-everyday-ai/STORYBOARD.md) · [Source and proposed composition clocks](../src/episodes/005-everyday-ai/scene-manifest.json)
- **EP05-01 checkpoint.** Owner review pending for narration seam listening, draft demo content (especially budget inputs), storyboard and choreography. KWK-EP05-02 remains at the creative approval gate. No registered composition or production master yet. Narration-only audio policy applies.

- **KWK-EP05-02 visual kit and pilot.** Owner selected the ordinary-day opening and confirmed D04 expenses of ₹37,000. Episode-owned pilot and six scripted demonstration layouts are registered for visual review. [Pilot gate and validation](../src/episodes/005-everyday-ai/EPISODE.md#kwk-ep05-02--production-pilot-and-owner-visual-review)
- **Pilot revision V2.** Owner authorized cinematic reframing, reduced mascot coverage, more detailed D01 interaction and approved BGM/SFX exclusively inside the narration-free D01 insert. V2 is the current review cut. V1 and the five downstream examples are preserved. [Revision record](../src/episodes/005-everyday-ai/EPISODE.md#kwk-ep05-pilot-revision-v2)
- **Story-driven mascot V2 choreography.** Pilot refinement and S04–S10 cue-only review implemented with protected margins. Prior V1/V2 pilot encodes and registrations are retained. The new review compositions have sampled still evidence and await owner motion/listening approval before further episode production. [Choreography review](../src/episodes/005-everyday-ai/STORYBOARD.md#story-driven-mascot-v2-choreography-review).
- **Visual storytelling rework, 22 December 2026.** Owner approved the S04-S10 picture rework while preserving S01-S03 V2. The full 21,726-frame review renders with source-exact narration, a running budget ledger, card-typeset poem, progressive demonstrations and full-bleed margin scenes. Narration, demonstration content, scene order and the mascot plan are unchanged. Owner motion, Tamil display and seam listening approval remain open. [Rework record](../src/episodes/005-everyday-ai/EPISODE.md#kwk-ep05-03--visual-storytelling-rework)
