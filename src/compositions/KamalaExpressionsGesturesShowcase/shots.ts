import {gestures, portraits} from "../KamalaShowcaseV2/outlines";

// Display clips in source pixels. Follow the outer contour only, including
// the gaps between the raised hand / spoon and the shoulder.
const expressions = {
  ...portraits,
  curious: {
    file: "expressions/expr_05_curious",
    bindi: [181, 45],
    outline: `M17 302 Q12 249 40 232 L67 219 L82 217 L108 206
      C84 192 80 175 98 152 Q90 139 90 122 Q86 92 94 94
      C106 28 147 2 189 20 Q252 40 240 111
      Q244 119 235 125 Q239 140 225 154 Q214 178 195 188 L196 196
      L239 217 L251 221 Q294 236 302 265 L302 302 Z`,
  },
  thinking: {
    file: "expressions/expr_06_thinking",
    bindi: [161, 44],
    outline: `M16 303 Q16 239 51 229 L66 224 Q72 220 84 220 L108 212
      Q84 190 111 165 L98 154 Q81 125 86 106
      C70 49 119 6 159 18 C199 8 224 53 230 102
      C242 106 234 145 224 154 Q216 175 212 191 L211 202
      L243 221 L252 221 Q287 230 303 267 L303 303 Z`,
  },
};

const hands = {
  ...gestures,
  welcome: {
    file: "gestures/gesture_01_right_open_palm",
    bindi: [175, 34],
    outline: `M83 344 Q84 314 104 284 L101 248
      C95 284 71 300 57 280 Q41 258 56 233 L69 184
      Q68 128 77 132 Q80 118 86 121 Q90 113 93 119
      Q100 115 101 130 L102 152 Q110 144 117 147 L143 135
      C125 132 123 114 136 105 Q117 77 127 74
      C123 35 146 10 176 16 C203 13 218 42 216 75
      Q226 77 213 104 L210 105 Q207 114 198 123 L198 134
      L219 145 Q225 141 231 145 Q255 148 275 182 L303 206
      Q289 254 295 344 Z`,
  },
  spoon: {
    file: "gestures/gesture_08_left_spoon",
    bindi: [176, 34],
    outline: `M81 344 L86 312 Q39 295 54 259 L65 206 Q79 154 103 151
      L143 138 L145 132 C125 135 125 113 138 105 Q119 79 127 74
      C125 37 149 11 177 17 C204 13 220 43 218 75
      Q226 78 215 103 L211 104 Q208 114 200 123 L200 133
      L222 145 Q226 141 231 145 L254 155 L254 136
      C239 126 247 101 259 101 C274 101 277 128 261 136
      L261 158 Q284 167 283 189 L302 205 Q293 251 299 344 Z M95 241 L95 275 L86 270 Z`,
  },
  offer: {
    file: "gestures/gesture_09_both_cupped",
    bindi: [167, 34],
    outline: `M70 344 L79 304 Q60 295 58 237 Q52 197 76 160
      Q84 151 107 146 L135 134 C114 135 114 115 128 106
      Q109 79 118 74 C114 34 139 10 165 16 C190 14 210 36 209 75
      Q218 78 205 103 L202 104 Q199 114 191 123 L191 134
      L213 143 Q217 139 222 143 Q250 151 270 173 L293 205
      Q277 263 286 344 Z M78 240 L78 271 L73 267 Z`,
  },
};

export type Effect = "question" | "thought" | "exclamation" | "confetti" | "heart" | "sparkles" | "arrow" | "book";
type Shot = {at: number; effect?: Effect} & (
  | {view: "portrait"; drawing: typeof expressions[keyof typeof expressions]}
  | {view: "counter"; drawing: typeof hands[keyof typeof hands]}
);

export const shots: Shot[] = [
  {at: 0, view: "counter", drawing: hands.welcome},
  {at: 3.5, view: "portrait", drawing: expressions.neutral},
  {at: 6, view: "portrait", drawing: expressions.curious, effect: "question"},
  {at: 8.5, view: "portrait", drawing: expressions.thinking, effect: "thought"},
  {at: 11, view: "portrait", drawing: expressions.surprised, effect: "exclamation"},
  {at: 13.5, view: "portrait", drawing: expressions.joyful},
  {at: 16, view: "portrait", drawing: expressions.smile},
  {at: 18.5, view: "counter", drawing: hands.explain},
  {at: 22, view: "counter", drawing: hands.point, effect: "arrow"},
  {at: 25.5, view: "counter", drawing: hands.present, effect: "book"},
  {at: 29, view: "counter", drawing: hands.spoon, effect: "sparkles"},
  {at: 32.5, view: "portrait", drawing: expressions.joyful, effect: "confetti"},
  {at: 36, view: "counter", drawing: hands.offer, effect: "heart"},
  {at: 39.5, view: "counter", drawing: hands.welcome},
];

export const durationSeconds = 43;
