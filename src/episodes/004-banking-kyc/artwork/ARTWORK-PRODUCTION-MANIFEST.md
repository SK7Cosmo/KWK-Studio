# EP04 artwork and BankingVisualKit

**KWK-14B visual kit approved · KWK-14C.2 Gemini artwork active in production**

The [artwork registry](artwork-registry.json) records paths, byte lengths, dimensions and SHA-256 for the twelve owner-approved original PNGs and eight additional owner-supplied story plates. The ZIP remains in the [owner archive](../EPISODE.md#source-intake). The originals pair consistent architecture and natural light across the bank sequence, while stylized gallery, overhead desk, rural and digital settings serve distinct teaching beats. Use cuts and shared geometry to link settings with different rendering styles.

## Plate assessment

| ID | Exact dimensions and ratio | Narration fit and shot assessment | Mark |
| --- | --- | --- | --- |
| A01 · Tamil home | 1376 × 768, 43:24 | S01 anecdote and decision to explore familiar topics. Teal sofa, left shelving, strong daylight from the right and an open central table. Match the tabletop grain and window-side light on the separate notebook insert. Keep the foreground foliage for depth. | Sparkle over lower-right foliage. |
| A02 · Bank exterior | 1408 × 768, 11:6 | S01 outcome and title; S02 return. Glass entrance and step axis make an orienting wide. Blank sign can stay neutral. Put series title in separate live type over an upper-left zone. | Sparkle over paving. |
| A03 · Bank interior | 1408 × 768, 11:6 | S02 wide. Teal counters left, reception and bright seating right. Follow depth along the floor lines before matching A04's service desk angle. Preserve the baked customers as environmental silhouettes. | Low-contrast sparkle over chair/pot area. |
| A04 · Service desk | 1376 × 768, 43:24 | S02/S03 onboarding question and definition, then S07 physical verification setup. Desktop is left of frame, with the chair and lamps continuing the A03 axis. The desk window can motivate a title matte. | Sparkle low right near chairs. |
| A05 · Bank officer | 1376 × 768, 43:24 | S03 person and evidence, S06 photo context, optional S09 call inset. Centred portrait and shallow lobby depth anchor human presence. Treat this as a still portrait, including when inset, or use a separate schematic avatar for call action. | Sparkle low right in soft focus. |
| A06 · Document discovery stage | 1376 × 768, 43:24 | S03–S05 OVD framework. Blue arches, reflective floor and six fixed pale panels. Pair the built-in positions with a separate front plane for reading-sized documents. | Gemini sparkle plus a separate tiny credit at the extreme bottom-right edge. Protect both. |
| A07 · Rural employment | 1376 × 768, 43:24 | S05 Job Card explanation. Green/amber outdoor landscape with workers grouped centre-right. Keep the group visible while a left foreground card handles the education. Treat the illustrated labour scene as context. | Low-contrast sparkle over the lower-right foliage. Keep the full plate. |
| A08 · Population landscape | 1408 × 768, 11:6 | S05 NPR Letter. Elevated perspective joins homes, fields and the city. One broad civic/context cue supports the letter without implying a specific administrative map. | Sparkle on blurred lower-right greens. |
| A09 · Verification desk | 1376 × 768, 43:24 | S04 expiry, S06 PAN/photo, S07 original and photocopy. Clean mats with upper/side props and soft diagonal shadow naturally carry independent document layers. Match the desk plane and shadow direction in all macro inserts. | Sparkle over lower-right keyboard. |
| A10 · Digital banking environment | 1408 × 768, 11:6 | S08 paper-to-digital cut and e-KYC. Deep blue glass tunnel and embedded UI motifs place the large separate demo at centre without requiring extra interface detail. | Sparkle on blue floor/side lines. |
| A11 · Banking from home | 1376 × 768, 43:24 | S09 Video KYC. Daylit desk and chair at right, calm shelving on the left. Use a clear device silhouette and clean derived close-up so the screen stays large enough. | Sparkle under the right side of the table/window. |
| A12 · Success stage | 1408 × 768, 11:6 | S10 recap and audience close. Violet arches, gold trim and applied confetti, deep visible plinth and floor. Build subject hierarchy in the arch with a left foreground mascot only during the callback and farewell. | Sparkle near lower-right floor decorations. |

The review sheet for local inspection is [under renders](../../../../renders/004-banking-kyc/artwork-contact-sheet.png). The full source files in the registry are canonical.

## Watermark and branding

- Fit each plate with **contain**, centered on a coordinated solid matte. Neither source aspect is exactly 16:9. A 1920-wide frame yields approximately 8–9 px of matte top/bottom for 1376-wide originals and 16–17 px for 1408-wide originals. Keep full plate pixels inside the frame during any motion. The wide may hold still while foreground props, focus and lighting supply depth. For a full-frame macro cut to an independent specimen composition or keep the wide visible inside a smaller full-bounds region.
- For **every plate**, reserve the lower-right source region **x ≥ 80%, y ≥ 75%** for image content only. Apply this after any contain/translation transform and include margins in any inset. Keep text, mascot, props, grading masks, simulated glow, interface overlays, letterboxing and chapter labels outside it. Avoid a lower-right KWK corner mark on these shots. Honour existing mark contrast and identity throughout. Prefer hard cuts or whole-plate dissolves with no overlays in either stamp region. At review, inspect both sides and the midpoint of each dissolve.
- A06's **extra edge credit** reaches nearly the right and bottom source edges. Its frame remains visible at any scale used. Use the full A05 plate when it appears in Video KYC, including the mark at its natural inset scale. If this shrinks the officer too far, switch to a generic operator silhouette. A07 uses the same protection area for its low-contrast mark.
- A06 panel group spans approximately **x 34–66%, y 37–62%** at source. It contains two rows of three narrow screens. Their available on-screen width is about 190 px per slot at 1080p, or about 36 px at a 360-wide phone preview. Use those panels for counts, silhouette and only brief unlabelled emphasis. A separate near-plane specimen insert carries readable details and can safely overlap the centre of the architecture. Keep the two reveal slots fixed, with Job Card lower-centre and NPR Letter lower-right **within the panel grid**.
- Use official branding assets at the approved break and close. On A12 any optional KWK corner mark lives upper-left inside the stage's safe area with no overlap on the teaching label or mascot. Inspect source-level width, actual framing and mobile legibility together before locking animated scenes.

## BankingVisualKit

The episode-owned kit uses reusable SVG specimen faces, CSS depth and frame-sampled poses. The [machine-readable registry](artwork-registry.json) indexes the original plates and programmatic components. [Storyboard and source clock](../STORYBOARD.md)

| Component or scene | Supported use |
| --- | --- |
| [SpecimenCard and FlippingCard](../BankingVisualKit.tsx) | `kind="aadhaar"`, `"licence"`, `"voter"` or `"pan"`. Card faces support a highlight amount, reflection position and illustrative reverse. The inspection and flipping scene controls are independent of the artwork. |
| [SpecimenBook](../BankingVisualKit.tsx) | `kind="passport"` or `"job"` with `opening` from 0 to 1. Both have a cloth/foil cover, stacked paper edge and hinged two-sided cover. Passport inside page supports an expiry highlight. |
| [SpecimenLetter](../BankingVisualKit.tsx) | NPR with top and lower paper sections and `opening` from 0 to 1. `declaration` selects an unnumbered single-sheet supporting illustration. |
| [PhotoPrint, Photocopy, DocumentFolder and VerificationIndicator](../BankingVisualKit.tsx) | Portrait print with a silhouette, monochrome transfer treatment for Aadhaar, layered folder and labelled states `ok`, `attention` or `working`. |
| [BankingPhone](../BankingPhone.tsx) | `mode="auth"`, `"capture"` or `"video"`. Pass scene-local seconds and the resolved full A05 asset URL. Uses masked sample inputs, fictional status transitions, A05 as a silent still, and an abstract applicant. Optional `videoStage="call"` holds the arrival state before guidance. `"evidence"` enables the applicant/document/review sequence driven by the supplied time. |
| [BankingVisualShowcase](../BankingVisualShowcase.tsx) | A06 4+2 mystery and large specimen reveals, A07/A08 contextual inserts, A09 desk, A05 photo capture, A10 authentication, A11 video call and A12 recap. Reuses the canonical mascot, contact shadow and cinematic magnifier. The shot list in source owns the review clock. The episode reuses the plate, specimen plane, focus, and panel-light primitives. |
| [BankingEpisode](../BankingEpisode.tsx) | Branded 1920 × 1080 at 30 fps, with episode-owned staging, narration-clock phone beats, and canonical mascot close. The [cue reconciliation](../STORYBOARD.md#kwk-14c-cue-reconciliation) maps every shot to the approved plan. |

The illustrations use visible `SAMPLE` marks, masked reference text, abstract rules, generic labels and drawn portrait silhouettes. The two expiry dates and comparison date are fictional teaching examples. The declaration carries no form number. The device chrome and interfaces are original, static teaching simulations.

## KWK-14B review outputs

Studio ID `KWK-EP04-BankingVisualShowcase`. Silent review cut, 1920 × 1080 at 30 fps. Render the full review or any representative still locally.

```powershell
npm run compositions
npm run render -- KWK-EP04-BankingVisualShowcase renders/004-banking-kyc/kwk14b/KWK-EP04-BankingVisualShowcase.mp4 --muted --concurrency=4
npm exec -- remotion still src/index.ts KWK-EP04-BankingVisualShowcase renders/004-banking-kyc/kwk14b/stills/job-open.png --frame=750
```

[Showcase MP4](../../../../renders/004-banking-kyc/kwk14b/KWK-EP04-BankingVisualShowcase.mp4) · [27 Full HD stills](../../../../renders/004-banking-kyc/kwk14b/stills/) · [360-pixel readability](../../../../renders/004-banking-kyc/kwk14b/mobile-review-1.jpg) · [Book and paper motion](../../../../renders/004-banking-kyc/kwk14b/mobile-review-2.jpg) · [Card turn, capture and mascot](../../../../renders/004-banking-kyc/kwk14b/mobile-review-3.jpg)

### Verification

- FFprobe decoded all 2,265 frames of the 75.500 s H.264 MP4 at 30 fps. The file has no audio stream, is 13,822,316 bytes and has SHA-256 `b73dbf424bb4517a829eb690795f79254d93ae242dde5977cf55302d09b4cb8b`. [FFprobe](../../../../renders/004-banking-kyc/kwk14b/media-probe.json)
- Typecheck, Git whitespace check, and all 139 tests passed. Studio enumeration found 80 existing entries and the EP04 showcase. EP01, EP02, EP03 and the neutral mascot preview retained their registered durations. Runtime changes are limited to the additive Studio registration and episode-local components. [Tests](../../../../renders/004-banking-kyc/kwk14b/tests.txt) · [Studio inventory](../../../../renders/004-banking-kyc/kwk14b/compositions.txt)
- Sought away and back to frame 750 (Job Card), 937 (NPR) and 1685 (OTP). Each pair matched byte for byte. Checked the original narration and all twelve source artwork SHA-256 values against the intake records.
- Inspected rendered fronts, reverse, open covers, fold, photocopy and expiry lens for visible SAMPLE marks where specimen faces are exposed. Checked Tamil shaping on the A12 caption, layout and layer order in Full HD and the main labels at 360 px. Compared the encoded lower-right protection region with the original plate for each of the eight distinct environments used in the cut. The inset officer plate retains its full source extent and mark. The supplied watermark regions stay visible throughout the sampled motion.

### Known limitations

Book covers use a single hinge and a fixed paper block. The NPR prop has one moving fold. Fine document labels and phone microcopy are best inspected in the Full HD stills. Device interactions are fictional and time-driven. The owner approved the showcase visual treatment and authorized episode assembly.

## Artwork gaps and review

The narration introduces no uncovered environment. A new plate would only be reconsidered after a concrete blocking failure. The needed document, end-card, portrait and device close-ups are programmatic specimens; A06's built-in panels and A09's desk props support those inserts. A11 can host the digital call using schematic figures. Use the established performance and still-portrait capability. The [episode review gate](../EPISODE.md#kwk-14c-episode-review-gate) covers the integrated treatment and performance in the supplied environments. Owner-supplied artwork approval is recorded at intake, with date, attribution/public-use details beyond the embedded marks pending owner confirmation.

## KWK-14C.1 artwork presentation and provenance

The owner supplied A13–A20 from `EP04-Artwork-2` for the approved coffee-to-bank story. Each supplied PNG decoded at 1376 × 768. The eight in-project originals are byte-identical to intake. The machine-readable registry gives dimensions, SHA-256 and exact paths for all twenty plates.

| Plate | Scene and continuity | Visible Gemini mark |
| --- | --- | --- |
| A13 | Two ladies with filter coffee in a daylit Tamil home. The teal sari and yellow folder link the story to the visit. Returns as the closing callback. | Right side of the coffee table. |
| A14 | Reverse angle on the customer, with the other lady's shoulder in the foreground. | On the near shoulder. |
| A15 | Daylight entrance with the customer, bag and folder. The steps and glass doors follow the A02 establishing shot. | Over paving. |
| A16 | Teal counters and chairs repeat the bank palette. The customer waits with her folder. | Near the chair and planter. |
| A17 | Shared eyeline across the counter, with the original officer introduced in a real interaction. | On the officer's jacket. |
| A18 | Paper insert with hands and the yellow folder. The exposed form reads SAMPLE. | Across the right-hand paper edge. |
| A19 | Teal sari, home daylight and a smartphone before the simulated e-KYC interface. | On the side table. |
| A20 | Over-shoulder call; the handset on screen motivates the transition into the illustrative call. | Over the curtain. |

All twenty source plates were checked as full images and with enlarged lower-right samples. A07 has a low-contrast sparkle over foliage, now identified on closer inspection. A06 carries a separate small edge credit. The revised cut uses intact original files and slight aspect-preserving reframing on story plates. Both marks on A06 keep their full source bounds. Review files preserve the existing marks. No authorized clean exports accompanied the source files, and the Google guidance documents a provider setting for newly generated images. A01–A20 are recorded as retained, with no local mark-removal derivatives. Keep the owner-supplied, AI-generated provenance record with the picture. Model version and generation settings were not supplied. [Corner audit](../../../../renders/004-banking-kyc/kwk14c1/watermark-audit.jpg) · [Gemini Apps watermark guidance](https://support.google.com/gemini/answer/17405358?hl=en) · [Google Terms of Service](https://policies.google.com/terms?hl=en)

The existing artwork framing guidance above describes the KWK-14B/14C baseline. The KWK-14C.1 story shots use the `StoryPlate` framing in the episode to cut between different shot sizes. Existing specimen, kit, and showcase plate framing stays on the approved baseline.

## KWK-14C.2 artwork disposition

The owner deferred watermark resolution and retained the approved plates and provenance in the current review. A01–A12 from EP04-Artwork and A13–A20 from EP04-Artwork-2 remain the production inputs at the paths and hashes in the [artwork registry](artwork-registry.json). The processing disposition for each of the twenty plates is **original retained**. Artwork derivatives and before-and-after artwork comparisons are deferred with this decision. [Individual hash verification](../../../../renders/004-banking-kyc/kwk14c2/review-verification.json) · [Existing source-mark audit](../../../../renders/004-banking-kyc/kwk14c1/watermark-audit.jpg)

## KWK-14C.3 Cloudflare artwork replacement

**Superseded experiment.** KWK-14C.4 returned EP04 to the verified Gemini master after the owner flagged anatomical quality defects. The historical approvals, results and methods below describe the experiment. [Production closure](../EPISODE.md#kwk-14c4-production-closure)

**Preflight · 14 December 2026.** Recomputed and matched all twenty original SHA-256 hashes against the registry. The retained [KWK-14C.2 branded review master](../../../../renders/004-banking-kyc/kwk14c2/KWK-EP04-BankingKYC-KWK-14C.2-Review.mp4) matched its recorded SHA-256 `386b49ed46329bc2c5095a190b9d33818ef15995a8312f462da4941932fccbab`. The experiment staged candidate media under `renders/004-banking-kyc/kwk14c3/`.

### Provider and quota

- Black Forest Labs lists FLUX.2 [klein] 4B under Apache 2.0 for commercial use. Cloudflare’s Workers AI terms treat input and output as customer content and incorporate applicable provider restrictions. Keep generation provenance and any provider-applied markings intact. [Black Forest Labs licensing](https://help.bfl.ai/articles/9272590838-self-serve-dev-license-overview-pricing) · [Cloudflare service terms](https://www.cloudflare.com/service-specific-terms-developer-platform/#cloudflare-workers-ai-ai-gateway) · [Model-linked provider terms](https://bfl.ai/legal/terms-of-service)
- Use `@cf/black-forest-labs/flux-2-klein-4b` on the Workers AI REST endpoint with sequential multipart requests, width `1536`, height `864`, and credentials from the environment. Send the newly generated reference images as binary multipart parts named `input_image_0` through `input_image_3`, in the same order as the prompt. Cloudflare documents reference inputs smaller than 512 × 512. Keep full-resolution references and use smaller derivatives of those new references for the requests. [Multipart and reference fields](https://developers.cloudflare.com/changelog/post/2026-01-15-flux-2-klein-4b-workers-ai/)
- Cloudflare lists 10,000 free neurons per day, resetting at 05:30 IST, with 26.05 neurons per output tile and 5.37 per input tile. The conservative estimate for the three reference outputs and twenty first-pass plates was about 4,100 neurons. Before the first request the account reported 1,055.025 neurons used and 8,944.975 free neurons available. [Workers AI pricing and daily quota](https://developers.cloudflare.com/workers-ai/platform/pricing/)

### Reference and shot plan

Generate the customer, host and officer references first, each as a single fictional Tamil adult with a three-quarter portrait, clear view of hair, face and attire, and softly lit neutral background. Match the casting and wardrobe visible in the original plates. The customer wears a teal sari with a muted gold border, simple gold jewellery and jasmine in her tied-back hair. The host wears a plum sari with a warm gold border, a small bindi and pinned-back hair. The officer wears a navy blazer with a dark teal blouse and has a short side-parted bob. Reuse these references for faces and clothing, then reuse accepted Cloudflare environment plates where listed below to keep layouts consistent across cuts.

Draft shot directions below come from the approved storyboard, artwork assessments, existing plates and encoded review stills. The original Gemini prompt text was not present in the episode files or owner artwork archives checked during preflight. The draft references identify intended inputs. Actual request prompts, reference filenames and attempt outcomes belong in the generation record.

Use cinematic 3D animation with approximately equal realism and stylisation, realistic skin and materials, rich shot-specific colour and plausible Tamil settings. Preserve negative space for the episode's live graphics and mascot. Request an unlettered image with no logos, visible provider watermark, captions or mascot. Depict credentials and application details through the live BankingVisualKit. A18 may show a generic sample paper with abstract form rules.

| Plate | References to send | Shot direction |
| --- | --- | --- |
| A01 | Start the Tamil-home setting | Wide daylight living room with a teal sofa, warm wood shelving at left, a large window at right, and an open low coffee table with visible grain. Foreground foliage frames the floor and sofa. |
| A02 | Start the branch setting | Daylight three-quarter street view of a modern Tamil Nadu branch. Use a navy fascia, blank sign, glass doors, pale steps and planted entrance. Keep the left half suitable for the series title and preserve the right step axis for the mascot. |
| A03 | A02 | Wide lobby with teal counters and softly distant customers on the left, pale polished floor and bright waiting seats by the windows on the right. Keep the floor lines and central aisle readable. |
| A04 | A03 | Same lobby looking across a teal service desk at left, with visitor chair and windows on the right. Keep a quiet upper-left region for the definition and visible floor at the far right. |
| A05 | Officer, A03 | Centred medium portrait of the seated officer in the softly defocused branch, shoulders and face clear at inset scale, with hands naturally resting at the desk edge. |
| A06 | Establish the teaching-stage style | Symmetric deep-blue arched gallery with a reflective open floor. Put six pale blank rectangular panels in two rows of three inside the central arch, spanning about 34–66% across and 37–62% down. Keep the upper left and lower-left stage clear. |
| A07 | A06 for rendering style | Tamil rural worksite near green fields, palms and low tiled homes in warm daylight. Workers with plausible clothing and tools repair an earthen bund centre-right. Keep the left foreground available for the live Job Card. |
| A08 | A07 for landscape continuity | Elevated view linking tiled homes, fields, a waterway and a distant city. Use natural topography and warm greens with clear foreground space for the NPR Letter. |
| A09 | A04 for branch materials | True overhead desk, broad pale flat mat and soft diagonal window shadow. Keep the middle and left foreground empty for comparison, expiry specimens and mascot. Place a closed notebook and pen near the upper-right edge and keyboard at the outer lower-right edge. |
| A10 | A06 for light and palette | Deep blue glass corridor with translucent motifs at the edges, clear central depth and open lower-right floor for the live e-KYC demo and mascot. |
| A11 | A01 for home materials | Daylit home work corner with open shelving at left and desk and chair by the right window. Keep lower centre-left floor open and avoid embedded device screens in the live Video KYC interface area. |
| A12 | A06 for stage construction | Wide celebratory indigo-violet arches with warm gold trim and festive floral accents. Show the central circular plinth and open left foreground floor. Leave the central arch clear for live recap graphics and Tamil copy. |
| A13 | Customer, host, A01 | Wide two-shot on the sofa with customer left and host right, facing one another over Tamil filter coffee in stainless-steel tumbler and davara sets. Place the mustard folder at the right end of the table and leave visible tabletop between the women for the listening mascot. |
| A14 | Customer, host, A13 | Match the conversation eyeline from behind the host’s near shoulder at the right edge. Put the customer left of centre with a raised brow and one hand naturally near her chin. Leave the mid-right clear for the Tamil question. |
| A15 | Customer, A02 | Mid-wide approach across the same steps and doors. Customer on the left holding the mustard folder and a brown shoulder bag, with a plausible stride in the direction of the entrance. |
| A16 | Customer, A03 | Customer seated at left in the same branch lobby with the mustard folder on her lap and brown bag beside her. Preserve the counter axis and bright aisle behind her. |
| A17 | Customer, officer, A04 | Consultation across the service desk, customer left and officer right. Match eyelines. Leave their hands, the mustard folder and both faces inside the tighter follow-on crop. |
| A18 | A17 | Tight oblique paperwork insert with the two women’s sleeves matching the consultation. The officer holds a pen against generic sample paper, with the customer’s hand and mustard folder at left. Keep the right near desk area clear for the mascot. |
| A19 | Customer, A01 | Customer seated at home by the bright right window, using a handheld smartphone naturally. Keep her eyes and phone readable. Leave space at the right-side table for the mascot, separate from the folder and coffee props. |
| A20 | Customer, officer, A19 | Over the customer’s left shoulder with jasmine and teal sari in the foreground. Put an upright handset with a simple officer portrait near the centre and keep the window-side light consistent. Leave interface detail to the animated call. |

### Artwork approval gate

**Owner approved A01–A17 and A19–A20 on 14 December 2026.** The owner requested a new A18 paperwork close-up and subsequently supplied a manually generated approved replacement. The review files are byte-for-byte provider JPEGs at 1536 × 864. The three Cloudflare character references were generated first. Dependent shots used character or setting images as ordered binary multipart inputs. The gallery also used a locally drawn six-panel layout guide.

- [First A18 revision and review sheet](../../../../renders/004-banking-kyc/kwk14c3/KWK-EP04-A01-A20-Cloudflare-Contact-r2.jpg) · [Full-resolution review plates](../../../../renders/004-banking-kyc/kwk14c3/artwork-review/) · [Character references](../../../../renders/004-banking-kyc/kwk14c3/references.jpg)
- [Selected-artwork manifest](../../../../renders/004-banking-kyc/kwk14c3/artwork-review-manifest.json) records the owner approvals, selected prompts, reference order, SHA-256 values, attempt, duration and dimensions per plate. [Generation metrics](../../../../renders/004-banking-kyc/kwk14c3/generation-metrics.json) retains every request.
- In the first batch, account analytics at 17:59 IST recorded 7,905.552 neurons used, up 6,850.527 from preflight, leaving 2,094.448 of the 10,000 daily free neurons. The account request count rose from 8 to 61. The single A18 follow-up produced attempt 4 in 5.062 seconds, bringing the episode total to 54 requests. Its estimated cost was 161.67 neurons. The account snapshot at 18:10 IST still showed the first-batch total, so the per-request charge remained unconfirmed. The 19 approved file hashes still match. Billing settings were untouched.
- Checked the review plates at native size for visible provider marks, hand and limb integrity, face and clothing continuity, banking and cultural objects, and room for the existing overlays and mascot. Rejected candidates with visible graphics or lettering in teaching areas, extra or missing anatomy, mismatched wardrobe, unsuitable camera angles, or poor overlay clearance. No visible provider watermark was found on the twenty selected plates. A13 uses simplified metal cups for the coffee service. Some tiny background signage remains on A08 and A16.
- The experiment framing aligned A06’s baked grid with the existing animated panels and brought A13’s tabletop under the existing mascot ground point. The picture QA covers floor and tabletop contact on A02, A04, A11, A18 and A19, the A14 Tamil question, the A09 specimen overlays, and the A20 handoff to the illustrated call. [Historical delivery QA](../EPISODE.md#kwk-14c3-superseded-cloudflare-experiment)

The owner supplied approved `A18-manual.jpg` on 14 December 2026 and identified Cloudflare FLUX.2 [klein] 4B and A17 as its model and reference. The JPEG decoded at 1536 × 864, 724,931 bytes, SHA-256 `5f66b56745c8aac2de9a2cd53fdf96a2d75d6848a93d762f5ee5d4ca7ab70d62`. The exact request prompt, request duration and usage for the owner's manual generation were unavailable. The local first-review ledger still ends at 54 requests. The supplied A18 shows the officer pointing at generic form fields on the customer's mustard folder. [Archived manual A18](../../../../renders/004-banking-kyc/kwk14c3/final/selected-plates/EP04-A18-document-interaction.jpg)

The [production artwork registry](artwork-registry.json) resolves the twenty original Gemini PNGs through `assets`. The [experiment selection manifest](../../../../renders/004-banking-kyc/kwk14c3/final/selected-plates-manifest.json) records the exact twenty JPEGs and their archived paths. [Approved artwork sheet including manual A18](../../../../renders/004-banking-kyc/kwk14c3/final/approved-artwork-contact.jpg) · [KWK-14C.2 picture and audio verification](../EPISODE.md#kwk-14c2-human-creative-approval-gate)

### First review batch request breakdown

| Request category | Count | Recorded outcome |
| --- | ---: | --- |
| Character references | 3 | Customer, host and officer, all successful on the first request. |
| Initial plate requests | 20 | All returned an image. A01 entered the review set on attempt 1, and the other 19 initial images were set aside. |
| Successful follow-up plate requests | 28 | 19 supplied the first review set, and nine returned alternate images that were set aside. |
| Failed follow-up plate requests | 2 | A06 attempt 3 and A11 attempt 3 returned HTTP 400 with error code 3030 and produced no images. |
| Total | 53 | 51 returned images, including three character references, with 396.469 seconds of total request time. |

A06 attempt 4 succeeded after the failed request and entered the first review set. A11 attempt 4 succeeded after the failed request but included a visible logo-like graphic. A11 attempt 5 supplied the selected plate. The locally drawn gallery guide and local reference crops used no separate generation requests. [Original contact sheet](../../../../renders/004-banking-kyc/kwk14c3/KWK-EP04-A01-A20-Cloudflare-Contact.jpg) · [Per-attempt generation record](../../../../renders/004-banking-kyc/kwk14c3/generation-metrics.json)

### KWK-14C.4 lessons from the experiment

- Keep artwork generation, candidate selection and approval human-controlled. Codex consumes the approved files and verifies their provenance, dimensions and hashes before integration.
- Inspect every artwork individually at full resolution before approving it, including hands, limbs, prop interactions and continuity across dependent shots. Contact sheets help compare coverage and style. They missed anatomical defects that mattered in the episode.
- Regenerate specific failed plates while keeping accepted plates and their hashes. For dependent shots, record reference IDs, order, derivative dimensions, prompts, attempts, outcomes and usage. Character references, accepted environment plates and the six-panel layout guide supplied repeatable inputs for continuity and framing. Each dependent image still needs its own review.
