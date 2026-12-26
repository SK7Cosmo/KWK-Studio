import type {AccessoryKind} from "../../mascot/mascot-accessories";
import {shots} from "../KamalaExpressionsGesturesShowcase/shots";

// V4 owns the previously reviewed silhouettes. Resolve them by source ID so
// a change in showcase order doesn't change the meaning of an episode cue.
function crop(folder: "expressions" | "gestures", number: number) {
  const prefix = folder === "expressions" ? "expr" : "gesture";
  const id = `${folder}/${prefix}_${String(number).padStart(2, "0")}_`;
  const shot = shots.find(item => item.drawing.file.startsWith(id));
  if (!shot) throw new Error(`Missing Kamala display outline for ${id}`);
  return shot.drawing;
}

// At close-up scale the sheet margin around each ear is visible. V5
// therefore registers its own outer paths for the six selected portraits.
export const expressions = {
  smile: {
    ...crop("expressions", 2),
    outline: `M19 302 Q19 239 46 230 L60 226 Q63 220 82 218 L113 206
      C89 196 95 172 112 161 L110 154 C97 158 80 106 91 109
      C88 60 115 9 166 16 C211 10 239 56 234 108
      C246 102 235 155 224 154 Q219 173 208 184 L208 203
      L238 219 Q243 215 249 220 Q280 225 301 260 L301 302 Z`,
  },
  happy: {
    ...crop("expressions", 3),
    outline: `M19 301 Q18 238 54 227 L60 225 Q63 220 82 217 L105 207
      C82 195 87 171 104 158 L103 153 C90 156 77 107 86 108
      C83 52 117 7 162 18 C203 11 234 55 229 107
      C241 102 230 156 220 154 Q215 173 202 184 L202 203
      L237 219 Q243 215 248 219 Q278 226 299 260 L300 301 Z`,
  },
  curious: {
    ...crop("expressions", 5),
    outline: `M17 302 Q12 249 40 232 L67 219 L82 217 L108 202
      C82 194 80 171 99 149 Q86 146 89 111 Q90 93 95 97
      C107 28 147 2 189 20 Q250 39 239 113
      Q245 110 236 127 Q239 140 225 154 Q214 178 195 188 L195 199
      L239 220 L251 221 Q294 236 302 265 L302 302 Z`,
  },
  thoughtful: {
    ...crop("expressions", 6),
    outline: `M16 303 Q16 239 51 229 L66 224 Q72 220 84 221 L112 210
      C88 198 94 174 113 166 Q84 144 85 116 L87 105
      C72 50 120 7 159 18 C199 10 226 56 230 103
      Q241 100 232 138 Q229 150 224 149 Q220 174 211 182 L211 204
      L243 223 L252 222 Q287 230 303 267 L303 303 Z`,
  },
  surprised: {
    ...crop("expressions", 7),
    outline: `M20 303 Q20 239 51 230 L60 227 Q65 221 85 220 L112 208
      C88 194 93 175 110 161 L109 155
      C95 158 80 107 89 110 C87 57 112 10 165 17
      C207 11 237 60 231 106 C242 106 233 156 221 154
      Q216 174 206 186 L206 205 L239 220 Q245 217 251 221
      Q283 232 300 260 L300 303 Z`,
  },
  concerned: {
    file: "expressions/expr_11_concerned",
    bindi: [165, 45],
    outline: `M17 302 Q14 244 43 233 L58 226 Q68 220 85 221 L114 208
      C90 202 87 175 107 160 Q89 158 84 126 Q82 109 86 115
      C82 52 113 7 158 17 C197 10 230 55 229 108
      Q238 100 232 133 Q227 150 222 148 Q218 169 207 180 L207 203
      L240 222 Q243 220 249 223 Q289 229 302 265 L302 302 Z`,
  },
};

export const gestures = {
  welcome: crop("gestures", 1),
  point: crop("gestures", 4),
  present: crop("gestures", 6),
  explain: crop("gestures", 10),
};

type Mark = Extract<AccessoryKind, "question" | "exclamation" | "thought" | "confetti" | "heart" | "sparkles">;
export type Accent = {
  kind: Mark;
  x: number;
  y: number;
  size: number;
  color?: string;
  delay?: number;
  duration?: number;
};

type Appearance = {
  scale?: number;
  transition?: "cut" | "settle" | "fade";
  enter?: number;
  exit?: number;
};

export type Direction = {
  trigger: string;
  accent?: Accent;
} & (
  | ({role: "presenter" | "reaction"; expression: keyof typeof expressions; placement?: "center" | "left" | "right"} & Appearance)
  | ({role: "companion"; gesture: keyof typeof gestures; placement?: "left" | "right"} & Appearance)
  | {role: "absent"}
);

export const scales = {expression: 2.85, gesture: 1.5};

