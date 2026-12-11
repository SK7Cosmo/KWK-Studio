import { Img, staticFile } from "remotion";
import { smoothstep } from "../../mascot/mascot-animation";

const pack = "shared/mascot/characters/KWK-CH-001/v02/cinematic-v1";

export function BrassSprite({ name, x, y, width, height = width, opacity = 1, rotation = 0 }: {
  name: string; x: number; y: number; width: number; height?: number; opacity?: number; rotation?: number;
}) {
  return <Img src={staticFile(`${pack}/${name}.png`)} alt="" style={{ position: "absolute", left: x, top: y,
    width, height, opacity, objectFit: "contain", transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
    filter: "drop-shadow(0 5px 8px #291c1f64)" }} />;
}

export function ThoughtTrail({ points, progress }: {
  points: readonly (readonly [number, number, number])[]; progress: number;
}) {
  return points.map(([x, y, size], i) => {
    const phase = smoothstep(i * .19, i * .19 + .32, progress);
    return phase > 0 && <BrassSprite key={i} name={`thought-sphere-${i % 3 + 1}`}
      x={x} y={y + 19 * (1 - phase)} width={size * (.65 + .35 * phase)} opacity={phase} />;
  });
}

const confettiPieces = [
  [-112, -112, -43], [78, -174, 59], [158, -83, 43], [-168, -55, -67],
  [-45, -184, 60], [113, -130, -50], [46, -96, -55], [-91, -155, 68],
  [151, -125, 66], [-142, -133, -53], [23, -181, 55], [98, -54, -49],
];

export function InvitationConfetti({ elapsed, x, y }: { elapsed: number; x: number; y: number }) {
  if (elapsed <= 0 || elapsed >= 1.6) return null;
  const colors = ["gold", "teal", "cream"];
  const travel = smoothstep(0, 1.25, elapsed);
  const opacity = smoothstep(0, .16, elapsed) * (1 - smoothstep(.84, 1.6, elapsed));
  return confettiPieces.map(([dx, dy, angle], i) => <BrassSprite key={i}
    name={`confetti-${colors[i % 3]}-${Math.floor(i / 3) + 1}`}
    x={x + dx * travel} y={y + dy * travel + 57 * elapsed ** 2}
    width={19 + i % 4 * 4} rotation={angle * elapsed} opacity={opacity} />);
}
