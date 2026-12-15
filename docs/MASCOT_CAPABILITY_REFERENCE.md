# KWK mascot capability reference

## Production capability reference

Run `npm run mascot:qa -- --capabilities` for the [machine-readable reference](../src/mascot/mascot-capabilities.ts). It includes all 15 approved facial performances and story contexts, the six legacy expression presets, the registered body gestures, all 16 V2 gestures and variants, nine props and artifacts, presets, motion, placement and recorded approval limits. Use it with the [choreography workflow](PRODUCTION_PLAYBOOK.md#narration-aligned-choreography).

| Intent | Combinations to audition |
| --- | --- |
| Welcome, question and thought | Warm Vanakkam, a confused shrug with question, or thinking with G11 and thought dots. |
| Investigate and reveal | Rest or point with an opposite-hand magnifier, use a raised point toward the bulb, or let a curious lean precede a brief sparkle. |
| Explain, recommend or warn | Point toward artwork, present an open palm, count in distinct cue windows, endorse with thumbs-up, or pair concern with thumbs-down. |
| Thank, celebrate or close | Heart pose with a floating heart, clap with background confetti, a satisfied nod, or a brief wave. |

One-handed V2 gestures can use either free hand. Check reference side before mirroring. G03, G08, G09, G12, G13 and V02 use both hands. G05 and V01 follow authored directions. Time the face, gesture hold and effect peak independently and leave room for release. Short front-facing travel, body leans, bounce, peek and entry/exit are available. Body turns and advanced hand–prop manipulation remain deferred. The book is scene artwork. The magnifier uses a resting grip or a dedicated cinematic live-lens cue. The cinematic heart is a single floating graphic. The thought treatment is a three-dot bubble. The library already includes sparkles and an exclamation mark. [Runtime matrix](ARCHITECTURE.md#modular-hand-and-arm-gestures--kwk-15b1)

## KWK Mascot V1.0 cinematic showcase

Studio ID `KWK-Mascot-V1-MasterShowcase` · 1920 × 1080 · 30 fps · 00:01:37:15 · silent

This showcase indexes the earlier capability vocabulary. For approved acting, accessories and choreography, use the [canonical 65-second performance reference](VISUAL-ASSET-CATALOG.md#kwk-11b3c3-continuous-performance-review).

[Local Full HD master](../renders/kwk10h-final/KWK-Mascot-V1.0-MasterShowcase-1080p.mp4) · [Verification record](../renders/kwk10h-final/verification.md) · [Production workflow](PRODUCTION_PLAYBOOK.md#canonical-mascot-selection-kwk-10h)

Timecodes are hours:minutes:seconds:frames. Ranges exclude their final frame. The labels use the existing emotion names. Scenario IDs identify the original presets and Peekaboo. The remaining IDs identify supporting beats.

- **00:00:00:00–00:00:05:00** Official KWK opening
- **00:00:05:00–00:00:08:15** V1.0 title

## Expression and animation coverage matrix

**15/15 emotions** · **12/12 original scenarios** · **9/9 accessory types** · **6/6 animated gestures plus rest**

| Window | Scenario ID | Original | Labeled emotion | Face intensity | Body animation | Props and effects | Cue IDs |
| --- | --- | --- | --- | ---: | --- | --- | --- |
| 00:00:08:15–00:00:11:24 | `neutral` | — | Neutral | 1.00 | Rest / idle | — | `neutral` |
| 00:00:11:24–00:00:15:21 | `observation` | Yes | Neutral | 1.00 | Rest / idle | — | `observation` |
| 00:00:15:21–00:00:19:15 | `greeting` | Yes | Greeting | 1.00 | Wave | — | `greeting` |
| 00:00:19:15–00:00:23:15 | `curiosity` | Yes | Curiosity | 0.90 | Rest / idle | Question mark | `curiosity`, `question` |
| 00:00:23:15–00:00:27:15 | `thinking` | Yes | Thinking | 1.00 | Think | Thought bubble | `thinking`, `thought` |
| 00:00:27:15–00:00:31:15 | `realization` | Yes | Realization | 1.05 | Nod | Light bulb | `realization`, `realization-gesture`, `bulb` |
| 00:00:31:15–00:00:35:15 | `surprise` | Yes | Surprise | 1.05 | Rest / idle | Exclamation mark | `surprise`, `expression-gaze-track-1`, `exclamation` |
| 00:00:35:15–00:00:40:21 | `investigation` | Yes | Investigation | 0.95 | Rest / idle | Magnifier | `investigation`, `investigation-magnifier` |
| 00:00:40:21–00:00:45:15 | `explanation` | Yes | Happiness | 1.00 | Point | Magnifier | `explanation`, `scene-interaction-track-1`, `investigation-magnifier` |
| 00:00:45:15–00:00:49:15 | `release-to-rest` | — | Neutral | 1.00 | Rest / idle | Magnifier | `release-to-rest`, `scene-interaction-track-2`, `investigation-magnifier` |
| 00:00:49:15–00:00:53:21 | `peekaboo` | Yes | Curiosity | 0.78 | Peekaboo | — | `peekaboo` |
| 00:00:53:21–00:00:57:20 | `discovery` | Yes | Discovery | 1.06 | Nod | Sparkles | `discovery`, `discovery-gesture`, `sparkles` |
| 00:00:57:20–00:01:02:15 | `celebration` | Yes | Celebration | 0.95 | Bounce | Confetti | `celebration`, `confetti` |
| 00:01:02:15–00:01:07:09 | `a-page-out-of-order` | — | Confusion | 0.93 | Rest / idle | Book | `a-page-out-of-order`, `a-story-takes-a-turn-track-1`, `story-book` |
| 00:01:07:09–00:01:12:03 | `a-worrying-turn` | — | Concern | 0.93 | Rest / idle | Book | `a-worrying-turn`, `story-book` |
| 00:01:12:03–00:01:16:27 | `a-quiet-ending` | — | Sadness | 0.90 | Rest / idle | Book | `a-quiet-ending`, `story-book` |
| 00:01:16:27–00:01:21:21 | `the-familiar-punch-line` | — | Amusement | 1.00 | Nod | — | `the-familiar-punch-line`, `the-familiar-punch-line-gesture` |
| 00:01:21:21–00:01:26:15 | `all-is-well` | — | Satisfaction | 0.97 | Rest / idle | — | `all-is-well` |
| 00:01:26:15–00:01:29:24 | `farewell` | Yes | Greeting | 0.90 | Wave | Heart | `farewell`, `farewell-heart` |
| 00:01:29:24–00:01:32:15 | `settle-exit` | — | Satisfaction | 0.68 | Rest / idle | Heart | `settle-exit`, `farewell-heart` |

## Timed cue tracks

The character chapters use procedural coffee steam, seeded blink, stage lighting and a contact shadow. The interaction and story-resolution chapters use the filter-coffee set. The movement chapter layers the tray in front of the mascot and confetti behind it.

### Character & presence · 00:00:08:15–00:00:19:15

- `neutral` · Neutral onset / hold / release / end at 00:00:08:15 / 00:00:08:15 / 00:00:11:09 / 00:00:11:09.
- `observation` · Neutral onset / hold / release / end at 00:00:11:24 / 00:00:11:24 / 00:00:15:03 / 00:00:15:03.
- `greeting` · Greeting onset / hold / release / end at 00:00:15:21 / 00:00:16:04 / 00:00:18:08 / 00:00:19:00.
- 00:00:15:21–00:00:17:15 · `greeting` · Wave.

### Expression & gaze · 00:00:19:15–00:00:35:15

- `curiosity` · Curiosity onset / hold / release / end at 00:00:19:15 / 00:00:20:02 / 00:00:22:06 / 00:00:22:28.
- `thinking` · Thinking onset / hold / release / end at 00:00:23:15 / 00:00:24:05 / 00:00:26:07 / 00:00:27:02.
- `realization` · Realization onset / hold / release / end at 00:00:27:15 / 00:00:28:14 / 00:00:30:11 / 00:00:31:07.
- `surprise` · Surprise onset / hold / release / end at 00:00:31:20 / 00:00:31:24 / 00:00:33:11 / 00:00:34:08.
- 00:00:23:15–00:00:25:03 · `thinking` · Think.
- 00:00:28:08–00:00:29:05 · `realization-gesture` · Nod.
- 00:00:19:15 · `curiosity` · gaze tracks a scene target.
- 00:00:23:15–00:00:23:29 · `thinking` · gaze tracks a scene target.
- 00:00:27:15–00:00:27:29 · `realization` · gaze tracks a scene target.
- 00:00:31:15–00:00:31:29 · `surprise` · gaze tracks a scene target.
- 00:00:34:09–00:00:34:28 · `expression-gaze-track-1` · gaze releases.
- 00:00:19:22–00:00:23:10 · `question` · Question mark, scene-space effect.
- 00:00:23:22–00:00:27:10 · `thought` · Thought bubble, scene-space effect.
- 00:00:28:11–00:00:31:15 · `bulb` · Light bulb, scene-space effect.
- 00:00:31:22–00:00:34:16 · `exclamation` · Exclamation mark, scene-space effect.

### Scene interaction · 00:00:35:15–00:00:49:15

- `investigation` · Investigation onset / hold / release / end at 00:00:36:02 / 00:00:36:17 / 00:00:39:14 / 00:00:40:11.
- `explanation` · Happiness onset / hold / release / end at 00:00:40:25 / 00:00:41:12 / 00:00:44:07 / 00:00:45:05.
- `release-to-rest` · Neutral onset / hold / release / end at 00:00:45:15 / 00:00:45:15 / 00:00:48:21 / 00:00:48:21.
- 00:00:40:21–00:00:44:24 · `explanation` · Point.
- 00:00:35:15 · `investigation` · gaze tracks a scene target.
- 00:00:40:21–00:00:41:08 · `explanation` · gaze tracks a scene target, point target.
- 00:00:42:17–00:00:43:08 · `scene-interaction-track-1` · gaze tracks a scene target, point target, animated reframing with position and scale.
- 00:00:45:15–00:00:46:08 · `scene-interaction-track-2` · gaze releases.
- 00:00:36:00–00:00:45:18 · `investigation-magnifier` · Magnifier, R hand grip in reference space.

### Movement & depth · 00:00:49:15–00:01:02:15

- `peekaboo` · Curiosity onset / hold / release / end at 00:00:49:15 / 00:00:50:01 / 00:00:52:19 / 00:00:53:08.
- `discovery` · Discovery onset / hold / release / end at 00:00:53:21 / 00:00:54:01 / 00:00:56:11 / 00:00:57:09.
- `celebration` · Celebration onset / hold / release / end at 00:00:57:20 / 00:00:57:28 / 00:01:00:23 / 00:01:01:25.
- 00:00:49:15–00:00:53:09 · `peekaboo` · Peekaboo.
- 00:00:54:02–00:00:54:29 · `discovery-gesture` · Nod.
- 00:00:57:20–00:00:59:02 · `celebration` · Bounce.
- 00:00:53:28–00:00:57:01 · `sparkles` · Sparkles, scene-space effect.
- 00:00:57:26–00:01:01:22 · `confetti` · Confetti, behind the mascot.
- 00:00:49:15–00:00:50:02 · Offset/scale entrance.

### A story takes a turn · 00:01:02:15–00:01:16:27

- `a-page-out-of-order` · Confusion onset / hold / release / end at 00:01:02:26 / 00:01:03:15 / 00:01:06:02 / 00:01:07:00.
- `a-worrying-turn` · Concern onset / hold / release / end at 00:01:07:16 / 00:01:08:06 / 00:01:10:26 / 00:01:11:24.
- `a-quiet-ending` · Sadness onset / hold / release / end at 00:01:12:11 / 00:01:13:06 / 00:01:15:15 / 00:01:16:15.
- 00:01:02:15–00:01:02:29 · `a-page-out-of-order` · gaze tracks a scene target.
- 00:01:04:21–00:01:05:14 · `a-story-takes-a-turn-track-1` · gaze tracks a scene target.
- 00:01:07:09–00:01:08:06 · `a-worrying-turn` · gaze tracks a scene target.
- 00:01:12:03–00:01:13:04 · `a-quiet-ending` · gaze tracks a scene target.
- 00:01:02:19–00:01:16:16 · `story-book` · Book, standalone scene illustration.

### Finding the last page · 00:01:16:27–00:01:26:15

- `the-familiar-punch-line` · Amusement onset / hold / release / end at 00:01:17:06 / 00:01:17:20 / 00:01:20:04 / 00:01:21:06.
- `all-is-well` · Satisfaction onset / hold / release / end at 00:01:21:27 / 00:01:22:23 / 00:01:25:01 / 00:01:26:01.
- 00:01:17:23–00:01:19:02 · `the-familiar-punch-line-gesture` · Nod.
- 00:01:16:27 · `the-familiar-punch-line` · gaze tracks a scene target.
- 00:01:21:21–00:01:22:20 · `all-is-well` · gaze releases.

### Closing performance · 00:01:26:15–00:01:32:15

- `farewell` · Greeting onset / hold / release / end at 00:01:26:15 / 00:01:26:28 / 00:01:28:23 / 00:01:29:19.
- `settle-exit` · Satisfaction onset / hold / release / end at 00:01:29:24 / 00:01:30:13 / 00:01:31:19 / 00:01:32:10.
- 00:01:26:15–00:01:28:18 · `farewell` · Wave.
- 00:01:26:15 · `farewell` · gaze tracks a scene target.
- 00:01:29:24–00:01:30:14 · `settle-exit` · gaze releases.
- 00:01:27:05–00:01:29:26 · `farewell-heart` · Heart, scene-space effect.
- 00:01:26:15–00:01:26:29 · Offset/scale entrance.
- 00:01:29:24 · Davara settles.
- 00:01:31:14–00:01:32:15 · Offset, scale and fade exit.

**00:01:32:15–00:01:37:15** Official KWK closing

## Narration-aligned production cue example

Replace these synthetic scene boundaries with the listening-approved boundaries for the episode. Cue offsets and gesture offsets are local to the scene and cue respectively. Facial intensity drives the expression envelope and top-level intensity drives the body performance.

```json
{
  "scene": {
    "id": "S03-filter-coffee-detail",
    "startSeconds": 18.2,
    "endSeconds": 26
  },
  "cues": [
    {
      "id": "inspect-and-point",
      "at": 0.35,
      "duration": 3.5,
      "preset": "investigation",
      "position": {
        "x": 0.36,
        "y": 0.8
      },
      "scale": 0.46,
      "intensity": 0.78,
      "pointAt": {
        "x": 0.68,
        "y": 0.51
      },
      "gaze": {
        "x": 0.66,
        "y": 0.49
      },
      "gesture": "point",
      "gestureAt": 0.55,
      "gestureDuration": 2.2,
      "accessory": "magnifier",
      "acting": {
        "emotion": "investigation",
        "intensity": 0.95,
        "onset": 0.42,
        "hold": 2.35,
        "release": 0.5
      }
    },
    {
      "id": "reveals-the-answer",
      "at": 4.25,
      "duration": 3.2,
      "preset": "realization",
      "position": {
        "x": 0.36,
        "y": 0.8
      },
      "scale": 0.46,
      "intensity": 0.62,
      "gaze": {
        "x": 0.68,
        "y": 0.4
      },
      "gestureAt": 0.82,
      "accessory": "bulb",
      "acting": {
        "emotion": "realization",
        "intensity": 1,
        "onset": 0.95,
        "hold": 1.62,
        "release": 0.55
      }
    }
  ]
}
```

Save the JSON and validate it with `npm run mascot:qa -- path/to/scene-plan.json landscape 30`. Mount the plan using `MascotCueLayer` in the narration-aligned scene sequence.

## KWK-11B.1 production motion and expression effects

Select the v02 greeting with `gesture: "vanakkam"` and `gestureDuration`. Its dedicated edge-on palms and rounded forearms follow one body-local contact seam through the bow. A `move` specifies the target `position`, `scale` and `duration`. For a walk, add `steps: 2` or `3`, keep the start and target on the same ground line, and prefer a constant scale over roughly 1.5–2.5 seconds. Set `continuation: true` to link contiguous beats on one performance clock. [Cues and examples](../src/episodes/003-mascot-intro/audio-sync/mascot-cues.json)

Add an optional `effect` to attach a single reaction graphic to the mascot. This is independent of facial `acting` and body `gesture`. Omission retains the existing preset and accessory defaults. `at` offsets onset within the cue. `duration` covers the complete effect including its optional `enter` and `exit` fades. The remaining time is the hold. The cue compiler checks its footprint along the visible path. [Capability registry](../src/mascot/mascot-registry.json)

```json
{
  "effect": { "kind": "thought", "at": 0.2, "duration": 2.35, "enter": 0.24, "exit": 0.3 }
}
```

| Kind | Visual and use |
| --- | --- |
| `thought` | Three dark teal dots appear in sequence after the question. |
| `question` | A dark question mark on a curious glance or naming invitation. |
| `sparkles` | Three outlined gold sparkles on the happy answer beat. |
| `exclamation` | A short exclamation beside the surprised face. |

[Correction review timestamps, stills and limits](../src/episodes/003-mascot-intro/KWK-11B1-correction-report.md)

## KWK-11B.2 body gestures and staging

Use the optional cue fields `gesture`, `gestureAt` and `gestureDuration` alongside facial `acting`. Keep the gesture within its cue and use `intensity` to tune the movement. The cue envelope eases the body back to rest while the face follows its own transition. [Authored performances](../src/episodes/003-mascot-intro/audio-sync/mascot-cues.json)

| Gesture | Body performance |
| --- | --- |
| `lean-in` | A small inquisitive tilt and forward compression. |
| `ponder` | A hand near the chin. Pair with `acting.emotion: "thinking"` for the raised eye line. |
| `celebrate` | A restrained arm lift on both sides and a small rise. |
| `recoil` | A brief backward lean with both arms opening outward. Pair with an optional `exclamation`. |
| `chuckle` | Two light, diminishing body pulses. |

Stage the same v02 design with the existing `position` and `scale` fields. Episode 003 uses the following landscape examples. Adjust the ground anchor and scale to fit each layout, then validate the swept placement and effects against the scene's protected areas. [Active placement values](../src/episodes/003-mascot-intro/audio-sync/mascot-cues.json)

| Mode | Episode 003 example | Use |
| --- | --- | --- |
| Supporting | `topic-listen` and the `return-to-corner` endpoint | Small right-corner placement alongside featured art. |
| Performance | `eager-curiosity` through `laugh-amusement` | Prominent framing with room for gesture and effect silhouettes. |
| Hero | `vanakkam` | Closest framing for greetings, key reactions or an audience invitation when the layout allows it. |

[Final performance review and 4K contact still](../src/episodes/003-mascot-intro/KWK-11B1-correction-report.md#kwk-11b2-final-performance-review)

## KWK-11B.3C.2 cinematic-v1 review

Select `artworkPack="cinematic-v1"` on the v02 mascot for the shared internal review capabilities.

| Capability | Setup |
| --- | --- |
| Vanakkam | Use the existing `vanakkam` gesture and a warm anticipatory expression. The arms and palms share the body transform through the bow. |
| Magnifier | Use a hand anchor. Set `inspect: true` for the authored eye pass or leave it omitted for a resting grip. |
| Discovery | Use a scene or mascot anchor and give the bulb enough time for its first unlit second, gradual illumination and exit. |
| Curiosity, thinking, surprise and affection | Pair the question, thought, exclamation or heart with the existing expression envelopes and a gaze target. |
| Celebration | Set the confetti `backdrop` to the local palette and center the effect around the mascot. |
| Storytelling | Stage the open book nearby with a scene anchor. Bilateral held support and finger occlusion are deferred. |

[Runtime registry](../src/mascot/mascot-registry.json) · [Review composition and props](VISUAL-ASSET-CATALOG.md#kwk-11b3c2-cinematic-integration-review) · [Integration report](../src/episodes/003-mascot-intro/KWK-11B3C2-integration-report.md)

## KWK-11B.3C.3 continuous performance

KWK-11B.3C.3R1 is human-approved and closes dedicated mascot development. Apply the existing Rich and Supporting modes to episode cues first. Extend the baseline only for a specific need in the supplied narration and episode direction. The [registry](../src/mascot/mascot-registry.json) records the approved render identity, digest and accepted limitations.

| Cue field or capability | Usage |
| --- | --- |
| `mode: "rich"` | Lets a character-led passage use the authored gesture, gaze, travel and prop vocabulary with broader secondary acting. |
| `mode: "supporting"` | Uses quieter posture, gaze and hands, with optional small authored nods. Place educational content independently and reserve its screen rectangle. |
| `continuation: true` | Carry the preceding cue's terminal placement into the next cue. Provide a mode on every cue in a directed appearance. Face transitions begin from the previous pose. Existing cues can omit `mode` to retain their established performance. |
| `acting.emotion` | Use `warm`, `curious`, `thinking`, `surprised` and `amusement` for the Episode 003 vocabulary. Time onset, hold and release to the corresponding narrative beat. The rig morphs the existing face geometry. |
| `move` with `steps: 2` or `3` | Motivate short grounded travel with a preparatory shift and a settle. Keep scale and orientation fixed during the steps. Travel can reverse after a settle in either stage orientation. Use a separate entrance or exit envelope at an appearance boundary. |
| `accessory: "magnifier", inspect: "L"\|"R"` | Use a rich cue of at least 3.3 seconds with gesture `"none"` and opt into `artworkPack="cinematic-v1"` on the v02 cue layer. The existing grip supports the live aperture across the same body transform. |
| Camera cues | Author zoom, focus, start and duration separately from character cues. Schedule camera holds through hand contact and the optical pass. Validate projected framing against overlay bounds. |
| `cinematicPolish` | On a v02 cinematic-v1 cue layer, opts into the 3C.3R1 Vanakkam transitions and discovery lighting. The performance review enables it by default. |

[Technical review and local render command](VISUAL-ASSET-CATALOG.md#kwk-11b3c3-continuous-performance-review) · [Canonical review cues](../src/mascot/mascot-performance-review.ts)

## Mascot V2 modular gestures · KWK-15B.1

The v02 mascot supports G01–G14 and V01–V02 through the direct, opt-in `modularGesture` and `modularHandPack` props. One-hand poses select either side. Finger counting selects one through five. Position mirroring reflects the complete performance. The pack shares the corrected shoulder, elbow, wrist and hand-transfer implementation. Vanakkam and rest use their established paths. [Complete gesture matrix and prop contract](ARCHITECTURE.md#modular-hand-and-arm-gestures--kwk-15b1)

The silent master demonstrates paired heart and clap contact, thinking with an upward glance, hands on hips with amusement, shrug with a question mark, and pointing with the established opposite-hand magnifier and aperture. The final section uses EP04's .59 supporting placement scale. Each gesture window shows the movement into and out of the hold. Neutral rest shows the canonical idle pose. [Master video, contact sheet and timestamp index](VISUAL-ASSET-CATALOG.md#mascot-v2-master-showcase)

The owner accepted minor cuff seams, brass highlight differences, stylized finger counts and mild deformation at normal episode size. Fixed authored directions, one modular window per appearance and hand reservation by accessories define the current runtime. The owner approved the V2 master in the KWK-15B.2 brief. Arbitrary target tracking on the modular track, continuous finger articulation and complex grip changes remain deferred. Use the narration-aligned choreography plan for new episode direction.
