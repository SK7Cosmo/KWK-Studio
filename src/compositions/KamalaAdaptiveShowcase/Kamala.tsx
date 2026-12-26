import {useId} from "react";
import {Img, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {MascotAccessoryView} from "../../mascot/MascotAccessoryView";
import {progressAtFrame} from "../../utils/timing";
import {expressions, gestures, scales, type Direction} from "./direction";

export function Kamala({cue, duration, edge}: {cue: Direction; duration: number; edge: number}) {
  const frame = useCurrentFrame();
  const {fps, width} = useVideoConfig();
  const clip = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  if (cue.role === "absent") return null;

  const companion = cue.role === "companion";
  const drawing = companion ? gestures[cue.gesture] : expressions[cue.expression];
  const [w, h] = companion ? [352, 360] : [320, 320];
  const scale = cue.scale ?? (companion ? scales.gesture : scales.expression);
  const place = cue.placement ?? (companion ? "right" : "center");
  const inset = companion ? width * .14 : width * .275;
  const center = {left: inset, center: width / 2, right: width - inset}[place];
  const {transition = "cut", enter = .45, exit = 0} = cue;
  const arrive = transition === "cut" ? 1 : progressAtFrame(frame, {
    duration: enter * fps, easing: "outCubic",
  });
  const leave = exit ? progressAtFrame(frame, {
    delay: (duration - exit) * fps, duration: Math.max(1, exit * fps - 1), easing: "inOutCubic",
  }) : 0;
  const {accent} = cue;
  const delay = accent?.delay ?? .38;
  const position = accent && {x: accent.x, y: accent.y};

  // Register horizontally to the bindi. Rest the sheet boundary just below
  // the foreground edge, allowing the full raised hand to clear the counter.
  return <>
    <svg width={0} height={0} style={{position: "absolute"}}>
      <defs>
        <clipPath id={clip} clipPathUnits="objectBoundingBox">
          <path clipRule="evenodd" d={drawing.outline} transform={`scale(${1 / w} ${1 / h})`} />
        </clipPath>
      </defs>
    </svg>
    <Img key={drawing.file} src={staticFile(`shared/kamala/${drawing.file}.png`)} style={{
      position: "absolute", width: w * scale, height: h * scale,
      left: Math.round(center - drawing.bindi[0] * scale),
      top: Math.round(edge - (companion ? 343 : 300) * scale + (transition === "settle" ? 18 * (1 - arrive) : 0)),
      clipPath: `url(#${clip})`, opacity: arrive * (1 - leave),
    }} />
    {accent && position && <MascotAccessoryView cinematic polish seconds={frame / fps} position={position}
      accessory={{
        id: cue.trigger, kind: accent.kind, size: accent.size, color: accent.color,
        anchor: {space: "scene", position}, backdrop: "cream",
        at: delay, duration: accent.duration ?? duration - delay - .2,
        enter: .32, exit: .35,
      }} />}
  </>;
}
