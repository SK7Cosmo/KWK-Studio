import type { ReactNode } from "react";
import { AbsoluteFill, Img } from "remotion";
import { tamilFonts } from "../../theme/tamilFonts";
import { ease, plateSrc, type PlateId } from "./BankingVisualShowcase";

type Shot = {
  id: PlateId;
  start: number;
  end: number;
  scale: number;
  travel: number;
  origin: string;
};

const opening: Shot[] = [
  { id: "A13", start: 0, end: 3.18, scale: 1.018, travel: -.010, origin: "54% 64%" },
  { id: "A13", start: 3.18, end: 8.43, scale: 1.052, travel: -.015, origin: "54% 64%" },
  { id: "A14", start: 8.43, end: 11.80, scale: 1.055, travel: .013, origin: "38% 58%" },
  { id: "A13", start: 11.80, end: 14.80, scale: 1.024, travel: -.011, origin: "65% 64%" },
  { id: "A02", start: 14.80, end: 17.03, scale: 1.016, travel: .015, origin: "60% 83%" },
  { id: "A15", start: 17.03, end: 21.57, scale: 1.043, travel: -.018, origin: "44% 73%" },
  { id: "A16", start: 21.57, end: 26.26, scale: 1.03, travel: .022, origin: "42% 76%" },
  { id: "A17", start: 26.26, end: 30.87, scale: 1.022, travel: -.013, origin: "49% 71%" },
  { id: "A17", start: 30.87, end: 34.53, scale: 1.135, travel: .012, origin: "60% 49%" },
  { id: "A18", start: 34.53, end: 38.76, scale: 1.025, travel: .021, origin: "53% 75%" },
];

export function StoryPlate({ id, time, duration, scale = 1.018, travel = .018, origin = "57% 74%", children }: {
  id: PlateId; time: number; duration: number; scale?: number; travel?: number; origin?: string; children?: ReactNode;
}) {
  const q = ease(0, duration, time);
  const skew = travel < 0 ? -1 : 1;
  return <AbsoluteFill style={{ overflow: "hidden", isolation: "isolate", background: "#302e29", fontFamily: "Arial, sans-serif" }}>
    <Img src={plateSrc(id)} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", transformOrigin: origin,
      transform: `scale(${scale + travel * q}) translateX(${skew * (q - .5) * 10}px)` }} />
    {children}
  </AbsoluteFill>;
}

export function Opening({ source }: { source: number }) {
  const shot = opening.find(({ end }) => source < end);
  if (!shot) {
    const time = source - 38.76;
    const transition = ease(0, .55, time);
    const reveal = ease(3.6, 6.35, time);
    const detail = ease(5.85, 6.82, time);
    return <>
      {transition < 1 && <StoryPlate id="A18" time={4.23} duration={4.23} />}
      <AbsoluteFill style={{ opacity: transition }}>
        <StoryPlate id="A02" time={time} duration={8.74} scale={1.018} travel={-.010} origin="76% 72%">
          <AbsoluteFill style={{ background: "linear-gradient(90deg,#0c2026f7 2%,#102628eb 28%,#1c3036bc 52%,#263c4822 76%,transparent)" }} />
          <div style={{ position: "absolute", left: 126, top: 207, width: 1040, color: "#fff5dc" }}>
            <div style={{ width: 226, height: 3, background: "#dcc18d", transformOrigin: "left", transform: `scaleX(${ease(.2, 2.2, time)})` }} />
            <div style={{ marginTop: 58, fontFamily: "Georgia, serif", fontSize: 168, letterSpacing: -10, lineHeight: .91,
              textShadow: "0 5px 27px #05141990", opacity: reveal, transform: `translateY(${(1 - reveal) * 31}px)` }}>Basics of<br />Banking</div>
            <div lang="ta" style={{ marginTop: 45, color: "#f3d6a4", fontFamily: `"${tamilFonts.sans}",sans-serif`, fontSize: 48,
              lineHeight: 1.35, opacity: detail }}>வங்கிச் சேவையின் அடிப்படைகள்</div>
          </div>
        </StoryPlate>
      </AbsoluteFill>
    </>;
  }

  const question = shot.id === "A14" ? ease(8.72, 9.24, source) * (1 - ease(11.16, 11.8, source)) : 0;
  return <StoryPlate {...shot} time={source - shot.start} duration={shot.end - shot.start}>
    {shot.id === "A14" && <div lang="ta" style={{
      position: "absolute", left: 1040, top: 298, width: 720, textAlign: "center",
      fontFamily: `"${tamilFonts.sans}",sans-serif`, fontSize: 62, fontWeight: 700, lineHeight: 1.25,
      color: "#fff2dc", background: "radial-gradient(ellipse,#2a201bae,transparent 75%)",
      textShadow: "0 3px 10px #2a171a", opacity: question,
    }}>என்னெல்லாம் வேணும்?</div>}
  </StoryPlate>;
}
