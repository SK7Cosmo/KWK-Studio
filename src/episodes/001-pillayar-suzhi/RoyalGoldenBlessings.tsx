import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Stage } from "../../components/Stage";
import { AmbientEffects } from "../../engines/AmbientEffects";
import { KineticTypography } from "../../engines/KineticTypography";
import { resolveAnimationStyle } from "../../theme/animationStyles";
import { progressAtFrame } from "../../utils/timing";
import { secondsToFrames } from "../../utils/video";
import { RoyalGoldenGanesha } from "./artwork/RoyalGoldenGanesha";
import type { SceneProps } from "./scenes";

// Cues are fractions of S04's length. Each light is placed in the reference image's mask coordinates.
const details = [
  { x: 320, y: 221, rx: 109, ry: 97, start: .34, end: .46, strength: .94 },
  { x: 320, y: 306, rx: 114, ry: 104, start: .41, end: .53, strength: .97 },
  { x: 323, y: 388, rx: 109, ry: 111, start: .46, end: .59, strength: .99 },
  { x: 199, y: 353, rx: 89, ry: 143, start: .50, end: .62, strength: .90 },
  { x: 428, y: 354, rx: 93, ry: 144, start: .52, end: .65, strength: .94 },
  { x: 324, y: 463, rx: 140, ry: 87, start: .55, end: .66, strength: .86 },
  { x: 322, y: 139, rx: 261, ry: 126, start: .55, end: .70, strength: .72 },
  { x: 135, y: 345, rx: 105, ry: 227, start: .58, end: .73, strength: .70 },
  { x: 511, y: 345, rx: 105, ry: 227, start: .58, end: .73, strength: .70 },
  { x: 322, y: 520, rx: 251, ry: 111, start: .63, end: .76, strength: .73 },
];

const { theme } = resolveAnimationStyle("goldenDevotional", { background: "#180a0b" });

export function RoyalGoldenBlessings({ seconds, narration }: SceneProps & { narration?: {
  invocation: number; details: number; caption: number;
} }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lastFrame = Math.max(1, secondsToFrames(seconds, fps) - 1);
  const at = (position: number) => {
    if (!narration) return lastFrame * position;
    const landmarks = [[0, 0], [.18, narration.invocation], [.41, narration.details], [.77, narration.caption], [1, seconds]];
    const next = landmarks.findIndex(([fraction]) => fraction >= position);
    if (next === 0) return 0;
    const [left, start] = landmarks[next - 1];
    const [right, end] = landmarks[next];
    return secondsToFrames(start + (end - start) * (position - left) / (right - left), fps);
  };
  const cue = (start: number, end: number) => progressAtFrame(frame, {
    delay: at(start), duration: at(end) - at(start), easing: "inOutCubic",
  });
  const atmosphere = cue(0, .16);
  const complete = cue(.62, .83);
  const sweep = cue(.46, .87);
  const detailLights = details.map(({ start, end, strength, ...position }) => ({
    ...position, amount: strength * cue(start, end),
  }));

  return <Stage theme={theme}>
    <AbsoluteFill style={{ overflow: "hidden", background:
      "radial-gradient(ellipse at 50% 40%, #42170e 0%, #2c100d 33%, #1c0c0c 61%, #100809 100%)" }}>
      <AbsoluteFill style={{ opacity: atmosphere * (.68 + complete * .32) }}>
        <AmbientEffects viewBox="0 0 960 540" effects={[
          { kind: "glow", x: 190, y: 310, size: 223, duration: seconds + .4, intensity: .32, color: "#9e451d", seed: 19 },
          { kind: "glow", x: 779, y: 174, size: 184, duration: seconds + .4, intensity: .25, color: "#9e451d", seed: 29 },
          { kind: "particles", x: 167, y: 408, size: 135, duration: seconds + .4, intensity: .21, color: "#d9a96b", seed: 41 },
          { kind: "particles", x: 788, y: 379, size: 122, duration: seconds + .4, intensity: .17, color: "#d9a96b", seed: 68 },
        ]} />
      </AbsoluteFill>
      <RoyalGoldenGanesha light={.065 + .12 * atmosphere + .815 * complete}
        rimReveal={cue(.10, .36)} faceReveal={cue(.18, .39)} detailLights={detailLights}
        sweep={sweep} sweepOpacity={.27 * Math.sin(Math.PI * sweep)}
        zoom={1 + .028 * frame / lastFrame} />
      <KineticTypography lang="ta" font="serif" text="விநாயகர் அருளுடன்" reveal="line"
        delay={narration?.caption ?? seconds * .77} duration={seconds * .105} slide={10}
        style={{ position: "absolute", left: "20%", top: "84%", width: "60%", textAlign: "center",
          fontSize: 50, fontWeight: 650, color: "#ffe7ba", textShadow: "0 2px 14px #160607" }} />
    </AbsoluteFill>
  </Stage>;
}
