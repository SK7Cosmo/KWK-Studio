import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { secondsToFrames } from "../utils/video";
import { KWKCh001Mascot } from "./KWKCh001Mascot";
import { type MascotAccessory } from "./mascot-accessories";
import { sampleMascotActing, type MascotActing, type MascotFacePose } from "./mascot-acting";
import { smoothstep, type MascotGestureName } from "./mascot-animation";
import { type CinematicBackdrop } from "./mascot-cinematic";

const shots = [
  ["Relaxed baseline", 3.2],
  ["Vanakkam", 5.5],
  ["Curiosity", 4.1],
  ["Investigation · left hand", 4.8],
  ["Investigation · right hand, mirrored", 4.8],
  ["Thinking", 4.2],
  ["Discovery", 5.4],
  ["Surprise", 3.6],
  ["Celebration", 4],
  ["Affection", 4.1],
  ["Storytelling", 4.2],
  ["Relaxed recovery", 3.2],
] as const;
export const CINEMATIC_V1_SECONDS = shots.reduce((total, [, seconds]) => total + seconds, 0);

const palettes = {
  cream: { light: "#ffefd5", wall: "#d8b994", floor: "#927050", edge: "#b2916d", ink: "#493323" },
  coffee: { light: "#705042", wall: "#35221e", floor: "#251916", edge: "#56392b", ink: "#f3ddc0" },
  teal: { light: "#537c73", wall: "#254942", floor: "#172e2a", edge: "#436a60", ink: "#f4e8cf" },
  episode: { light: "#fff1d5", wall: "#b69068", floor: "#432a21", edge: "#6d4835", ink: "#452c20" },
};

function ReviewShot({ index, backdrop }: { index: number; backdrop: CinematicBackdrop | "varied" }) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const [title, length] = shots[index];
  const position = { x: .5, y: .83 };
  const sceneTarget = { x: .659, y: .41 };
  let acting: MascotActing = { emotion: "warm", onset: .65, hold: 1.35, release: .65, intensity: .48, audience: true };
  let actingAt = .2;
  let gesture: MascotGestureName = "none";
  let gestureAt = 0;
  let gestureDuration = 1.4;
  let gestureStrength = .6;
  let facePose: MascotFacePose | undefined;
  let gazeTarget: typeof sceneTarget | undefined;
  let accessory: MascotAccessory | undefined;
  const sceneAnchor = { space: "scene", position: sceneTarget } as const;
  const palette = backdrop !== "varied" ? backdrop : index === 6 ? "coffee" : index === 8 || index === 10 ? "teal" : "episode";
  const p = palettes[palette];
  switch (index) {
    case 1:
      acting = { emotion: "warm", onset: .43, hold: 3.65, release: .65, audience: true };
      actingAt = 0;
      gesture = "vanakkam";
      gestureAt = .36;
      gestureDuration = 4.65;
      gestureStrength = 1;
      break;
    case 2:
      acting = { emotion: "curious", onset: .62, hold: 1.85, release: .8, intensity: .83 };
      gesture = "lean-in";
      gestureAt = .55;
      gestureDuration = 2.9;
      gazeTarget = sceneTarget;
      accessory = { id: "question", kind: "question", at: .56, duration: 2.95, size: 157, anchor: sceneAnchor };
      break;
    case 3:
    case 4:
      acting = { emotion: "investigation", onset: .62, hold: 2.35, release: .69, intensity: .76, audience: true };
      accessory = { id: "glass", kind: "magnifier", inspect: true, at: .21, duration: 4.45,
        anchor: { space: "hand", side: index === 3 ? "L" : "R" }, enter: .37, exit: .36 };
      break;
    case 5:
      acting = { emotion: "thinking", onset: .67, hold: 1.75, release: .72, intensity: .85 };
      gesture = "lean-in";
      gestureAt = .4;
      gestureDuration = 2.9;
      gazeTarget = sceneTarget;
      accessory = { id: "spheres", kind: "thought", at: .46, duration: 3.06, size: 174, anchor: sceneAnchor };
      break;
    case 6:
      acting = { emotion: "curious", onset: .57, hold: 1, release: .4, intensity: .45 };
      actingAt = .22;
      if (time >= 1.72) {
        facePose = sampleMascotActing({ emotion: "discovery", onset: .52, hold: 1.08, release: 1.08, intensity: .85 },
          time - 1.72, Infinity, sampleMascotActing(acting, 1.72 - actingAt));
      }
      sceneTarget.x = .651;
      gazeTarget = sceneTarget;
      gesture = "lean-in";
      gestureAt = .65;
      gestureDuration = 3.6;
      accessory = { id: "filament", kind: "bulb", at: .52, duration: 4.21, size: 218, anchor: sceneAnchor };
      break;
    case 7:
      acting = { emotion: "surprised", onset: .22, hold: .58, release: 1.2, intensity: .73 };
      actingAt = .56;
      gesture = "recoil";
      gestureAt = .56;
      gestureDuration = 1.3;
      gestureStrength = .32;
      gazeTarget = sceneTarget;
      accessory = { id: "exclamation", kind: "exclamation", at: .61, duration: 1.85, size: 127, anchor: sceneAnchor };
      break;
    case 8:
      acting = { emotion: "happy", onset: .32, hold: 1.25, release: .92, intensity: .81, audience: true };
      gesture = "celebrate";
      gestureAt = .54;
      gestureDuration = 1.7;
      gestureStrength = .55;
      accessory = { id: "confetti", kind: "confetti", at: .64, duration: 2.67, size: 661, backdrop: palette,
        anchor: { space: "scene", position: { x: .5, y: .39 } } };
      break;
    case 9:
      acting = { emotion: "warm", onset: .61, hold: 1.62, release: .88, intensity: .83 };
      gazeTarget = sceneTarget;
      gesture = "nod";
      gestureAt = 1.43;
      gestureDuration = 1.36;
      accessory = { id: "enamel", kind: "heart", at: .61, duration: 2.97, size: 141, anchor: sceneAnchor };
      break;
    case 10:
      acting = { emotion: "satisfaction", onset: .58, hold: 1.78, release: .82, intensity: .83 };
      sceneTarget.x = .71;
      sceneTarget.y = .62;
      gazeTarget = sceneTarget;
      gesture = "nod";
      gestureAt = 1.25;
      gestureDuration = 1.8;
      accessory = { id: "open-book", kind: "book", at: .51, duration: 3.13, size: 270, anchor: sceneAnchor };
      break;
    case 11:
      gesture = "nod";
      gestureAt = .13;
      gestureDuration = 1.8;
      gestureStrength = .35;
      break;
  }
  return <AbsoluteFill style={{ background: p.wall }}>
    <AbsoluteFill style={{ bottom: "21%", background: `radial-gradient(ellipse at 54% 40%, ${p.light}, ${p.wall} 86%)` }} />
    <AbsoluteFill style={{ top: "79%", background: `linear-gradient(176deg, ${p.edge}, ${p.floor} 75%)` }} />
    <div style={{ position: "absolute", left: 116, top: 104, color: p.ink, font: "37px Georgia, serif" }}>{title}</div>
    <KWKCh001Mascot artworkPack="cinematic-v1" placement={{ position, scale: 1.48, orientation: index === 4 ? "mirrored" : "normal" }}
      expression="warm" intensity={.68} idleIntensity={.42} acting={acting} actingAt={actingAt} facePose={facePose}
      gazeTarget={gazeTarget && time < length - .57 ? gazeTarget : undefined}
      gesture={gesture} gestureTime={time - gestureAt} gestureDuration={gestureDuration}
      gestureStrength={gesture === "vanakkam" ? gestureStrength : gestureStrength * smoothstep(0, .24, time - gestureAt)
        * (1 - smoothstep(gestureDuration - .4, gestureDuration, time - gestureAt))}
      accessories={accessory ? [accessory] : []} />
  </AbsoluteFill>;
}

export function MascotCinematicV1Review({ backdrop = "varied" }: { backdrop?: CinematicBackdrop | "varied" }) {
  const { fps } = useVideoConfig();
  let from = 0;
  return <AbsoluteFill>
    {shots.map(([title, seconds], index) => {
      const start = secondsToFrames(from, fps);
      from += seconds;
      return <Sequence key={title} name={title} from={start} durationInFrames={secondsToFrames(from, fps) - start}>
        <ReviewShot index={index} backdrop={backdrop} />
      </Sequence>;
    })}
  </AbsoluteFill>;
}
