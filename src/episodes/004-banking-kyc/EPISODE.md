# EP04 · Basics of Banking — Know Your Customer

**KWK-14C.4 · KWK-EP · Gemini publication master verified · Final owner approval pending · 14 December 2026**

The Tamil/Tanglish episode opens with a friend's bank account story and asks what a bank needs to know about its customer. The six officially valid documents (OVDs) are the central reveal. The two most unfamiliar documents make the strongest discovery beat. A practical look at checking paper credentials then motivates the move to e-KYC and Video KYC. The closing returns to Kamala's audience and the still-unnamed guest from EP03.

## Source intake

| Owner-supplied input | Repository or archive location | Verification |
| --- | --- | --- |
| Banking KYC Audio.mp3 | [Narration](../../../public/episodes/004-banking-kyc/narration.mp3) | 12,638,444 bytes, SHA-256 `1a7bf7227bca43fba7b30504d3c4fbb93390934f4da1f57c5464401007bc9732`. Byte-identical import. Authority for words, order and pacing. |
| Banking KYC Script.pdf | [Rough script](rough-script.pdf) | Four pages, 264,967 bytes, SHA-256 `d1042a374d40a53f398b6d45df0c0e7dcc4d63c04abb32f081549a2976cc9a2a`. Reference only. |
| EP04-Artwork.zip | Owner archive `C:/SK7 Officials/YouTube Channel/4_Banking_KYC/` | 21,990,414 bytes, SHA-256 `b0e64cfbf5f8543093e044b38282904e538f88ddcf6d2004a6e6c7d9767fba24`. All 12 PNG entries imported verbatim. [Inventory and integration audit](artwork/ARTWORK-PRODUCTION-MANIFEST.md) |

The rough script places the other two OVDs ahead of the expiry explanation, gives extra administrative detail about the NPR, and has a different audience close. The recording puts expiry first, adds PAN and the declaration form, and asks viewers to name the guest. Those differences govern the screenplay.

## Narration and transcription

FFprobe n7.1 measured MP3 Layer III, 48 kHz stereo, nominal ~320 kb/s, stream start 0.023021 s and container duration **315.936 s**. FFmpeg n7.1 decoded **15,163,462 samples per channel**, or **315.905458 s** from decoded zero. At −40 dBFS with 20 ms stereo RMS windows, the first sustained rise begins at 00:00.260 and the final sustained decay falls below threshold around 05:14.960. A short isolated rise at 05:15.160 reaches −38.9 dBFS. Preserve both the ~0.26 s opening margin and ~0.95 s tail, including room tone.

- [Tamil/Tanglish listening draft](audio-sync/transcript.ta.json) · 135 ordered segments. English banking terms and obvious spelling errors are lightly normalized for review. Source-relative timings are estimates except the proposed editorial seam and measured duration. Tamil remains colloquial, and uncertain wording remains flagged.
- [Groq raw](audio-sync/transcript.raw.json) · [Verbatim normalization](audio-sync/transcript.normalized.json) · [Request provenance](audio-sync/transcription.provenance.json). The established `npm run transcribe` path used Tamil Whisper Large V3. Full pass returned 88 segments, zero validator errors, and 94.7% nominal time coverage. Its empty segment from **03:43.033–04:21.909** falsely counts toward that coverage. Speech-level audio also occupies the 5.660 s gap immediately before it. Earlier KYC, NREGA/NPR and photo/photocopy segments contain malformed or mixed-script text.
- [Short-pass evidence](audio-sync/excerpts.groq.json). Overlapping excerpts include the KYC definition, the two lesser-known OVDs, Form 60/61, photo, verification, e-KYC, the opening of Video KYC and sign-off. Short passes restored both digital methods. Excerpt IDs in the draft carry the source offset in seconds plus a zero-based segment ID. They include unsuccessful readings for audit. Short source excerpts resolved the omitted subject matter, so whisper.cpp was unnecessary. [Acoustic gap audit](audio-sync/audio-review.json)
- The merged draft spans the full story with no missing known topic. Its intervals cover approximately 95% of decoded duration, including some breaths and pauses inside the ASR segments. Short checks across 00:57–01:09, 03:31–03:45 and 04:45–04:56 restored truncated edges or corroborated adjacent words. Residual gaps with brief signal excursions remain listening targets. Check the gap audit and listen before freezing copy, particularly where the coarse NREGA and e-KYC timestamps cross clauses.

### KWK-14A listening and factual notes

| Source window | Review item | Picture treatment |
| --- | --- | --- |
| 00:43–00:53 | Confirm the two sides of the brand break, particularly the last consonant of “banking” and the Tamil restart. | Keep the full printed series title through the last word. |
| 01:07–01:32 | Confirm colloquial wording around account opening and the KYC/OVD handoff. | Use “Know Your Customer” and “Officially Valid Documents” as the main labels. |
| 02:02–02:45 | The long pass reads “104” and corrupts the NPR explanation. The short pass reads <span lang="ta">நூறு நாள் வேலை திட்டத்தின் கீழ்</span>. Confirm NREGA and NPR name onsets and the wording around document issuance. | Use the official document names. Keep the names and physical forms of the documents readable. |
| 02:45–03:05 | Confirm the sufficiency statement, and at ~02:56.533–03:05.213 the proposed hearing <span lang="ta">PAN Card இல்லாத பட்சத்தில, [பாங்கரு?] Form 60, அல்லது 61, கொடுப்பாங்க, அதை நம்ம fill பண்ணி கொடுக்கலாம்.</span> Full-pass no. 41 reads “farm60,” no. 42 reads “அல்லது 61,” and excerpt 177b independently returns both numbers with less reliable surrounding words. The KWK-14B owner decision below governs the picture. | Use PAN and a generic declaration sheet. Keep the illustration unnumbered and use the recap to identify the six OVDs. |
| 03:08–03:45 | Check whether “live photo” is repeated, and verify the original/check/copy acceptance order. | Show original and copy together, then the comparison. A live-photo capture is an illustrated example. |
| 03:45–04:14 | Verify e-KYC and OTP clause boundaries. The recording compresses the conditions for this onboarding mode. | Show one illustrative bank flow, with the app identity, ID number and OTP all fictional or masked. |
| 04:14–04:37 | Video call, face and documents, clarity and the bank's decision. Confirm where the call sentence ends and the face cue begins. | End on evidence reviewed, without an account activation message. |
| 04:54–05:15 | Verify guest-name wording and the switch to subscribe, then confirm the final sign-off and room-tone tail. | Time the two actions separately. |

The Income Tax Department distinguishes the legacy applicant declaration **Form 60** from the recipient's reporting statement **Form 61**. Its 2026 rules FAQ describes **Form 97** and **Form 98** for the corresponding functions under the current framework. The RBI commercial-bank directions list six OVDs, specify a duly signed NREGA job card and an NPR letter with name and address, and describe conditions for customer due diligence and video identification. The KWK-14B decision retains the original narration and uses an unnumbered declaration illustration. [Income Tax Department forms FAQ](https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/income-tax-forms) · [RBI commercial-bank KYC directions, updated 27 November 2026](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13141)

## Approved intro insertion and delivery clock

Both the original Groq pass and the 00:43–00:53 pass tag “Basics of Banking” at **00:45.420–00:47.260** and start the next segment at the same reported boundary. On the decoded waveform, energy falls below −40 dBFS at about **00:47.280**, with one near-threshold breath around 00:47.790 and the next sustained rise at **00:47.990**. The approved cut is **source 00:47.500** exactly, frame **1,425**, sample **2,280,000** at 48 kHz. This preserves ~220 ms after the phrase's decay and ~490 ms before the next sustained onset on the returning side of the intro. [Acoustic measurement](audio-sync/audio-review.json)

Both official assets independently probe at 1920 × 1080, 30 fps, 150 frames / **5.000 s**, with embedded 48 kHz stereo AAC. Apply the [canonical 0.200 s hold and 0.500 s in-outro dissolve](../../utils/production-branding.ts). Use source-speed/gain narration, including both room-tone margins. Official clips keep their embedded audio. The episode body has no music or added effects.

| Delivery section | Decoded source timestamp | Final episode timestamp | Frame interval at 30 fps, exclusive end |
| --- | --- | --- | --- |
| Cold open | 00:00.000–00:47.500 | 00:00.000–00:47.500 | `[0,1425)` |
| Official intro | — | 00:47.500–00:52.500 | `[1425,1575)` |
| Post-intro narration | 00:47.500–05:15.905458 | 00:52.500–05:20.905458 audio, picture to 05:20.933 | `[1575,9628)` |
| Closing picture hold | — | 05:20.933–05:21.133 | `[9628,9634)` |
| Official outro | — | 05:21.133–05:26.133 | `[9634,9784)` |

The full decoded take occupies `ceil(315.905458… × 30) = 9,478` source picture frames. The production composition runs **5:26.133 / 9,784 frames** includes the six-frame hold. The 15-frame dissolve rides over the first 15 outro frames and ends at **05:21.633**. Storyboard cue clocks use decoded source time, then add 5.000 s for the body following the split. Use the frame table for the last subframe of audio and the closing picture. The owner retained the proposed intro insertion at source 00:47.500. The [frame calculation](episode-timing.ts) derives the body endpoint from the decoded sample count and uses the shared branding assembly.

## Creative review gate

- [Narration-aligned scene registry, subscenes and all eight hero storyboards](STORYBOARD.md)
- [Artwork audit and BankingVisualKit requirements](artwork/ARTWORK-PRODUCTION-MANIFEST.md)
- Run `npm run review:narration -- src/episodes/004-banking-kyc/narration-review.json --port 4174` for source-relative listening and cue approval.
- Local listening excerpts are [the proposed intro joins](../../../renders/004-banking-kyc/intro-joins.wav) and [the PAN and form line](../../../renders/004-banking-kyc/form-wording.wav).
- The KWK-14A review covered the intro seam, the Tamil listening flags, the form-number disposition, the rough flow, the A06 hierarchy and the physical-to-digital handoff.
- **Approval ledger, 14 December 2026.** Owner supplied the final audio and approved A01–A12 for this intake. The intake ended at the creative review gate. The owner decision below records its closure.

- **KWK-14B owner decision, 14 December 2026.** Creative planning is approved. The source narration is final, including the spoken Form 60/61 reference. Use an unnumbered generic declaration illustration and preserve the distinction between the spoken references without adding explanatory scope. Retain all twelve artworks, 44 picture cues, eight hero storyboards and the source 00:47.500 intro insertion. Approvals of the final cut and public artwork use remain separate.

## KWK-14B visual review gate

- Review [the silent Full HD showcase](../../../renders/004-banking-kyc/kwk14b/KWK-EP04-BankingVisualShowcase.mp4) and [representative Full HD stills](../../../renders/004-banking-kyc/kwk14b/stills/). The showcase runs through the visual tests on its own review clock. The approved narration and episode picture clock remain in the storyboard.
- [BankingVisualKit component and asset registry](artwork/ARTWORK-PRODUCTION-MANIFEST.md#bankingvisualkit) · [Local rendering and review evidence](artwork/ARTWORK-PRODUCTION-MANIFEST.md#kwk-14b-review-outputs).
- **Owner approval, 14 December 2026.** The owner accepted the complete 75.5-second showcase and authorized KWK-14C on the existing episode branch. No component redesign or separate showcase correction was requested. Production re-times and re-stages approved capabilities against all 44 picture cues, retains the complete narration including Form 60/61, and uses the approved split and official clips. The final episode awaits owner approval.

## KWK-14A checkpoint verification

Verified on `codex/kwk-ep/004-banking-kyc` from `434b913`. Typecheck and all 139 tests passed. The scaffold reservation assertion includes EP04. Verified 44 contiguous narration-aligned picture cues, 10 matching listening-review scenes, 9,784 contiguous delivery frames under the shared branding calculation, and hashes for the original and imported files. The local reviewer returned HTTP 200 for its page and rough PDF and HTTP 206 for an original-narration range request.

```powershell
git status --short --branch -- src/Root.tsx src/episodes/004-banking-kyc public/episodes/004-banking-kyc docs tests/scaffold.test.ts
git diff --check
git diff -- src/Root.tsx docs/KWK_HANDOFF.md docs/EPISODE_REGISTRY.md docs/VISUAL-ASSET-CATALOG.md tests/scaffold.test.ts
```

## KWK-14C episode review gate

**Baseline review.** The owner accepted the kit and technical implementation, and requested the cinematic enhancements recorded at the KWK-14C.1 gate. KWK-14C stops before production approval, export or publication.

- [Full HD episode review](../../../renders/004-banking-kyc/kwk14c/KWK-EP04-BankingKYC-Review.mp4) · [Scene contact sheet](../../../renders/004-banking-kyc/kwk14c/scene-contact-sheet.jpg) · [Full HD hero and branding stills](../../../renders/004-banking-kyc/kwk14c/hero-stills/)
- [All 44 cues and eight hero sequences](STORYBOARD.md#kwk-14c-cue-reconciliation) · [Episode implementation](BankingEpisode.tsx) · [Canonical timing](episode-timing.ts)
- [Encoded media probe](../../../renders/004-banking-kyc/kwk14c/encoded-probe.json) · [Picture audit and frame index](../../../renders/004-banking-kyc/kwk14c/picture-verification.json) · [Audio comparison](../../../renders/004-banking-kyc/kwk14c/audio-verification.json)
- [Test output](../../../renders/004-banking-kyc/kwk14c/tests.txt) · [Studio inventory](../../../renders/004-banking-kyc/kwk14c/compositions.json) · [Original input hashes](../../../renders/004-banking-kyc/kwk14c/input-hashes.json)

### Verification results

The checked H.264/AAC review is **47,761,135 bytes**. Its SHA-256 is `fb282570979598e504cf12d401f7c1f4a7834fe75dcfd35cf887c4f14790c72d`.

- Typecheck, Git whitespace check and all **141 tests** passed. Studio enumerated **82 compositions**, including `KWK-EP04-BankingKYC` at 9,784 frames and the unchanged 2,265-frame showcase. The production tests check all 44 source cue starts against the storyboard, the source MP3 digest, the exact intro split, and the hold/outro frame grid.
- Decoded MP4 audio matched both source-narration spans at their exact sample offsets with correlations above **0.9999** over each full span. Both official audio clips matched above **0.9992**, with no decoded samples at or above full scale. The hold is silent and AAC sample peak is **−0.36 dBFS**. Normal-speed listening remains part of owner review. [Intro joins](../../../renders/004-banking-kyc/kwk14c/audio-intro-joins.wav) · [Form reference](../../../renders/004-banking-kyc/kwk14c/audio-form-reference.wav) · [Outro join](../../../renders/004-banking-kyc/kwk14c/audio-outro-join.wav)
- Inspected the timeline at one-second intervals and the branding boundaries, every cue in the scene sheet, and the eight hero sequences at 360 px and Full HD. The frame scan reported one near-uniform frame at 1,425, which matches the official intro's first black frame. Inspected the final picture hold and first, middle and last phases of the outro dissolve.
- The first encoded pass exposed a missing recap foreground and a tight portrait-label gap. Corrected the S10a positioning and moved the S06b label clear of the print. The review MP4 incorporates the two corrected picture ranges on keyframe boundaries. The AAC payloads and timestamps are identical to the first encode. [Correction verification](../../../renders/004-banking-kyc/kwk14c/picture-correction-verification.json)
- All twelve source plate hashes match intake. The encoded protected-corner samples retain the original watermark regions and the extra A06 edge credit. A05 is also fitted in full in the call inset. Document close-ups use fictional marks, SAMPLE legends, masked references and neutral silhouettes. The phone screens identify themselves as illustrative examples.

### Owner-review points

- Check the phrasing around the four rapid OVDs and the visual timing of the NREGA and NPR names against Kamala's delivery. The four familiar names share one transcript segment, so their picture cuts within that segment are editorial estimates.
- Confirm the portrait capture, masked e-KYC and Video KYC examples read at phone size. The full-sized teaching labels are primary, with detailed specimen text and phone microcopy intended for Full HD inspection. The official retention of the Form 60/61 audio is paired with an unnumbered generic declaration.
- Check the two Tamil question cards and the naming-to-subscribe-to-farewell progression. The optional opening mascot appearance was omitted. The canonical mascot appears on A12 for the named-guest callback, subscribe beat and farewell.
- The original plates are flattened. Shot changes use intact wide plates, separate foreground inserts, animated focus and object motion. The population landscape, bank app and call screens are illustrative. The A05 officer remains a still within the call.

### Reproduce locally

Run on the existing episode branch with the original narration and branding in their registered paths. The review used a workspace-local temporary directory and Chromium loopback access. [Local troubleshooting](../../../docs/PRODUCTION_PLAYBOOK.md#storage-and-troubleshooting)

```powershell
npm run typecheck
npm test
git diff --check
npm run compositions
npm run render -- KWK-EP04-BankingKYC renders/004-banking-kyc/kwk14c/KWK-EP04-BankingKYC-Review.mp4 --concurrency=6 --jpeg-quality=92 --x264-preset=veryfast
npm exec -- remotion still src/index.ts KWK-EP04-BankingKYC renders/004-banking-kyc/kwk14c/job-card.png --frame=4550
```

Review the branch without staging or publishing:

```powershell
git status --short --branch -- src/Root.tsx src/episodes/004-banking-kyc public/episodes/004-banking-kyc docs tests
git diff --check
git diff -- src/Root.tsx docs/KWK_HANDOFF.md docs/EPISODE_REGISTRY.md docs/VISUAL-ASSET-CATALOG.md tests/scaffold.test.ts
git ls-files --others --exclude-standard -- src/episodes/004-banking-kyc public/episodes/004-banking-kyc tests/ep04-timing.test.ts
```

## KWK-14C.1 human creative approval gate

The owner accepted the BankingVisualKit and asked for stronger human storytelling, a more cinematic opening, and sustained mascot participation. The revised picture follows the friend from filter coffee to the bank, uses the customer and officer to motivate the KYC explanation, and returns to the customer at home for both digital methods. The coffee table returns before the recap. [Revised storyboard](STORYBOARD.md#kwk-14c1-cinematic-creative-pass) · [Artwork provenance and mark audit](artwork/ARTWORK-PRODUCTION-MANIFEST.md#kwk-14c1-artwork-presentation-and-provenance)

The review clock is 9,784 frames at 1920 × 1080 and 30 fps (5:26.133). The 52.500-second opening review ends on the final intro frame. The complete narration, audible Form 60/61 line, generic declaration, prescribed 47.500-second intro, hold, and official outro follow the existing timing. The approved kit and privacy safeguards carry forward. [Canonical source and branding clock](episode-timing.ts)

### Mascot utilisation

The timings below use source seconds. Add five seconds to find post-intro appearances in the branded review. The staged windows total approximately **116.7 seconds**, or **35.8% of branded runtime**, including short transitions and excluding the closing freeze and dissolve. KWK-14C staged approximately **21.6 seconds** before its freeze, or **6.6%**. The listening and observation beats use small eye and head movements. Presentation and recap use one motivated gesture apiece. [Episode performance timing](BankingStory.tsx) · [Naming, subscribe and farewell](BankingEpisode.tsx)

| Source seconds | Beat and expression | Gesture, accessory and staging |
| --- | --- | --- |
| 0.55–8.43, 11.80–14.80 | Coffee greeting, listening, curious response | Lean-in, then a pondering beat when the edit returns from the customer's reverse angle. Same table, changed eyeline. |
| 38.76–47.50 | Warm satisfaction as the subject is revealed | Gentle entry with the title picture, small pointing gesture and planted feet on the branch paving. |
| 56.65–61.10, 63.55–67.32 | Curiosity and thinking at the KYC question and definition | Think and nod on the floor by the counter, looking across to the teaching lane. |
| 87.30–92.63, 94.92–100.23 | OVD presentation and curiosity as six slots light | Point from opposite sides of the gallery, leaving the slots and words clear. |
| 113.05–118.86 | Investigate passport and licence validity | Lean toward the desk with the approved handheld magnifier. Short eased entrance and exit. |
| 122.48–134.00 | Surprise on the Job Card, then discovery on the NPR Letter | Small recoil then nod; bulb on NPR only. Both large specimens remain the visual focus. |
| 150.28–156.28 | Warm attention on the population-register explanation | Lean-in from the right, short eased entrance and exit. |
| 201.00–204.35, 214.00–219.79 | Warm observation of the paper handoff, then thoughtful comparison | Brief nod at the exchange and a pondering gesture at the desk edge, clear of both specimen labels. |
| 227.12–230.95, 242.65–248.98 | Attention at the customer's side table, then discovery as e-KYC resolves | Small lean-in at home and a nod beside the existing teaching interface. |
| 255.00–261.00 | Interest in the example Video KYC call | Floor placement, inward gaze, small lean-in and eased entrance/exit. |
| 281.30–289.39 | Happiness at the recap | Brief celebration to the left of the recap card. |
| 294.37–315.93 | Audience connection and farewell | Planted naming/thinking pose, existing bulb and nod, a quiet subscribe hold, then one wave. |

### Review media and comparison

- [Full branded review](../../../renders/004-banking-kyc/kwk14c1/KWK-EP04-BankingKYC-Creative-Review.mp4) and [first 52.500 seconds](../../../renders/004-banking-kyc/kwk14c1/KWK-EP04-BankingKYC-Opening-52.5s.mp4).
- [Encoded Full HD stills](../../../renders/004-banking-kyc/kwk14c1/encoded-stills/) · [Mobile-width contact sheet](../../../renders/004-banking-kyc/kwk14c1/review-contact-sheet.jpg) · [Matched-frame comparison with KWK-14C](../../../renders/004-banking-kyc/kwk14c1/before-and-after.jpg).
- KWK-14C opens with an empty room, notebook and generic bank plate. KWK-14C.1 uses the two-shot and reverse, doors and customer entrance, waiting shot, tighter consultation and sample paper. It stages the title as the end of the story and uses the coffee setup as a callback.
- The original cut holds the mascot until the closing guest segment. The revision distributes short performances across the story, gallery, desk and digital scenes. The solo credentials and long label reads still have room to breathe. The new digital shots establish the customer before the illustrative screens appear.
- Visual limitations for approval. The human plates remain flattened stills, with small wardrobe, furniture and lighting differences between generations. Some details of the document faces and demo screens remain easiest to read at Full HD. The Gemini sparkles remain visible, including on the new artwork, and A06 retains its separate edge credit. Provider-authorized clean originals and exact generation settings were unavailable. A20's illustrative officer differs from the A05 portrait used as a still inside the demo. The prior KWK-14C timing estimates for the four fast familiar OVD names still apply.

Run the full current picture directly in Remotion on the existing episode branch:

```powershell
npm run typecheck
npm test
git diff --check
npm run compositions
npm run render -- KWK-EP04-BankingKYC renders/004-banking-kyc/kwk14c1/KWK-EP04-BankingKYC-Fresh-Review.mp4 --concurrency=8 --jpeg-quality=92 --x264-preset=veryfast
```

The approval gate is for the owner to review the revised picture and performances on the exact branded review. Publication and final production closure remain pending.

### Verification of the creative review

- Typecheck and all 141 regression tests passed. Git whitespace checks passed, including a direct check of the new episode source and records. Studio listed all 82 compositions. The episode is 9,784 frames and its showcase is 2,265 frames. [Tests](../../../renders/004-banking-kyc/kwk14c1/tests.txt) · [Studio inventory](../../../renders/004-banking-kyc/kwk14c1/compositions.json)
- FFprobe decoded 9,784 full-cut and 1,575 opening frames at 1920 × 1080, 30 fps, with H.264 picture and stereo 48 kHz AAC. The full cut's decoded presentation audio matches KWK-14C sample for sample. At the approved join offsets, each source narration span correlates above 0.9999 and the official clips above 0.9992. The opening audio correlates above 0.9999 with the same span of the full review. [Full probe](../../../renders/004-banking-kyc/kwk14c1/encoded-probe.json) · [Opening probe](../../../renders/004-banking-kyc/kwk14c1/opening-probe.json) · [Audio comparison](../../../renders/004-banking-kyc/kwk14c1/audio-verification.json)
- The first Full HD pass exposed a floating mascot in the reverse shot and an overlap at the first recap label. The final picture uses the same coffee-table placement on the return shot, moves the recap performance clear, adjusts the expiry and home placements, and adds a closer consultation. Five corrected GOP ranges were assembled with the original AAC packets and timestamps intact. Inspected the encoded comparison and contact sheet for Tamil shaping, subject hierarchy, SAMPLE markings, mobile label readability and the official intro/outro handoffs. All twenty registered artwork hashes matched their inputs. [Hashes and still index](../../../renders/004-banking-kyc/kwk14c1/review-verification.json) · [Picture assembly](../../../renders/004-banking-kyc/kwk14c1/picture-correction-verification.json)

## KWK-14C.2 human creative approval gate

This pass refines only the mascot. The human-led opening, approved BankingVisualKit and original narration remain on the same picture and audio clocks. The official intro still starts at source 00:47.500. The cut retains masked example data, the generic declaration, no background music, and the existing official outro. All twenty supplied artworks remain byte-preserved. Watermark resolution is deferred by the owner. [Artwork disposition](artwork/ARTWORK-PRODUCTION-MANIFEST.md#kwk-14c2-artwork-disposition) · [Storyboard](STORYBOARD.md#kwk-14c2-mascot-direction)

- [Full branded review](../../../renders/004-banking-kyc/kwk14c2/KWK-EP04-BankingKYC-KWK-14C.2-Review.mp4) · [Mascot performance reel from the finished encode](../../../renders/004-banking-kyc/kwk14c2/KWK-EP04-Mascot-Performance-Reel.mp4)
- [Encoded stills](../../../renders/004-banking-kyc/kwk14c2/encoded-stills/) · [Contact sheet](../../../renders/004-banking-kyc/kwk14c2/encoded-contact.jpg)
- FFprobe decoded 9,784 frames at 1920 × 1080 and 30 fps with stereo 48 kHz AAC. The decoded presentation audio matched KWK-14C.1 sample for sample. All twenty original PNGs matched their registered hashes, byte counts and dimensions. [Full encode probe](../../../renders/004-banking-kyc/kwk14c2/encoded-probe.json) · [Audio and artwork verification](../../../renders/004-banking-kyc/kwk14c2/review-verification.json)
- Typecheck, all 141 regression tests and the whitespace check passed. Studio listed 82 compositions, including both registered EP04 IDs. [Typecheck](../../../renders/004-banking-kyc/kwk14c2/typecheck.txt) · [Tests](../../../renders/004-banking-kyc/kwk14c2/tests.txt)
- The encoded review exposed a brief hand overlap with “Photocopy.” A lean replaced the point. The affected GOP was rendered again and assembled into the full review with identical AAC packets and timing. The reel was then extracted from the corrected review. [Picture correction verification](../../../renders/004-banking-kyc/kwk14c2/picture-correction-verification.json) · [Reel source ranges](../../../renders/004-banking-kyc/kwk14c2/reel-excerpts.json)

### Mascot performance coverage

Times show approximate authored windows in the **branded review**, rounded to hundredths where applicable. The source-clock values and frame rounding are defined in [BankingMascot](BankingMascot.tsx) and [episode timing](episode-timing.ts).

| Branded time | Beat and expressions | Gestures and accessories |
| --- | --- | --- |
| 00:00.00–00:08.43 | Greeting to curiosity, then attentive listening as the eyeline passes between the women | Lean-in and a listening nod |
| 00:11.80–00:14.80 | Curiosity, thinking and realization on the return from the banking question | Ponder, clear of the close-up and its Tamil question |
| 00:38.76–00:47.50 | Greeting, happiness and a satisfied settle as the title is revealed | Vanakkam, then present the title with a point |
| 01:07.60–01:12.32 | Curiosity and happiness as the KYC definition appears | Point to the acronym and its expansion |
| 01:31.35–01:45.24 | Curiosity to happiness, then discovery as the six-document gallery fills | Point toward the collection, lean toward the lights and nod on the count |
| 01:57.68–02:03.86 | Curiosity to investigation, with a shift from passport to licence, then satisfaction | Lean and inspect with the held magnifier, then point toward the other date |
| 02:07.48–02:15.00 | Thoughtful anticipation to open-mouthed surprise at the NREGA Job Card, then discovery | Lean, recoil and exclamation mark |
| 02:15.00–02:19.00 and 02:38.09–02:42.84 | Curiosity to discovery at the NPR Letter reveal and as the register is explained | Nod at the letter reveal, then look up to the illuminated bulb and point toward the unfolded letter during the explanation |
| 03:37.86–03:44.80 | Curious glance at the photocopy, asymmetric confusion, then realization | Ponder, lean toward the original and nod as the matching fields are highlighted |
| 03:44.80–03:49.64 | Investigation during the check, then satisfaction | Lean with the held magnifier and nod toward Compared |
| 04:07.56–04:14.00 | Investigation and anticipation to wide-eyed discovery and happiness when identity is verified | Lean, nod and one burst of sparkles beside the interface |
| 04:19.20–04:29.60 | Curiosity, attentive greeting and focused gaze across the officer and evidence panes | Listening nod and lean-in |
| 04:59.37–05:20.93 | Greeting, thinking at the naming prompt, realization and happiness at the sign-off | Think, nod, point toward Subscribe, wave with confetti, then settle |

The table covers ten registered acting poses, eight distinct gestures and five accessory types. The mascot stays with each teaching action through its reaction and uses the existing cuts or brief fades to leave. The opening and Video KYC use a planted stance with head and arm motion to preserve the actors' and interface clearances.

### Reproduce locally

```powershell
npm run typecheck
npm test
git diff --check
npm run render -- KWK-EP04-BankingKYC renders/004-banking-kyc/kwk14c2/EP04-Gemini-Reproduction.mp4 --concurrency=8 --jpeg-quality=92 --x264-preset=veryfast
```

To review the worktree on the episode branch:

```powershell
git status --short --branch -- src/episodes/004-banking-kyc public/episodes/004-banking-kyc docs
git diff -- docs/KWK_HANDOFF.md docs/EPISODE_REGISTRY.md docs/VISUAL-ASSET-CATALOG.md
```

## KWK-14C.3 superseded Cloudflare experiment

The owner initially accepted A01–A17 and A19–A20 and supplied a manual A18 generated from A17. The experiment successfully integrated and encoded all twenty Cloudflare plates, including custom image framing for A06 and A13. The experiment encode carried the KWK-14C.2 audio unchanged. Later quality review found anatomical defects, and the owner superseded this cut in KWK-14C.4. [Artwork approvals, request metrics and references](artwork/ARTWORK-PRODUCTION-MANIFEST.md#kwk-14c3-cloudflare-artwork-replacement)

- [Archived experiment encode](../../../renders/004-banking-kyc/kwk14c3/final/KWK-EP04-BankingKYC-KWK-14C.3-Master.mp4) · 74,077,884 bytes · SHA-256 `1da5de116bdfbba733e469c9995baa6a5786a2199ba9785782ef78ee74c6268e`.
- [Historical delivery QA](../../../renders/004-banking-kyc/kwk14c3/final/delivery-verification.json) · [Selected plates and exact hashes](../../../renders/004-banking-kyc/kwk14c3/final/selected-plates-manifest.json) · [Encoded contact sheet](../../../renders/004-banking-kyc/kwk14c3/final/encoded-contact.jpg).

## KWK-14C.4 production closure

**Owner decision · 14 December 2026.** Use the existing branded KWK-14C.2 Gemini cut for EP04 publication. All twenty original PNGs are active again. The restored A06 and A13 framing comes from the retained KWK-14C.2 source map. All seven episode runtime sources in that bundle match the restored source after normalizing line endings and trailing blank space. The narration, branding videos and all twenty PNGs match the retained render inputs byte for byte. The PNGs also match the registered SHA-256, dimensions and file sizes. The KWK-14C.2 mascot, caption layers, timing, BankingVisualKit and audio are retained.

### Selected master and verification

- [Publication master](../../../exports/004-banking-kyc/KWK-EP04-BankingKYC-KWK-14C.2-Master.mp4) · 70,031,796 bytes · SHA-256 `386b49ed46329bc2c5095a190b9d33818ef15995a8312f462da4941932fccbab`. The export is a byte-for-byte copy of the existing [KWK-14C.2 branded review](../../../renders/004-banking-kyc/kwk14c2/KWK-EP04-BankingKYC-KWK-14C.2-Review.mp4). No rerender or re-encode was performed.
- FFprobe decoded the complete H.264 picture and AAC audio with no errors. The picture is 1920 × 1080 at 30 fps, 9,784 frames and 326.133 seconds (05:26.133). Audio is stereo AAC at 48 kHz. Presentation PCM matches the recorded KWK-14C.2 digest. Both full narration spans correlate above 0.9999 with the original recording at their approved offsets.
- The official intro covers frames 1,425–1,574. Narration resumes at frame 1,575, and the outro dissolve starts at frame 9,634. Each branding audio clip correlates above 0.9992 with its source. Seven sampled picture frames align with the two official source clips, with luma PSNR from 35.87 to 45.24 dB. [Approved delivery clock](#approved-intro-insertion-and-delivery-clock) · [Encoded KWK-14C.2 picture evidence](#kwk-14c2-human-creative-approval-gate)
- `npm run typecheck` and all 141 existing tests passed, including EP04's 44-cue and branding-clock checks. `git diff --check` passed. Remotion listed both EP04 compositions at 1920 × 1080 and 30 fps, with 9,784 episode frames and 2,265 showcase frames.

### Cleanup and retained evidence

The twenty Cloudflare JPEGs and superseded encode moved out of production into the local experiment archive. Both experiment ledgers, selected full-resolution plates, reference inputs, candidate history, approved contact sheet and encoded QA remain available. Removed four experiment scripts and twelve scratch items, including disposable bundles, browser and compiler caches, a picture-only intermediate and obsolete correction outputs (911,814,436 bytes total). The final KWK-14C.2 bundle, review anchors and both byte-identical master files are retained. [Cloudflare archive and reference-image findings](artwork/ARTWORK-PRODUCTION-MANIFEST.md#kwk-14c3-cloudflare-artwork-replacement)

### Known limitations and approval

The retained encode stills show the Tamil opening question and title, original Gemini sparkles, and the separate A06 edge credit. The plates are flattened, the video-call officer is a still, and fine specimen and device text reads best at Full HD. No creative remediation was undertaken. The owner has selected the production cut. Final approval, public-use confirmation for the supplied artwork and publication metadata remain open. [Artwork provenance and limitations](artwork/ARTWORK-PRODUCTION-MANIFEST.md#kwk-14c1-artwork-presentation-and-provenance) · [Post-EP04 roadmap](../../../docs/KWK_HANDOFF.md#post-ep04-roadmap)
