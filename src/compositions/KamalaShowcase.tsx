import { useCallback, useRef } from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { progressAtFrame } from "../utils/timing";
import { secondsToFrames } from "../utils/video";

// Register portraits at the bindi, standing poses at the floor between the feet.
const shots = {
  standing: { x: 818, y: 960, scale: 2, zoom: 1, pan: 0 },
  portrait: { x: 975, y: 260, scale: 3.55, zoom: 2.15, pan: -720 },
  medium: { x: 926, y: 192, scale: 3, zoom: 1.55, pan: -356 },
  cooking: { x: 846, y: 1520, scale: 3.2, zoom: 1.38, pan: -266 },
};

type Beat = {
  at: number;
  shot: keyof typeof shots;
  file: string;
  anchor: [number, number];
  lean?: number;
  push?: number;
};

const beats: Beat[] = [
  { at: 0, shot: "standing", file: "poses/pose_09_welcoming", anchor: [168, 450], push: 0.06 },
  { at: 3.6, shot: "portrait", file: "expressions/expr_01_neutral", anchor: [165, 42], push: 0.03 },
  { at: 6, shot: "portrait", file: "expressions/expr_06_thinking", anchor: [160, 41], lean: -1.6 },
  { at: 8.6, shot: "portrait", file: "expressions/expr_07_surprised", anchor: [165, 42] },
  { at: 10.7, shot: "portrait", file: "expressions/expr_03_joyful", anchor: [166, 44], lean: 0.9 },
  { at: 13.4, shot: "medium", file: "gestures/gesture_12_both_relaxed", anchor: [178, 34] },
  { at: 15.5, shot: "medium", file: "gestures/gesture_10_right_explain", anchor: [178, 34], lean: -1.1 },
  { at: 18.4, shot: "medium", file: "gestures/gesture_04_left_point", anchor: [164, 34], lean: 1.4 },
  { at: 21.2, shot: "medium", file: "gestures/gesture_06_left_present", anchor: [156, 34] },
  { at: 24, shot: "cooking", file: "poses/pose_07_stirring", anchor: [168, 450], push: 0.035 },
  { at: 27.8, shot: "standing", file: "poses/pose_06_holding_bowl", anchor: [168, 444], push: 0.05 },
  { at: 32, shot: "portrait", file: "expressions/expr_02_warm_smile", anchor: [167, 44] },
  { at: 35, shot: "standing", file: "poses/pose_09_welcoming", anchor: [168, 450], push: -0.045 },
];
export const showcaseSeconds = 40;

// All three sheets share an opaque warm-grey matte. Keep light details inside
// the drawing (teeth, glasses, jewellery) by keying only near that RGB value.
function KamalaCharacter({ beat }: { beat: Beat }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const draw = useCallback((img: HTMLImageElement) => {
    const target = canvas.current!;
    target.width = img.naturalWidth;
    target.height = img.naturalHeight;
    const ctx = target.getContext("2d")!;
    ctx.drawImage(img, 0, 0);
    const pixels = ctx.getImageData(0, 0, target.width, target.height);
    const data = pixels.data;
    for (let i = 0; i < data.length; i += 4) {
      const distance = Math.max(Math.abs(data[i] - 224), Math.abs(data[i + 1] - 220), Math.abs(data[i + 2] - 211));
      data[i + 3] = (distance - 12) * 6;
    }
    ctx.putImageData(pixels, 0, 0);
  }, []);
  const { x, y, scale } = shots[beat.shot];
  return (
    <>
      <canvas ref={canvas} style={{
        position: "absolute", left: x - beat.anchor[0] * scale, top: y - beat.anchor[1] * scale,
        transformOrigin: "top left", transform: `scale(${scale})`,
      }} />
      <Img src={staticFile(`shared/kamala/${beat.file}.png`)} onImageFrame={draw} style={{ display: "none" }} />
    </>
  );
}

export function KamalaShowcase() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = (beat: Beat) => secondsToFrames(beat.at, fps);
  const index = beats.filter((beat) => at(beat) <= frame).length - 1;
  const current = beats[index];
  const shot = shots[current.shot];
  let start = current;
  for (let i = index - 1; i >= 0 && beats[i].shot === current.shot; i--) {
    start = beats[i];
  }
  const move = start.push ?? 0;
  const progress = progressAtFrame(frame - at(start), { duration: fps * 3, easing: "inOutCubic" });
  const scale = 1 + (move < 0 ? move * (progress - 1) : move * progress);
  // Let each change settle around the waist, then hold the illustration still.
  const settle = progressAtFrame(frame - at(current), { duration: fps * 0.55, easing: "outCubic" });
  const previous = beats[index - 1];
  const from = previous?.shot === current.shot ? previous.lean ?? 0 : 0;
  const angle = from + ((current.lean ?? 0) - from) * settle;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${scale})`, transformOrigin: `${shot.x}px 40%` }}>
        <Img src={staticFile("shared/artwork/01_kitchen_environment.png")}
          style={{ width: "100%", transformOrigin: "top left", transform: `translateX(${shot.pan}px) scale(${shot.zoom})` }} />
        {current.shot === "standing" && <div style={{
          position: "absolute", left: shot.x - 230, top: shot.y - 60, width: 460, height: 110,
          background: [
            "radial-gradient(ellipse 62px 13px at 36% 54%, #351206cc, transparent)",
            "radial-gradient(ellipse 78px 15px at 68% 44%, #351206cc, transparent)",
            "radial-gradient(ellipse, #481e0bb0, transparent 70%)",
          ].join(","),
        }} />}
        <AbsoluteFill style={{ transformOrigin: `${shot.x}px 100%`, transform: `rotate(${angle}deg)` }}>
          <KamalaCharacter key={index} beat={current} />
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
