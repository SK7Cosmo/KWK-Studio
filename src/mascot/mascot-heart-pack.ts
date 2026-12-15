import type { ModularHandPack } from "./mascot-hand-plates.ts";

const directory = "shared/mascot/characters/KWK-CH-001/v02/hand-poses-v1/g03";
const dimensions = { width: 200, height: 226, scale: .49 };

export const g03HandPack = {
  version: 1,
  design: "v02",
  poses: {
    "heart-half": {
      L: {
        ...dimensions, src: `${directory}/heart-left.png`,
        wrist: { x: 38, y: 191 }, wristAxis: { x: .91, y: -.42 }, cuffWidth: 43,
        contacts: { indexTip: { x: 195.5, y: 39.5 }, thumbPad: { x: 195.5, y: 172.5 } },
      },
      R: {
        ...dimensions, src: `${directory}/heart-right.png`,
        wrist: { x: 162, y: 191 }, wristAxis: { x: -.91, y: -.42 }, cuffWidth: 43,
        contacts: { indexTip: { x: 4.5, y: 39.5 }, thumbPad: { x: 4.5, y: 172.5 } },
      },
    },
  },
} satisfies ModularHandPack;
