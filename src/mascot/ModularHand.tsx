import { Img, staticFile } from "remotion";
import { HAND_PLATE_RADIUS, handPlateAngle, type HandPlate } from "./mascot-hand-plates";
import type { Vec2 } from "./mascot-animation";

export function ModularHand({ plate, anchor, angle, opacity, onLoad }: {
  plate: HandPlate; anchor: Vec2; angle: number; opacity: number; onLoad: (image: HTMLImageElement) => void;
}) {
  const radius = HAND_PLATE_RADIUS;
  return (
    <div aria-hidden style={{
      position: "absolute", left: anchor.x - radius, top: anchor.y - radius,
      width: radius * 2, height: radius * 2, transform: `rotate(${angle}deg)`,
      opacity,
    }}>
      <Img key={plate.src} src={staticFile(plate.src)} onLoad={(event) => onLoad(event.currentTarget)} style={{
        position: "absolute", left: radius, top: radius, width: plate.width, height: plate.height,
        transformOrigin: "0 0", transform: `rotate(${-handPlateAngle(plate)}deg) scale(${plate.scale}) translate(${-plate.wrist.x}px, ${-plate.wrist.y}px)`,
      }} />
    </div>
  );
}
