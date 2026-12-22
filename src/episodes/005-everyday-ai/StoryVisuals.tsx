import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { font, Photo } from "./AIDemonstration";
import pack from "./demo-pack.json";

/**
 * EP05 story picture system.
 *
 * Every component is frame-driven and shot-local: it is mounted inside the
 * narration `Sequence`, so `useVideoConfig().durationInFrames` is that shot's
 * length. Nothing here retimes narration or invents new demonstration content.
 */

const ink = "#1c3b3d";
const cream = "#f7f3e8";
const teal = "#176c60";
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);
const easeInOut = (p: number) => p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
const rupees = (n: number) => "₹" + n.toLocaleString("en-IN");

function useTime() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
}
function useProgress() {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return frame / Math.max(1, durationInFrames - 1);
}
const appear = (t: number, at: number, duration = .65) => easeOut(clamp01((t - at) / duration));
const leave = (t: number, at: number, duration = .5) => easeInOut(clamp01((t - at) / duration));

type Motion = "push" | "pull" | "left" | "right" | "rise" | "settle" | "still";
function plateTransform(motion: Motion, p: number, strength = 1) {
  const e = easeInOut(p);
  switch (motion) {
    case "push": return `scale(${1.025 + .055 * strength * e})`;
    case "pull": return `scale(${1.085 - .055 * strength * e})`;
    case "left": return `scale(1.07) translateX(${(.5 - e) * 34 * strength}px)`;
    case "right": return `scale(1.07) translateX(${(e - .5) * 34 * strength}px)`;
    case "rise": return `scale(1.05) translateY(${(.5 - e) * 26 * strength}px)`;
    case "settle": return `scale(${1.055 - .025 * e})`;
    default: return "scale(1.015)";
  }
}

type Shade = "bottom" | "left" | "right" | "top" | "soft" | "none";
const shades: Record<Shade, string | undefined> = {
  bottom: "linear-gradient(0deg,#0b2226f2 0%,#0d252a9e 34%,transparent 62%)",
  left: "linear-gradient(90deg,#0b2226f7 0%,#0d252ac9 32%,transparent 64%)",
  right: "linear-gradient(270deg,#0b2226f7 0%,#0d252ac9 32%,transparent 64%)",
  top: "linear-gradient(180deg,#0b2226d9 0%,transparent 46%)",
  soft: "linear-gradient(0deg,#0b2226b3,transparent 56%)",
  none: undefined,
};

function Stage({ id, motion = "push", strength = 1, shade = "bottom", grade, tint, children, style }: {
  id: string; motion?: Motion; strength?: number; shade?: Shade; grade?: string; tint?: string;
  children?: ReactNode; style?: CSSProperties;
}) {
  const p = useProgress();
  return <AbsoluteFill lang="ta" style={{ background: "#102a2d", color: "#fff", fontFamily: font, overflow: "hidden", ...style }}>
    <Photo id={id} style={{ transform: plateTransform(motion, p, strength), filter: grade }}/>
    {shades[shade] && <AbsoluteFill style={{ background: shades[shade] }}/>}
    {tint && <AbsoluteFill style={{ background: tint, opacity: .16 }}/>}
    {children}
  </AbsoluteFill>;
}

function CrossPlate({ from, to, at, duration = 1, motionA = "push", motionB = "push", shade = "bottom", grade, children }: {
  from: string; to: string; at: number; duration?: number; motionA?: Motion; motionB?: Motion;
  shade?: Shade; grade?: string; children?: ReactNode;
}) {
  const t = useTime();
  const p = useProgress();
  const mix = easeInOut(clamp01((t - at) / duration));
  return <AbsoluteFill lang="ta" style={{ background: "#102a2d", color: "#fff", fontFamily: font, overflow: "hidden" }}>
    <AbsoluteFill style={{ opacity: 1 - mix }}><Photo id={from} style={{ transform: plateTransform(motionA, p), filter: grade }}/></AbsoluteFill>
    <AbsoluteFill style={{ opacity: mix }}><Photo id={to} style={{ transform: plateTransform(motionB, p), filter: grade }}/></AbsoluteFill>
    {shades[shade] && <AbsoluteFill style={{ background: shades[shade] }}/>}
    {children}
  </AbsoluteFill>;
}

function PlateTimeline({ ids, times, motions = [], shade = "bottom", children }: {
  ids: string[]; times: number[]; motions?: Motion[]; shade?: Shade; children?: ReactNode;
}) {
  const t = useTime();
  const p = useProgress();
  const fade = .9;
  return <AbsoluteFill lang="ta" style={{ background: "#102a2d", color: "#fff", fontFamily: font, overflow: "hidden" }}>
    {ids.map((id, i) => {
      const inAt = i === 0 ? -1 : times[i] - fade / 2;
      const outAt = i === ids.length - 1 ? Infinity : times[i + 1] - fade / 2;
      const opacity = Math.min(i === 0 ? 1 : appear(t, inAt, fade), i === ids.length - 1 ? 1 : 1 - leave(t, outAt, fade));
      return <AbsoluteFill key={`${id}-${i}`} style={{ opacity }}>
        <Photo id={id} style={{ transform: plateTransform(motions[i] ?? "push", p) }}/>
      </AbsoluteFill>;
    })}
    {shades[shade] && <AbsoluteFill style={{ background: shades[shade] }}/>}
    {children}
  </AbsoluteFill>;
}

function CyclePlate({ ids, interval, shade = "bottom", children }: {
  ids: string[]; interval: number; shade?: Shade; children?: ReactNode;
}) {
  const t = useTime();
  const p = useProgress();
  const pos = t / interval;
  const current = Math.min(ids.length - 1, Math.floor(pos));
  const next = Math.min(ids.length - 1, current + 1);
  const mix = current === next ? 0 : easeInOut(clamp01(pos - current));
  return <AbsoluteFill lang="ta" style={{ background: "#102a2d", color: "#fff", fontFamily: font, overflow: "hidden" }}>
    <AbsoluteFill style={{ opacity: 1 - mix }}><Photo id={ids[current]} style={{ transform: plateTransform("push", p, .8) }}/></AbsoluteFill>
    {mix > 0 && <AbsoluteFill style={{ opacity: mix }}><Photo id={ids[next]} style={{ transform: plateTransform("push", p, .8) }}/></AbsoluteFill>}
    {shades[shade] && <AbsoluteFill style={{ background: shades[shade] }}/>}
    {children}
  </AbsoluteFill>;
}

function Caption({ children, at = 0, size = 54, weight = 720, color = "#fff", style, fade = .65, lift = 18 }: {
  children: ReactNode; at?: number; size?: number; weight?: number; color?: string; style?: CSSProperties; fade?: number; lift?: number;
}) {
  const t = useTime();
  const p = appear(t, at, fade);
  return <div style={{ opacity: p, transform: `translateY(${(1 - p) * lift}px)`, fontSize: size, fontWeight: weight, color, lineHeight: 1.45, textShadow: "0 3px 18px #06181c99", ...style }}>{children}</div>;
}

function Chip({ children, at = 0, tone = "#f3efe1", color = ink, icon, style }: {
  children: ReactNode; at?: number; tone?: string; color?: string; icon?: ReactNode; style?: CSSProperties;
}) {
  const t = useTime();
  const p = appear(t, at, .5);
  return <div style={{ display: "inline-flex", alignItems: "center", gap: 12, background: tone, color, borderRadius: 999, padding: "13px 25px", fontSize: 27, fontWeight: 700, boxShadow: "0 12px 28px #04171b3d", opacity: p, transform: `translateY(${(1 - p) * 14}px)`, whiteSpace: "nowrap", ...style }}>
    {icon && <span style={{ fontSize: 23, lineHeight: 1 }}>{icon}</span>}{children}
  </div>;
}

function Panel({ children, at = 0, tone = cream, color = ink, style, fade = .8 }: {
  children: ReactNode; at?: number; tone?: string; color?: string; style?: CSSProperties; fade?: number;
}) {
  const t = useTime();
  const p = appear(t, at, fade);
  return <div style={{ background: tone, color, borderRadius: 28, boxShadow: "0 30px 70px #04171b66", opacity: p, transform: `translateY(${(1 - p) * 28}px)`, ...style }}>{children}</div>;
}

function Rule({ at = 0, color = "#ffffff5c", width = 120, style }: { at?: number; color?: string; width?: number; style?: CSSProperties }) {
  const t = useTime();
  const p = appear(t, at, .7);
  return <div style={{ height: 3, width: width * p, background: color, borderRadius: 2, ...style }}/>;
}

function CountValue({ from, to, at, duration = 1.4, format = (n: number) => String(Math.round(n)) }: {
  from: number; to: number; at: number; duration?: number; format?: (n: number) => string;
}) {
  const t = useTime();
  const p = easeOut(clamp01((t - at) / duration));
  return <>{format(from + (to - from) * p)}</>;
}

function Meter({ value, max, color = teal, track = "#ffffff2e", height = 12, at = 0, duration = .8, style }: {
  value: number; max: number; color?: string; track?: string; height?: number; at?: number; duration?: number; style?: CSSProperties;
}) {
  const t = useTime();
  const p = appear(t, at, duration);
  return <div style={{ height, background: track, borderRadius: height, overflow: "hidden", ...style }}>
    <div style={{ height: "100%", width: `${clamp01(value / max) * 100 * p}%`, background: color, borderRadius: height }}/>
  </div>;
}

function Eyebrow({ children, at = 0, color = "#d9efe6" }: { children: ReactNode; at?: number; color?: string }) {
  const t = useTime();
  const p = appear(t, at, .6);
  return <div style={{ display: "flex", alignItems: "center", gap: 14, opacity: p, color, fontSize: 25, fontWeight: 700, letterSpacing: .4 }}>
    <span style={{ width: 30, height: 2, background: color, display: "inline-block" }}/>{children}
  </div>;
}

/* ------------------------------------------------------------------ */
/* S04 · Shopping                                                      */
/* ------------------------------------------------------------------ */

function BoutiqueShot() {
  return <Stage id="A09" motion="left" shade="bottom">
    <div style={{ position: "absolute", left: 100, bottom: 92, right: 100 }}>
      <Eyebrow at={.3}>ஷாப்பிங்</Eyebrow>
      <Caption at={.5} size={62} style={{ marginTop: 14 }}>புடவை தேர்வு</Caption>
      <div style={{ display: "flex", gap: 16, marginTop: 28 }}>
        <Chip at={8.9} tone="#f6e7c8">கலர்</Chip>
        <Chip at={10.45} tone="#e9d9e8">டிசைன்</Chip>
        <Chip at={12.0} tone="#d9ede5">பட்ஜெட்</Chip>
      </div>
    </div>
  </Stage>;
}

function BlouseShot() {
  const t = useTime();
  const p = useProgress();
  return <AbsoluteFill lang="ta" style={{ background: "linear-gradient(135deg,#5c3448,#2c2430 78%)", fontFamily: font, color: "#fff", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 900, top: 128, width: 905, height: 765, borderRadius: 30, overflow: "hidden", boxShadow: "0 34px 80px #120a1066" }}>
      <Photo id="A10" style={{ transform: plateTransform("push", p, .8) }}/>
    </div>
    <div style={{ position: "absolute", left: 95, top: 120, width: 700 }}>
      <Eyebrow at={.2} color="#f0cdd9">பிளவுஸ் தேர்வு</Eyebrow>
      <Caption at={.5} size={56} style={{ marginTop: 16 }}>படத்துடன்<br/>கேட்கலாம்</Caption>
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 42, opacity: appear(t, 1.8, .6), transform: `translateY(${(1 - appear(t, 1.8, .6)) * 16}px)` }}>
        <div style={{ width: 108, height: 72, borderRadius: 12, overflow: "hidden", flexShrink: 0 }}><Photo id="A10"/></div>
        <div style={{ background: "#ffffff1c", border: "1px solid #ffffff42", borderRadius: 14, padding: "13px 19px", fontSize: 25, fontWeight: 650 }}>📎 மெரூன் பிளவுஸ்</div>
      </div>
      <div style={{ marginTop: 26, height: 58, border: "2px solid #ffffff59", borderRadius: 16, padding: "0 20px", display: "flex", alignItems: "center", fontSize: 25, color: "#ffffffb8", opacity: appear(t, 3.1, .6) }}>
        இந்த பிளவுஸுக்கு எந்த கலர் பொருந்தும்?
        <span style={{ marginLeft: "auto", color: "#ffd9e5" }}>▏</span>
      </div>
    </div>
  </AbsoluteFill>;
}

function PromptClauses({ lines, at, style }: { lines: string[]; at: number[]; style?: CSSProperties }) {
  const t = useTime();
  return <div style={style}>{lines.map((line, i) => {
    const p = appear(t, at[i], .6);
    return <div key={line} style={{ opacity: p, transform: `translateY(${(1 - p) * 14}px)`, fontSize: 34, lineHeight: 1.55, fontWeight: 560, padding: "15px 0", borderBottom: i < lines.length - 1 ? "1px solid #d8e2dc" : undefined }}>{line}</div>;
  })}</div>;
}

function ShoppingPromptShot() {
  const t = useTime();
  const p = useProgress();
  return <AbsoluteFill lang="ta" style={{ background: "linear-gradient(135deg,#40222f,#241c26)", fontFamily: font, color: "#fff", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 82, top: 105, width: 775, height: 870, borderRadius: 30, overflow: "hidden", boxShadow: "0 34px 80px #120a1066" }}>
      <Photo id="A10" style={{ transform: plateTransform("settle", p, .7), objectFit: "contain", background: "#efe9df" }}/>
    </div>
    <div style={{ position: "absolute", left: 930, top: 105, width: 900 }}>
      <Eyebrow at={.3} color="#f0cdd9">உங்கள் கேள்வி</Eyebrow>
      <div style={{ background: "#fbf8ef", color: ink, borderRadius: 28, padding: "34px 40px", marginTop: 22, boxShadow: "0 30px 70px #120a1066" }}>
        <PromptClauses lines={[
          "மெரூன் பிளவுஸ் இருக்கிறது.",
          "திருமண வரவேற்பு · ₹2,000 பட்ஜெட்",
          "மூன்று புடவை கலர், டிசைன் சொல்லுங்கள்.",
        ]} at={[2, 6.5, 11]}/>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 26 }}>
          <span style={{ fontSize: 25, color: "#58706c" }}>{t > 11 ? "மூன்று விருப்பங்கள் கேட்டோம்" : ""}</span>
          <span style={{ background: "#8b3956", color: "#fff", borderRadius: 16, padding: "12px 24px", fontSize: 27, fontWeight: 700, opacity: appear(t, 12, .5) }}>அனுப்பு ↑</span>
        </div>
      </div>
    </div>
  </AbsoluteFill>;
}

function BoughtSareeShot() {
  return <Stage id="A11" motion="settle" shade="bottom" strength={.7}>
    <div style={{ position: "absolute", left: 100, bottom: 92 }}>
      <Chip at={.6} tone="#e8f2e4" icon="✓" style={{ fontSize: 32 }}>ஷாப்பிங்</Chip>
      <Caption at={2.6} size={50} style={{ marginTop: 22 }}>புது புடவை!</Caption>
      <Chip at={4.6} tone="#f6e7c8" style={{ fontSize: 32 }}>₹2,000 பட்ஜெட்</Chip>
    </div>
  </Stage>;
}

/* ------------------------------------------------------------------ */
/* S05 · Learning                                                      */
/* ------------------------------------------------------------------ */

function HomeworkShot() {
  const t = useTime();
  return <Stage id="A03" motion="push" strength={.55} shade="left">
    <div style={{ position: "absolute", left: 95, top: 105, width: 660 }}>
      <div style={{ background: "#fbf8ef", color: ink, borderRadius: 26, padding: "30px 34px", boxShadow: "0 28px 64px #04171b5c", transform: `rotate(-1deg) translateY(${(1 - appear(t, .4, .8)) * 24}px)`, opacity: appear(t, .4, .8), borderTop: "12px solid #d9b07a" }}>
        <div style={{ fontSize: 25, fontWeight: 700, color: "#8a6b45", letterSpacing: .4 }}>HOMEWORK</div>
        <div style={{ fontSize: 92, fontWeight: 800, color: "#b46743", lineHeight: 1.1, margin: "10px 0 4px" }}>?</div>
        <Rule at={1.2} color="#e0d2bd" width={420}/>
        <div style={{ marginTop: 18, fontSize: 30, lineHeight: 1.6, fontWeight: 560 }}>
          <div style={{ opacity: appear(t, 2.2, .6) }}>குழந்தைக்கு புரியுற மாதிரி</div>
          <div style={{ opacity: appear(t, 6.2, .6) }}>எப்படி விளக்குவது?</div>
        </div>
      </div>
    </div>
    <Caption at={9.5} size={46} style={{ position: "absolute", left: 100, bottom: 95, width: 900 }}>எங்க miss ஆகுது? என்ன செய்யலாம்?</Caption>
  </Stage>;
}

function ExplainShot() {
  return <Stage id="A03" motion="push" shade="bottom">
    <div style={{ position: "absolute", left: 100, bottom: 90, right: 100 }}>
      <Caption at={.4} size={50}>குழந்தைக்கு புரியுற மாதிரி</Caption>
      <div style={{ display: "flex", gap: 16, marginTop: 26 }}>
        <Chip at={3.6} icon="எ">எளிய தமிழ்</Chip>
        <Chip at={6.4} icon="1">உதாரணம்</Chip>
        <Chip at={9.6} icon="→">படிப்படியாக</Chip>
      </div>
    </div>
  </Stage>;
}

function LearnerShot() {
  const t = useTime();
  return <Stage id="A03" motion="pull" shade="left">
    <div style={{ position: "absolute", left: 95, top: 115, width: 540 }}>
      <Eyebrow at={.3}>மீண்டும் பாடம்</Eyebrow>
      <Caption at={.5} size={48} style={{ marginTop: 14 }}>தோசை உதாரணம்<br/>நினைவிருக்கா?</Caption>
    </div>
    <div style={{ position: "absolute", left: 95, top: 300, width: 590, background: "#fbf8ef", color: ink, borderRadius: 26, padding: "32px 38px", boxShadow: "0 28px 64px #04171b5c", opacity: appear(t, 2.2, .7), transform: `translateY(${(1 - appear(t, 2.2, .7)) * 22}px)` }}>
      <div style={{ fontSize: 27, fontWeight: 700, color: teal, marginBottom: 20 }}>workbook</div>
      {[["முழு", "1"], ["அரை", "½"], ["கால்", "¼"]].map(([label, value], i) => <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "13px 0", borderBottom: i < 2 ? "1px solid #e2dbcb" : undefined, opacity: appear(t, 2.8 + i * .7, .5) }}>
        <span style={{ fontSize: 32, fontWeight: 600 }}>{label} தோசை</span>
        <span style={{ fontSize: 44, fontWeight: 800, color: "#285e77" }}>{value}</span>
      </div>)}
    </div>
  </Stage>;
}

/* ------------------------------------------------------------------ */
/* S06 · Budget                                                        */
/* ------------------------------------------------------------------ */

function Ledger({ fill }: { fill: boolean }) {
  const t = useTime();
  const visual = pack.demos[3].visual;
  const expenses = visual.expenses!;
  const rowStart = fill ? .8 : 4.4;
  const rowStep = fill ? 2.2 : 3.05;
  const runningTotal = fill
    ? expenses.reduce((sum, e, i) => sum + e.before * appear(t, rowStart + i * rowStep, .5), 0)
    : 0;
  const max = Math.max(...expenses.map(e => e.before));
  return <Panel at={fill ? -.9 : 3.2} style={{ position: "absolute", right: 92, top: 108, width: 842, padding: "30px 38px 32px" }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ fontSize: 36, fontWeight: 780 }}>மாதச் செலவுகள்</div>
      <div style={{ fontSize: 22, fontWeight: 700, color: "#7a6b4f", border: "1.5px solid #cbbd9c", borderRadius: 999, padding: "5px 14px" }}>உதாரணம்</div>
    </div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 12, opacity: appear(t, fill ? .2 : 3.8, .6) }}>
      <span style={{ fontSize: 25, color: "#5b6f67" }}>வருமானம் / மாதம்</span>
      <span style={{ fontSize: 30, fontWeight: 750, color: teal }}>{fill ? rupees(visual.income!) : "₹?"}</span>
    </div>
    <Rule at={fill ? 0 : 4} color="#d9cfb8" width={760}/>
    <div style={{ marginTop: 6 }}>
      {expenses.map((e, i) => {
        const at = rowStart + i * rowStep;
        const p = appear(t, at, .5);
        return <div key={e.label} style={{ display: "grid", gridTemplateColumns: "216px 1fr 128px", gap: 16, alignItems: "center", height: 62, opacity: Math.max(.34, p) }}>
          <span style={{ fontSize: 26, fontWeight: 600, opacity: .55 + .45 * p }}>{e.label}</span>
          <Meter value={fill ? e.before : 0} max={max} at={at} color="#c98a5e" track="#e6ddca" height={13}/>
          <span style={{ fontSize: 27, fontWeight: 700, textAlign: "right", opacity: .4 + .6 * p }}>{fill ? rupees(e.before) : "?"}</span>
        </div>;
      })}
    </div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "2px solid #d9cfb8", paddingTop: 14, marginTop: 6, fontSize: 28, fontWeight: 750 }}>
      <span>மொத்தம்</span>
      <span style={{ color: "#a85a37", fontSize: 33 }}>{fill ? rupees(Math.round(runningTotal)) : "₹?"}</span>
    </div>
  </Panel>;
}

function BudgetProblemShot() {
  const t = useTime();
  return <Stage id="A04" motion="push" strength={.6} shade="left">
    <div style={{ position: "absolute", left: 90, top: 120, width: 620 }}>
      <Eyebrow at={.3}>மாத இறுதி</Eyebrow>
      <Caption at={.5} size={58} style={{ marginTop: 14 }}>பணம் எங்க<br/>போகுது?</Caption>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 34, alignItems: "flex-start" }}>
        <Chip at={6.5} tone="#f3e3cf">எப்படி சேமிக்கலாம்?</Chip>
        <Chip at={14.5} tone="#dcece4">ஒரு உதவியாளர் இருக்காங்க</Chip>
      </div>
    </div>
    <Ledger fill={false}/>
    <div style={{ position: "absolute", left: 92, bottom: 42, fontSize: 24, color: "#ffffffb8", opacity: appear(t, 24, .6) }}>AI-யிடம் கேட்போம் →</div>
  </Stage>;
}

function BudgetFiguresShot() {
  const t = useTime();
  const visual = pack.demos[3].visual;
  return <Stage id="A04" motion="settle" strength={.5} shade="left">
    <Ledger fill/>
    <div style={{ position: "absolute", left: 90, top: 122, width: 590 }}>
      <Eyebrow at={.2}>உங்கள் கேள்வி</Eyebrow>
      <Caption at={.4} size={44} style={{ marginTop: 12 }}>₹40,000 வருமானம்.<br/>மாதம் ₹5,000 சேமிக்க<br/>என்ன செய்யலாம்?</Caption>
      <div style={{ marginTop: 30, background: "#fbf8ef", color: ink, borderRadius: 22, padding: "22px 26px", width: 470, boxShadow: "0 22px 50px #04171b55", opacity: appear(t, 17.4, .7), transform: `translateY(${(1 - appear(t, 17.4, .7)) * 18}px)` }}>
        <div style={{ fontSize: 24, color: "#5b6f67", fontWeight: 650 }}>இப்போ சேமிப்பு</div>
        <div style={{ fontSize: 44, fontWeight: 800, color: "#65798a" }}><CountValue from={0} to={visual.savings_before!} at={17.6} format={rupees}/></div>
        <div style={{ height: 2, background: "#e1d8c4", margin: "10px 0" }}/>
        <div style={{ fontSize: 24, color: teal, fontWeight: 650 }}>சேமிப்பு இலக்கு</div>
        <div style={{ fontSize: 50, fontWeight: 800, color: teal }}><CountValue from={visual.savings_before!} to={visual.savings_after!} at={20.2} format={rupees}/></div>
        <div style={{ fontSize: 22, color: "#7a6b4f" }}>செலவை குறைத்தால் மட்டுமே</div>
      </div>
      <div style={{ marginTop: 16, fontSize: 23, color: "#ffffffb0", opacity: appear(t, 22.5, .6) }}>இவை பரிந்துரைகள் · உறுதியான முடிவு அல்ல</div>
    </div>
  </Stage>;
}

function SecurityShot() {
  const t = useTime();
  return <Stage id="A04" motion="push" strength={.55} shade="right" grade="saturate(.55) brightness(.82)" tint="#0e2a45">
    <div style={{ position: "absolute", right: 95, top: 145, width: 800, background: "#0f2438ee", border: "1px solid #54708c", borderRadius: 28, padding: "40px 44px", boxShadow: "0 32px 70px #04101c88", opacity: appear(t, .3, .8), transform: `translateY(${(1 - appear(t, .3, .8)) * 26}px)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 62, height: 62, borderRadius: 18, background: "#d96a5d", display: "grid", placeItems: "center", fontSize: 32 }}>!</div>
        <div style={{ fontSize: 34, fontWeight: 760 }}>பாதுகாப்பு நினைவூட்டல்</div>
      </div>
      <div style={{ marginTop: 30, display: "grid", gap: 14, fontSize: 30, fontWeight: 650 }}>
        <div style={{ display: "flex", justifyContent: "space-between", background: "#ffffff14", borderRadius: 14, padding: "15px 20px" }}><span>ATM PIN</span><span style={{ letterSpacing: 8 }}>••••</span></div>
        <div style={{ display: "flex", justifyContent: "space-between", background: "#ffffff14", borderRadius: 14, padding: "15px 20px" }}><span>OTP</span><span style={{ letterSpacing: 8 }}>••••</span></div>
      </div>
      <div style={{ marginTop: 26, fontSize: 29, lineHeight: 1.55, color: "#f3d9d3" }}>PIN · OTP · யாருக்கும் கொடுக்க<br/>வேண்டிய அவசியம் இல்ல.</div>
    </div>
    <Caption at={1.2} size={36} style={{ position: "absolute", left: 100, top: 96, width: 720 }}>பணத்தைப் பாதுகாக்க ஒரு சின்ன நினைவூட்டல்</Caption>
  </Stage>;
}

/* ------------------------------------------------------------------ */
/* S07 · Wellness                                                      */
/* ------------------------------------------------------------------ */

function WellnessShot() {
  return <Stage id="A13" motion="left" strength={.75} shade="bottom">
    <div style={{ position: "absolute", left: 100, bottom: 92, right: 100 }}>
      <Eyebrow at={.3}>நலன்</Eyebrow>
      <div style={{ display: "flex", gap: 16, marginTop: 18 }}>
        <Chip at={5} tone="#e6efe0">சாப்பாடு</Chip>
        <Chip at={11} tone="#e2ecef">உடற்பயிற்சி</Chip>
        <Chip at={18} tone="#f3e5df">சருமம்</Chip>
      </div>
    </div>
  </Stage>;
}

function MealPromptShot() {
  const t = useTime();
  return <Stage id="A14" motion="push" strength={.7} shade="left">
    <div style={{ position: "absolute", right: 100, top: 170, width: 790 }}>
      <Eyebrow at={.3}>உங்கள் கேள்வி</Eyebrow>
      <Panel at={.7} style={{ padding: "36px 40px", marginTop: 18 }}>
        <div style={{ fontSize: 25, color: "#5b6f67", fontWeight: 650, marginBottom: 18 }}>காலை உணவு திட்டம்</div>
        {["வீட்டிலேயே கிடைக்கும் தென்னிந்திய உணவுகள்", "ஒரு வாரத்திற்கான சத்தான காலை உணவுப் பட்டியல்"].map((line, i) => {
          const p = appear(t, 1.8 + i * 3, .7);
          return <div key={line} style={{ fontSize: 34, lineHeight: 1.55, fontWeight: 580, padding: "13px 0", borderBottom: i === 0 ? "1px solid #e2dbcb" : undefined, opacity: .3 + .7 * p }}>{line}</div>;
        })}
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 22 }}>
          <span style={{ background: teal, color: "#fff", borderRadius: 15, padding: "11px 22px", fontSize: 26, fontWeight: 700, opacity: appear(t, 6.4, .5) }}>அனுப்பு ↑</span>
        </div>
      </Panel>
    </div>
  </Stage>;
}

function FoodVarietyShot() {
  return <CyclePlate ids={["A26", "A27", "A28", "A29", "A30", "A31"]} interval={1.35} shade="bottom">
    <Caption at={.4} size={52} style={{ position: "absolute", left: 100, bottom: 95, right: 100 }}>விதவிதமான சத்தான உணவுகள்</Caption>
  </CyclePlate>;
}

function MedicalShot() {
  return <Stage id="A13" motion="still" shade="left" grade="saturate(.55) brightness(.76)" tint="#163a52">
    <div style={{ position: "absolute", left: 100, top: 250, width: 900 }}>
      <Eyebrow at={.4} color="#bfe0ea">நினைவில் கொள்ளுங்கள்</Eyebrow>
      <Caption at={1.2} size={44} style={{ marginTop: 18 }}>AI பொதுவான ஆலோசனை மட்டும்</Caption>
      <Rule at={3} color="#9fc4cf" width={420}/>
      <Caption at={4.4} size={58} color="#fff4d6">மருத்துவரின்<br/>ஆலோசனை முக்கியம்</Caption>
    </div>
  </Stage>;
}

/* ------------------------------------------------------------------ */
/* S08 · Birthday                                                      */
/* ------------------------------------------------------------------ */

function BirthdayNightShot() {
  return <CrossPlate from="A15" to="A16" at={11.8} duration={1.4} motionA="rise" motionB="push" shade="bottom">
    <div style={{ position: "absolute", left: 100, bottom: 95 }}>
      <Eyebrow at={.4}>இரவு</Eyebrow>
      <Caption at={.7} size={50} style={{ marginTop: 12 }}>ஒரு சிறப்பு நாள் நினைவு</Caption>
      <Chip at={12.6} tone="#f3e5df" style={{ fontSize: 32 }}>25 ஆண்டுகள் நட்பு</Chip>
    </div>
  </CrossPlate>;
}

function BirthdayPromptShot() {
  const t = useTime();
  return <Stage id="A16" motion="push" strength={.7} shade="left">
    <div style={{ position: "absolute", right: 100, top: 160, width: 800 }}>
      <Eyebrow at={.3}>உங்கள் கேள்வி</Eyebrow>
      <Panel at={.7} style={{ padding: "34px 38px", marginTop: 18 }}>
        {["25 வருடத் தோழிக்குப் பிறந்தநாள்", "அன்பும் நகைச்சுவையும் கலந்த நான்கு வரி வாழ்த்து"].map((line, i) => {
          const p = appear(t, 2 + i * 3.4, .7);
          return <div key={line} style={{ fontSize: 35, lineHeight: 1.55, fontWeight: 580, padding: "14px 0", borderBottom: i === 0 ? "1px solid #e2dbcb" : undefined, opacity: .3 + .7 * p }}>{line}</div>;
        })}
        <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 92, height: 62, borderRadius: 10, overflow: "hidden" }}><Photo id="A17"/></div>
          <span style={{ fontSize: 24, color: "#6b7d76" }}>வாழ்த்து அட்டை</span>
        </div>
      </Panel>
    </div>
  </Stage>;
}

function PoemCardShot() {
  const t = useTime();
  const lines = pack.demos[5].visual.lines!;
  const lineAt = [0, 2.9, 5.58, 8.52];
  const active = lineAt.reduce((last, at, i) => t >= at ? i : last, 0);
  return <Stage id="A17" motion="still" shade="none">
    <div style={{ position: "absolute", left: 310, right: 530, top: 258, bottom: 250, color: "#5d3445" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 27, fontWeight: 800, letterSpacing: .4 }}>25 ஆண்டுகள் நட்பு</div>
        <div style={{ fontSize: 21, fontWeight: 700, opacity: .6 }}>AI உதாரணம்</div>
      </div>
      <div style={{ marginTop: 34 }}>
        {lines.map((line, i) => {
          const p = i === 0 ? 1 : appear(t, lineAt[i], .8);
          const isActive = active === i;
          return <div key={line} style={{ opacity: p * (isActive ? 1 : .74), transform: `translateY(${(1 - p) * 12}px)`, fontSize: 42, fontWeight: isActive ? 750 : 570, lineHeight: 1.88, color: isActive ? "#5c2340" : "#74515d", borderLeft: `4px solid ${isActive ? "#b06a86" : "transparent"}`, paddingLeft: 20, marginBottom: 6 }}>{line}</div>;
        })}
      </div>
    </div>
  </Stage>;
}

function PersonalMontageShot() {
  const t = useTime();
  const screen = Math.min(appear(t, 7.2, .9), 1 - leave(t, 13.2, .9));
  const asks = ["கடிதம் எழுது", "சுற்றுலா திட்டம்", "இன்னும் எளிமையா?"];
  return <PlateTimeline ids={["A15", "A05", "A16"]} times={[0, 6.4, 13.4]} motions={["push", "left", "push"]} shade="left">
    {screen > 0 && <div lang="ta" style={{ position: "absolute", left: 668, top: 178, width: 356, height: 700, opacity: screen, fontFamily: font, color: "#123c38" }}>
      <div style={{ fontSize: 17, fontWeight: 800, color: "#bff3e4", padding: "4px 10px 18px" }}>✦ உதவியாளர்</div>
      {asks.map((line, i) => {
        const p = appear(t, 7.6 + i * 2, .5);
        return <div key={line} style={{ margin: "0 8px 14px auto", width: "fit-content", maxWidth: 300, background: "#e3f1e8", borderRadius: "16px 16px 4px 16px", padding: "9px 13px", fontSize: 18, fontWeight: 650, opacity: p, transform: `translateY(${(1 - p) * 8}px)` }}>{line}</div>;
      })}
    </div>}
    <div style={{ position: "absolute", left: 100, bottom: 96 }}>
      <Eyebrow at={.3}>இன்னும் உதவிகள்</Eyebrow>
      <div style={{ display: "flex", gap: 16, marginTop: 20, flexWrap: "wrap", maxWidth: 1000 }}>
        <Chip at={5.4} icon="✉">கடிதம்</Chip>
        <Chip at={10.2} icon="⌖">சுற்றுலா</Chip>
        <Chip at={15.2} icon="↺">ஒரே கேள்வி நாலு தடவை</Chip>
      </div>
      <div style={{ marginTop: 22, fontSize: 28, color: "#ffffffc0", opacity: appear(t, 16.4, .6) }}>கேள்வியை மாற்றி மாற்றிக் கேட்கலாம்</div>
    </div>
  </PlateTimeline>;
}

/* ------------------------------------------------------------------ */
/* S09 · Prompt education                                              */
/* ------------------------------------------------------------------ */

function PromptCompareShot() {
  const t = useTime();
  const p = useProgress();
  const chips = ["பொருட்கள்", "இரண்டு பேர்", "20 நிமிடம்", "தமிழில்"];
  return <AbsoluteFill lang="ta" style={{ background: "linear-gradient(135deg,#12363a,#0b2327)", fontFamily: font, color: "#fff", overflow: "hidden" }}>
    <AbsoluteFill style={{ opacity: .38 }}><Photo id="A02" style={{ transform: plateTransform("push", p, .6) }}/></AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(0deg,#0b2327e8,transparent 65%)" }}/>
    <div style={{ position: "absolute", left: 90, right: 90, top: 92 }}>
      <Eyebrow at={.3}>எப்படி கேட்பது?</Eyebrow>
    </div>
    <div style={{ position: "absolute", left: 90, top: 210, width: 760, background: "#ffffff10", border: "1.5px solid #ffffff2e", borderRadius: 26, padding: "30px 34px", opacity: appear(t, 4.4, .8), transform: `translateY(${(1 - appear(t, 4.4, .8)) * 24}px)` }}>
      <div style={{ fontSize: 25, fontWeight: 700, color: "#cfd9d5" }}>சுருக்கமான கேள்வி</div>
      <div style={{ fontSize: 44, fontWeight: 650, marginTop: 18, color: "#ffffffd6" }}>“என்ன சமைக்கலாம்?”</div>
      <div style={{ marginTop: 24, display: "flex", gap: 10, alignItems: "center", color: "#f0c9a8", fontSize: 27 }}>
        <span style={{ fontSize: 38 }}>?</span> என்ன இருக்கு, யாருக்கு, எவ்வளவு நேரம்?
      </div>
    </div>
    <div style={{ position: "absolute", right: 90, top: 190, width: 860, background: "#fbf8ef", color: ink, borderRadius: 26, padding: "30px 36px", boxShadow: "0 30px 70px #04171b66", opacity: appear(t, 5.2, .8), transform: `translateY(${(1 - appear(t, 5.2, .8)) * 24}px)` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 25, fontWeight: 750, color: teal }}>தெளிவான வழிமுறை</div>
        <div style={{ fontSize: 25, fontWeight: 750, color: teal, opacity: appear(t, 15.4, .5) }}>✓ தெளிவான பதில்</div>
      </div>
      <div style={{ fontSize: 33, lineHeight: 1.55, fontWeight: 600, marginTop: 16 }}>உருளைக்கிழங்கு, வெங்காயம், தக்காளி இருக்கிறது. இரண்டு பேருக்கு 20 நிமிடத்தில் தமிழில் என்ன சமைக்கலாம்?</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 11, marginTop: 22 }}>
        {chips.map((chip, i) => <Chip key={chip} at={7 + i * 2} tone="#e3efe7" style={{ fontSize: 24, padding: "10px 19px" }}>{chip}</Chip>)}
      </div>
    </div>
  </AbsoluteFill>;
}

function PromptDefinitionShot() {
  const t = useTime();
  return <Stage id="A05" motion="push" strength={.7} shade="left">
    <div style={{ position: "absolute", left: 95, top: 160, width: 880 }}>
      <Eyebrow at={.3}>முக்கிய வார்த்தை</Eyebrow>
      <div style={{ fontSize: 98, fontWeight: 820, color: "#b8fff0", marginTop: 12, textShadow: "0 0 38px #78ead655" }}>Prompt</div>
      <div style={{ fontSize: 50, fontWeight: 720, marginTop: 10 }}>கேள்வி அல்லது வழிமுறை</div>
      <Rule at={3.4} color="#8fd8ca" width={520} style={{ marginTop: 28 }}/>
      <div style={{ marginTop: 26, fontSize: 33, lineHeight: 1.55, color: "#dff3ec", opacity: appear(t, 5, .7) }}>நாம கொடுக்கிற தகவல்,<br/>AI கொடுக்கிற பதிலை மாற்றும்.</div>
      <div style={{ marginTop: 26 }}>
        <Chip at={8.2} tone="#ffffff1f" color="#eafff8">தமிழிலேயே கேட்கலாம்</Chip>
      </div>
    </div>
  </Stage>;
}

function FollowUpShot() {
  const t = useTime();
  return <Stage id="A05" motion="push" shade="bottom">
    <div style={{ position: "absolute", left: 100, bottom: 100, right: 100 }}>
      <Caption at={.4} size={52}>பதில் புரியலையா?</Caption>
      <div style={{ display: "flex", gap: 16, marginTop: 22 }}>
        <Chip at={1.8} icon="↺">இன்னும் எளிமையா சொல்லு</Chip>
        <Chip at={3.4} icon="✦">வேற ஐடியா கொடு</Chip>
      </div>
      <div style={{ marginTop: 20, fontSize: 25, color: "#ffffffb4", opacity: appear(t, 5.6, .6) }}>மீண்டும் கேட்போம் · பதில் மாறும்</div>
    </div>
  </Stage>;
}

/* ------------------------------------------------------------------ */
/* S10 · Closing                                                       */
/* ------------------------------------------------------------------ */

function DayRecallShot() {
  const t = useTime();
  const cards = [["A01", "சமையல்"], ["A12", "கல்வி"], ["A17", "வாழ்த்து"]];
  return <AbsoluteFill lang="ta" style={{ background: "linear-gradient(135deg,#173a3c,#0d2528)", fontFamily: font, color: "#fff", overflow: "hidden" }}>
    {cards.map(([id, label], i) => {
      const p = appear(t, i * 2.7, .8);
      return <div key={id} style={{ position: "absolute", left: 95 + i * 578, top: 240 + (1 - p) * 34, width: 540, height: 600, borderRadius: 26, overflow: "hidden", boxShadow: "0 30px 60px #04171b66", opacity: p }}>
        <Photo id={id}/>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "52px 24px 20px", background: "linear-gradient(0deg,#0c2226e8,transparent)", fontSize: 30, fontWeight: 720 }}>{label}</div>
      </div>;
    })}
    <div style={{ position: "absolute", left: 96, top: 980, right: 96, fontSize: 30, color: "#ffffffb8", opacity: appear(t, 6.8, .6) }}>ஒரு நாள் · ஆறு உதாரணங்கள்</div>
  </AbsoluteFill>;
}

function TakeawayShot() {
  return <Stage id="A18" motion="settle" strength={.5} shade="left">
    <div style={{ position: "absolute", left: 100, top: 220, width: 780 }}>
      <Eyebrow at={.3}>நினைவில் கொள்ளுங்கள்</Eyebrow>
      <Caption at={.5} size={64} style={{ marginTop: 14 }}>AI ஒரு<br/>மந்திரம் அல்ல</Caption>
      <div style={{ display: "flex", gap: 14, marginTop: 36, flexWrap: "wrap" }}>
        <Chip at={4.2} tone="#dcece4" style={{ fontSize: 32 }}>நேரம் மிச்சம்</Chip>
        <Chip at={7.4} tone="#e6e0ef" style={{ fontSize: 32 }}>யோசனை உதவி</Chip>
        <Chip at={11.2} tone="#f3e3cf" style={{ fontSize: 32 }}>முடிவு நம்ம கையில்</Chip>
      </div>
    </div>
  </Stage>;
}

function CautionShot() {
  const t = useTime();
  return <Stage id="A18" motion="still" shade="left" grade="saturate(.5) brightness(.74)" tint="#163a52">
    <div style={{ position: "absolute", left: 100, top: 260, width: 860 }}>
      <div style={{ fontSize: 120, fontWeight: 800, color: "#e8f0ea", opacity: (1 - leave(t, 4.4, 1.1)) * appear(t, .3, .7), lineHeight: 1 }}>?</div>
      <Caption at={5.2} size={38} color="#d7e7ea">எல்லா பதில்களும் சரியா?</Caption>
      <Caption at={7.6} size={62} color="#fff4d6" style={{ marginTop: 12 }}>யோசித்து<br/>முடிவு செய்யுங்கள்.</Caption>
      <Rule at={9.6} color="#9fc4cf" width={460} style={{ marginTop: 28 }}/>
    </div>
  </Stage>;
}

function AssistantShot() {
  const t = useTime();
  return <CrossPlate from="A18" to="A11" at={9.6} duration={1.6} motionA="settle" motionB="push" shade="left">
    <div style={{ position: "absolute", left: 100, top: 200, width: 800 }}>
      <Eyebrow at={.3}>யாரோட யோசனை?</Eyebrow>
      <Caption at={.5} size={58} style={{ marginTop: 12 }}>உதவியாளர்</Caption>
      <div style={{ display: "flex", gap: 14, marginTop: 34, flexWrap: "wrap" }}>
        <Chip at={5.4} tone="#dcece4" style={{ fontSize: 32 }}>AI யோசனை</Chip>
        <Chip at={7.2} tone="#f3e3cf" style={{ fontSize: 32 }}>நம் முடிவு</Chip>
      </div>
      <div style={{ marginTop: 26, fontSize: 31, color: "#ffffffd0", opacity: appear(t, 11.4, .7) }}>கடைசி முடிவு நாம்தான் எடுக்கணும்.</div>
    </div>
  </CrossPlate>;
}

function FarewellShot() {
  const t = useTime();
  return <Stage id="A18" motion="still" shade="left">
    <div style={{ position: "absolute", left: 100, top: 190, width: 880 }}>
      <Eyebrow at={.3}>கடைசியா</Eyebrow>
      <Caption at={.6} size={66} style={{ marginTop: 10 }}>உங்க கேள்வி என்ன?</Caption>
      <div style={{ display: "flex", gap: 12, marginTop: 32 }}>
        <Chip at={4} tone="#dcece4" icon="💬" style={{ fontSize: 32 }}>comment</Chip>
        <Chip at={5.4} tone="#f3e5df" icon="♥" style={{ fontSize: 32 }}>like</Chip>
        <Chip at={6.8} tone="#f6e7c8" icon="▶" style={{ fontSize: 32 }}>subscribe</Chip>
      </div>
      <div style={{ marginTop: 28, fontSize: 44, fontWeight: 650, color: "#ffe9c9", opacity: appear(t, 9.4, .7) }}>லைட்டா சிரிப்போம்</div>
      <div style={{ marginTop: 16, fontSize: 30, color: "#ffffffa8", opacity: appear(t, 12, .7) }}>Koffee with Kamala</div>
    </div>
  </Stage>;
}

/* ------------------------------------------------------------------ */

const storyScenes: Record<string, () => ReactNode> = {
  S04a: BoutiqueShot,
  S04b: BlouseShot,
  S04c: ShoppingPromptShot,
  S04d: BoughtSareeShot,
  S05a: HomeworkShot,
  S05b: ExplainShot,
  S05d: LearnerShot,
  S06a: BudgetProblemShot,
  S06b: BudgetFiguresShot,
  S06c: SecurityShot,
  S07a: WellnessShot,
  S07b: MealPromptShot,
  S07c: FoodVarietyShot,
  S07d: MedicalShot,
  S08a: BirthdayNightShot,
  S08b: BirthdayPromptShot,
  S08c: PoemCardShot,
  S08d: PersonalMontageShot,
  S09a: PromptCompareShot,
  S09b: PromptDefinitionShot,
  S09c: FollowUpShot,
  S10a: DayRecallShot,
  S10b: TakeawayShot,
  S10c: CautionShot,
  S10d: AssistantShot,
  S10e: FarewellShot,
};

export function storyScene(id: string) {
  return storyScenes[id];
}
