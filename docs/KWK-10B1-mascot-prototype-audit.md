# KWK-10B.1 · Mascot prototype audit

**8 December 2026 · Audit only · No prototype asset modified or promoted**

This audit inspects the 22 tracked files under [public/shared/mascot/](../public/shared/mascot/) and records what they are, what they can support, and what may be worth carrying into KWK-10B.2 concept exploration. It does not define the canonical identity. The approved direction remains an original, cute, anthropomorphic coffee cup inspired by South Indian filter-coffee culture; its exact form, material, palette, face and name are not approved.

Companion deliverables: [canonical identity brief](KWK-10B1-canonical-identity-brief.md) · [concept evaluation rubric](KWK-10B1-concept-evaluation-rubric.md).

## 1. Entry verification

| Check | Result |
| --- | --- |
| Branch | `master`, tracking `origin/master` |
| HEAD | `518469c` (Merge pull request #3, KWK-09B production automation) |
| Working tree | Clean at the start of KWK-10A; currently holds the uncommitted KWK-10A documentation work: `M docs/ENGINE_ROADMAP.md`, `M docs/KWK_HANDOFF.md`, and three untracked KWK-10A documents. This is preserved, not committed. |
| Additional worktree | An external detached worktree exists at `C:/Users/KAILASH S/.local/share/kilo/worktree-pool/kwk-studio-ccac3c3b4f84/topaz-balloon` (`0273ac8`). It is outside this checkout and was not touched. |
| KWK-10A deliverables | All three present: design (60,327 bytes), roadmap (20,426 bytes) and character specification (28,676 bytes). Handoff and engine roadmap entries are present in the working tree. |
| Agreement with the KWK-10A final report | The documents state 54 tests in 10 files, 48 registered compositions and 22 tracked mascot prototype files, matching the report and today's checks. No material discrepancy. |
| Date note | The session date advanced from 7 to 8 December 2026. No KWK-10A claim depends on the date, so nothing was revised. |

No uncommitted work was discarded, and no prototype file is modified (`git status --short public/shared/mascot` is empty).

## 2. Method and evidence

- All 22 files were hashed with SHA-256 before and after the audit. The ledger is in §8.
- The 18 PNGs were decoded locally with a dependency-free Node/zlib decoder (`renders/kwk10b1/analyze-prototypes.mjs`, ignored). The script measures dimensions, alpha coverage, partial-alpha share, half-alpha bounding boxes, opaque average colour and dominant colour buckets. Results are in `renders/kwk10b1/prototype-analysis.json`.
- The README and manifest text was read directly.
- A labelled contact sheet was composed locally with Windows `System.Drawing` (`renders/kwk10b1/generate-contact-sheet.ps1`, ignored).
- **Limits:** this is metadata and pixel-statistics analysis, not semantic image understanding. Cuteness, charm, exact facial design and cultural nuance require the human reviewer at G1. The contact sheet exists for that review.

## 3. Prototype inventory

### 3.1 V1 · Root sprites and reference sheets

| File | Size | Measured facts |
| --- | ---: | --- |
| `tumbler-happy.png` | 95 × 84 | RGBA, 73.5% visible, bbox fills the canvas, warm brass/cream palette |
| `tumbler-surprised.png` | 92 × 95 | RGBA, 74.5% visible, bbox fills the canvas |
| `tumbler-thinking.png` | 93 × 102 | RGBA, 73.9% visible, bbox fills the canvas |
| `davara-happy.png` | 125 × 70 | RGBA, 78.5% visible, bbox fills the canvas |
| `davara-amused.png` | 124 × 70 | RGBA, 78.2% visible, bbox fills the canvas |
| `davara-surprised.png` | 124 × 70 | RGBA, 78.7% visible, bbox fills the canvas |
| `master-reference.png` | 1536 × 1024 | Opaque concept sheet, 100% visible |
| `storyboard-reference.png` | 1536 × 1024 | Opaque storyboard sheet, 100% visible |
| `README.txt` | text | States prototype sprites, low resolution, faces baked in, not final production assets; use procedural limbs/steam and clip the davara foreground for nesting; references are not runtime assets; no forehead markings intended |

Assessment: V1 is a **flat sprite exploration**. The six runtime sprites are tiny (92–125 px wide), have no padding around the subject, and bake the face into each image. There are three expressions per character but no separate eyes, eyelids, brows, mouth, arms or steam. The two reference sheets are opaque concept/storyboard images, not runtime assets. V1 can inform a personality read; it cannot satisfy the component MVP.

### 3.2 V2 · Complete pose pack

| File | Size | Measured facts |
| --- | ---: | --- |
| `tumbler-standing.png` | 1151 × 1017 | RGBA, 43.8% visible, bbox 1146 × 1014 at `(3, 1)` |
| `duo-nested.png` | 832 × 1143 | RGBA, 60.5% visible, bbox 830 × 1137 at `(1, 5)` |
| `manifest.json` | JSON | Records dimensions, bottom-centre anchor `[0.5, 1]`, pose names and `steamBakedIn` |
| `README.txt` | text | "Two complete RGBA poses, not an articulated rig"; baked steam and characters; do not overlay old sprites or procedural limbs; use separate shots or a deliberate cut; no seamless jump or independent davara motion; suggested display height 480 px nested, 370 px solo; ground Y = 820 at 1920 × 1080 |

Assessment: V2 is a **high-resolution pose pack**, not a rig. The standing pose has baked limbs, and the nested pose has baked steam and both characters. Its manifest is the most useful metadata in the legacy set (anchor, steam flag, pose name), but there are no part anchors, expression parameters or layer separation. The README's warnings are sound design guidance.

### 3.3 V3 · Layered component pack

| File | Size | Measured facts |
| --- | ---: | --- |
| `tumbler.png` | 547 × 636 | RGBA, 69.6% visible, bbox 540 × 630 |
| `davara.png` | 784 × 475 | RGBA, 76.6% visible, bbox 778 × 469 |
| `davara-front.png` | 784 × 475 | RGBA, 51.5% visible, bbox 778 × 369 at `(3, 103)`; shares the exact canvas with `davara.png` |
| `arm-left.png` | 49 × 92 | RGBA, 60.9% visible |
| `arm-right.png` | 51 × 92 | RGBA, 59.8% visible |
| `leg-left.png` | 59 × 114 | RGBA, 56.1% visible |
| `leg-right.png` | 69 × 111 | RGBA, 52.5% visible |
| `glove-wave.png` | 68 × 60 | RGBA, 63.9% visible |
| `manifest.json` | JSON | Records per-file sizes and notes: front layer shares the davara canvas; limb sprites are lower resolution than bodies; rotate arms around the shoulder and legs around the top; no forehead markings |

Assessment: V3 is the only prototype with **real part separation**, and its front/back davara idea is worth retaining. It is still far from the MVP: no eye, eyelid, brow, mouth, cheek or steam layers; limb sprites are an order of magnitude smaller than the bodies (49–69 px wide versus 547–784 px); no anchor coordinates are recorded beyond prose; and the face is presumably baked into the body. It cannot express blink, eye tracking or parametric expressions.

### 3.4 Manifests and README files

| Strength | Weakness |
| --- | --- |
| Record dimensions, anchors, pose names, baked-steam flags and practical warnings | No SHA-256, prompt, provider, creator, licence or approval record |
| Warn against mixing incompatible versions | No shared identity version or anchor set |
| Note resolution mismatches and layer rules | No expression or performance schema |
| Record cultural cautions ("no forehead markings") | No registry integration or runtime resolver |

## 4. Cross-version assessment

### 4.1 Identity consistency

The three versions are **separate explorations, not one identity**:

- The Tumbler aspect ratio is about 1.13 in V1 (`95 × 84`) and V2 (`1151 × 1017`), but 0.86 in V3 (`547 × 636`). V3 is markedly taller and narrower.
- The Davara aspect ratio is about 1.77 in V1 (`124 × 70`) and 1.65 in V3 (`784 × 475`).
- Canvas conventions differ: V1 is tightly cropped, V2 is a padded pose canvas, V3 mixes a large body canvas with tiny limb canvases.
- V2's README explicitly says to keep V1 separate and not to overlay old sprites or procedural limbs. V3's manifest notes a limb/body resolution mismatch.
- No version shares anchors, proportions, palette tokens or a face construction.

Conclusion: identity consistency across versions is **not established**. They may inform the brief; they do not define the character.

### 4.2 Animation suitability

| Version | Independent face | Independent limbs | Expression swap | Steam | Verdict |
| --- | --- | --- | --- | --- | --- |
| V1 | No (baked) | No | Image swap only | No | Not suitable |
| V2 | No (baked) | No (baked) | Pose swap only | Baked in the nested pose | Not suitable |
| V3 | Not evidenced | Partial (arms, legs, glove) | No | No | Partial, low-resolution |

None reaches Tier C (layered component rig) from the [KWK-10A design](KWK-10A-mascot-system-design.md#56-capability-tiers).

### 4.3 Material and colour treatment

Measured dominant colours across the runtime sprites are warm brass/orange (`#f09010`, `#d07010`, `#b07010`) with cream highlights (`#f0f0f0`, `#f0f0d0`). The palette reads as brass-and-cream rather than ceramic glaze. There is no recorded material spec, roughness variation or lighting model. The two reference sheets are warm brown/cream. This is useful as a **colour mood**, not as an approved palette.

### 4.4 Provenance and approval status

- Tracked in Git; the current history shows them arriving with `8d4db81` (7 December 2026).
- No prompt, provider, model, creator or licence record.
- No approval record, no registry entry, no composition, no runtime component.
- README calls them prototypes; V2 calls itself not a rig.
- The visual asset catalog does not list `public/shared/mascot/`.

Status: **legacy-prototype**. Not approved, not production, not identity.

## 5. Reusable ideas

Retain these **ideas**, not the assets:

1. **Coffee-cup plus davara relationship.** The duo poses show that a small companion vessel can add warmth and storytelling without being part of the mascot's body. Keep it optional.
2. **Exact-canvas front layer.** `davara-front.png` shares `davara.png`'s 784 × 475 canvas, which makes a simple front/back nesting composite possible. The same registration discipline is required in the new rig.
3. **Hand as a separate part.** `glove-wave.png` is separate from the arm. The new rig should separate hand shape from arm rotation.
4. **Bottom-centre anchor and ground line.** V2's `[0.5, 1]` anchor and `ground Y = 820` convention are good scene-placement habits.
5. **Manifest with practical flags.** `steamBakedIn`, pose name, anchor and dimension are the right kind of fields to formalize in the new registry.
6. **Version isolation warnings.** "Keep V1 separate", "do not overlay", "use a deliberate cut" are correct cautions when assets are not compatible.
7. **Cultural caution.** The repeated "no forehead markings" note should become an explicit approved-detail decision in the new identity record, not an implicit constraint.

Do **not** retain: baked faces, tiny limb sprites, inconsistent canvases, or sprites without anchors.

## 6. Disposition

| Item | Decision |
| --- | --- |
| All 22 files | Preserve byte-for-byte. No rename, delete, overwrite or promotion. |
| Runtime use | None. No composition may import them. |
| G1 input | May be shown to the developer as prior exploration. Any borrowed idea is recorded in `legacySourceIds` with the exact file. |
| Approval | None implied. They remain `legacy-prototype`. |
| Catalog | The directory is absent from the visual asset catalog. Because KWK-10B.1 changes no asset, the catalog is not edited here; a future phase that touches mascot assets must record them. |

## 7. Contact sheet

Path: `renders/kwk10b1/contact-sheet.png` (1900 × 1915, RGBA PNG, about 2.26 MB).

It is a **local review artifact** under the Git-ignored `renders/` directory, consistent with the repository's storage rules. It shows every runtime prototype on a checkerboard with its dimensions, visible percentage and half-alpha bounding box, grouped by V1/V2/V3. Regenerate with:

```powershell
node renders/kwk10b1/analyze-prototypes.mjs
powershell -NoProfile -ExecutionPolicy Bypass -File renders/kwk10b1/generate-contact-sheet.ps1
```

The analysis JSON and generator scripts are in the same ignored directory. A fresh checkout will not contain them; this is expected for review media.

## 8. Hash ledger

Recorded before and after the audit; all values matched.

| File | SHA-256 |
| --- | --- |
| `public/shared/mascot/davara-amused.png` | `38956f8626cec590509dced36666498c807740b00f0bf0431f7d8b46d1161919` |
| `public/shared/mascot/davara-happy.png` | `7cd2877af3f675b9d130ca9083c4f553807157c7a36254d55b0afff48f0e699b` |
| `public/shared/mascot/davara-surprised.png` | `e0f73cd2097cce3951bdcf28a941336fda28c2ff2e5f7a2b91b740cb862ae90e` |
| `public/shared/mascot/master-reference.png` | `d24b9890fdd90467e337f4dfc38df35bd233c466e9e5ae77e3fee8079751e5fe` |
| `public/shared/mascot/README.txt` | `2e9fb9abedf6cdfc1dfffbabca9a648df3ea9ef9d5e2038fe75b831564683962` |
| `public/shared/mascot/storyboard-reference.png` | `04e8d9f38693192d03bbae7ccbd00ac47697cc809f696cde970a2c82575c9df5` |
| `public/shared/mascot/tumbler-happy.png` | `c5fcb4e1043634ce830158e81fce305d4826c81f03d7f113bc708cd185b5f37b` |
| `public/shared/mascot/tumbler-surprised.png` | `2515455b6a6e4451f541c1a4dea4fe40853686b83fc49b0f4a923a2039388d75` |
| `public/shared/mascot/tumbler-thinking.png` | `e3e5f3b74ced02e3eaf4b70c07cb8c91961d2a3825c83349564ddecbfd23a69b` |
| `public/shared/mascot/v2/duo-nested.png` | `4f7db1e1e0a05b6b1843c174ec0b89867d10e410ec61781457f02e5bb751c89c` |
| `public/shared/mascot/v2/manifest.json` | `ce5c5da3e33ac2590ee353d6ded8d29b48a52c2c5341ff83caca2efc1c93310c` |
| `public/shared/mascot/v2/README.txt` | `e5121a442431cb48c8af3239a71a31830393b4d89d4d5c7781feb5da01419c2e` |
| `public/shared/mascot/v2/tumbler-standing.png` | `c1807a7e86e415b6f97c2557abc010721bc645936b2fa948b646ef28ea4fab34` |
| `public/shared/mascot/v3/arm-left.png` | `f8e996804faf1cbe707b6203d2bb4c09c0094e1849acba7958545e2c73585855` |
| `public/shared/mascot/v3/arm-right.png` | `ce68eccc3d452634f5ac922f3e0e31be5c7ab7f4ebbf112c1ef6f75893c43980` |
| `public/shared/mascot/v3/davara.png` | `4f9c3868ebab53a89bf4f16d5d69372886474ae3d83d8452deed71ce5addd5e2` |
| `public/shared/mascot/v3/davara-front.png` | `f87c18a0d6bd2126673c9293faa6284f36ee562fe767cedd079713768ed2631d` |
| `public/shared/mascot/v3/glove-wave.png` | `c15083b9fb0fc728e4bcc6c51cda6540cdfe8d41d9072c3f1a0348e8cd58ce3c` |
| `public/shared/mascot/v3/leg-left.png` | `2cf6b9694905c486709047e9dbaa3acae3c765a66b7e8cbf9cc2d84ab65de6b5` |
| `public/shared/mascot/v3/leg-right.png` | `da2873656ddd59b558f74b677895dade8c9d93a68a069415a512b74197de74fb` |
| `public/shared/mascot/v3/manifest.json` | `64f109d03bb991c68e340fdd13c134458fd7e0953cb2e55c6894bd7b5481f98a` |
| `public/shared/mascot/v3/tumbler.png` | `34333aaef54a4da679f38a52cb4ef6156fb81b7dcd7bac13c7aea17948b9f83c` |

## 9. Audit conclusion

- The 22 tracked files are honest early exploration, not a production mascot.
- V1 is flat and tiny, V2 is a pose pack, V3 is a partial layer pack with resolution mismatches.
- None supports independent blink, eye tracking, parametric expressions and limb gestures together.
- The most valuable legacy content is design caution and a few structural ideas: exact-canvas layering, separate hand, bottom-centre anchor, manifest flags and version isolation.
- The existing identity is **not** the canonical identity. KWK-10B.2 should explore fresh concepts from the [canonical identity brief](KWK-10B1-canonical-identity-brief.md), with the prototypes available only as optional reference.
