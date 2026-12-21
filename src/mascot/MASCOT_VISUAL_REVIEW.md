# KWK mascot visual review

**KWK-ENG · 21 December 2026 · owner review in progress.**

The starting checkout was clean on `master` at `567ca13` (merged KWK-15B.2). The approved character is the South Indian brass tumbler and davara with canonical V1.0 identity, runtime design `v02`, and R2 facial finish. The V2 master and narration-aligned choreography demo were visually approved on 15 December 2026.

## Active artwork and runtime

| Component | Location and status |
| --- | --- |
| Canonical artwork | [Mascot Reference.png](../../public/branding/Mascot%20Reference.png), selected 9 December. The [v02 manifest](../../public/shared/mascot/characters/KWK-CH-001/v02/manifest.json) records extraction and derivatives. The v02 directory contains separate arms, hands, legs, feet, tumbler, davara front/back, coffee, nose and pottu. |
| Reusable production rig | [KWKCh001Mascot.tsx](KWKCh001Mascot.tsx), [mascot-registry.json](mascot-registry.json), [mascot-animation.ts](mascot-animation.ts), [mascot-modular-arm.ts](mascot-modular-arm.ts), [mascot-gestures.ts](mascot-gestures.ts), [MascotCueLayer.tsx](MascotCueLayer.tsx). |
| V2 hand artwork | [hand-poses-v1](../../public/shared/mascot/characters/KWK-CH-001/v02/hand-poses-v1/) contains the approved Gemini v2 heart (`g03`), batches 02–06 and eight final additions from the owner-supplied master archive. [Original registration](mascot-hand-pose-pack.ts) and [heart registration](mascot-heart-pack.ts) hold independent left/right crops, scale, cuff axis, wrist, and contact landmarks. G14 uses the canonical resting hands. G13 uses the cinematic greeting plates. |
| Expression engine | [MascotRedesignFace](MascotRedesignFace.tsx), [mascot-acting](mascot-acting.ts), [mascot-canonical-mouth](mascot-canonical-mouth.ts), and [face-r2](../../public/shared/mascot/characters/KWK-CH-001/v02/face-r2/). Fifteen emotions cover neutral, greeting, happiness, curiosity, thinking, confusion, investigation, realization, surprise, discovery, concern, sadness, amusement, celebration and satisfaction. |
| Accessories | [cinematic-v1](../../public/shared/mascot/characters/KWK-CH-001/v02/cinematic-v1/), [mascot-accessories](mascot-accessories.ts), [MascotAccessoryView](MascotAccessoryView.tsx), [MascotCinematicArtwork](MascotCinematicArtwork.tsx). The calibrated magnifier has a hand grip and live optical aperture. Bulb, heart, question/exclamation, thought, sparkles and confetti support reactions. The book is a scene accessory. |
| Historical / experimental | `v01` remains available for historical reproduction, as do older face reviews and R1 facial assets. The earlier V1 sprites, V2 prototype sheets and V3 partial layers were retired from the runtime tree. The provisional hand draft and discarded source alternatives remain archived. EP04 Cloudflare artwork was superseded; it does not drive the shared rig. |

Sources: [handoff](../../docs/KWK_HANDOFF.md), [architecture](../../docs/ARCHITECTURE.md#mascot-system-kwk-ch-001), [visual catalog](../../docs/VISUAL-ASSET-CATALOG.md#mascot-kwk-ch-001), [capability reference](../../docs/MASCOT_CAPABILITY_REFERENCE.md).

### Approved demonstrations

| Review | Composition / recorded local output |
| --- | --- |
| Continuous cinematic performance | KWK-11B.3C.3R1, developer-approved 65-second reference. [Approval and source](../../docs/KWK_HANDOFF.md#completed-milestones) |
| Heart artwork and integration | `KWK-Mascot-G03HeartReview` · `renders/kwk15b1/g03/KWK-Mascot-G03HeartReview.mp4` |
| Consolidated V2 master | `KWK-Mascot-V2MasterShowcase` · `renders/kwk15b1/master/KWK-Mascot-V2MasterShowcase.mp4` |
| Choreography demo | `KWK-Mascot-ChoreographyDemo` · `renders/kwk15b2/KWK-Mascot-ChoreographyDemo.mp4` |

The documented historical videos were absent from the local review directory at intake. The registered master composition provided the actual before frames without changing its source.

## Before evidence

The preserved [baseline source and hash inventory](../../renders/mascot-remediation/baseline-source/) contains copies of the affected source and SHA-256 hashes of v02 artwork. Git also retains the complete baseline at `567ca13`. [Before PNGs](../../renders/mascot-remediation/before/) were generated at 1920 × 1080 and 30 fps before any runtime edits. The extra contact/motion frames were subsequently rendered from the retained original Webpack bundle.

| Pose | Master frame | Observed baseline |
| --- | ---: | --- |
| Neutral G14 | 3098 | Shoulder roots and upper arms are thin; resting hands have coherent curved silhouettes. |
| Vanakkam G13 | 2997 | Joined hands read clearly; thin curved arms and a rectangular cut at the upper shoulder. |
| Thumbs-up G01 L/R | 53 / 158 | Legible silhouette; palms appear small in relation to the cup and the arm meets the rim abruptly. |
| Point G05 L/R | 788 / 893 | Index direction reads; forearm is tubular and the cuff has a visible edge. |
| Heart G03 | 473 | Both contact points meet; small hands and narrow, angular forearms. |
| Point with magnifier | 4148 | Lens handle appears to terminate near the wrist or upper palm and overlaps the forearm. |
| Open palm / wave / shrug / two open palms | 998 / 1208 / 1418 / 3413 | Small palms and thin or sharply curving elbows; shared active palm artwork. |
| Clap / chin / hips | 1523 / 2678 / 2888 | Paired profile or expressive shapes read, with narrow metal arms and mismatched wrist highlights. |

The owner personally reviewed the baseline thumbs-up, pointing, heart, magnifier, Vanakkam, neutral and two open palms. The priority was shared shoulder, arm and palm improvements, convincing grip registration, and preserving both heart contacts.

### Digit verification

The approved G03 Gemini v2 heart uses the supplied stylized four-digit artwork. The active shared open-palm crops [palm-l.png](../../public/shared/mascot/characters/KWK-CH-001/v02/hand-poses-v1/batches-02-06/palm-l.png) and [palm-r.png](../../public/shared/mascot/characters/KWK-CH-001/v02/hand-poses-v1/batches-02-06/palm-r.png) visibly have four long fingers plus a thumb. V02 resolves both of these plates through the registered `palm` pair (also G04/G06/G07/G08). This pre-existing five-digit appearance is in the active approved source, and the rendered after frames retain it. G10 count five uses separate five-digit count artwork. The hand pack has mixed digit silhouettes from owner-supplied source. Any uniform four-digit replacement requires a separately reviewed artwork decision.

## Matched after review

- [Neutral, Vanakkam, thumbs-up, pointing, heart and magnifier comparisons](../../renders/mascot-remediation/core-comparison.jpg)
- [Conversation gestures](../../renders/mascot-remediation/conversation-comparison.jpg)
- [Heart, clap and Vanakkam contact and motion samples](../../renders/mascot-remediation/contact-motion-comparison.jpg)
- [Full resolution after PNGs](../../renders/mascot-remediation/after-final/)
- [Magnifier before](../../renders/mascot-remediation/grip-before.png) and [after detail](../../renders/mascot-remediation/grip-final.png)
- [Left passive grip before](../../renders/mascot-remediation/before/demo-left-grip.png) and [after](../../renders/mascot-remediation/after-final/demo-left-grip.png) at the choreography demo's episode scale (frame 484)
- [Updated choreography motion preview](../../renders/mascot-remediation/after-final/KWK-Mascot-ChoreographyDemo.webp) and [sampled demo stills](../../renders/mascot-remediation/demo-contact-sheet.jpg).

The same master frames, camera, performance timing, expression and backdrop are used on both sides. The heart's mirrored frame and clap near-contact frame supplement the primary stills. See [remediation](MASCOT_REMEDIATION.md) for the implemented finish, verification and limitations.
