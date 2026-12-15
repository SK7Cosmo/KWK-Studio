import { accessoryKinds, type AccessoryKind } from "./mascot-accessories.ts";
import { emotionLabel, MASCOT_EMOTIONS, type MascotEmotion } from "./mascot-acting.ts";
import { EXPRESSION_NAMES, GESTURE_NAMES, type MascotGestureName } from "./mascot-animation.ts";
import { gestureRegistry, type ModularGestureId } from "./mascot-gestures.ts";
import { choreographyArtifacts, mascotCapabilities, mascotPresets } from "./mascot-presets.ts";

const emotionContext = {
  neutral: "Quiet listening, observation or a return to rest.",
  warm: "Welcome, reassurance, thanks or farewell.",
  happy: "A recommendation, small success or friendly explanation.",
  curious: "An open question or something worth a closer look.",
  thinking: "A pause to work out an answer.",
  confusion: "An apparent contradiction, uncertainty or a puzzling result.",
  investigation: "Examining an object or comparing evidence.",
  realization: "The moment separate clues come together.",
  surprised: "A quick reaction to an unexpected turn.",
  discovery: "A reveal the viewer can see and understand.",
  concern: "A caution, obstacle or sympathetic reaction.",
  sadness: "A subdued response to loss or a quiet ending.",
  amusement: "A playful aside, punch line or knowing glance.",
  excited: "A significant success or shared celebration.",
  satisfaction: "Settling after a result, resolution or appreciation.",
} satisfies Record<MascotEmotion, string>;

const gesturePurpose = {
  G01: "Endorse a recommendation", G02: "Reject an option or flag a warning",
  G03: "Show affection or gratitude", G04: "Volunteer or attract attention",
  G05: "Direct attention sideways", G06: "Offer or present an idea",
  G07: "Greet or say goodbye", G08: "Ask or show uncertainty",
  G09: "Celebrate a result", G10: "Count one through five, one pose per appearance",
  G11: "Consider a question", G12: "Playful confidence or a resolved stance",
  G13: "Greet with a bow and joined palms", G14: "Rest naturally",
  V01: "Direct attention upward", V02: "Present or invite with both palms",
} satisfies Record<ModularGestureId, string>;

const bodyPurpose = {
  none: "Rest with idle motion", wave: "Greet or dismiss", point: "Target a normalized scene point",
  nod: "Acknowledge or emphasize", think: "Lift a hand while considering a thought",
  peekaboo: "Reveal the character from a staged edge", bounce: "Lift the character on a joyous beat",
  vanakkam: "Bow with joined hands", "lean-in": "Lean toward important detail", ponder: "Bring a hand to the chin",
  celebrate: "Rise and raise both arms", recoil: "Lean back in surprise", chuckle: "Two light body pulses after a joke",
} satisfies Record<MascotGestureName, string>;

const accessoryPurpose = {
  magnifier: "Inspect a detail. Resting grip reserves one hand. Live aperture uses the cinematic pack and its dedicated cue.",
  book: "Set nearby as scene artwork. Handheld book remains deferred.",
  bulb: "Show an idea forming. Leave time for the cinematic bulb to light.",
  question: "Punctuate an open question beside the face.",
  thought: "Give the viewer a short pause to think.",
  sparkles: "Highlight a discovery with a brief accent.",
  exclamation: "Emphasize a sudden realization or surprise.",
  heart: "Show affection or thanks beside the mascot.",
  confetti: "Celebrate briefly behind the mascot and away from important artwork.",
} satisfies Record<AccessoryKind, string>;

/** Planning guidance keyed by the runtime registries. Runtime cue validation owns compatibility. */
export const mascotChoreographyCapabilities = {
  design: "v02",
  status: {
    modularGestures: "owner-visually-approved KWK-15B.1",
    facialActing: mascotCapabilities.acting.status,
    reference: mascotCapabilities.continuousPerformance.canonicalReference,
    releaseGates: mascotCapabilities.approval,
  },
  expressions: MASCOT_EMOTIONS.map((id) => ({ id, label: emotionLabel(id), purpose: emotionContext[id] })),
  legacyExpressions: EXPRESSION_NAMES,
  gestures: Object.entries(gestureRegistry).map(([key, definition]) => {
    const id = key as ModularGestureId;
    return {
      id, name: definition.name, purpose: gesturePurpose[id],
      hands: "arm" in definition ? "one; choose L or R before mirroring" : id === "G14" ? "none" : "both",
      contact: id === "G03" ? "palms form heart" : id === "G09" ? "repeated clap" : id === "G11" ? "chin"
        : id === "G12" ? "hips" : id === "G13" ? "joined palms" : null,
      orientations: ["normal", "mirrored"],
    };
  }),
  modularTiming: "One window per standalone appearance. Hold uses full extension. The remaining window splits evenly between formation and release.",
  visibility: "Review at delivery viewing size, especially for fingers and contact. Fixed pose directions mirror with placement. Keep overlays clear of the face, hands, artwork and type.",
  accessories: accessoryKinds.map((id) => ({
    id, purpose: accessoryPurpose[id], ...mascotCapabilities.accessories[id],
    timedMascotAnchor: id in mascotCapabilities.expressionEffects || id in choreographyArtifacts,
  })),
  effectPlacement: { ...mascotCapabilities.expressionEffects, ...choreographyArtifacts },
  body: GESTURE_NAMES.map((id) => ({ id, purpose: bodyPurpose[id] })),
  placement: mascotCapabilities.placement,
  travel: mascotCapabilities.motion,
  transitions: ["enter", "exit"],
  bodyLimitations: mascotCapabilities.continuousPerformance.limitations,
  presets: Object.keys(mascotPresets),
};
