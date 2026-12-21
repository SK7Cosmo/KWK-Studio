import { HAND_PLATE_RADIUS, type HandPlate, type ModularHandPack } from "./mascot-hand-plates.ts";
import { g03HandPack } from "./mascot-heart-pack.ts";

const directory = "shared/mascot/characters/KWK-CH-001/v02/hand-poses-v1";

function plate(file: string, size: [number, number], pivot: [number, number],
  axis: [number, number], cuffWidth: number, scale: number, contacts?: HandPlate["contacts"],
  batch = "batches-02-06"): HandPlate {
  return {
    src: `${directory}/${batch}/${file}.png`, width: size[0], height: size[1],
    wrist: { x: pivot[0], y: pivot[1] }, wristAxis: { x: axis[0], y: axis[1] },
    cuffWidth, scale, ...(contacts && { contacts }),
  };
}

const finalPlate = (file: string, size: [number, number], pivot: [number, number],
  axis: [number, number], cuffWidth: number, scale: number, contacts?: HandPlate["contacts"]) =>
  plate(file, size, pivot, axis, cuffWidth, scale, contacts, "final-additions");

/** G03, batches 02–06 and the final additions from the owner's master archive. */
export const handPosePack = {
  ...g03HandPack,
  poses: {
    ...g03HandPack.poses,
    // The source-sheet thumbs face right on the left tile and left on the right tile.
    "thumbs-up": {
      L: plate("thumb-up-r", [193, 189], [173, 135], [-1, -.02], 72, .48),
      R: plate("thumb-up-l", [193, 189], [20, 135], [1, -.02], 72, .48),
    },
    "thumbs-down": {
      L: plate("thumb-down-r", [201, 202], [179, 54], [-1, .02], 76, .465),
      R: plate("thumb-down-l", [193, 194], [20, 53], [1, .02], 74, .48),
    },
    palm: {
      L: plate("palm-l", [152, 259], [64, 233], [-.02, -1], 63, .46),
      R: plate("palm-r", [151, 256], [86, 231], [.02, -1], 63, .46),
    },
    point: {
      L: plate("point-l", [274, 170], [249, 110], [-1, -.16], 87, .405, { indexTip: { x: 8, y: 20 } }),
      R: plate("point-r", [275, 171], [25, 112], [1, -.16], 86, .405, { indexTip: { x: 267, y: 20 } }),
    },
    clap: {
      L: finalPlate("clap-l", [377, 898], [53, 806], [.88, -.48], 129, .18, { palm: { x: 330, y: 518 } }),
      R: finalPlate("clap-r", [404, 818], [321, 741], [-.87, -.49], 131, .174, { palm: { x: 40, y: 447 } }),
    },
    chin: {
      L: finalPlate("thinking-l", [395, 372], [68, 293], [.89, -.45], 134, .252, { indexTip: { x: 379, y: 44 } }),
      R: finalPlate("thinking-r", [394, 372], [324, 293], [-.89, -.45], 134, .245, { indexTip: { x: 13, y: 45 } }),
    },
    hip: {
      L: finalPlate("hips-l", [408, 385], [77, 80], [.72, .69], 133, .254),
      R: finalPlate("hips-r", [403, 384], [326, 82], [-.72, .69], 133, .245),
    },
    "count-one": {
      L: plate("count-1-l", [137, 230], [63, 205], [.02, -1], 64, .51),
      R: plate("count-1-r", [137, 230], [74, 205], [-.02, -1], 64, .51),
    },
    "count-two": {
      L: plate("count-2-l", [132, 238], [65, 213], [0, -1], 62, .50),
      R: plate("count-2-r", [132, 238], [66, 213], [0, -1], 62, .50),
    },
    "count-three": {
      L: plate("count-3-l", [132, 243], [63, 217], [.02, -1], 62, .50),
      R: plate("count-3-r", [132, 243], [68, 217], [-.02, -1], 62, .50),
    },
    "count-four": {
      L: finalPlate("count-4-l", [358, 698], [174, 652], [0, -1], 159, .175),
      R: finalPlate("count-4-r", [358, 698], [183, 652], [0, -1], 159, .167),
    },
    "count-five": {
      L: plate("count-5-l", [173, 258], [69, 230], [0, -1], 61, .46),
      R: plate("count-5-r", [170, 256], [102, 229], [0, -1], 61, .46),
    },
  },
} satisfies ModularHandPack;

// Keep the owner-approved registrations available for historical reproduction.
// The review finish increases the whole silhouette, including its landmarks,
// within the existing hand frame. It does not stretch digits independently.
function fullerPlate(plate: HandPlate): HandPlate {
  const radius = Math.hypot(Math.max(plate.wrist.x, plate.width - plate.wrist.x),
    Math.max(plate.wrist.y, plate.height - plate.wrist.y));
  return { ...plate, scale: Math.min(plate.scale * 1.09, HAND_PLATE_RADIUS / radius) };
}

export const refinedHandPosePack: ModularHandPack = {
  ...handPosePack, finish: "refined",
  poses: Object.fromEntries(Object.entries(handPosePack.poses).map(([name, pair]) =>
    [name, { L: fullerPlate(pair.L), R: fullerPlate(pair.R) }])),
};
