import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Composition, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TableContact } from "../../illustrations/CinematicEnvironment";
import { CinematicMagnifier } from "../../mascot/MascotCinematicArtwork";
import { KWKCh001Mascot } from "../../mascot/KWKCh001Mascot";
import { tamilFonts } from "../../theme/tamilFonts";
import { secondsToFrames, videoConfig } from "../../utils/video";
import registry from "./artwork/artwork-registry.json";
import {
  DocumentFolder, FlippingCard, PhotoPrint, Photocopy, SpecimenBook, SpecimenCard, SpecimenLetter,
  VerificationIndicator, ovdNames, type Ovd,
} from "./BankingVisualKit";
import { BankingPhone } from "./BankingPhone";

export const showcaseId = "KWK-EP04-BankingVisualShowcase";

const ovds = ["aadhaar", "passport", "licence", "voter", "job", "npr"] as const;
const shots = [
  ["gallery-wait", "Six slots", 3.2],
  ["aadhaar", "Aadhaar", 2.5],
  ["passport", "Passport", 3.0],
  ["licence", "Driving Licence", 2.5],
  ["voter", "Voter ID", 2.5],
  ["expiry", "Expiry inspection", 6.0],
  ["gallery-two", "Two unrevealed slots", 2.2],
  ["job", "Job Card reveal", 3.7],
  ["job-context", "Job Card context", 2.4],
  ["npr", "NPR Letter reveal", 3.7],
  ["npr-context", "NPR Letter context", 2.4],
  ["recap", "All six OVDs", 5.2],
  ["support", "PAN, declaration and portrait", 4.5],
  ["capture", "Live photo example", 3.2],
  ["copy", "Copy and original", 5.8],
  ["auth", "Aadhaar e-KYC", 8.4],
  ["video", "Video KYC", 8.5],
  ["close", "Recap and mascot callback", 5.8],
] as const;
export const showcaseSeconds = shots.reduce((sum, [, , seconds]) => sum + seconds, 0);
type Shot = typeof shots[number][0];
export type PlateId = typeof registry.assets[number]["id"];

export function plateSrc(id: PlateId) {
  const asset = registry.assets.find((entry) => entry.id === id);
  if (!asset) throw new Error(`Missing EP04 plate ${id}`);
  return staticFile(asset.path.replace(/^public\//, ""));
}

export function Plate({ id, children }: { id: PlateId; children?: ReactNode }) {
  const matte = ({ A05: "#24393c", A07: "#283b26", A08: "#324e46", A09: "#364142", A11: "#4d5c50" } as Record<string, string>)[id] ?? "#101c33";
  return <AbsoluteFill style={{ background: matte, overflow: "hidden", isolation: "isolate", fontFamily: "Arial, sans-serif" }}>
    <Img src={plateSrc(id)} alt="" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
    {children}
  </AbsoluteFill>;
}

export function ease(start: number, end: number, time: number) {
  const t = Math.max(0, Math.min(1, (time - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

export function Heading({ title, detail, dark = false, x = 105, y = 103, width = 900 }: {
  title: string; detail?: string; dark?: boolean; x?: number; y?: number; width?: number;
}) {
  return <div style={{ position: "absolute", top: y, left: x, width, color: dark ? "#142d38" : "#f3faff",
    textShadow: dark ? "0 1px 14px #fff5da70" : "0 3px 16px #051927, 0 1px 5px #051927" }}>
    <div style={{ fontSize: 73, fontWeight: 750, letterSpacing: -2.2, lineHeight: 1.03 }}>{title}</div>
    {detail && <div style={{ marginTop: 17, fontSize: 38, fontWeight: 600, lineHeight: 1.2,
      color: dark ? "#34515b" : "#bfe2ee" }}>{detail}</div>}
  </div>;
}

export function Caption({ x, y, width, children, light = false, size = 44 }: {
  x: number; y: number; width: number; children: ReactNode; light?: boolean; size?: number;
}) {
  return <div style={{ position: "absolute", left: x - width / 2, top: y, width, textAlign: "center",
    color: light ? "#f4fbff" : "#203743", textShadow: light ? "0 2px 8px #081c2c, 0 2px 20px #000" : "0 1px 10px #fff8",
    fontWeight: 750, fontSize: size, lineHeight: 1.1 }}>{children}</div>;
}

export const aspects: Record<Ovd, number> = {
  aadhaar: 376 / 600, passport: 534 / 420, licence: 376 / 600, voter: 376 / 600, job: 534 / 420, npr: 1,
};

export function ObjectPlane({ x, y, width, height, yaw = 0, pitch = 0, roll = 0, opacity = 1, shadow = true, children }: {
  x: number; y: number; width: number; height: number; yaw?: number; pitch?: number; roll?: number;
  opacity?: number; shadow?: boolean; children: ReactNode;
}) {
  const style: CSSProperties = { position: "absolute", left: x - width / 2, top: y - height / 2, width, height, opacity,
    transform: `perspective(1500px) rotateZ(${roll}deg) rotateX(${pitch}deg) rotateY(${yaw}deg)`, transformStyle: "preserve-3d" };
  return <div style={style}>
    {shadow && <div style={{ position: "absolute", inset: "3% -1% -3% 3%", background: "#101d29",
      opacity: .32, borderRadius: "5%", filter: "blur(12px)", transform: "translateZ(-18px)" }} />}
    {children}
  </div>;
}

export function Document({ kind, opening, turn, reflection }: { kind: Ovd; opening?: number; turn?: number; reflection?: number }) {
  if (kind === "passport" || kind === "job") return <SpecimenBook kind={kind} opening={opening} />;
  if (kind === "npr") return <SpecimenLetter opening={opening} />;
  return <FlippingCard kind={kind} turn={turn} reflection={reflection} />;
}

export function PanelLights({ time, shown, anticipation = false, countOnly = false, litCount = 0 }: { time: number; shown: number; anticipation?: boolean; countOnly?: boolean; litCount?: number }) {
  return <>{ovds.map((kind, index) => {
    const col = index % 3;
    const x = [748, 964, 1175][col];
    const y = index < 3 ? 459 : 606;
    const on = index < (countOnly ? litCount : shown);
    const glow = anticipation ? .15 + .82 * ease(.42 + index * .21, .83 + index * .21, time) : 1;
    const isMystery = index > 3;
    const w = kind === "npr" ? 48 : 74;
    return <div key={kind} style={{ position: "absolute", left: x - 91, top: y - 61, width: 182, height: 122, boxSizing: "border-box",
      border: on ? "2px solid #a1e5f4cf" : "1px solid #62a4be62", borderRadius: 4,
      background: on ? `linear-gradient(145deg,#a4ebff${isMystery ? "a1" : "5e"},#21476194)` : "#0b223ac9",
      boxShadow: on ? "0 0 31px #75c9ff70, inset 0 0 20px #bedaff62" : "inset 0 0 26px #101d34",
      opacity: glow,
      filter: !on && isMystery && !anticipation ? `brightness(${1 + .3 * ease(.16 + (index - 4) * .28, .95 + (index - 4) * .28, time)})` : undefined }}>
      {on && !countOnly ? <ObjectPlane x={91} y={61} width={w} height={w * aspects[kind]} shadow={false}><Document kind={kind} /></ObjectPlane> :
        <span style={{ display: "grid", placeItems: "center", height: "100%", color: isMystery ? "#c4e3ed" : "#9cbbce",
          fontSize: 47, lineHeight: 1, fontWeight: 600 }}>{countOnly ? (on ? index + 1 : "·") : isMystery ? "?" : "·"}</span>}
    </div>;
  })}</>;
}

function GalleryWide({ time, suspense }: { time: number; suspense: boolean }) {
  return <Plate id="A06">
    <Heading title={suspense ? "Two more documents" : "Officially Valid Documents"}
      detail={suspense ? undefined : "Six OVDs"} width={1100} />
    <PanelLights time={time} shown={suspense ? 4 : 0} anticipation={!suspense} />
  </Plate>;
}

export function GalleryDetail({ kind, time, context = false }: { kind: Ovd; time: number; context?: boolean }) {
  const index = ovds.indexOf(kind);
  const book = kind === "passport" || kind === "job";
  const letter = kind === "npr";
  const settle = ease(.06, .98, time);
  const open = context ? 1 : ease(.82, kind === "passport" ? 2.2 : 2.8, time);
  const card = !book && !letter;
  const w = context ? (letter ? 490 : 325) : card ? 800 : letter ? 600 : 416;
  const centerX = context ? (book ? 620 : 450) : card ? 1110 : book ? 1110 + 158 * open : 1055;
  const centerY = context ? 550 : card ? 535 : book ? 511 : 566;
  const flip = kind === "licence" ? -24 * (1 - settle) :
    kind === "voter" ? 16 * (1 - settle) - 179 * (ease(.78, 1.38, time) - ease(1.58, 2.24, time)) :
    -14 * (1 - settle);
  return <Plate id={context ? (book ? "A07" : "A08") : "A06"}>
    {!context && <PanelLights time={time} shown={index + 1} />}
    {!context && <TableContact x={card ? 1100 : 1040} y={815} width={card ? 870 : 830} depth={96} strength={.75} />}
    <div style={{ position: "absolute", left: 95, top: 96, width: 790, height: 120,
      background: "radial-gradient(ellipse at 30% 35%, #10292e78, transparent 74%)", opacity: context ? 1 : 0 }} />
    <Heading title={ovdNames[kind]} detail={context && letter ? "National Population Register" : undefined} y={110} />
    <ObjectPlane x={centerX + (context ? 0 : 54 * (1 - settle))} y={centerY + (context ? 0 : 30 * (1 - settle))}
      opacity={context ? 1 : .22 + .78 * settle} width={w} height={w * aspects[kind]}
      yaw={card ? 0 : -9 + (context ? time * 1.5 : 29 * (1 - settle))}
      pitch={letter ? 2 + 13 * (1 - settle) : 5 + 11 * (1 - settle)}
      roll={card ? -4 + 5 * settle : (context ? -2.5 : -7 + 8 * settle)}>
      <Document kind={kind} opening={open} turn={flip} reflection={.1 + .65 * ease(.2, 2.1, time)} />
    </ObjectPlane>
  </Plate>;
}

function Recap() {
  return <Plate id="A06">
    <Heading title="Six officially valid documents" x={110} y={91} width={1210} />
    <div style={{ position: "absolute", left: 160, top: 248, width: 1345, height: 661, borderRadius: 37,
      border: "2px solid #a9d9ee60", background: "linear-gradient(125deg,#0e2b45ed,#142f4add 64%,#26445ce6)",
      boxShadow: "0 24px 46px #0a193f80, inset 0 1px #c9ecfc30" }} />
    {ovds.map((kind, i) => {
      const x = [386, 835, 1282][i % 3];
      const y = i < 3 ? 383 : 710;
      const w = kind === "passport" || kind === "job" ? 136 : kind === "npr" ? 170 : 259;
      return <div key={kind}>
        <ObjectPlane x={x} y={y} width={w} height={w * aspects[kind]} yaw={-7} roll={i === 3 ? -3 : 1}>
          <Document kind={kind} opening={kind === "npr" ? 1 : 0} />
        </ObjectPlane>
        <Caption x={x} y={y + 110} width={425} light size={45}>{ovdNames[kind]}</Caption>
      </div>;
    })}
  </Plate>;
}

export function Expiry({ time, episodeStage }: { time: number; episodeStage?: "pair" | "fields" | "result" }) {
  const opening = ease(.1, 1.12, time);
  const focus = ease(.95, 1.45, time);
  const other = ease(2.25, 2.85, time);
  const lens = ease(1.03, 1.5, time) * (1 - ease(2.35, 2.74, time));
  const book = <ObjectPlane x={378} y={360} width={361} height={455} roll={-2}>
    <SpecimenBook kind="passport" opening={opening} highlight={focus} />
  </ObjectPlane>;
  return <Plate id="A09">
    <Heading title={episodeStage === "pair" ? "Passport and Driving Licence" : "Check the expiry date"}
      detail={!episodeStage || episodeStage === "result" ? "Sample comparison date · 12 May 2028" : undefined} x={326} y={190} width={1220} dark />
    <div style={{ position: "absolute", left: 350, top: 195, width: 1024, height: 885 }}>
      {book}
      {lens > 0 && <CinematicMagnifier grip={{ x: 466 + 80 * (1 - lens), y: 612 + 82 * (1 - lens) }}
        angle={-15} size={284} opacity={lens} optics={book} />}
    </div>
    <ObjectPlane x={1220} y={548} width={535} height={335} roll={2.4 - 2 * other}>
      <SpecimenCard kind="licence" highlight={other} />
    </ObjectPlane>
    <div style={{ position: "absolute", left: 439, top: 816, fontSize: 42, display: "flex", gap: 393, opacity: ease(3.1, 3.6, time) }}>
      <VerificationIndicator status="attention">Expired</VerificationIndicator>
      <VerificationIndicator>Valid</VerificationIndicator>
    </div>
  </Plate>;
}

function Supporting({ time }: { time: number }) {
  const q = ease(.05, 1, time);
  return <Plate id="A09">
    <Heading title="Supporting documents" x={327} y={190} width={1080} dark />
    <ObjectPlane x={545 - (1 - q) * 50} y={558} width={397} height={273} roll={-8}>
      <DocumentFolder />
    </ObjectPlane>
    <ObjectPlane x={561} y={552} width={334} height={211} roll={-4} opacity={q}>
      <SpecimenCard kind="pan" />
    </ObjectPlane>
    <ObjectPlane x={985} y={546 + 34 * (1 - q)} width={365} height={365} roll={3}>
      <SpecimenLetter declaration />
    </ObjectPlane>
    <ObjectPlane x={1370} y={568 - 28 * (1 - q)} width={180} height={235} roll={9}><PhotoPrint /></ObjectPlane>
    <Caption x={549} y={770} width={330}>PAN</Caption>
    <Caption x={984} y={770} width={340}>Declaration</Caption>
    <Caption x={1368} y={762} width={315}>Passport-size<br />photo</Caption>
  </Plate>;
}

function CopyComparison({ time }: { time: number }) {
  const paper = ease(.04, .72, time);
  const transfer = ease(.56, 1.27, time);
  const original = ease(1.48, 2.32, time);
  const compare = ease(2.8, 3.28, time);
  return <Plate id="A09">
    <Heading title="Original and photocopy" x={327} y={190} width={1080} dark />
    <ObjectPlane x={595 - 74 * (1 - paper)} y={554 + 57 * (1 - paper)} width={462} height={408}
      opacity={paper} roll={-7 + 5 * compare}>
      <div style={{ position: "absolute", inset: 0, fontSize: 25, opacity: transfer }}>
        <Photocopy transfer={transfer} />
      </div>
      <div style={{ position: "absolute", left: "6%", right: "6%", top: "20%", opacity: 1 - transfer }}>
        <SpecimenCard kind="aadhaar" />
      </div>
    </ObjectPlane>
    <ObjectPlane x={1149 + 83 * (1 - original)} y={544 - 44 * (1 - original)}
      width={516} height={324} roll={10 - 8 * original} opacity={original}>
      <SpecimenCard kind="aadhaar" />
    </ObjectPlane>
    <div style={{ position: "absolute", left: 475, top: 576, width: 777, height: 59,
      borderTop: "3px solid #277373", borderBottom: "3px solid #277373",
      background: "#9edcd52e", opacity: compare * (1 - .38 * ease(4, 4.4, time)), borderRadius: 10 }} />
    <Caption x={596} y={794} width={336}>Photocopy</Caption>
    {original > .8 && <Caption x={1148} y={794} width={338}>Original</Caption>}
    <div style={{ position: "absolute", left: 810, top: 880, fontSize: 38, opacity: ease(3.9, 4.3, time) }}>
      <VerificationIndicator>Compared</VerificationIndicator>
    </div>
  </Plate>;
}

function Digital({ time, mode }: { time: number; mode: "capture" | "auth" | "video" }) {
  const q = ease(.1, 1.28, time);
  const field = mode === "auth" ? 1 - ease(.06, .63, time) : 0;
  const x = mode === "capture" ? 427 : mode === "video" ? 1130 : 1125;
  const video = mode === "video";
  const auth = mode === "auth";
  const title = mode === "capture" ? "Capture a live photo" : video ? "Video KYC" : "Aadhaar e-KYC";
  const detail = mode === "capture" ? "Illustrative portrait" : video ?
    (time < 3.4 ? "Frame the applicant" : time < 6.55 ? "Check the specimen document" : "Review complete") :
    time < 2.35 ? "Masked Aadhaar entry" : time < 4 ? "OTP notification" : time < 6.7 ? "Enter OTP and authenticate" : "Identity verified";
  return <Plate id={mode === "capture" ? "A05" : video ? "A11" : "A10"}>
    {video && <div style={{ position: "absolute", left: 78, top: 174, width: 780, height: 250,
      background: "radial-gradient(ellipse at 43% 49%,#f8f5e9ef 20%,#eee8da95 57%,transparent 73%)" }} />}
    <Heading title={title} detail={detail} x={mode === "capture" ? 1170 : 110} y={video ? 237 : 205}
      width={mode === "capture" ? 620 : 700} dark={video} />
    {auth && <div style={{ position: "absolute", left: 475, top: 576, width: 777, height: 59,
      border: "3px solid #a6f5ff", borderRadius: 10, boxShadow: "0 0 24px #63d7ff", opacity: field,
      background: "linear-gradient(90deg,#63a7e242,#82eef591,#63a7e242)" }} />}
    <TableContact x={x + 18} y={video ? 905 : 972} width={582} depth={80} strength={.75} />
    <div style={{ position: "absolute", left: x - 235 + 46 * (1 - q), top: (video ? 119 : 132) + 38 * (1 - q),
      opacity: .14 + .86 * q, transform: `perspective(1700px) scale(${.91 + .13 * q}) rotateY(${-23 + 18 * q}deg)
      rotateX(${video ? 4 : -1}deg) rotateZ(${-5 + 4 * q}deg)` }}>
      <BankingPhone mode={mode} time={time} officerSrc={plateSrc("A05")} reflection={video ? .58 : .38} />
    </div>
  </Plate>;
}

function Close({ time }: { time: number }) {
  const wave = time > 3.4;
  return <Plate id="A12">
    <div style={{ position: "absolute", left: 820, top: 230, width: 682, height: 392, borderRadius: 36,
      background: "linear-gradient(140deg,#102742ed,#292f54de)", border: "2px solid #e6cda46b", boxShadow: "0 21px 48px #2a243b8a" }}>
      <div style={{ margin: "41px 55px 14px", fontSize: 74, fontWeight: 800, color: "#fff7e9" }}>KYC recap</div>
      <div style={{ marginLeft: 59, color: "#dfe9f3", fontSize: 39, fontWeight: 650, lineHeight: 1.6 }}>
        Six OVDs<br />Physical verification<br />e-KYC and Video KYC
      </div>
    </div>
    <div lang="ta" style={{ position: "absolute", left: 868, top: 703, color: "#253c55", fontSize: 53,
      fontFamily: `"${tamilFonts.sans}", sans-serif`, fontWeight: 750, textShadow: "0 1px 12px #fff4dc" }}>
      என்ன பேர் வைக்கலாம்?
    </div>
    <KWKCh001Mascot artworkPack="cinematic-v1" cinematicPolish
      placement={{ position: { x: .219, y: .838 }, scale: .76 }}
      expression="warm" intensity={.58} idleIntensity={.14}
      acting={{ emotion: "thinking", onset: .65, hold: 1.35, release: 1.1, intensity: .54 }} actingAt={.32}
      lighting={{ key: { from: "left", color: "#ffdba8", opacity: .49 } }}
      gesture={wave ? "wave" : "nod"} gestureTime={wave ? time - 3.4 : time - .4}
      gestureDuration={wave ? 1.85 : 1.9} gestureStrength={wave ? .68 : .29}
      accessories={[{ id: "idea", kind: "bulb", at: .78, duration: 2.2, size: 123,
        anchor: { space: "scene", position: { x: .132, y: .485 } } }]} />
  </Plate>;
}

function ReviewShot({ shot }: { shot: Shot }) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  switch (shot) {
    case "gallery-wait": return <GalleryWide time={time} suspense={false} />;
    case "gallery-two": return <GalleryWide time={time} suspense />;
    case "job-context": return <GalleryDetail kind="job" time={time} context />;
    case "npr-context": return <GalleryDetail kind="npr" time={time} context />;
    case "recap": return <Recap />;
    case "expiry": return <Expiry time={time} />;
    case "support": return <Supporting time={time} />;
    case "copy": return <CopyComparison time={time} />;
    case "auth":
    case "video":
    case "capture": return <Digital time={time} mode={shot} />;
    case "close": return <Close time={time} />;
    default: return <GalleryDetail kind={shot} time={time} />;
  }
}

export function BankingVisualShowcase() {
  const { fps } = useVideoConfig();
  let seconds = 0;
  return <AbsoluteFill>
    {shots.map(([shot, name, duration]) => {
      const from = secondsToFrames(seconds, fps);
      seconds += duration;
      return <Sequence key={shot} name={name} from={from} durationInFrames={secondsToFrames(seconds, fps) - from}>
        <ReviewShot shot={shot} />
      </Sequence>;
    })}
  </AbsoluteFill>;
}

export function BankingReviewRegistration() {
  return <Composition id={showcaseId} component={BankingVisualShowcase} {...videoConfig("landscape", showcaseSeconds)} />;
}
