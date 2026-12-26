import {
  AbsoluteFill, Composition, Img, registerRoot, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";
import {progressAtFrame} from "../../utils/timing";
import {secondsToFrames, videoConfig} from "../../utils/video";
import {Effects} from "./Effects";
import {durationSeconds, shots} from "./shots";

const kitchen = staticFile("shared/artwork/01_kitchen_environment.png");
const worktop = staticFile("episodes/003-mascot-intro/environments/kwk-koffee-corner-tabletop-v1.png");

const framing = {
  counter: {width: 352, height: 360, scale: 2.25, x: 864, y: 206, edge: 892, room: 2080, left: -135},
  portrait: {width: 320, height: 320, scale: 1.75, x: 844, y: 309, edge: 750, room: 2520, left: -580},
};

export function KamalaExpressionsGesturesShowcase() {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const index = shots.filter(shot => secondsToFrames(shot.at, fps) <= frame).length - 1;
  const {at, view, drawing, effect} = shots[index];
  const duration = (shots[index + 1]?.at ?? durationSeconds) - at;
  const local = frame - secondsToFrames(at, fps);
  const {width, height, scale, x, y, edge, room, left} = framing[view];
  const [bx, by] = drawing.bindi;
  const entrance = progressAtFrame(frame, {duration: fps * .85, easing: "outCubic"});
  const exit = progressAtFrame(frame, {delay: durationInFrames - fps * .65, duration: fps * .65 - 1, easing: "inOutCubic"});

  // Cut on the registered eyeline. A dissolve would expose two pairs of
  // glasses and two sets of hands. Only the first drawing settles into place.
  return (
    <AbsoluteFill style={{background: "#301e18", overflow: "hidden"}}>
      <AbsoluteFill style={{opacity: 1 - exit}}>
        <Img src={kitchen} style={{position: "absolute", width: room, left, top: 0}} />
        <svg width={0} height={0} style={{position: "absolute"}}>
          <defs>
            <clipPath id="kamala-v4" clipPathUnits="objectBoundingBox">
              <path clipRule="evenodd" d={drawing.outline} transform={`scale(${1 / width} ${1 / height})`} />
            </clipPath>
          </defs>
        </svg>
        <Img key={drawing.file} src={staticFile(`shared/kamala/${drawing.file}.png`)} style={{
          position: "absolute", width: width * scale, height: height * scale,
          left: Math.round(x - bx * scale), top: Math.round(y - by * scale + 24 * (1 - entrance)),
          clipPath: "url(#kamala-v4)", opacity: entrance,
        }} />
        {effect && <Effects effect={effect} seconds={local / fps} duration={duration} />}
        <Img src={worktop} style={{
          position: "absolute", width: 2832, left: -456, top: edge - Math.round(2832 * 337 / 1672),
        }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

registerRoot(() => <Composition id="KamalaExpressionsGesturesShowcase"
  component={KamalaExpressionsGesturesShowcase} {...videoConfig("landscape", durationSeconds)} />);
