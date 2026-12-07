import { AbsoluteFill, Img, staticFile } from "remotion";

const WIDTH = 1920;
const HEIGHT = 1080;
const GROUND = 820;
const SCALE = 0.8;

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

const SHOULDER_LEFT = { x: 0.24 * 547, y: 0.5 * 636 };
const SHOULDER_RIGHT = { x: 0.76 * 547, y: 0.5 * 636 };
const HIP_LEFT = { x: 0.36 * 547, y: 0.95 * 636 };
const HIP_RIGHT = { x: 0.64 * 547, y: 0.95 * 636 };

const [armLW, armLH] = [49 * SCALE * ARM_BOOST, 92 * SCALE * ARM_BOOST];
const [armRW, armRH] = [51 * SCALE * ARM_BOOST, 92 * SCALE * ARM_BOOST];
const [gloveW, gloveH] = [68 * SCALE * GLOVE_BOOST, 60 * SCALE * GLOVE_BOOST];
const [legLW, legLH] = [59 * SCALE * LEG_BOOST, 114 * SCALE * LEG_BOOST];
const [legRW, legRH] = [69 * SCALE * LEG_BOOST, 111 * SCALE * LEG_BOOST];

const HIP_Y = HIP_LEFT.y * SCALE;
const STAND_TOP = GROUND - HIP_Y - legLH;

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

export function MascotPose({ pose }: { pose: "standing" | "nested" }) {
  const isStanding = pose === "standing";

  const cx = isStanding ? 600 : 1100;
  const cupTop = isStanding ? STAND_TOP : 250;
  const cupLeft = cx - CUP_W / 2;

  const armLeftRot = isStanding ? 12 : 18;
  const armRightRot = isStanding ? -12 : -18;
  const legLeftRot = isStanding ? 5 : 146;
  const legRightRot = isStanding ? -5 : 150;

  const shoulderL = [SHOULDER_LEFT.x * SCALE, SHOULDER_LEFT.y * SCALE] as const;
  const shoulderR = [SHOULDER_RIGHT.x * SCALE, SHOULDER_RIGHT.y * SCALE] as const;
  const hipL = [HIP_LEFT.x * SCALE, HIP_LEFT.y * SCALE] as const;
  const hipR = [HIP_RIGHT.x * SCALE, HIP_RIGHT.y * SCALE] as const;

  return (
    <AbsoluteFill style={{ background: "linear-gradient(#F7EEDB 0%, #EFDFC2 66%, #E4CCA0 70%, #D8BD88 100%)" }}>
      {/* DAVARA BASE */}
      <div style={{ position: "absolute", left: DAVARA_LEFT, top: DAVARA_TOP, width: DAVARA_W, height: DAVARA_H }}>
        <Img src={staticFile(ASSETS.davaraBack)} style={{ width: "100%", height: "100%" }} />
      </div>

      {/* MASCOT */}
      <div style={{ position: "absolute", left: cupLeft, top: cupTop, width: CUP_W, height: CUP_H }}>
        <LimbGroup x={hipL[0] - legLW / 2} y={hipL[1]} width={legLW} height={legLH}
          rotation={legLeftRot} rotateX={legLW / 2} rotateY={0} shot={ASSETS.legLeft} />
        <LimbGroup x={hipR[0] - legRW / 2} y={hipR[1]} width={legRW} height={legRH}
          rotation={legRightRot} rotateX={legRW / 2} rotateY={0} shot={ASSETS.legRight} />
        <Img src={staticFile(ASSETS.tumbler)} style={{ width: CUP_W, height: CUP_H, position: "absolute", left: 0, top: 0 }} />
        <LimbGroup x={shoulderL[0] - armLW / 2} y={shoulderL[1]} width={armLW} height={armLH}
          rotation={armLeftRot} rotateX={armLW / 2} rotateY={0} shot={ASSETS.armLeft} />
        <LimbGroup x={shoulderR[0] - armRW / 2} y={shoulderR[1]} width={armRW} height={armRH}
          rotation={armRightRot} rotateX={armRW / 2} rotateY={0} shot={ASSETS.armRight}
          glove={{ url: ASSETS.glove, w: gloveW, h: gloveH }} />
      </div>

      {/* DAVARA FRONT */}
      <div style={{ position: "absolute", left: DAVARA_LEFT, top: DAVARA_TOP, width: DAVARA_W, height: DAVARA_H }}>
        <Img src={staticFile(ASSETS.davaraFront)} style={{ width: "100%", height: "100%" }} />
      </div>
    </AbsoluteFill>
  );
}
