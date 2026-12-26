import {gestures, portraits, poses} from "../KamalaShowcaseV2/outlines";

// Follow the outside of the ears, leaving the sheet margin and detached
// stray hairs outside the display path. Keep the original face as one piece.
const reactions = {
  neutral: {...portraits.neutral, outline: `
    M16 301 Q16 239 47 230 L59 226 Q61 221 82 217 L111 206
    C87 196 94 173 110 160 L108 155 C95 159 77 104 89 105
    C86 54 113 9 162 16 C206 9 238 51 233 106
    C246 103 232 157 221 154 Q216 174 205 184 L205 203
    L237 218 Q242 215 249 219 Q281 226 303 262 L303 301 Z`},
  surprised: {...portraits.surprised, outline: `
    M20 303 Q20 239 51 230 L60 227 Q65 221 85 219 L112 208
    C88 194 93 175 110 161 L109 156 C96 158 77 104 89 105
    C87 57 112 10 165 17 C207 11 237 60 231 106
    C244 105 233 157 221 154 Q216 174 206 186 L206 205
    L239 220 Q245 217 251 221 Q283 232 300 260 L300 303 Z`},
  joyful: {...portraits.joyful, outline: `
    M19 301 Q18 238 54 227 L60 225 Q63 220 82 217 L105 207
    C82 195 87 171 104 158 L103 154 C90 157 75 103 86 105
    C83 52 117 7 162 18 C203 11 234 55 229 106
    C241 101 230 157 220 154 Q215 173 202 184 L202 203
    L237 219 Q243 215 248 219 Q278 226 299 260 L300 301 Z`},
} as const;

// The neutral master is the only drawing with detail below the shoulders
// and enough original pixels for our portrait framing.
const master = {
  file: "01_kamala_master_neutral",
  bindi: [438, 169],
  outline: `
    M228 588 Q227 564 246 523 L254 504 L264 415 Q266 391 282 343
    Q296 296 330 285 L343 279 L353 280 L376 271 L367 260
    C358 251 367 237 378 230 L372 226
    C361 223 352 182 363 184 C359 129 396 93 435 103
    C467 94 499 131 493 185 C502 185 491 227 485 225
    Q478 245 465 256 L466 272 L497 285 Q509 282 524 292
    Q578 328 616 373 L595 459 L605 617 L599 950
    L304 950 L283 643 Q233 627 227 588 Z`,
} as const;

export const framing = {
  wide: {width: 336, height: 468, scale: 2, x: 848, y: 974, roomWidth: 1920, pan: 0},
  medium: {width: 352, height: 360, scale: 1.75, x: 892, y: 299, roomWidth: 2304, pan: -52},
  reaction: {width: 320, height: 320, scale: 1.5, x: 892, y: 350, roomWidth: 2496, pan: -47},
  portrait: {width: 864, height: 1152, scale: 1.75, x: 892, y: 255, roomWidth: 2688, pan: -100},
} as const;

type Values<T> = T[keyof T];
type Shot =
  | {view: "wide"; drawing: Values<typeof poses>}
  | {view: "medium"; drawing: Values<typeof gestures>}
  | {view: "reaction"; drawing: Values<typeof reactions>}
  | {view: "portrait"; drawing: typeof master};

export type Cue = Shot & {at: number};

// Keep a shared eyeline within each setup. Each pose is a complete drawing.
export const cues: Cue[] = [
  {at: 0, view: "wide", drawing: poses.welcome},
  {at: 3.5, view: "medium", drawing: gestures.explain},
  {at: 6, view: "reaction", drawing: reactions.neutral},
  {at: 8.25, view: "reaction", drawing: reactions.surprised},
  {at: 10.5, view: "reaction", drawing: reactions.joyful},
  {at: 13.5, view: "medium", drawing: gestures.point},
  {at: 16.5, view: "medium", drawing: gestures.present},
  {at: 19.5, view: "wide", drawing: poses.stir},
  {at: 23.5, view: "wide", drawing: poses.serve},
  {at: 27, view: "medium", drawing: gestures.explain},
  {at: 29.5, view: "portrait", drawing: master},
  {at: 33, view: "wide", drawing: poses.welcome},
];

export const durationSeconds = 36;

export function placement({view, drawing}: Cue) {
  const {x, y, width, height, scale} = framing[view];
  const [anchorX, anchorY] = "feet" in drawing ? drawing.feet : drawing.bindi;
  return {
    left: Math.round(x - anchorX * scale),
    top: Math.round(y - anchorY * scale),
    width: width * scale,
    height: height * scale,
  };
}
