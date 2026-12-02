import { useId } from "react";
import { StrokeDrawing, type StrokePath } from "../../../engines/StrokeDrawing";

const viewBox = "0 0 480 460";
const head = "M173 141C160 133 145 123 122 126C89 130 78 153 84 180C91 212 116 231 143 238Q160 242 172 224C179 240 198 251 207 263Q219 278 215 296C210 328 226 348 254 350C288 353 319 331 320 305C321 291 311 285 302 294Q297 298 294 307C287 322 266 325 255 313C245 301 252 284 262 271C277 251 298 241 307 223Q320 240 338 236C365 229 389 209 397 182C404 153 390 130 360 126C338 123 320 132 306 142C288 122 266 117 240 117C212 117 190 123 173 141Z";
const crown = "M167 146Q171 130 184 113L194 91Q200 77 211 71Q213 53 227 45L240 26L253 45Q267 53 269 71Q280 77 286 91L296 113Q309 130 313 146Q237 124 167 146Z";
const shoulders = "M211 274Q184 277 165 293Q144 313 131 343Q174 376 240 383Q307 375 349 343Q330 299 306 291L285 284";
const trunk = "M176 159C168 198 183 231 206 252Q225 268 218 294C211 328 229 349 254 350C287 351 317 329 319 307C321 290 309 286 301 295C294 303 295 314 281 318C263 326 247 312 249 298C251 277 261 261 284 242C309 223 317 185 305 158";
const leftEar = "M165 153Q130 132 109 150Q84 175 117 207Q134 222 151 224Q132 201 134 175Q135 162 150 158";
const rightEar = "M315 153Q350 132 371 150Q396 175 363 207Q346 222 329 224Q348 201 346 175Q345 162 330 158";
const forehead = "M224 169Q240 178 256 169M226 178Q240 186 254 178M240 164V185";
const gold = "#edbc75";
const bright = "#ffe0a1";
const etched = "#c48a50";

const outline: StrokePath[] = [
  { d: head, stroke: etched, width: 2.8 },
  { d: trunk, stroke: bright, width: 3.5 },
  { d: leftEar, stroke: gold, width: 2.2 },
  { d: rightEar, stroke: gold, width: 2.2 },
  { d: shoulders, stroke: etched, width: 2.8 },
  { d: "M188 218Q202 239 220 240Q206 253 192 241Q185 232 188 218ZM297 214Q299 236 315 246Q299 250 286 237Z", stroke: bright, width: 1.8 },
  { d: "M187 193Q201 179 220 191M260 191Q279 179 293 193M189 200Q203 210 218 198M262 198Q277 210 291 200", stroke: bright, width: 2.3 },
  { d: forehead, stroke: gold, width: 1.9 },
  { d: "M224 250Q234 254 250 248M227 262Q237 265 246 260M230 276Q237 279 242 275M225 294Q232 297 240 294", stroke: etched, width: 1.7 },
];
const crownDetails: StrokePath[] = [
  { d: crown, stroke: bright, width: 3 },
  { d: "M177 136Q238 114 303 136M185 119Q239 100 295 119M196 98Q240 82 284 98M209 77Q239 63 271 77M224 53Q241 45 256 53", stroke: gold, width: 2 },
  { d: "M212 106Q222 91 240 105Q258 91 268 106Q252 109 240 124Q229 109 212 106ZM240 72Q225 64 240 53Q255 64 240 72Z", stroke: bright, width: 1.6 },
  { d: "M201 112l8 5l-14 6M279 112l-8 5l14 6M212 88q11-10 22-6m12 0q11-4 22 6", stroke: etched, width: 1.5 },
];
const jewellery: StrokePath[] = [
  { d: "M147 230q-14 8-8 21q6 13 19 6q13-9 6-23m169-4q14 8 8 21q-6 13-19 6q-13-9-6-23", stroke: bright, width: 2.7 },
  { d: "M150 249q-18 18 0 28q18-10 0-28Zm180 0q18 18 0 28q-18-10 0-28Z", stroke: gold, width: 2.2 },
  { d: "M164 309Q199 364 240 366Q285 364 316 313M152 326Q196 372 240 374Q288 372 328 326", stroke: gold, width: 2.6 },
  { d: "M240 363q-14 12 0 24q14-12 0-24Z", stroke: bright, width: 2 },
];
const petals = [
  "M240 434Q210 423 194 393Q221 390 240 420Q259 390 286 393Q270 423 240 434Z",
  "M239 435C198 438 170 420 159 406C187 403 210 413 239 435ZM241 435C282 438 310 420 321 406C293 403 270 413 241 435Z",
  "M234 438Q192 450 147 424Q173 421 194 427M246 438Q288 450 333 424Q307 421 286 427",
  "M240 433C219 421 221 405 240 390C259 405 261 421 240 433Z",
];
const lotus = petals.map((d, i) => ({ d, stroke: i === 3 ? bright : gold, width: i === 3 ? 2.5 : 1.65 }));

export function DevotionalPortrait({ beat, cue }: {
  beat: number; cue: (at: number, length?: number) => number;
}) {
  const id = useId();
  const fill = (name: string) => `url(#${id}${name})`;
  const shimmer = cue(2.25, 1);
  const sweeps = [trunk, "M177 136Q238 114 303 136", "M152 326Q196 372 240 374Q288 372 328 326"];
  return <>
    <svg viewBox={viewBox} width="100%" height="100%" aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id={id + "face"} cx=".45" cy=".32" r=".68">
          <stop stopColor="#b67846" /><stop offset=".55" stopColor="#76412d" /><stop offset="1" stopColor="#382020" />
        </radialGradient>
        <linearGradient id={id + "metal"} x1="0" y1="0" x2=".3" y2="1">
          <stop stopColor="#e8b26c" /><stop offset=".25" stopColor="#91502f" />
          <stop offset=".56" stopColor="#bd8149" /><stop offset="1" stopColor="#4e2924" />
        </linearGradient>
      </defs>
      <g opacity={cue(.95, 1.25)}>
        <path d={shoulders} fill={fill("metal")} />
        <path d={head} fill={fill("face")} />
        <path d={leftEar + rightEar} fill="#3e2324" opacity=".74" />
        <path d="M198 157Q240 140 281 156Q259 144 240 145Q219 146 198 157ZM234 216Q241 207 247 216Q252 227 246 240Q239 245 232 240Q228 229 234 216Z" fill="#eaba77" opacity=".24" />
        <path d="M188 218Q202 239 220 240Q206 253 192 241Q185 232 188 218ZM297 214Q299 236 315 246Q299 250 286 237Z" fill="#edc88b" />
        <circle cx="205" cy="199" r="2.2" fill="#402521" /><circle cx="275" cy="199" r="2.2" fill="#402521" />
      </g>
      <g opacity={cue(1.45, .9)}>
        <path d={crown} fill={fill("metal")} />
        <path d="M240 98L249 108L240 120L231 108Z" fill="#7d3333" stroke="#e8bb7d" strokeWidth="1.5" />
        <circle cx="240" cy="107" r="2.1" fill={bright} />
        <path d={petals.join(" ")} fill={fill("metal")} opacity=".74" />
      </g>
      <g fill={bright} opacity={cue(1.95, .75) * .85}>
        {Array.from({ length: 15 }, (_, i) => {
          const x = (i - 7) * 9;
          return <circle key={i} cx={240 + x} cy={357 - x ** 2 * .006} r={i % 2 ? 1.6 : 2.3} />;
        })}
        <circle cx="150" cy="264" r="3" /><circle cx="330" cy="264" r="3" />
        <circle cx="240" cy="376" r="3.2" />
      </g>
    </svg>
    <StrokeDrawing artwork={{ viewBox, paths: outline }} mode="simultaneous" preset="gold"
      delay={beat * .52} duration={beat * 1.25} easing="inOutCubic" style={{ position: "absolute", inset: 0 }} />
    <StrokeDrawing artwork={{ viewBox, paths: crownDetails }} preset="gold"
      delay={beat * 1.04} duration={beat * 1.02} style={{ position: "absolute", inset: 0 }} />
    <StrokeDrawing artwork={{ viewBox, paths: jewellery }} preset="gold"
      delay={beat * 1.47} duration={beat * .9} style={{ position: "absolute", inset: 0 }} />
    <StrokeDrawing artwork={{ viewBox, paths: lotus }} mode="simultaneous" preset="gold"
      delay={beat * 1.72} duration={beat * .65} style={{ position: "absolute", inset: 0 }} />
    <svg viewBox={viewBox} width="100%" height="100%" aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
      <g fill="none" stroke="#fff4c9" strokeWidth="2.65" strokeLinecap="round" opacity={Math.sin(Math.PI * shimmer) * .85}>
        {sweeps.map((d) => <path key={d} d={d} pathLength={1} strokeDasharray=".085 1" strokeDashoffset={-.92 * shimmer} />)}
      </g>
    </svg>
  </>;
}

export function ShrineArch() {
  const id = useId();
  const arch = "M245 427V252C245 158 335 96 480 43C625 96 715 158 715 252V427";
  return <svg viewBox="0 0 960 540" width="100%" height="100%" aria-hidden="true">
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#c98f58" /><stop offset=".25" stopColor="#77452d" />
        <stop offset=".58" stopColor="#a9683e" /><stop offset="1" stopColor="#422926" />
      </linearGradient>
    </defs>
    <path d={arch + "H245Z"} fill="#25151c" opacity=".61" />
    <g fill="none" strokeLinejoin="round">
      <path d={arch} stroke={`url(#${id})`} strokeWidth="23" />
      <path d="M231 429V252C231 153 325 85 480 28C635 85 729 153 729 252V429" stroke="#bf8651" strokeWidth="2" />
      <path d="M257 428V253C257 165 341 107 480 57C619 107 703 165 703 253V428" stroke="#d29e68" strokeWidth="2" />
      <path d="M263 428V254C263 171 344 115 480 64C616 115 697 171 697 254V428" stroke="#96613f"
        strokeDasharray="1 5" strokeWidth="2" strokeLinecap="round" />
      <path d={arch} stroke="#f1bd7e" strokeWidth="2" strokeDasharray="1 6" strokeLinecap="round" opacity=".69" />
      <g stroke="#af7248" opacity=".54">
        <circle cx="480" cy="240" r="143" strokeWidth="1.2" />
        <circle cx="480" cy="240" r="151" strokeDasharray="1 5" />
        {Array.from({ length: 28 }, (_, i) => (
          <path key={i} d="M480 98q-15 14 0 27q15-13 0-27Z" transform={`rotate(${i * 360 / 28} 480 240)`} />
        ))}
      </g>
      <path d="M468 44q-17-5-13-15q13 1 25 15q12-14 25-15q4 10-13 15M480 43q-10-9 0-19q10 10 0 19Z"
        stroke="#e6b073" strokeWidth="1.5" />
      {[245, 715].map((x) => <g key={x} transform={`translate(${x} 0)`} stroke="#c28a59">
        <path d="M-22 239H22L17 252H-17ZM-17 258H17L13 277H-13ZM-14 401H14L21 415H-21ZM-24 421H24V431H-24Z"
          fill="#57372a" strokeWidth="1.4" />
        <path d="M-8 282V397M0 280V400M8 282V397M-20 246H20M-20 425H20" opacity=".54" />
      </g>)}
      <path d="M201 432H759M229 438H731" stroke="#aa724b" opacity=".39" />
    </g>
  </svg>;
}
