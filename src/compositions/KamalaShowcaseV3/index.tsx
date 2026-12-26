import {
  AbsoluteFill, Composition, Img, registerRoot, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";
import {progressAtFrame} from "../../utils/timing";
import {secondsToFrames, videoConfig} from "../../utils/video";
import {cues, durationSeconds, framing, placement, type Cue} from "./shots";

const kitchen = staticFile("shared/artwork/01_kitchen_environment.png");
const tabletop = staticFile("episodes/003-mascot-intro/environments/kwk-koffee-corner-tabletop-v1.png");

function Character({cue}: {cue: Cue}) {
  const view = framing[cue.view];
  const {file, outline} = cue.drawing;
  // Normalize the display outline alone. The PNG goes straight into its
  // final pixel box, with no transformed parent or intermediate bitmap.
  return (
    <>
      <svg width={0} height={0} style={{position: "absolute"}}>
        <defs>
          <clipPath id="kamala-v3-silhouette" clipPathUnits="objectBoundingBox">
            <path clipRule="evenodd" d={outline} transform={`scale(${1/view.width} ${1/view.height})`} />
          </clipPath>
        </defs>
      </svg>
      <Img src={staticFile(`shared/kamala/${file}.png`)} style={{
        ...placement(cue), position: "absolute", objectFit: "contain",
        clipPath: "url(#kamala-v3-silhouette)",
      }} />
    </>
  );
}

// The supplied upper-body drawings end at a straight sheet boundary.
// Put that edge behind the back of the existing wooden worktable.
function Worktop({edge, close}: {edge: number; close: boolean}) {
  const width = 2672;
  const scale = close ? 4 : 3;
  const x = close ? 1460 : 1380;
  const y = edge + (close ? 182 : 122);
  return <>
    <Img src={tabletop} style={{
      position: "absolute", width, left: (1920 - width) / 2,
      top: edge - Math.round(width * 337 / 1672),
    }} />
    {/* Bring the kitchen's own window pot onto the worktop. */}
    <div style={{
      position: "absolute", left: x - 145, top: y - 22, width: 290, height: 60,
      background: "radial-gradient(ellipse, #321502c0, transparent 70%)",
    }} />
    <div style={{
      position: "absolute", left: x - 186 * scale, top: y - 442 * scale,
      transformOrigin: "top left", transform: `scale(${scale})`,
    }}>
      <Img src={kitchen} style={{
        width: 1344, height: 756, clipPath: "path('M170 398 C170 394 202 394 202 398 L197 401 L198 408 C215 420 205 433 198 437 L200 440 Q186 444 172 440 L174 437 C164 432 158 418 174 408 L175 401 Z')",
      }} />
    </div>
  </>;
}

export function KamalaShowcaseV3() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const at = (cue: Cue) => secondsToFrames(cue.at, fps);
  const index = cues.filter(cue => at(cue) <= frame).length - 1;
  const cue = cues[index];
  const view = framing[cue.view];
  const changedCamera = index > 0 && cues[index - 1].view !== cue.view;
  const settling = progressAtFrame(frame - at(cue), {duration: fps * 1.1, easing: "outCubic"});
  const pan = changedCamera && view.pan ? Math.round(14 * (1 - settling)) : 0;

  return (
    <AbsoluteFill style={{overflow: "hidden"}}>
      <Img src={kitchen} style={{
        position: "absolute", width: view.roomWidth, height: view.roomWidth * 9 / 16,
        left: view.pan + pan, top: 0, objectFit: "contain",
      }} />
      {cue.view === "wide" && <div style={{
        position: "absolute", left: view.x - 200, top: view.y - 53, width: 400, height: 90,
        background: [
          "radial-gradient(ellipse 59px 12px at 35% 57%, #361407d9, transparent)",
          "radial-gradient(ellipse 66px 13px at 68% 45%, #361407d9, transparent)",
          "radial-gradient(ellipse, #481e0ba0, transparent 70%)",
        ].join(","),
      }} />}
      <Character key={cue.drawing.file} cue={cue} />
      {cue.view === "medium" && <Worktop edge={837} close={false} />}
      {cue.view === "reaction" && <Worktop edge={728} close />}
    </AbsoluteFill>
  );
}

registerRoot(() => <Composition id="KamalaShowcaseV3" component={KamalaShowcaseV3}
  {...videoConfig("landscape", durationSeconds)} />);
