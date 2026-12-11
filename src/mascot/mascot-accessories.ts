import { clamp, deformArmPoint, smoothstep, type MascotArmRig, type MascotArmSolution, type Vec2 } from "./mascot-animation.ts";
import type { CinematicBackdrop } from "./mascot-cinematic.ts";

export const accessoryKinds = [
  "bulb", "question", "sparkles", "thought", "book", "magnifier", "heart", "exclamation", "confetti",
] as const;
export type AccessoryKind = typeof accessoryKinds[number];

// Contact and foreground finger shapes measured on the existing hand plates.
// The joint in the rig sits at the wrist and continues to drive the mesh.
export const handGrips = {
  L: {
    contact: { x: 293, y: 748 },
    fingers: "M279 719Q295 711 316 721L324 733Q319 749 289 745L281 737Z M286 744Q300 746 313 759Q320 772 303 780L285 766Z",
  },
  R: {
    contact: { x: 742, y: 736 },
    fingers: "M714 712Q731 697 750 710L755 723Q751 735 725 735L712 725Z M737 732Q747 738 753 754L748 768Q730 769 724 755Z",
  },
} as const;

export function resolveHandGrip(
  side: keyof typeof handGrips,
  rig: MascotArmRig,
  angles: Pick<MascotArmSolution, "shoulder" | "elbow" | "wrist">,
  offset: Vec2 = { x: 0, y: 0 },
  grips: Record<keyof typeof handGrips, { contact: Vec2 }> = handGrips,
) {
  const contact = grips[side].contact;
  const rest = { x: contact.x + offset.x, y: contact.y + offset.y };
  const position = deformArmPoint(rest, rig, angles);
  const along = deformArmPoint({ x: rest.x + 1, y: rest.y }, rig, angles);
  return { position, angle: Math.atan2(along.y - position.y, along.x - position.x) * 180 / Math.PI };
}

type SceneAnchor = { space: "scene"; position: Vec2 };
type AccessoryAnchor =
  | SceneAnchor
  | { space: "mascot"; position: Vec2 }
  | { space: "hand"; side: "L" | "R"; offset?: Vec2 };

export type MascotAccessory = {
  id: string;
  /** Scene pixels for scene anchors and reference pixels for mascot/hand anchors. */
  size?: number;
  color?: string;
  opacity?: number;
  /** Seconds relative to the beginning of the appearance window. */
  at: number;
  duration: number;
  enter?: number;
  exit?: number;
  /** Compact cue-driven artwork for the four registered expression effects. */
  appearance?: "expression";
  /** Cinematic celebration palette for the local background. */
  backdrop?: CinematicBackdrop;
  /** Raise a cinematic hand-held magnifier to the corresponding eye. */
  inspect?: boolean;
  /** Holding defaults to finger occlusion. Specify a layer to override depth. */
  layer?: "behind" | "front";
} & (
  | { kind: "book"; anchor: SceneAnchor }
  | { kind: Exclude<AccessoryKind, "book">; anchor: AccessoryAnchor }
);

function supportsAnchor(kind: AccessoryKind, anchor: AccessoryAnchor) {
  return kind !== "book" || anchor.space === "scene";
}

export function sampleAccessory(accessory: MascotAccessory, seconds: number) {
  if (!supportsAnchor(accessory.kind, accessory.anchor)) return null;
  const local = seconds - accessory.at;
  const life = accessory.duration;
  if (local < 0 || local >= life) return null;
  const enter = clamp(accessory.enter ?? 0.3, 0, life);
  const exit = clamp(accessory.exit ?? 0.35, 0, life);
  const open = enter > 0 ? smoothstep(0, enter, local) : 1;
  const close = exit > 0 ? 1 - smoothstep(life - exit, life, local) : 1;
  const held = accessory.anchor.space === "hand";
  return {
    opacity: open * close * clamp(accessory.opacity ?? 1, 0, 1),
    scale: (held ? 0.88 : 0.65) + (held ? 0.12 : 0.35) * open,
    rise: held ? 0 : 13 * (1 - open) - 9 * (1 - close),
    progress: clamp(local / life, 0, 1),
    elapsed: local,
  };
}
