import { Img, staticFile } from "remotion";
import { type ReactNode } from "react";
import { bulbEmission, cinematicPack, cinematicRoot, confettiSample, greetingHandAngle, greetingPalmTransfer, greetingSides,
  greetingWeights, greetingWrist, lensGeometry, xy, type CinematicPlate } from "./mascot-cinematic";
import { lerp, smoothstep, type Vec2 } from "./mascot-animation";
import { type MascotAccessory, type sampleAccessory } from "./mascot-accessories";

const url = (plate: string) => staticFile(`${cinematicRoot}/${plate}.png`);

function Plate({ plate, scale, pivot = cinematicPack.plates[plate].pivot, x = 0, y = 0, wristMask }: {
  plate: CinematicPlate; scale: number; pivot?: number[]; x?: number; y?: number; wristMask?: string;
}) {
  const [width, height] = cinematicPack.plates[plate].size;
  return <Img src={url(plate)} style={{ position: "absolute", width: width * scale, height: height * scale,
    left: x - pivot[0] * scale, top: y - pivot[1] * scale, maskImage: wristMask, maskComposite: "intersect" }} />;
}

function featherWrist([width, height]: number[], [x, y]: number[], [dx, dy]: number[], scale: number,
  start = -11, end = 5) {
  const length = Math.abs(dx) * width + Math.abs(dy) * height;
  const position = dx * (x - (dx > 0 ? 0 : width)) + dy * (y - height);
  const offset = (pixels: number) => 100 * (position + pixels / scale) / length;
  const degrees = 90 + Math.atan2(dy, dx) * 180 / Math.PI;
  return `linear-gradient(${degrees}deg, transparent ${offset(start)}%, #000 ${offset(end)}%)`;
}

export function CinematicGreeting({ close, wrists, polish = false }: {
  close: number; wrists: Record<"L" | "R", Vec2>; polish?: boolean;
}) {
  const { scale, translate } = cinematicPack.vanakkam.contactPlaneToBody;
  const contact = cinematicPack.plates["vanakkam-contact"];
  const weights = greetingWeights(close, polish);
  return <div aria-hidden style={{ position: "absolute", inset: 0, opacity: polish ? 1 : weights.hands, zIndex: 81 }}>
    {weights.hands > 0 && weights.contact < 1 && greetingSides.map((side) => {
      const asset = cinematicPack.vanakkam.sides[side];
      const wrist = greetingWrist(side, close, wrists[side], polish);
      const plate = asset.approachPlate as CinematicPlate;
      const { size } = cinematicPack.plates[plate];
      const { pivot, inwardAxis } = asset.approachWrist;
      const handScale = polish ? scale * lerp(.64, 1, smoothstep(.18, .94, weights.hands)) : scale;
      const masks = [featherWrist(size, pivot, inwardAxis, handScale)];
      if (polish && weights.hands < 1) {
        const { axis, cut, feather } = greetingPalmTransfer(side, weights.hands);
        masks.push(featherWrist(size, pivot, [axis.x, axis.y], handScale, cut - feather, cut + feather));
      }
      return <div key={side} style={{ position: "absolute", left: wrist.x, top: wrist.y,
        transform: `rotate(${greetingHandAngle(side, close, polish)}deg)` }}>
        <Plate plate={plate} scale={handScale} pivot={pivot} wristMask={masks.join(", ")} />
      </div>;
    })}
    {weights.contact > 0 && <div style={{ opacity: weights.contact, position: "absolute", inset: 0 }}>
      <Plate plate="vanakkam-contact" pivot={[0, 0]} scale={scale}
        wristMask={greetingSides.map((side) => {
          const wrist = cinematicPack.vanakkam.sides[side].contactWrist;
          return featherWrist(contact.size, wrist.pivot, wrist.inwardAxis, scale);
        }).join(", ")}
        x={translate[0] + contact.cropInSource[0] * scale} y={translate[1] + contact.cropInSource[1] * scale} />
    </div>}
  </div>;
}

export function CinematicMagnifier({ grip, angle, size, opacity, optics }: {
  grip: Vec2; angle: number; size: number; opacity: number; optics?: ReactNode;
}) {
  const lens = cinematicPack.magnifier;
  const [width, height] = cinematicPack.plates["magnifier-frame"].size;
  const scale = size / height;
  const { center } = lensGeometry(grip, angle, scale);
  const [gx, gy] = lens.grip.map((v) => v * scale);
  return <div aria-hidden style={{ position: "absolute", left: grip.x, top: grip.y, opacity,
    transform: `rotate(${angle}deg)`, width: 0, height: 0 }}>
    <div style={{ position: "absolute", left: -gx, top: -gy, width: width * scale, height: size,
      maskImage: `url("${url(lens.apertureMask)}")`, maskMode: "luminance", maskSize: "100% 100%" }}>
      {optics && <div style={{ position: "absolute", left: gx, top: gy, width: 1024, height: 1024,
        transformOrigin: "0 0", transform: `rotate(${-angle}deg) translate(${-grip.x}px, ${-grip.y}px)` }}>
        <div style={{ position: "absolute", inset: 0, transform: "scale(1.24)",
          transformOrigin: `${center.x}px ${center.y}px` }}>{optics}</div>
      </div>}
      <div style={{ position: "absolute", inset: 0,
        background: "linear-gradient(141deg, #effcff48, #b4d0cf07 42%, #dcf8ff12 67%, #91bcb347)" }} />
    </div>
    <Plate plate="magnifier-frame" scale={scale} pivot={lens.grip} />
    <svg width={width * scale} height={size} viewBox={`0 0 ${width} ${height}`}
      style={{ position: "absolute", left: -gx, top: -gy }}>
      <path d="M83 180 Q99 113 157 91" fill="none" stroke="#f3ffff" strokeWidth="8" strokeLinecap="round" opacity=".48" />
      <path d="M243 330 Q283 318 310 284" fill="none" stroke="#e7f8f4" strokeWidth="5" strokeLinecap="round" opacity=".36" />
    </svg>
  </div>;
}

const floatPlates = {
  question: "curiosity-question-mark", exclamation: "surprise-exclamation-mark",
  heart: "affection-heart", book: "knowledge-book",
} as const;

export function CinematicFloatingArt({ accessory, state, size, polish = false }: {
  accessory: MascotAccessory; state: NonNullable<ReturnType<typeof sampleAccessory>>; size: number; polish?: boolean;
}) {
  const { progress, elapsed } = state;
  const kind = accessory.kind;
  if (kind === "bulb") {
    const emission = bulbEmission(elapsed, polish);
    const { filamentCenter } = cinematicPack.bulb;
    const pivot = cinematicPack.plates["bulb-glass"].pivot;
    const scale = size / cinematicPack.plates["bulb-glass"].size[1];
    const glow = (diameter: number, color: string) => <div style={{ position: "absolute",
      left: (filamentCenter[0] - pivot[0]) * scale - diameter / 2,
      top: (filamentCenter[1] - pivot[1]) * scale - diameter / 2,
      width: diameter, height: diameter, opacity: emission,
      background: `radial-gradient(circle, ${color}, transparent 69%)` }} />;
    return <>
      {polish ? glow(size * 1.56, "#ffd08770 0%, #ffac4240 24%, #ec923018 45%") : glow(size * 1.22, "#ffc17046")}
      <div style={{ position: "absolute", filter: "drop-shadow(0 0 1.6px #ffe9c86b)" }}>
        <Plate plate="bulb-glass" scale={scale} pivot={pivot} />
      </div>
      <svg width={446 * scale} height={774 * scale} viewBox="0 0 446 774"
        style={{ position: "absolute", left: -pivot[0] * scale, top: -pivot[1] * scale }}>
        <path d="M77 369 C46 325 23 281 20 229 C12 114 95 28 202 17
          C309 5 396 60 415 157 C435 252 391 325 348 385
          C330 415 326 477 318 525 Q309 555 274 559 H171 Q135 555 127 527"
          fill="none" stroke="#2d231a" strokeWidth="6" strokeOpacity=".27" />
        <path d="M402 121 C436 220 403 303 348 385 C330 415 326 477 318 525
          Q309 555 274 559 M127 527 C115 477 124 431 77 369"
          fill="none" stroke="#ffe9ca" strokeWidth="4.5" strokeOpacity=".38" />
      </svg>
      <Plate plate="bulb-base" scale={scale} pivot={pivot} />
      {polish ? glow(size * .49, "#ffe8aeb0 0%, #ffbc5552 24%") : glow(size * .47, "#ffad4380")}
      <div style={{ position: "absolute", opacity: emission, filter: polish
        ? "drop-shadow(0 0 2px #fff1b0) drop-shadow(0 0 5px #ffad36)" : "drop-shadow(0 0 4px #ff9b37)" }}>
        <div style={{ position: "absolute", left: -pivot[0] * scale, top: -pivot[1] * scale,
          width: cinematicPack.plates["bulb-filament-mask"].size[0] * scale, height: size,
          background: polish ? "#ffffe8" : "#fff4c3", maskImage: `url("${url(cinematicPack.bulb.emissionMask)}")`,
          maskMode: "luminance", maskSize: "100% 100%" }} />
      </div>
    </>;
  }
  if (kind === "thought") return ([1, 2, 3] as const).map((index) => {
    const plate = `thought-sphere-${index}` as const;
    return <div key={plate} style={{ position: "absolute", left: size * (index - 2) * .35,
      top: size * (.25 - index * .16) + 4 * Math.sin(elapsed * 3 - index),
      opacity: smoothstep(index * .16, index * .16 + .28, elapsed) }}>
      <Plate plate={plate} scale={cinematicPack.plates[plate].displayScaleFor100PxDiameter * size * (.1 + index * .06) / 100} />
    </div>;
  });
  if (kind === "confetti") return Array.from({ length: 16 }, (_, index) => {
    const p = confettiSample(index, progress, accessory.backdrop ?? "episode");
    const unit = size / 400;
    return <div key={index} style={{ position: "absolute", left: p.x * unit, top: p.y * unit,
      opacity: p.opacity, transform: `rotate(${p.angle}deg) scaleX(${p.flutter})` }}>
      <Plate plate={p.plate} scale={p.width * unit / cinematicPack.plates[p.plate].size[0]} />
    </div>;
  });
  if (kind === "heart" || kind === "book" || kind === "question" || kind === "exclamation") {
    const plate = floatPlates[kind];
    const width = Math.max(...cinematicPack.plates[plate].size);
    return <div style={{ position: "absolute", top: kind === "book" ? 0 : Math.sin(elapsed * 2.8) * 5,
      transform: kind === "heart" ? `scale(${1 + .045 * Math.sin(elapsed * 4)})` : undefined }}>
      <Plate plate={plate} scale={size / width} />
    </div>;
  }
  return null;
}
