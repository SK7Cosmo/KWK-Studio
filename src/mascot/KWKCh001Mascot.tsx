import { useId, type CSSProperties, type ReactNode } from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import registry from "./mascot-registry.json";
import {
  clamp,
  resolvePerformance,
  steamRibbons,
  type MascotExpressionParams,
  type MascotFrameState,
  type MascotPerformanceApi,
  type MascotRig,
} from "./mascot-animation";

const CANVAS = registry.canvas.width;
const ANCHORS = registry.anchors;
const RIG_REGISTRY = registry.rig as unknown as {
  arms: Record<"L" | "R", MascotRig["armL"] & {
    bend: 1 | -1;
    upperHalfWidth: number;
    lowerHalfWidth: number;
    jointRadius: number;
    shoulderCapRadius: number;
    shoulderCapShare: number;
  }>;
};
const RIG: MascotRig = { armL: RIG_REGISTRY.arms.L, armR: RIG_REGISTRY.arms.R };

type FaceEye = (typeof registry.face)["eyeL"];

const layerById = new Map(registry.layers.map((layer) => [layer.assetId, layer]));

export type MascotFocus = { x: number; y: number };

export type KWKCh001MascotProps = MascotPerformanceApi & {
  /** Display scale of the 1024 reference-space stage. */
  scale?: number;
  /** Normalized point of the design space kept at the centre of the frame. */
  focus?: MascotFocus;
  /** Legacy idle intensity (maps to intensity). */
  idle?: number;
  /** Legacy wave envelope (maps to the wave gesture). */
  wave?: number;
  /** Contact shadow switch. */
  showShadow?: boolean;
};

const stageStyle: CSSProperties = {
  position: "absolute",
  width: CANVAS,
  height: CANVAS,
  left: 0,
  top: 0,
  transformOrigin: "0 0",
};

function layerStyle(assetId: string): CSSProperties {
  const layer = layerById.get(assetId);
  if (!layer) throw new Error(`mascot layer ${assetId} is not registered`);
  return { position: "absolute", inset: 0, width: CANVAS, height: CANVAS, zIndex: layer.zOrder };
}

function LayerImage({ assetId, style }: { assetId: string; style?: CSSProperties }) {
  const layer = layerById.get(assetId);
  if (!layer) throw new Error(`mascot layer ${assetId} is not registered`);
  return <Img src={staticFile(layer.file.path.replace(/^public\//, ""))} style={{ ...layerStyle(assetId), ...style }} />;
}

function Pivot({
  x, y, rotate = 0, translateX = 0, translateY = 0, scaleX = 1, scaleY = 1, children,
}: {
  x: number; y: number; rotate?: number; translateX?: number; translateY?: number;
  scaleX?: number; scaleY?: number; children: ReactNode;
}) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transformOrigin: `${x}px ${y}px`,
        transform: `translate(${translateX}px, ${translateY}px) rotate(${rotate}deg) scale(${scaleX}, ${scaleY})`,
      }}
    >
      {children}
    </div>
  );
}

function rgb(tone: number[]): string {
  return `rgb(${tone[0]} ${tone[1]} ${tone[2]})`;
}

function shade(tone: number[], factor: number): string {
  return rgb(tone.map((value) => Math.round(value * factor)));
}

/* -------------------------------------------------------------------------- */
/* Arms                                                                       */
/* -------------------------------------------------------------------------- */

function bandPoints(from: { x: number; y: number }, to: { x: number; y: number }, halfWidth: number): string {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * halfWidth;
  const ny = (dx / len) * halfWidth;
  return [
    `${from.x + nx},${from.y + ny}`,
    `${to.x + nx},${to.y + ny}`,
    `${to.x - nx},${to.y - ny}`,
    `${from.x - nx},${from.y - ny}`,
  ].join(" ");
}

function ArmRig({
  side, uid, state,
}: {
  side: "L" | "R";
  uid: string;
  state: MascotFrameState;
}) {
  const rig = RIG_REGISTRY.arms[side];
  const armAsset = side === "L" ? "CC01-RECON-ARM-L-01" : "CC01-RECON-ARM-R-01";
  const handAsset = side === "L" ? "CC01-RECON-HAND-L-01" : "CC01-RECON-HAND-R-01";
  const shoulderAngle = side === "L" ? state.shoulderL : state.shoulderR;
  const elbowAngle = side === "L" ? state.elbowL : state.elbowR;
  const wristAngle = side === "L" ? state.wristL : state.wristR;
  const upperId = `mascot-${uid}-arm-${side}-upper`;
  const lowerId = `mascot-${uid}-arm-${side}-lower`;
  const capId = `mascot-${uid}-arm-${side}-cap`;
  const capEnd = {
    x: rig.shoulder.x + (rig.elbow.x - rig.shoulder.x) * 0.45,
    y: rig.shoulder.y + (rig.elbow.y - rig.shoulder.y) * 0.45,
  };

  return (
    <>
      <svg
        viewBox={`0 0 ${CANVAS} ${CANVAS}`}
        width={CANVAS}
        height={CANVAS}
        style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" }}
        aria-hidden
      >
        <defs>
          <clipPath id={upperId} clipPathUnits="userSpaceOnUse">
            <polygon points={bandPoints(rig.shoulder, rig.elbow, rig.upperHalfWidth)} />
            <circle cx={rig.shoulder.x} cy={rig.shoulder.y} r={rig.shoulderCapRadius} />
            <circle cx={rig.elbow.x} cy={rig.elbow.y} r={rig.jointRadius} />
          </clipPath>
          <clipPath id={lowerId} clipPathUnits="userSpaceOnUse">
            <polygon points={bandPoints(rig.elbow, rig.wrist, rig.lowerHalfWidth)} />
            <circle cx={rig.elbow.x} cy={rig.elbow.y} r={rig.jointRadius} />
            <circle cx={rig.wrist.x} cy={rig.wrist.y} r={rig.jointRadius * 0.8} />
          </clipPath>
          <clipPath id={capId} clipPathUnits="userSpaceOnUse">
            <polygon points={bandPoints(rig.shoulder, capEnd, rig.upperHalfWidth * 0.9)} />
            <circle cx={rig.shoulder.x} cy={rig.shoulder.y} r={rig.shoulderCapRadius} />
          </clipPath>
        </defs>
      </svg>
      {/* Shoulder cap keeps the joint sealed when the arm lifts. */}
      <Pivot x={rig.shoulder.x} y={rig.shoulder.y} rotate={shoulderAngle * rig.shoulderCapShare}>
        <LayerImage assetId={armAsset} style={{ clipPath: `url(#${capId})` }} />
      </Pivot>
      <Pivot x={rig.shoulder.x} y={rig.shoulder.y} rotate={shoulderAngle}>
        <LayerImage assetId={armAsset} style={{ clipPath: `url(#${upperId})` }} />
        <Pivot x={rig.elbow.x} y={rig.elbow.y} rotate={elbowAngle}>
          <LayerImage assetId={armAsset} style={{ clipPath: `url(#${lowerId})` }} />
          <Pivot x={rig.hand.x} y={rig.hand.y} rotate={wristAngle}>
            <LayerImage assetId={handAsset} />
          </Pivot>
        </Pivot>
      </Pivot>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Face                                                                       */
/* -------------------------------------------------------------------------- */

function eyeAlmond(eye: FaceEye): { x: number; y: number; rx: number; ry: number; tilt: number } {
  return { x: eye.center.x, y: eye.center.y, rx: eye.radius.x, ry: eye.radius.y, tilt: eye.tilt };
}

function Eyelids({ expression, blinkOpen, uid }: { expression: MascotExpressionParams; blinkOpen: number; uid: string }) {
  const eyes: Array<[string, FaceEye]> = [
    ["left", registry.face.eyeL],
    ["right", registry.face.eyeR],
  ];
  const open = clamp(expression.eyeOpen * blinkOpen, 0, 1);
  const lower = clamp(expression.lowerLid + (1 - blinkOpen) * 0.18, 0, 1);
  return (
    <svg
      viewBox={`0 0 ${CANVAS} ${CANVAS}`}
      width={CANVAS}
      height={CANVAS}
      style={{ position: "absolute", inset: 0, zIndex: 66, pointerEvents: "none" }}
      aria-hidden
    >
      <defs>
        {eyes.map(([id, eye]) => {
          const { x, y } = eye.center;
          return (
            <g key={id}>
              <clipPath id={`mascot-eye-clip-${uid}-${id}`}>
                <ellipse cx={x} cy={y} rx={eye.radius.x} ry={eye.radius.y} transform={`rotate(${eye.tilt} ${x} ${y})`} />
              </clipPath>
              <linearGradient id={`mascot-lid-${uid}-${id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={shade(eye.lidTone, 1.08)} />
                <stop offset="70%" stopColor={rgb(eye.lidTone)} />
                <stop offset="100%" stopColor={shade(eye.lidTone, 0.8)} />
              </linearGradient>
              <linearGradient id={`mascot-lower-lid-${uid}-${id}`} x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor={shade(eye.lidTone, 0.94)} />
                <stop offset="60%" stopColor={shade(eye.lidTone, 1.04)} />
                <stop offset="100%" stopColor={shade(eye.lidTone, 0.86)} />
              </linearGradient>
            </g>
          );
        })}
      </defs>
      {eyes.map(([id, eye]) => {
        const { x, y } = eye.center;
        const { x: rx, y: ry } = eye.radius;
        const top = y - ry;
        const bottom = y + ry;
        const lashY = top + (1 - open) * (ry * 2 + 6);
        const lid = `M ${x - rx - 8} ${top - 12} L ${x + rx + 8} ${top - 12} L ${x + rx + 8} ${lashY} Q ${x} ${lashY + 10} ${x - rx - 8} ${lashY} Z`;
        const lash = `M ${x - rx} ${lashY} Q ${x} ${lashY + 10} ${x + rx} ${lashY}`;
        const lowerY = bottom - lower * (ry * 1.55);
        const lowerShape = `M ${x - rx - 8} ${bottom + 12} L ${x + rx + 8} ${bottom + 12} L ${x + rx + 8} ${lowerY} Q ${x} ${lowerY - 10} ${x - rx - 8} ${lowerY} Z`;
        const lowerLash = `M ${x - rx} ${lowerY} Q ${x} ${lowerY - 8} ${x + rx} ${lowerY}`;
        return (
          <g key={id} clipPath={`url(#mascot-eye-clip-${uid}-${id})`}>
            <path d={lowerShape} fill={`url(#mascot-lower-lid-${uid}-${id})`} />
            <path d={lowerLash} fill="none" stroke={rgb(eye.lashTone)} strokeWidth={2} strokeLinecap="round" opacity={0.55 * lower} />
            <path d={lid} fill={`url(#mascot-lid-${uid}-${id})`} />
            <path d={lash} fill="none" stroke={rgb(eye.lashTone)} strokeWidth={2.4}
              strokeLinecap="round" opacity={0.9 * (1 - open)} />
          </g>
        );
      })}
    </svg>
  );
}

function Pupils({ expression, uid }: { expression: MascotExpressionParams; uid: string }) {
  const eyes: Array<[string, FaceEye]> = [
    ["left", registry.face.eyeL],
    ["right", registry.face.eyeR],
  ];
  return (
    <svg
      viewBox={`0 0 ${CANVAS} ${CANVAS}`}
      width={CANVAS}
      height={CANVAS}
      style={{ position: "absolute", inset: 0, zIndex: 67, pointerEvents: "none" }}
      aria-hidden
    >
      <defs>
        <radialGradient id={`mascot-pupil-${uid}`}>
          <stop offset="0%" stopColor="#241208" stopOpacity={0.8} />
          <stop offset="52%" stopColor="#2E180B" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#2E180B" stopOpacity={0} />
        </radialGradient>
        {eyes.map(([id, eye]) => (
          <clipPath id={`mascot-pupil-clip-${uid}-${id}`} key={id}>
            <ellipse
              cx={eye.center.x}
              cy={eye.center.y}
              rx={eye.radius.x - 6}
              ry={eye.radius.y - 6}
              transform={`rotate(${eye.tilt} ${eye.center.x} ${eye.center.y})`}
            />
          </clipPath>
        ))}
      </defs>
      {eyes.map(([id, eye]) => {
        const dx = expression.pupilX * (eye.radius.x * 0.22);
        const dy = expression.pupilY * (eye.radius.y * 0.2);
        const scale = expression.pupilScale;
        return (
          <g key={id} clipPath={`url(#mascot-pupil-clip-${uid}-${id})`}>
            <circle cx={eye.center.x + dx} cy={eye.center.y + dy} r={15 * scale} fill={`url(#mascot-pupil-${uid})`} />
            <circle cx={eye.center.x + dx} cy={eye.center.y + dy} r={6.5 * scale} fill="#1C0E05" opacity={0.28} />
          </g>
        );
      })}
    </svg>
  );
}

function Cheeks({ amount }: { amount: number }) {
  if (amount <= 0.001) return null;
  const spots = [
    { x: ANCHORS.eyeL.x - 14, y: ANCHORS.mouthAnchor.y - 18 },
    { x: ANCHORS.eyeR.x + 14, y: ANCHORS.mouthAnchor.y - 20 },
  ];
  const size = 150;
  return (
    <>
      {spots.map((spot, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            left: spot.x - size / 2,
            top: spot.y - size / 2,
            width: size,
            height: size,
            zIndex: 65,
            borderRadius: "50%",
            background: "radial-gradient(circle at 50% 50%, rgba(214,118,82,0.55) 0%, rgba(214,118,82,0.28) 42%, rgba(214,118,82,0) 72%)",
            opacity: amount * 0.55,
            mixBlendMode: "soft-light",
            pointerEvents: "none",
          }}
        />
      ))}
    </>
  );
}

function OpenMouth({ expression }: { expression: MascotExpressionParams }) {
  const open = clamp(expression.mouthOpen, 0, 1);
  if (open < 0.04) return null;
  const width = 58 * expression.mouthWidth;
  const height = 16 + 46 * open;
  const x = ANCHORS.mouthAnchor.x + expression.mouthX * 5 - width / 2;
  const y = ANCHORS.mouthAnchor.y + 8 + expression.mouthY * 3 - height / 2;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        zIndex: 63,
        borderRadius: "48% 48% 52% 52% / 42% 42% 60% 60%",
        background: "radial-gradient(120% 100% at 50% 18%, #33170B 0%, #240E06 62%, #180803 100%)",
        boxShadow: "inset 0 8px 12px rgba(0,0,0,0.55), inset 0 -6px 10px rgba(255,180,120,0.08)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "18%",
          right: "18%",
          bottom: -height * 0.22,
          height: height * 0.46,
          borderRadius: "50% 50% 40% 40%",
          background: "linear-gradient(180deg, #A14E3B 0%, #7A3026 100%)",
          opacity: 0.85,
        }}
      />
    </div>
  );
}

function MascotFace({ state, uid }: { state: MascotFrameState; uid: string }) {
  const e = state.expression;
  const browScale = (lift: number) => 1 + clamp(lift, -0.5, 1) * 0.08;
  return (
    <>
      <LayerImage assetId="CC01-RECON-FACE-COVER-01" />
      <OpenMouth expression={e} />
      <Pivot
        x={ANCHORS.mouthAnchor.x}
        y={ANCHORS.mouthAnchor.y}
        rotate={e.mouthCurve * 7}
        translateX={e.mouthX * 5}
        translateY={e.mouthY * 3}
        scaleX={e.mouthWidth}
        scaleY={1 + e.mouthOpen * 0.3}
      >
        <LayerImage assetId="CC01-RECON-MOUTH-01" style={{ opacity: 1 - 0.35 * clamp(e.mouthOpen, 0, 1) }} />
      </Pivot>
      <Pivot x={ANCHORS.browL.x} y={ANCHORS.browL.y} rotate={e.browTiltL} translateY={-e.browLiftL * 12} scaleX={browScale(e.browLiftL)} scaleY={browScale(e.browLiftL)}>
        <LayerImage assetId="CC01-RECON-BROW-L-01" />
      </Pivot>
      <Pivot x={ANCHORS.browR.x} y={ANCHORS.browR.y} rotate={e.browTiltR} translateY={-e.browLiftR * 12} scaleX={browScale(e.browLiftR)} scaleY={browScale(e.browLiftR)}>
        <LayerImage assetId="CC01-RECON-BROW-R-01" />
      </Pivot>
      <Cheeks amount={e.cheek} />
      <Eyelids expression={e} blinkOpen={state.blinkOpen} uid={uid} />
      <Pupils expression={e} uid={uid} />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Steam                                                                      */
/* -------------------------------------------------------------------------- */

function MascotSteam({ frame, fps, intensity, uid }: { frame: number; fps: number; intensity: number; uid: string }) {
  if (intensity <= 0) return null;
  const strands = steamRibbons(frame, fps, { intensity, seed: 5, count: 4, origin: { x: ANCHORS.rimCenter.x, y: ANCHORS.rimCenter.y + 4 } });
  const soft = `mascot-steam-soft-${uid}`;
  const glow = `mascot-steam-glow-${uid}`;
  const fade = `mascot-steam-fade-${uid}`;
  return (
    <svg
      viewBox={`0 0 ${CANVAS} ${CANVAS}`}
      width={CANVAS}
      height={CANVAS}
      style={{ position: "absolute", inset: 0, zIndex: 90, pointerEvents: "none" }}
      aria-hidden
    >
      <defs>
        <linearGradient id={fade} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#FFF1DC" stopOpacity={0.75} />
          <stop offset="45%" stopColor="#FFF6E8" stopOpacity={0.45} />
          <stop offset="100%" stopColor="#FFFBF2" stopOpacity={0} />
        </linearGradient>
        <filter id={soft} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.4" />
        </filter>
        <filter id={glow} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      {strands.map((strand) => (
        <path key={`${strand.id}-glow`} d={strand.d} fill={`url(#${fade})`} opacity={strand.opacity * 0.55} filter={`url(#${glow})`} />
      ))}
      {strands.map((strand) => (
        <path key={`${strand.id}-soft`} d={strand.d} fill={`url(#${fade})`} opacity={strand.opacity} filter={`url(#${soft})`} />
      ))}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Shadow                                                                     */
/* -------------------------------------------------------------------------- */

function MascotShadow({ bob, opacity = 1 }: { bob: number; opacity?: number }) {
  const width = 470 + bob * 2;
  return (
    <div
      style={{
        position: "absolute",
        zIndex: 0,
        left: ANCHORS.ground.x - width / 2,
        top: ANCHORS.ground.y - 34,
        width,
        height: 68,
        opacity: (0.55 - Math.abs(bob) * 0.02) * opacity,
        background: "radial-gradient(50% 50% at 50% 50%, rgba(31,16,7,0.72) 0%, rgba(31,16,7,0.38) 45%, rgba(31,16,7,0) 72%)",
      }}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Mascot                                                                     */
/* -------------------------------------------------------------------------- */

export function KWKCh001Mascot({
  scale,
  focus,
  idle,
  wave,
  showShadow = true,
  ...apiProps
}: KWKCh001MascotProps) {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const reactId = useId();
  const uid = reactId.replace(/[^a-zA-Z0-9]/g, "") || "kwk";

  const gesture = apiProps.gesture ?? (wave !== undefined && wave > 0 ? "wave" : "none");
  const api: MascotPerformanceApi = {
    ...apiProps,
    gesture,
    gestureStrength: apiProps.gestureStrength ?? wave ?? 1,
    intensity: apiProps.intensity ?? idle ?? 1,
  };
  const state = resolvePerformance(frame, fps, api, { rig: RIG, durationInFrames });

  const placement = apiProps.placement ?? {};
  const finalScale = scale ?? placement.scale ?? 1;
  const finalFocus = focus ?? placement.focus ?? { x: 0.5, y: 0.5 };
  const tx = width / 2 - finalFocus.x * CANVAS * finalScale;
  const ty = height / 2 - finalFocus.y * CANVAS * finalScale;
  const entranceScale = 0.965 + 0.035 * state.entrance;
  const entranceY = (1 - state.entrance) * 26 - (1 - state.exit) * 26;

  const bodyTransform = `translateY(${state.bob + state.lift + entranceY}px) rotate(${state.tilt}deg) scale(${state.squashX}, ${state.squashY})`;
  const bodyStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    transformOrigin: `${ANCHORS.ground.x}px ${ANCHORS.ground.y}px`,
    transform: bodyTransform,
  };

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", opacity: state.entrance * state.exit }}>
      <div style={{ ...stageStyle, transform: `translate(${tx}px, ${ty}px) scale(${finalScale * entranceScale})` }}>
        {showShadow ? <MascotShadow bob={state.bob} opacity={state.entrance * state.exit} /> : null}
        <div style={bodyStyle}>
          <Pivot x={ANCHORS.davaraCenter.x} y={ANCHORS.davaraCenter.y} translateX={state.davaraX * 0.35} translateY={state.davaraY * 0.35}>
            <LayerImage assetId="CC01-RECON-DAVARA-BACK-01" />
          </Pivot>
          {/* The tumbler can sink into the davara without moving the davara itself. */}
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${state.peek}px)` }}>
            <LayerImage assetId="CC01-RECON-BASE-01" />
            <Pivot x={ANCHORS.hipL.x} y={ANCHORS.hipL.y} rotate={state.legL}>
              <LayerImage assetId="CC01-RECON-LEG-L-01" />
            </Pivot>
            <Pivot x={ANCHORS.hipR.x} y={ANCHORS.hipR.y} rotate={state.legR}>
              <LayerImage assetId="CC01-RECON-LEG-R-01" />
            </Pivot>
            <MascotFace state={state} uid={uid} />
            <ArmRig side="L" uid={uid} state={state} />
            <ArmRig side="R" uid={uid} state={state} />
            <MascotSteam frame={frame} fps={fps} intensity={(apiProps.steam ?? 1) * state.steamIntensity} uid={uid} />
          </div>
          <Pivot x={ANCHORS.davaraCenter.x} y={ANCHORS.davaraCenter.y} translateX={state.davaraX} translateY={state.davaraY}>
            <LayerImage assetId="CC01-RECON-DAVARA-FRONT-01" />
          </Pivot>
        </div>
      </div>
    </div>
  );
}
