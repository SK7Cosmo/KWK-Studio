import type {EpisodeDirection} from "../../../src/character/direction.ts";

// Banking scams: conditional storyboard options only. These symbolic keys
// deliberately fail lookup until an editor maps them to approved scene IDs.
// Remove any option unsupported by the recording. No production clocks here.
export const bankingScamsOptions = {
  IF_THE_OPENING_NEEDS_A_TRUSTED_GUIDE: {
    attention: "shared", tone: "warm",
    purpose: "Acknowledge the listener before the unfamiliar situation begins.",
    direction: {role: "presenter", type: "expression", asset: "E13", entry: "fade", exit: "fade"},
  },
  IF_THE_SPEAKER_DOUBTS_THE_CALLER: {
    attention: "emotion", tone: "serious",
    purpose: "Share the doubt in the voice. Let the caller's claim land first.",
    direction: {role: "reaction", type: "expression", asset: "E05", placement: "bottom-left",
      artifact: {kind: "question"}},
  },
  IF_AN_URGENT_DEMAND_IS_THE_WARNING: {
    attention: "emotion", tone: "safety",
    purpose: "Underline one warning with concern, then yield to the instruction.",
    direction: {role: "reaction", type: "expression", asset: "E11", placement: "bottom-right",
      artifact: {kind: "exclamation"}},
  },
  IF_THE_VIEWER_MUST_READ_THE_SCREEN: {
    attention: "information", tone: "safety",
    purpose: "Give the viewer the entire frame to inspect the message and the response steps.",
    direction: {role: "absent"},
  },
  IF_A_SINGLE_CLUE_NEEDS_POINTING_OUT: {
    attention: "information", tone: "safety",
    purpose: "Lead from the pointing finger to the suspicious request only if this corridor is clear.",
    direction: {role: "companion", type: "gesture", asset: "G04", placement: "bottom-left",
      artifact: {kind: "arrow", from: {x: .32, y: .6}, to: {x: .59, y: .42}}},
  },
  IF_A_CALM_EXPLANATION_HAS_ROOM: {
    attention: "shared", tone: "serious",
    purpose: "Support one explanation beside an uncluttered illustration.",
    direction: {role: "companion", type: "gesture", asset: "G10", placement: "bottom-right"},
  },
  IF_THE_ENDING_OFFERS_REASSURANCE: {
    attention: "emotion", tone: "warm",
    purpose: "End on empathy if the narration reassures someone who has been targeted.",
    direction: {role: "presenter", type: "expression", asset: "E02", artifact: {kind: "heart"}, exit: "fade"},
  },
} as const satisfies EpisodeDirection;
