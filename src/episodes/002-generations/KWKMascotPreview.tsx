import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { easings } from "../../utils/timing";

const WIDTH = 1920;
const HEIGHT = 1080;
const GROUND = 820;
const SCALE = 0.8;

// Limb size boosts — V3 limbs (arms, legs, glove) are lower-resolution than the
// bodies, so they are upscaled substantially while the body/davara keep SCALE.
const ARM_BOOST = 2.3;
const GLOVE_BOOST = 2.2;
const LEG_BOOST = 1.55;

const ASSETS = {
  davaraBack: "shared/mascot/v3/davara.png",
  davaraFront: "shared/mascot/v3/davara-front.png",
  tumbler: "shared/mascot/v3/tumbler.png",
  armLeft: "shared/mascot/v3/arm-left.png",
  armRight: "shared/mascot/v3/arm-right.png",
  glove: "shared/mascot/v3/glove-wave.png",
  legLeft: "shared/mascot/v3/leg-left.png",
  legRight: "shared/mascot/v3/leg-right.png",
} as const;

const DAVARA_W = 784 * SCALE;
const DAVARA_H = 475 * SCALE;
const DAVARA_TOP = GROUND - DAVARA_H;
const DAVARA_LEFT = 1100 - DAVARA_W / 2;

const CUP_W = 547 * SCALE;
const CUP_H = 636 * SCALE;

// Local (tumbler-sprite pixel) attachment anchors. Resizing the limb sprites is
// anchored at these pivots, so the shoulder/hip attachment stays in place.
const SHOULDER_LEFT = { x: 0.24 * 547, y: 0.5 * 636 };
const SHOULDER_RIGHT = { x: 0.76 * 547, y: 0.5 * 636 };
const HIP_LEFT = { x: 0.36 * 547, y: 0.95 * 636 };
const HIP_RIGHT = { x: 0.64 * 547, y: 0.95 * 636 };

const [armLW, armLH] = [49 * SCALE * ARM_BOOST, 92 * SCALE * ARM_BOOST];
const [armRW, armRH] = [51 * SCALE * ARM_BOOST, 92 * SCALE * ARM_BOOST];
const [gloveW, gloveH] = [68 * SCALE * GLOVE_BOOST, 60 * SCALE * GLOVE_BOOST];
const [legLW, legLH] = [59 * SCALE * LEG_BOOST, 114 * SCALE * LEG_BOOST];
const [legRW, legRH] = [69 * SCALE * LEG_BOOST, 111 * SCALE * LEG_BOOST];

// Standing height so the footwear rests on the ground line.
const HIP_Y = HIP_LEFT.y * SCALE;
const STAND_TOP = GROUND - HIP_Y - legLH;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function progress(frame: number, delay: number, duration: number, easing: keyof typeof easings = "linear") {
  if (frame < delay) return 0;
  if (frame >= delay + duration) return 1;
  return easings[easing]((frame - delay) / duration);
}

// Piecewise-sampled keyframe track with smoothstep interpolation.
type Track = ReadonlyArray<readonly [frame: number, value: number]>;
function kf(frame: number, track: Track): number {
  const first = track[0];
  const last = track[track.length - 1];
  if (frame <= first[0]) return first[1];
  if (frame >= last[0]) return last[1];
  for (let i = 0; i < track.length - 1; i++) {
    const [f0, v0] = track[i];
    const [f1, v1] = track[i + 1];
    if (frame <= f1) {
      const t = clamp01((frame - f0) / (f1 - f0));
      const s = t * t * (3 - 2 * t);
      return v0 + (v1 - v0) * s;
    }
  }
  return last[1];
}

function Steam({ cx, cupTop, frame, env }: { cx: number; cupTop: number; frame: number; env: number }) {
  const puffs = [];
  for (let i = 0; i < 5; i++) {
    const p = (frame * 0.016 + i * 0.27) % 1;
    const x = cx + Math.sin(p * Math.PI * 6.28 + i * 2.1) * 16;
    const y = cupTop - 18 - p * 240 - Math.sin(p * Math.PI * 2 + i) * 8;
    const r = (11 + (1 - p) * 8) * 0.6;
    const o = (1 - p) * 0.5 * env * 0.65;
    if (o <= 0) continue;
    puffs.push(
      <ellipse key={i} cx={x} cy={y} rx={r * 1.6} ry={r} fill="#ffffff" opacity={o} filter="blur(0.5px)" />,
    );
  }
  return (
    <svg style={{ position: "absolute", left: 0, top: 0, width: WIDTH, height: HEIGHT, pointerEvents: "none" }}>
      {puffs}
    </svg>
  );
}

function LimbGroup({
  x,
  y,
  width,
  height,
  rotation,
  rotateX,
  rotateY,
  shot,
  glove,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  rotateX: number;
  rotateY: number;
  shot: string;
  glove?: { url: string; w: number; h: number };
}) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width, height, transformOrigin: `${rotateX}px ${rotateY}px`, transform: `rotate(${rotation}deg)` }}>
      <Img src={staticFile(shot)} style={{ width, height }} />
      {glove ? (
        <Img
          src={staticFile(glove.url)}
          style={{ position: "absolute", left: (width - glove.w) / 2, top: height - glove.h, width: glove.w, height: glove.h }}
        />
      ) : null}
    </div>
  );
}

export function KWKMascotPreview() {
  const frame = useCurrentFrame();

  // --- Tracked motion (all in canvas top-down coordinates) ---
  const nestX = 1100;
  const standX = 560;

  const cx = kf(frame, [
    [0, nestX],
    [45, nestX],
    [90, standX],
    [165, standX],
    [210, nestX],
    [240, nestX],
  ]);

  const baseTop = kf(frame, [
    [0, 250],
    [45, 254],
    [90, STAND_TOP],
    [165, STAND_TOP],
    [210, 250],
    [240, 250],
  ]);

  const arcOut = 120 * Math.sin(Math.PI * progress(frame, 45, 45, "linear"));
  const arcIn = 110 * Math.sin(Math.PI * progress(frame, 165, 45, "linear"));

  const restBob = frame < 30
    ? Math.sin((frame / 30) * Math.PI * 4) * 1.5
    : frame >= 120 && frame < 165
      ? Math.sin((frame - 120) * 0.25) * 1.5
      : frame >= 214 && frame < 230
        ? Math.sin((frame - 214) * 0.5) * 1.4
        : 0;

  const cupTop = baseTop - arcOut - arcIn + restBob;
  const cupLeft = cx - CUP_W / 2;
  const lift = arcOut + arcIn;

  // --- Squash & stretch / lean ---
  const scaleX = kf(frame, [
    [0, 1],
    [30, 1],
    [45, 1.14],
    [58, 0.9],
    [88, 1.0],
    [92, 1.22],
    [108, 0.99],
    [118, 1],
    [160, 1],
    [165, 0.99],
    [178, 0.9],
    [208, 1.0],
    [212, 1.2],
    [224, 1],
    [240, 1],
  ]);
  const scaleY = kf(frame, [
    [0, 1],
    [30, 1],
    [45, 0.85],
    [58, 1.18],
    [88, 1.0],
    [92, 0.78],
    [108, 1.02],
    [118, 1],
    [160, 1],
    [165, 1.02],
    [178, 1.18],
    [208, 1.0],
    [212, 0.8],
    [224, 1],
    [240, 1],
  ]);
  const rotation = kf(frame, [
    [0, 0],
    [45, -9],
    [62, -5],
    [92, 7],
    [112, 2],
    [120, 0],
    [160, 0],
    [178, -9],
    [208, -3],
    [226, 0],
    [240, 0],
  ]);

  // --- Independent limb angles (degrees) ---
  const armLeft = kf(frame, [
    [0, 8],
    [45, -45],
    [60, -170],
    [92, 18],
    [165, 12],
    [185, -170],
    [210, 12],
    [240, 10],
  ]);
  let armRight = kf(frame, [
    [0, -6],
    [45, -45],
    [60, -180],
    [92, -55],
    [165, -32],
    [185, -180],
    [210, -10],
    [240, -8],
  ]);
  if (frame >= 120 && frame < 165) {
    armRight = -150 + 38 * Math.sin((frame - 120) * 0.22);
  }

  const legLeft = kf(frame, [
    [0, 146],
    [45, 146],
    [60, 6],
    [90, 4],
    [165, 4],
    [185, 52],
    [210, 146],
    [240, 146],
  ]);
  const legRight = kf(frame, [
    [0, 150],
    [45, 150],
    [60, -8],
    [90, -2],
    [165, -2],
    [185, 48],
    [210, 150],
    [240, 150],
  ]);

  // Davara subtle independent wobble — visible pulses during launch and return.
  const wobP = progress(frame, 45, 45, "linear");
  const wobQ = progress(frame, 165, 45, "linear");
  const dawWob = Math.sin(2 * Math.PI * wobP) * Math.sin(Math.PI * wobP) * 5.5 +
    Math.sin(2 * Math.PI * wobQ) * Math.sin(Math.PI * wobQ) * 5.5;

  // Steam envelope: rest, wave and settle.
  const steamEnv = clamp01(
    progress(frame, 0, 30) - progress(frame, 40, 10) + progress(frame, 120, 20) - progress(frame, 200, 25),
  );

  const shadowOpacity = 0.34 - clamp01(lift / 120) * 0.2;
  const shadowW = CUP_W * scaleX * (1 - clamp01(lift / 120) * 0.22);

  // Canvas-relative attachment pivots inside the tumbler group.
  const shoulderL = [SHOULDER_LEFT.x * SCALE, SHOULDER_LEFT.y * SCALE] as const;
  const shoulderR = [SHOULDER_RIGHT.x * SCALE, SHOULDER_RIGHT.y * SCALE] as const;
  const hipL = [HIP_LEFT.x * SCALE, HIP_LEFT.y * SCALE] as const;
  const hipR = [HIP_RIGHT.x * SCALE, HIP_RIGHT.y * SCALE] as const;

  return (
    <AbsoluteFill style={{ background: "linear-gradient(#F7EEDB 0%, #EFDFC2 66%, #E4CCA0 70%, #D8BD88 100%)" }}>
      {/* DAVARA BASE */}
      <div style={{ position: "absolute", left: DAVARA_LEFT, top: DAVARA_TOP, width: DAVARA_W, height: DAVARA_H,
        transform: `rotate(${dawWob}deg)`, transformOrigin: "50% 100%" }}>
        <Img src={staticFile(ASSETS.davaraBack)} style={{ width: "100%", height: "100%" }} />
      </div>

      {/* MASCOT: tumbler + attached limbs, animated as a unit */}
      <div style={{ position: "absolute", left: cupLeft, top: cupTop, width: CUP_W, height: CUP_H,
        transform: `rotate(${rotation}deg) scale(${scaleX}, ${scaleY})`, transformOrigin: "50% 100%" }}>
        {/* Legs attach at the hip, hidden behind the davara front when nested */}
        <LimbGroup x={hipL[0] - legLW / 2} y={hipL[1]} width={legLW} height={legLH}
          rotation={legLeft} rotateX={legLW / 2} rotateY={0} shot={ASSETS.legLeft} />
        <LimbGroup x={hipR[0] - legRW / 2} y={hipR[1]} width={legRW} height={legRH}
          rotation={legRight} rotateX={legRW / 2} rotateY={0} shot={ASSETS.legRight} />

        {/* Tumbler body */}
        <Img src={staticFile(ASSETS.tumbler)} style={{ width: CUP_W, height: CUP_H, position: "absolute", left: 0, top: 0 }} />

        {/* Arms attach at the shoulders */}
        <LimbGroup x={shoulderL[0] - armLW / 2} y={shoulderL[1]} width={armLW} height={armLH}
          rotation={armLeft} rotateX={armLW / 2} rotateY={0} shot={ASSETS.armLeft} />
        <LimbGroup x={shoulderR[0] - armRW / 2} y={shoulderR[1]} width={armRW} height={armRH}
          rotation={armRight} rotateX={armRW / 2} rotateY={0} shot={ASSETS.armRight}
          glove={{ url: ASSETS.glove, w: gloveW, h: gloveH }} />
      </div>

      {/* DAVARA FOREGROUND LAYER — hides the tumbler's lower body / legs when nested */}
      <div style={{ position: "absolute", left: DAVARA_LEFT, top: DAVARA_TOP, width: DAVARA_W, height: DAVARA_H,
        transform: `rotate(${dawWob}deg)`, transformOrigin: "50% 100%" }}>
        <Img src={staticFile(ASSETS.davaraFront)} style={{ width: "100%", height: "100%" }} />
      </div>

      {/* GROUND SHADOWS (stay on the ground plane) */}
      <div style={{ position: "absolute", left: 1100 - 320, top: GROUND - 14, width: 640, height: 34,
        borderRadius: "50%", background: "rgba(96,60,26,0.20)", filter: "blur(10px)" }} />
      <div style={{ position: "absolute", left: cx - shadowW / 2, top: GROUND - 12, width: shadowW, height: 40,
        borderRadius: "50%", background: "rgba(96,60,26,0.30)", filter: "blur(9px)", opacity: shadowOpacity }} />

      {/* STEAM anchored to the tumbler rim */}
      <Steam cx={cx} cupTop={cupTop} frame={frame} env={steamEnv} />
    </AbsoluteFill>
  );
}
