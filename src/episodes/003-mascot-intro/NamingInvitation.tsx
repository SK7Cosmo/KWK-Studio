import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { smoothstep } from "../../mascot/mascot-animation";
import { tamilFonts } from "../../theme/tamilFonts";
import { BrassSprite, InvitationConfetti, ThoughtTrail } from "./CinematicEffects";
import { stagingCue } from "./staging-timing";

export function NamingInvitation() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const from = stagingCue("S05-02").startFrame;
  const questionCopy = Math.round(90.28 * fps) - from;
  const requestCopy = Math.round(94.16 * fps) - from;
  const select = stagingCue("S05-04").startFrame - from;
  const end = stagingCue("S06-01").startFrame - from;
  const enter = smoothstep(questionCopy, questionCopy + .36 * fps, frame);
  const exit = 1 - smoothstep(end - .52 * fps, end - .10 * fps, frame);
  const request = smoothstep(requestCopy, requestCopy + .36 * fps, frame);
  const thought = 1 - smoothstep(questionCopy - .45 * fps, questionCopy + .12 * fps, frame);
  return <AbsoluteFill style={{ opacity: exit, pointerEvents: "none" }}>
    {thought > 0 && <AbsoluteFill style={{ opacity: thought }}>
      <ThoughtTrail points={[[1170, 486, 20], [1120, 458, 28], [1072, 419, 37]]}
        progress={smoothstep(.13 * fps, .79 * fps, frame)} />
      <BrassSprite name="curiosity-question-mark" x={1018} y={356} width={92} height={124}
        opacity={smoothstep(.55 * fps, .88 * fps, frame)} />
    </AbsoluteFill>}
    <div lang="ta" style={{ position: "absolute", left: 151, top: 316, width: 883,
      height: 126 + 102 * request, boxSizing: "border-box", padding: "0 20px",
      display: "grid", gridTemplateColumns: "minmax(0, 1fr)", alignContent: "center",
      background: "linear-gradient(156deg,#fff8e8,#f0d9b6)", border: "2px solid #c9a775", borderRadius: 36,
      boxShadow: "0 24px 65px #1b161a60, inset 0 0 0 7px #fff6dc8a", textAlign: "center",
      transform: `translateY(${13 * (1 - enter)}px)`, opacity: enter, color: "#382820" }}>
      <div style={{ fontFamily: tamilFonts.serif, fontSize: 52, fontWeight: 750, lineHeight: 1.32 }}>என்ன பேர் வைக்கலாம்?</div>
      {request > 0 && <div style={{ fontFamily: tamilFonts.sans, fontSize: 31, fontWeight: 680,
        marginTop: 15 * request, height: 45 * request, opacity: request, lineHeight: 1.4, whiteSpace: "nowrap" }}>
          ஒரு அழகான பேரை கமெண்ட்ல சொல்லுங்க!
      </div>}
    </div>
    <InvitationConfetti elapsed={(frame - select) / fps - 4.22} x={1628} y={331} />
  </AbsoluteFill>;
}
