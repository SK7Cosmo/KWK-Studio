import {
  AbsoluteFill, Composition, Img, registerRoot, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";
import {progressAtFrame} from "../../utils/timing";
import {secondsToFrames, videoConfig} from "../../utils/video";
import {gestures, portraits, poses} from "./outlines";

const kitchen = staticFile("shared/artwork/01_kitchen_environment.png");
const seconds = 36;

// Keep the floor fixed in wide shots. In the two upper-body framings,
// register the complete drawing at the bindi and keep its lower edge off screen.
const views = {
  wide: {x: 843, y: 965, size: 2.07, pan: 0, zoom: 1},
  portrait: {x: 914, y: 438, size: 2.5, pan: -554, zoom: 1.8},
  medium: {x: 925, y: 230, size: 2.92, pan: -365, zoom: 1.56},
  stove: {x: 858, y: 1460, size: 3.12, pan: -274, zoom: 1.4},
};

type Drawing = (typeof poses)[keyof typeof poses] | (typeof portraits)[keyof typeof portraits]
  | (typeof gestures)[keyof typeof gestures];

type Cue = {
  at: number;
  view: keyof typeof views;
  drawing: Drawing;
  lean?: number;
  push?: number;
};

const cues: Cue[] = [
  {at: 0, view: "wide", drawing: poses.welcome, push: 0.045},
  {at: 4, view: "portrait", drawing: portraits.neutral, push: 0.025},
  {at: 6.5, view: "portrait", drawing: portraits.surprised, lean: -1.1},
  {at: 10, view: "portrait", drawing: portraits.joyful, lean: 0.6},
  {at: 13, view: "medium", drawing: gestures.explain, lean: -1.2},
  {at: 16, view: "medium", drawing: gestures.point, lean: 1.3},
  {at: 19, view: "medium", drawing: gestures.present},
  {at: 22, view: "stove", drawing: poses.stir, push: 0.035},
  {at: 26, view: "wide", drawing: poses.serve, push: 0.04},
  {at: 30, view: "portrait", drawing: portraits.smile},
  {at: 32.5, view: "wide", drawing: poses.welcome, push: -0.04},
];

export function KamalaShowcaseV2() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const at = (cue: Cue) => secondsToFrames(cue.at, fps);
  const index = cues.filter(cue => at(cue) <= frame).length - 1;
  const cue = cues[index];
  const view = views[cue.view];
  const {drawing} = cue;
  const [x, y] = "feet" in drawing ? drawing.feet : drawing.bindi;

  // Match cuts keep every face opaque. Ease into the next whole-body lean
  // and carry the same camera movement across all beats within a shot.
  let first = index;
  while (first > 0 && cues[first - 1].view === cue.view) first--;
  const start = cues[first];
  const push = start.push ?? 0;
  const travel = progressAtFrame(frame - at(start), {duration: fps * 3, easing: "inOutCubic"});
  const zoom = 1 + Math.abs(push) * (push < 0 ? 1 - travel : travel);
  const previous = cues[index - 1];
  const initial = first === index ? 0 : previous.lean ?? 0;
  const settle = progressAtFrame(frame - at(cue), {duration: fps * 0.65, easing: "inOutCubic"});
  const angle = initial + ((cue.lean ?? 0) - initial) * settle;

  return (
    <AbsoluteFill style={{overflow: "hidden"}}>
      <AbsoluteFill style={{transformOrigin: `${view.x}px 40%`, transform: `scale(${zoom})`}}>
        <Img src={kitchen} style={{
          width: "100%", transformOrigin: "top left",
          transform: `translateX(${view.pan}px) scale(${view.zoom})`,
        }} />
        {cue.view === "wide" && <div style={{
          position: "absolute", left: view.x - 221, top: view.y - 54, width: 442, height: 96,
          background: [
            "radial-gradient(ellipse 70px 12px at 36% 54%, #351206cc, transparent)",
            "radial-gradient(ellipse 81px 13px at 68% 42%, #351206cc, transparent)",
            "radial-gradient(ellipse, #481e0b99, transparent 70%)",
          ].join(","),
        }} />}
        <AbsoluteFill style={{transformOrigin: `${view.x}px 100%`, transform: `rotate(${angle}deg)`}}>
          <Img key={drawing.file} src={staticFile(`shared/kamala/${drawing.file}.png`)} style={{
            position: "absolute", left: view.x - x * view.size, top: view.y - y * view.size,
            clipPath: `path(evenodd, '${drawing.outline.replace(/\s+/g, " ")}')`,
            transformOrigin: "top left", transform: `scale(${view.size})`,
          }} />
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

registerRoot(() => <Composition id="KamalaShowcaseV2" component={KamalaShowcaseV2}
  {...videoConfig("landscape", seconds)} />);
