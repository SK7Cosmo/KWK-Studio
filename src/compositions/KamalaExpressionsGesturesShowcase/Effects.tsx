import {Img, staticFile} from "remotion";
import {sampleAccessory} from "../../mascot/mascot-accessories";
import {cinematicRoot, confettiSample, type CinematicPlate} from "../../mascot/mascot-cinematic";
import {smoothstep} from "../../mascot/mascot-animation";
import type {Effect} from "./shots";

// Only the independent scene props. No character, rig or hand layers.
const plate = (name: CinematicPlate) => staticFile(`${cinematicRoot}/${name}.png`);
const marks = {
  question: "curiosity-question-mark",
  exclamation: "surprise-exclamation-mark",
  heart: "affection-heart",
  book: "knowledge-book",
} as const;

const anchors = {
  question: [1315, 313], thought: [1215, 278], exclamation: [1310, 325],
  arrow: [1170, 444], book: [1150, 416], sparkles: [1124, 326],
  heart: [882, 653], confetti: [875, 470],
} as const;

export function Effects({effect, seconds, duration}: {effect: Effect; seconds: number; duration: number}) {
  const [x, y] = anchors[effect];
  const state = sampleAccessory({
    id: effect, kind: effect === "arrow" ? "sparkles" : effect,
    anchor: {space: "scene", position: {x, y}},
    at: .45, duration: duration - .75, enter: .42, exit: .38,
  }, seconds);
  if (!state) return null;
  const {progress, elapsed, opacity, scale, rise} = state;

  if (effect === "confetti") {
    return Array.from({length: 16}, (_, i) => {
      const p = confettiSample(i, progress, "cream");
      return <Img key={i} src={plate(p.plate)} style={{
        position: "absolute", left: x + p.x * 1.62, top: y + p.y * 1.5,
        width: p.width * 2.35, opacity: p.opacity,
        transform: `rotate(${p.angle}deg) scaleX(${p.flutter})`,
      }} />;
    });
  }
  const style = {
    position: "absolute", left: x, top: y + rise, opacity,
    transform: `scale(${scale})`, filter: "drop-shadow(0 5px 5px #47220855)",
  } as const;

  if (effect === "thought") {
    return <div style={style}>
      {([1, 2, 3] as const).map(i => <Img key={i} src={plate(`thought-sphere-${i}`)} style={{
        position: "absolute", left: (i - 2) * 72, top: 112 - i * 56,
        width: 22 + i * 17, opacity: smoothstep(.14 * i, .14 * i + .3, elapsed),
      }} />)}
    </div>;
  }
  if (effect === "arrow") {
    // Follow the line of the index finger toward the kitchen shelf.
    return <svg width={162} height={88} style={{...style, transformOrigin: "left center", top: y + rise - 44}}>
      <g transform="translate(0 58) rotate(-20)" fill="#fff2c8">
        <path d="M0 0 H122" stroke="#fff2c8" strokeWidth={9} strokeLinecap="round" />
        <path d="M148 0 L109 -21 L109 21Z" />
      </g>
    </svg>;
  }
  if (effect === "sparkles") {
    return <div style={style}>
      {[[0, 0, 60], [50, 43, 32], [-37, 51, 23]].map(([left, top, fontSize], i) =>
        <span key={i} style={{position: "absolute", left, top, fontSize, lineHeight: 1,
          color: "#fff1a8", textShadow: "0 1px 4px #844515",
          opacity: smoothstep(i * .15, i * .15 + .3, elapsed)}}>✦</span>)}
    </div>;
  }
  const size = effect === "book" ? 234 : effect === "heart" ? 134 : 156;
  return <Img src={plate(marks[effect])} style={{
    ...style, left: x - size / 2, top: y + rise - size / 2,
    width: size, height: size, objectFit: "contain",
  }} />;
}
