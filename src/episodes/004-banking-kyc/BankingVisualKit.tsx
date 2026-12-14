import { useId, type CSSProperties } from "react";

export const ovdNames = {
  aadhaar: "Aadhaar", passport: "Passport", licence: "Driving Licence",
  voter: "Voter ID", job: "NREGA Job Card", npr: "NPR Letter",
} as const;
export type Ovd = keyof typeof ovdNames;
type CardKind = "aadhaar" | "licence" | "voter" | "pan";

const font = "Arial, sans-serif";
const layer: CSSProperties = { position: "absolute", inset: 0 };
const face: CSSProperties = { ...layer, backfaceVisibility: "hidden" };
const paperEdge = "repeating-linear-gradient(174deg, #d5c49f 0 1px, #f8edd0 2px 4px)";
const paperFinish = "radial-gradient(ellipse at 10% 0%, #fffef2, transparent 66%), linear-gradient(150deg, #f5eedb, #e7dac0)";

export function PortraitSilhouette({ color = "#426273" }: { color?: string }) {
  return <svg width="100%" height="100%" viewBox="0 0 142 158" aria-hidden="true">
    <path d="M13 153c2-31 17-47 39-54l5-15h27l6 15c25 7 41 24 41 54Z" fill={color} opacity=".86" />
    <path d="M41 50c0-23 12-37 31-37 20 0 32 15 32 37v8c0 23-14 39-32 39S41 81 41 58Z" fill={color} />
    <path d="m48 105 24 20 23-20-14-8H61Z" fill="#eaf1eb" opacity=".35" />
  </svg>;
}

function AbstractLines({ x, y, widths, color = "#53646a" }: {
  x: number; y: number; widths: readonly number[]; color?: string;
}) {
  return widths.map((width, i) =>
    <rect key={i} x={x} y={y + i * 19} width={width} height="6" rx="3" fill={color} opacity={.32 - i * .025} />);
}

function SpecimenMark({ x, y, color = "#fff8e5", background = "#263b4b" }: {
  x: number; y: number; color?: string; background?: string;
}) {
  return <g transform={`translate(${x} ${y})`}>
    <rect width="121" height="38" rx="6" fill={background} />
    <text x="60.5" y="26" textAnchor="middle" fontSize="22" fontWeight="800" letterSpacing="2" fill={color}>SAMPLE</text>
  </g>;
}

const cards = {
  aadhaar: { title: "Aadhaar", sub: "IDENTITY STUDY", light: "#fffbea", dark: "#e6ddc5", ink: "#253a38", edge: "#8f8f72", accent: "#b57745", portrait: "#dbd8c2" },
  licence: { title: "Driving Licence", sub: "DRIVER CREDENTIAL STUDY", light: "#e8f2f0", dark: "#9bb9bf", ink: "#183b46", edge: "#547784", accent: "#407b86", portrait: "#a9c5c6" },
  voter: { title: "Voter ID", sub: "ELECTOR IDENTITY STUDY", light: "#f2e6ee", dark: "#b8a9c3", ink: "#3f274c", edge: "#635169", accent: "#5a436f", portrait: "#ddd0e2" },
  pan: { title: "PAN", sub: "TAX IDENTITY STUDY", light: "#eaf0f9", dark: "#9eb2d0", ink: "#24395c", edge: "#506689", accent: "#526e99", portrait: "#d3dfec" },
} as const;

export function SpecimenCard({ kind, reflection = .4, reverse = false, highlight = 0 }: {
  kind: CardKind; reflection?: number; reverse?: boolean; highlight?: number;
}) {
  const id = useId();
  const p = cards[kind];
  return <svg width="100%" height="100%" viewBox="0 0 600 376" role="img"
    aria-label={`${p.title} educational sample`} style={{ display: "block", overflow: "visible", fontFamily: font }}>
    <defs>
      <linearGradient id={id + "face"} x2=".82" y2="1" gradientUnits="objectBoundingBox">
        <stop stopColor={p.light} /><stop offset="1" stopColor={p.dark} />
      </linearGradient>
      <linearGradient id={id + "shine"}>
        <stop stopColor="#fff" stopOpacity="0" /><stop offset=".51" stopColor="#fff" stopOpacity=".65" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <clipPath id={id + "clip"}><rect x="3" y="3" width="594" height="361" rx="25" /></clipPath>
    </defs>
    <rect x="3" y="11" width="594" height="363" rx="25" fill={p.edge} />
    <path d="M24 360h552" stroke="#fff" opacity=".5" strokeWidth="2" />
    <rect x="3" y="3" width="594" height="361" rx="25" fill={`url(#${id}face)`} stroke="#fff" strokeOpacity=".62" strokeWidth="2" />
    <g clipPath={`url(#${id}clip)`}>
      {kind === "aadhaar" ?
        <><path d="M0 4h600v10H0" fill="#bd7740" /><path d="M0 344h600v21H0" fill="#477457" opacity=".9" /></> :
        <><path d={kind === "voter" ? "M0 0h600v98H0Z" : "M0 0h600v14H0Z"} fill={p.accent} />
          <path d="M466 369q-16-136 134-244v244Z" fill={p.accent} opacity=".18" />
          <path d="M479 371q-12-127 121-218M500 369q-5-100 101-179" fill="none" stroke="#fff" opacity=".42" /></>}
      <path d={`M${235 + 550 * reflection} 0h110l-213 365h-120Z`} fill={`url(#${id}shine)`} opacity=".55" />
    </g>
    <text x="35" y="69" fill={kind === "voter" ? "#fff6ff" : p.ink} fontWeight="750" fontSize="46">{p.title}</text>
    <SpecimenMark x={442} y={37} background={p.ink} />
    <text x="35" y="124" fill={p.ink} fontWeight="700" fontSize="18" letterSpacing="3">{p.sub}</text>
    {reverse ? <>
      <text x="37" y="196" fill={p.ink} fontSize="31" fontWeight="700">Illustrative reverse</text>
      <AbstractLines x={38} y={232} widths={[412, 345, 273, 330]} color={p.ink} />
    </> : <>
      <rect x="34" y="148" width="145" height="165" rx="9" fill={p.portrait} stroke="#fff" strokeOpacity=".76" />
      <foreignObject x="41" y="153" width="132" height="151"><PortraitSilhouette color={p.accent} /></foreignObject>
      <text x="208" y="181" fill={p.ink} fontSize="21" fontWeight="700">Identity field</text>
      <AbstractLines x={208} y={200} widths={[274, 226]} color={p.ink} />
      <text x="208" y="263" fill={p.ink} fontSize="22" fontWeight="700">{kind === "licence" ? "Expiry" : "Reference"}</text>
      <rect x="201" y="273" width="287" height="56" rx="9" fill="#fff3a4" fillOpacity={highlight * .55} stroke="#806439" strokeWidth={3} strokeOpacity={highlight} />
      <text x="210" y="312" fill={p.ink} fontSize="34" fontWeight="700">
        {kind === "licence" ? "12 MAY 2032" : "••••   ••••"}
      </text>
    </>}
  </svg>;
}

export function FlippingCard({ kind, turn = 0, reflection }: { kind: CardKind; turn?: number; reflection?: number }) {
  return <div style={{ ...layer, transformStyle: "preserve-3d", transform: `rotateY(${turn}deg)` }}>
    <div style={face}><SpecimenCard kind={kind} reflection={reflection} /></div>
    <div style={{ ...face, transform: "rotateY(180deg) translateZ(2px)" }}><SpecimenCard kind={kind} reverse /></div>
  </div>;
}

const bookColors = {
  passport: { dark: "#0a1424", mid: "#203554", light: "#495f79", foil: "#e8c681", ink: "#283f53", title: "PASSPORT", footer: "TRAVEL BOOKLET" },
  job: { dark: "#915820", mid: "#c38a33", light: "#f3d489", foil: "#382518", ink: "#634827", title: "JOB CARD", footer: "RURAL EMPLOYMENT" },
} as const;

export function SpecimenBook({ kind, opening = 0, highlight = 0 }: {
  kind: keyof typeof bookColors; opening?: number; highlight?: number;
}) {
  const p = bookColors[kind];
  const id = useId();
  const cover: CSSProperties = { ...layer, borderRadius: "10px 19px 19px 10px", overflow: "hidden", border: `1px solid ${p.light}` };
  const cloth = `repeating-linear-gradient(74deg, #ffffff10 0 1px, #00000014 1px 2px, transparent 2px 4px),
    repeating-linear-gradient(11deg, #00000017 0 1px, transparent 1px 3px), linear-gradient(134deg, ${p.light}, ${p.mid} 36%, ${p.dark} 96%)`;
  return <div role="img" aria-label={`${kind === "job" ? ovdNames.job : ovdNames.passport} educational sample`}
    style={{ ...layer, transformStyle: "preserve-3d", fontFamily: font }}>
    <div style={{ ...cover, background: cloth, transform: "translateZ(-9px)", bottom: -9, right: -4 }} />
    <div style={{ ...cover, background: paperEdge, transform: "translateZ(-4px)", bottom: -5, right: -1 }} />
    <div style={{ ...cover, background: paperFinish }}>
      <svg width="100%" height="100%" viewBox="0 0 420 534" style={{ display: "block" }}>
        <rect x="34" y="32" width="352" height="469" rx="8" fill="none" stroke={p.ink} strokeOpacity=".28" />
        <path d="M0 3v528h48L21 3Z" fill="#59422d" opacity=".11" />
        <text x="50" y="83" fontWeight="750" fontSize="27" fill={p.ink}>{kind === "job" ? "NREGA Job Card" : "Passport"}</text>
        <SpecimenMark x={251} y={105} background={p.ink} />
        {kind === "job" ? <>
          <text x="51" y="163" fill={p.ink} fontSize="21" fontWeight="700">Work record</text>
          {[0, 1, 2, 3, 4].map((row) => <g key={row} transform={`translate(50 ${183 + 49 * row})`}>
            <rect width="323" height="49" fill={row % 2 ? "#c9ab7720" : "#fff8e560"} stroke="#b7a17c" />
            <path d="M62 0v49m145-49v49" stroke="#b7a17c" />
            <AbstractLines x={76} y={22} widths={[100 - 5 * row]} />
            <AbstractLines x={230} y={22} widths={[88 - 7 * row]} />
          </g>)}
        </> : <>
          <rect x="50" y="158" width="116" height="129" rx="7" fill="#d0d6cd" />
          <foreignObject x="55" y="161" width="106" height="118"><PortraitSilhouette /></foreignObject>
          <text x="184" y="189" fontSize="22" fill={p.ink} fontWeight="700">Identity field</text>
          <AbstractLines x={184} y={210} widths={[165, 116, 150]} />
          <rect x="44" y="322" width="316" height="92" rx="9" fill="#ffe3a3" fillOpacity={highlight * .62}
            stroke="#927246" strokeWidth="3" strokeOpacity={highlight} />
          <text x="55" y="354" fontSize="24" fill={p.ink} fontWeight="700">Expiry</text>
          <text x="55" y="397" fontSize="37" fill={p.ink} fontWeight="750">12 MAY 2024</text>
        </>}
        <text x="51" y="478" fontSize="17" letterSpacing="2" fill={p.ink} fontWeight="700">EDUCATIONAL ILLUSTRATION</text>
      </svg>
      <div style={{ ...layer, background: "linear-gradient(90deg,#28150055 0%,#2815001a 6%,transparent 16%)", opacity: opening }} />
    </div>
    <div style={{ ...layer, transformOrigin: "left center", transformStyle: "preserve-3d",
      transform: `translateZ(5px) rotateY(${-155 * opening}deg)` }}>
      <div style={{ ...cover, ...face, background: cloth, boxShadow: `inset 6px 0 4px ${p.dark}, inset -2px -2px 4px #ffffff4a` }}>
        <svg width="100%" height="100%" viewBox="0 0 420 534" style={{ display: "block" }}>
          <defs><linearGradient id={id + "foil"} x2=".8" y2="1"><stop stopColor={p.foil} />
            <stop offset=".52" stopColor={kind === "job" ? "#785531" : "#fff4cf"} /><stop offset="1" stopColor={p.foil} />
          </linearGradient></defs>
          <g fill="none" stroke={`url(#${id}foil)`}>
            <rect x="34" y="34" width="352" height="466" rx="10" opacity=".72" />
            <rect x="43" y="43" width="334" height="448" rx="7" opacity=".36" />
            {kind === "passport" ?
              <path d="M143 256q67-97 134 0-67 97-134 0Zm17 0q50-64 100 0-50 64-100 0Zm50-55v110m-67-55h134" strokeWidth="3" /> :
              <path d="M141 277q69-35 138 0m-138 15q69-35 138 0m-138 15q69-35 138 0m-69-41v-45m0 27-28-18m28 8 27-20" strokeWidth="4" />}
          </g>
          <text x="210" y="153" textAnchor="middle" fill={p.foil} fontSize="44" fontFamily="Georgia, serif"
            fontWeight="700" letterSpacing="3">{p.title}</text>
          <text x="210" y="350" textAnchor="middle" fill={p.foil} fontSize="19" fontWeight="700" letterSpacing="3">{p.footer}</text>
          <SpecimenMark x={149} y={400} color={p.dark} background={kind === "job" ? "#f5df9a" : "#f0dba9"} />
        </svg>
      </div>
      <div style={{ ...cover, ...face, transform: "rotateY(180deg)", background: `linear-gradient(90deg,transparent 82%, #513f3155), ${paperFinish}` }}>
        <svg width="100%" height="100%" viewBox="0 0 420 534">
          <rect x="29" y="26" width="349" height="478" rx="5" fill="none" stroke={p.ink} opacity=".3" />
          <SpecimenMark x={48} y={55} background={p.ink} />
          <path d="M100 286Q175 164 337 254Q239 376 100 286Zm38-1q84-93 162-29-75 80-162 29Z"
            fill="none" stroke={p.ink} opacity=".15" strokeWidth="3" />
          <text x="49" y="468" fontSize="18" fontWeight="700" fill={p.ink} letterSpacing="2">ILLUSTRATIVE INSIDE COVER</text>
        </svg>
      </div>
    </div>
  </div>;
}

export function SpecimenLetter({ opening = 1, declaration = false }: { opening?: number; declaration?: boolean }) {
  const paper: CSSProperties = {
    ...layer, background: `repeating-linear-gradient(17deg,#76593107 0 1px,transparent 1px 4px),${paperFinish}`,
    border: "1px solid #cfbda4", boxShadow: "1px 3px 0 #ab9c84", color: "#253b40", fontFamily: font,
  };
  return <div style={{ ...layer, transformStyle: "preserve-3d" }} role="img"
    aria-label={declaration ? "Unnumbered sample declaration" : "NPR Letter educational sample"}>
    <div style={{ ...paper, bottom: "41%", borderBottom: "2px solid #b6a58b" }}>
      <svg width="100%" height="100%" viewBox="0 0 530 313" style={{ display: "block" }}>
        <path d="M33 34h462" stroke="#66887e" strokeWidth="4" />
        <text x="35" y="103" fill="currentColor" fontFamily="Georgia, serif" fontSize="44" fontWeight="700">
          {declaration ? "Declaration" : "NPR Letter"}
        </text>
        <SpecimenMark x={374} y={61} />
        <text x="35" y="142" fill="#3f6861" fontSize="18" fontWeight="700" letterSpacing="2">
          {declaration ? "SUPPORTING DOCUMENT" : "NATIONAL POPULATION REGISTER"}
        </text>
        <text x="35" y="201" fontSize="24" fontWeight="700" fill="currentColor">{declaration ? "Declaration field" : "Name field"}</text>
        <AbstractLines x={35} y={222} widths={[325, 405, 376, 254]} />
      </svg>
    </div>
    <div style={{ ...layer, top: "59%", transformStyle: "preserve-3d", transformOrigin: "top",
      transform: `rotateX(${169 * (1 - opening)}deg)` }}>
      <div style={{ ...paper, ...face, background: `linear-gradient(#5f4a332b,transparent 10%), ${paper.background}` }}>
        <svg width="100%" height="100%" viewBox="0 0 530 218" style={{ display: "block" }}>
          <text x="35" y="64" fontSize="24" fill="currentColor" fontWeight="700">{declaration ? "Supporting details" : "Address field"}</text>
          <AbstractLines x={35} y={88} widths={[410, 366, 397, 205]} />
          <text x="35" y="186" fill="#48665f" fontSize="17" fontWeight="700" letterSpacing="2">EDUCATIONAL ILLUSTRATION</text>
        </svg>
      </div>
      <div style={{ ...paper, ...face, transform: "rotateX(180deg)", display: "grid", placeItems: "center",
        fontWeight: 800, fontSize: 42, letterSpacing: 6, color: "#405e57" }}>SAMPLE</div>
    </div>
  </div>;
}

export function PhotoPrint() {
  return <div role="img" aria-label="Sample passport-size photograph with an illustrated silhouette"
    style={{ ...layer, padding: 13, background: "#faf4e5", border: "1px solid #cbbfa9", borderRadius: 4,
      boxShadow: "1px 3px #b6a98d", display: "flex", flexDirection: "column", gap: 8 }}>
    <div style={{ flex: 1, minHeight: 0, background: "linear-gradient(145deg,#c9d8d3,#8cabac)" }}><PortraitSilhouette /></div>
    <div style={{ font: "800 25px Arial", letterSpacing: 3, color: "#253b4b", textAlign: "center" }}>SAMPLE</div>
  </div>;
}

export function Photocopy({ transfer = 1, highlight = 0 }: { transfer?: number; highlight?: number }) {
  return <div style={{ ...layer, background: paperFinish, border: "1px solid #b4afa3", boxShadow: "1px 4px 0 #a9a195",
    fontFamily: font, padding: "6%", boxSizing: "border-box" }}>
    <div style={{ color: "#303d43", fontSize: "1.06em", fontWeight: 800, letterSpacing: 3, marginBottom: "5%" }}>SAMPLE · PHOTOCOPY</div>
    <div style={{ position: "relative", filter: `grayscale(${transfer}) contrast(${1 - .24 * transfer})` }}>
      <SpecimenCard kind="aadhaar" highlight={highlight} />
    </div>
    <div style={{ position: "absolute", left: "6%", right: "6%", bottom: "8%", height: "14%",
      background: "repeating-linear-gradient(180deg,#65727640 0 2px,transparent 2px 10px)", opacity: .5 }} />
  </div>;
}

export function DocumentFolder() {
  return <svg width="100%" height="100%" viewBox="0 0 540 345" role="img" aria-label="Document folder">
    <path d="M8 323V57Q8 42 23 42h184l42-34h250q16 0 16 17v286q0 18-19 18Z" fill="#2c4d50" />
    <path d="M53 52 486 38l13 235-439 18Z" fill="#cebc99" />
    <path d="m62 48 425 1 4 247-429-4Z" fill="#f0e6cf" />
    <path d="M9 321 27 102q1-11 16-11h481q10 0 9 14l-17 219q-1 12-16 12H23Q9 336 9 321Z" fill="#48676a" />
    <path d="M32 98h491M20 328h484" stroke="#a0bab4" opacity=".5" strokeWidth="3" />
    <path d="M26 116h498l-13 203H16Z" fill="#547879" opacity=".44" />
  </svg>;
}

export function VerificationIndicator({ children, status = "ok" }: {
  children: string; status?: "ok" | "attention" | "working";
}) {
  const color = { ok: "#a6efce", attention: "#ffdb9d", working: "#bce4ff" }[status];
  return <div style={{ display: "inline-flex", alignItems: "center", gap: ".42em", boxSizing: "border-box",
    padding: ".24em .53em", border: `1px solid ${color}77`, borderRadius: ".65em", background: "#142936",
    color, whiteSpace: "nowrap", fontWeight: 750, lineHeight: 1.2 }}>
    <svg width="1em" height="1em" viewBox="0 0 30 30" aria-hidden="true">
      <circle cx="15" cy="15" r="12" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d={status === "ok" ? "m9 15 4 4 8-8" : status === "attention" ? "M15 9v7m0 4v1" : "M15 8v7l5 3"}
        stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>{children}
  </div>;
}

