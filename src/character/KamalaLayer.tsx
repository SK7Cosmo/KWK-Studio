import {useId} from "react";
import {AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {ConceptDiagram} from "../engines/ConceptDiagram";
import {MascotAccessoryView} from "../mascot/MascotAccessoryView";
import {progressAtFrame} from "../utils/timing";
import {secondsToFrames} from "../utils/video";
import type {DirectedArtifact} from "./artifacts";
import type {Performance} from "./direction";

function ArtifactLayer({mark}: {mark: DirectedArtifact}) {
  const frame = useCurrentFrame();
  const {width, height, fps} = useVideoConfig();
  if (mark.kind === "floating") {
    return <MascotAccessoryView cinematic polish accessory={mark.accessory}
      position={mark.position} seconds={frame / fps} />;
  }

  // Empty, transparent endpoints let the diagram engine own arrow geometry
  // and reveal, including the same frame clock as other instructional links.
  const start = secondsToFrames(mark.at, fps);
  const frames = secondsToFrames(mark.at + mark.duration, fps) - start;
  const nodes = [mark.from, mark.to].map((p, i) => ({
    ...p, id: String(i), width: 1, height: 1, text: "", at: 0,
  }));
  return <Sequence from={start} durationInFrames={frames} name="Direction arrow">
    <ConceptDiagram viewBox={`0 0 ${width} ${height}`} nodes={nodes}
      links={[{from: "0", to: "1", at: 0, arrow: true}]}
      duration={Math.min(.4, mark.duration / 3)} colors={{line: "#a64122", fill: "transparent"}} />
  </Sequence>;
}

function Appearance({cue}: {cue: Performance}) {
  const frame = useCurrentFrame();
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const {durationInFrames, enterFrames, exitFrames, layout, artifact} = cue;
  const {drawing, edge, image} = layout;
  const arrived = enterFrames ? progressAtFrame(frame, {duration: enterFrames, easing: "outCubic"}) : 1;
  const left = exitFrames ? progressAtFrame(frame, {
    delay: durationInFrames - exitFrames, duration: Math.max(1, exitFrames - 1), easing: "inOutCubic",
  }) : 0;
  const settle = cue.settle ? Math.round(18 * layout.scale * (1 - arrived) / (drawing.type === "gesture" ? 1.5 : 2)) : 0;
  const behind = artifact?.kind === "floating" && artifact.behind;
  return <>
    {behind && <ArtifactLayer mark={artifact} />}
    <AbsoluteFill style={{height: edge, overflow: "hidden"}}>
      <svg width={0} height={0} style={{position: "absolute"}}>
        <defs>
          <clipPath id={id} clipPathUnits="objectBoundingBox">
            <path clipRule="evenodd" d={drawing.outline}
              transform={`scale(${1 / drawing.width} ${1 / drawing.height})`} />
          </clipPath>
        </defs>
      </svg>
      <Img src={staticFile(drawing.path)} style={{
        position: "absolute", ...image, top: image.top + settle, clipPath: `url(#${id})`,
        opacity: arrived * (1 - left),
      }} />
    </AbsoluteFill>
    {artifact && !behind && <ArtifactLayer mark={artifact} />}
  </>;
}

/** Mount inside the owning scene Sequence, above the art and below its foreground. */
export function KamalaLayer({track}: {track: readonly Performance[]}) {
  return track.map(cue => <Sequence key={cue.id} name={cue.id} from={cue.from}
    durationInFrames={cue.durationInFrames} layout="none">
    <Appearance cue={cue} />
  </Sequence>);
}
