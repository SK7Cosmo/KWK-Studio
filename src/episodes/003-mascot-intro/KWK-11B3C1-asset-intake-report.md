# KWK-11B.3C.1 cinematic artwork intake report

> Historical intake evidence. The asset lineage remains part of the shared cinematic pack record. The [final EP03 narration map](KWK-11A-narration-and-direction.md#story-and-performance) and [production artwork disposition](ARTWORK-PRODUCTION-MANIFEST.md#final-artwork-and-capability-use) govern the episode.

11 December 2026 · Episode 003 · KWK-ENG shared asset preparation

## Intake and clearance

The project owner visually approved all 11 Gemini source PNGs. Verification found 11 eight-bit RGBA PNGs with fully opaque alpha and no embedded colour profile. Nine are 1024 × 1024. The confetti atlas is 1200 × 896 and the sphere atlas is 1264 × 848. All have a PNG Content Credentials chunk. The bulb and magnifier have visibly marked source backgrounds. The diagnostic plates retain source figures with the marks visible, and each extracted PNG carries Gemini attribution and the SHA-256 of its source.

The byte-identical originals occupy 10,425,999 bytes in the existing Git-ignored `artwork-inbox/kwk11b3c/` archive. The external intake directory remains the upstream copy. The shared v02 `cinematic-v1` pack contains 27 cropped derivatives. Twenty-five passed technical preparation, including one lens mask. Two are diagnostic-only bulb layers. Human review of the derivatives is pending. See the human manifest for all source filenames and the runtime pack manifest for original and derivative fingerprints, paths, relationships and measured bounds. [Human intake inventory](ARTWORK-PRODUCTION-MANIFEST.md#kwk-11b3c1-approved-source-intake) · [Machine-readable pack](../../../public/shared/mascot/characters/KWK-CH-001/v02/cinematic-v1/manifest.json) · [Source overview](../../../renders/kwk11b3c1/source-overview.jpg)

Public-use clearance remains unresolved for all 11 sources and their derivatives. The reported generation references were the canonical mascot and related approved artwork. The exact model, prompt/settings, generation date, reference-to-image mapping, reference rights and applicable account/product terms were unavailable. Retain original Content Credentials and visible provider marks in the archive. Edited plates carry explicit lineage. The original signatures and SynthID were not independently verified. The marks on the bulb and magnifier sit outside the extracted subjects. Resolve visible-mark disposition, permitted public derivative use and attribution before release. Google's general terms say it does not claim ownership of original content generated through some services and specify respect for others' rights and its own branding. They leave the actual reference and product clearance questions open. [Google Terms](https://policies.google.com/terms) · [Gemini watermark guidance](https://support.google.com/gemini/answer/17405358) · [Gemini verification guidance](https://support.google.com/gemini/answer/16722517)

## Transparency and accessories

The pipeline finds solid interiors and recovers edge coverage against the local matte from nearby interior colours. It preserves source resolution, disconnected dots, curled foil, pale confetti and bright page edges. The hand contact matte preserves both open gaps along the palm seam. RGB plates interpret the untagged source RGB as sRGB and use straight alpha. Bounds are half-open, with eight pixels of padding around visible content or the aligned layer stack. Shared layer crops preserve coincident coordinates. [Preparation script](../../../scripts/prepare-mascot-cinematic.py) · [Light cream](../../../renders/kwk11b3c1/composite-cream.png) · [Coffee brown](../../../renders/kwk11b3c1/composite-coffee.png) · [Muted teal](../../../renders/kwk11b3c1/composite-teal.png) · [Checkerboard](../../../renders/kwk11b3c1/composite-checker.png)

| Accessory | Finding |
| --- | --- |
| Magnifier | The opaque environmental reflection is absent from the aperture. The brass frame and handle share a 407 × 769 crop with the aperture mask. The grip is at (203, 652) in the plate, with an upward shaft axis. The test target shows through and can be enlarged in a clipped pass. Use the existing deformed palm contact and place the handle between the rear hand and foreground finger mask. Verify the hold in both directions and at actual shot size. [Lens diagnostic](../../../renders/kwk11b3c1/magnifier-lens.png) |
| Discovery bulb | The screw base is isolated. The unlit glass diagnostic lets the background through and retains the contour, softbox highlights, wires and filament detail. The source combines transmission, reflection and refraction on one opaque matte. The extracted glass can show weak wire contrast or a residual studio tint across strong background changes. The glass and traced filament mask require approval in the actual lighting before use. The filament center is (222, 221) in the shared crop. Emission is off by default. [Bulb diagnostic](../../../renders/kwk11b3c1/bulb-glass-filament.png) |
| Question and exclamation | The matching brass marks retain separate dots and independent alpha. Animation pivots follow the complete visible forms. |
| Heart | Isolated crimson enamel and brass bevel retain their source highlights. |
| Book | Proposed lower-cover contacts are (84, 335) and (696, 335) in the plate. Supporting palms go behind the cover and local fingers above its lower corners. Held use remains deferred pending a bilateral pose and occlusion review. The previous runtime book behavior continues. |

### Sprite inventory

Dimensions below are padded canvas pixels. The shared manifest holds source crop boxes, pivots and the native-to-display scale.

| Set | Sprite dimensions in extraction order |
| --- | --- |
| Gold confetti | 182 × 104, 147 × 210, 153 × 153, 212 × 129 |
| Muted teal confetti | 180 × 101, 138 × 211, 153 × 153, 213 × 127 |
| Cream confetti | 181 × 107, 137 × 220, 154 × 157, 213 × 129 |
| Brass thought spheres | 179 × 181, 310 × 311, 363 × 365 |

The confetti windows follow the measured pieces and preserve separate material and curl variants. The sphere files keep their native silhouettes. Their scale multipliers normalize the visible diameter at display time.

## Vanakkam static registration

Image-left and image-right were extracted independently. In the shared 1024 × 1024 source plane the wrist insertion centers coincide at (213, 806) and (811, 806). Both measured cross-sections span 131 source pixels, with inward directions approximately (0.951, −0.309) and (−0.951, −0.309). The source-to-body scale is 0.22. It gives projected centers of (446.72, 712) and (578.28, 712), widths of 28.82 body pixels and a proposed forearm overlap of 11 body pixels. The crop-local approach-to-contact translations are (0, 0) and (335, −1), with unit scale and zero rotation. The silhouette overlap on the corresponding contact half is 99.77% and 99.90%. Observed mean absolute RGB differences are 5.76 and 6.57 out of 255 in solid overlapping areas.

The static overlay shows the separate hands, bilateral seam and projected canonical arm textures. Run the fingers and forearms above the vessel, with the davara front covering shoulder roots. In the contact and bow, use one bilateral plate in the established body transform. The static match supports a handoff candidate. Actual reach is the remaining rig constraint. Each wrist target is 186.62 body pixels from its shoulder, versus resting chain reaches of 149.18 and 133.88 px. The greeting needs a front-reaching texture path and a short blend around the independently lit palms. Check for contours that double, wrist seams that flash and highlights that stretch as the hands settle into contact. [Wrist and alignment diagnostic](../../../renders/kwk11b3c1/vanakkam-alignment.png) · [Hybrid rig decision](KWK-11B1-correction-report.md#kwk-11b3a-hand-rig-and-artwork-assessment)

## Review and follow-on

The source registry points to the v02 pack for review. Current composition IDs, timing, accessory selection and animation behave as they did before the intake. Episode 003's approved performance contract is captured with its narration and direction. [Approved Episode 003 direction](KWK-11A-narration-and-direction.md#approved-episode-003-performance-contract) · [Asset catalog and reproduction commands](../../../docs/VISUAL-ASSET-CATALOG.md#kwk-11b3c1-cinematic-artwork-pack)

After derivative review, limit KWK-11B.3C.2 to a short, opt-in greeting proof and magnifier grip/lens proof. Sample approach, first contact, bow, hold and release, including mirrored staging and actual display scale. Use the unlit bulb diagnostic against representative Episode 003 lighting to decide whether the glass and filament qualify. Defer held book use until the support pose and fingers pass a focused review. Keep narration, timing, continuous acting and final episode assembly in their owning stages.

## Validation

- Intake pixel verification passed for all 11 source hashes and 27 derivatives, including C2PA-preserving archival copies, straight-alpha padding, atlas completeness, punctuation dots, graphed wrist contacts, book supports and the lens aperture. A repeat run reproduced the 27 PNGs, manifest and seven inspection sheets byte for byte.
- The pre-intake suite passed 119 tests. The current suite passes 123 tests, including four new pack, registry, atlas and aperture-registration tests. Typecheck, Git whitespace checks, both mascot rehearsal formats and Episode 003 cue validation pass. The rehearsal still rejects the deferred held-book request and exercises its expected fallback.
- SHA-256 comparison against the intake snapshot verified 261 existing files across Episodes 001–003, canonical shared assets, branding and the mascot/render entry points. Final episode rendering was outside this checkpoint.
