import { useId, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import registry from "./mascot-registry.json";
import { actingEyeOpenness, actingGaze, sampleMascotActing, type MascotActing, type MascotFacePose } from "./mascot-acting";
import { MascotRedesignFace, RedesignPlate, redesignAsset } from "./MascotRedesignFace";
import { DEFAULT_MASCOT_DESIGN, DEFAULT_MASCOT_FACE_FINISH, legacyFacePose, redesign, redesignArmRows, redesignRig, type MascotDesign } from "./mascot-redesign";
import { MascotAccessoryView } from "./MascotAccessoryView";
import { MascotVanakkam } from "./MascotVanakkam";
import { ModularHand } from "./ModularHand";
import { sampleModularGesture, type ActiveArm, type ModularGesture } from "./mascot-gestures";
import { registerContactArms, resolveHandPlates, type HandPlate, type ModularHandPack } from "./mascot-hand-plates";
import { armFullness, blendCuffProfile, modularArmSource, sampleCuffProfile, sampleModularArm } from "./mascot-modular-arm";
import { CinematicGreeting, CinematicMagnifier } from "./MascotCinematicArtwork";
import { bulbEmission, greetingArmTurn, greetingHandAngle, greetingPalmTransfer, greetingRestHandTurn, greetingWeights, greetingWrist, inspectionAngles, inspectionReach,
  magnifierAngle, reachRows, reachingSection } from "./mascot-cinematic";
import { handGrips, resolveHandGrip, sampleAccessory, type MascotAccessory } from "./mascot-accessories";
import {
  DEFAULT_MASCOT_POSITION, groundPlacement, sampleAppearance, sampleMascotCues,
  type MascotAppearance, type MascotSceneCue, type MascotLighting,
} from "./mascot-scene";
import {
  clamp,
  deformArmPoint,
  lerp,
  resolvePerformance,
  rotateAround,
  steamRibbons,
  smoothstep,
  type Vec2,
  type MascotExpressionParams,
  type MascotFrameState,
  type MascotPerformanceApi,
  type MascotRig,
} from "./mascot-animation";

const CANVAS = registry.canvas.width;
const ANCHORS = registry.anchors;
const RIG: MascotRig = { armL: registry.rig.arms.L, armR: registry.rig.arms.R };
const BASE = "CC01-RECON-BASE-01";
const VESSEL = "CC01-RECON-VESSEL-01";

type FaceEye = (typeof registry.face)["eyeL"];

const actingApertures = [
  "M 411 475 C 415 456 428 446 443 446 C 459 445 474 464 475 477 C 471 491 420 491 413 481 Z",
  "M 544 475 C 547 457 560 446 577 446 C 593 446 607 461 610 476 C 612 489 561 494 548 484 Z",
];

const browContours = {
  L: "M 405 424 C 422 408 446 404 473 405 C 484 405 478 422 470 422 C 445 419 420 426 410 435 C 403 437 401 430 405 424 Z",
  R: "M 549 405 C 575 405 603 410 615 426 C 624 439 613 441 606 435 C 590 423 568 420 549 423 C 538 423 539 407 549 405 Z",
};

const layerById = new Map(registry.layers.map((layer) => [layer.assetId, layer]));

export type MascotFocus = { x: number; y: number };

export type KWKCh001MascotProps = MascotPerformanceApi & {
  design?: MascotDesign;
  artworkPack?: "cinematic-v1";
  /** Refined greeting transitions and discovery lighting for the cinematic pack. */
  cinematicPolish?: boolean;
  /** Historical picture override. Omit for the approved canonical face. */
  realismReview?: boolean | "r2";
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
  /** Opt into the facial acting envelope on the appearance-local clock. */
  acting?: MascotActing;
  /** A face pose sampled by a continuous cue sequence. */
  facePose?: MascotFacePose;
  /** Start of the facial envelope, in seconds after the appearance starts. */
  actingAt?: number;
  appearance?: MascotAppearance;
  /** Cues and accessories use seconds relative to the appearance start. */
  cues?: readonly MascotSceneCue[];
  accessories?: readonly MascotAccessory[];
  /** Opt-in v02 arm track on the appearance-local clock. */
  modularGesture?: ModularGesture;
  /** Registered v02 plates for modular gestures. Missing poses use canonical rest. */
  modularHandPack?: ModularHandPack;
  /** Normalized composition coordinates. */
  gazeTarget?: Vec2;
  pointAt?: Vec2;
  lighting?: MascotLighting;
  zIndex?: number;
  foreground?: ReactNode;
  background?: ReactNode;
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

function assetUrl(assetId: string, corrected = true): string {
  const layer = layerById.get(assetId);
  if (!layer) throw new Error(`mascot layer ${assetId} is not registered`);
  if (corrected && edgeCorrected.has(assetId)) {
    return staticFile(`${registry.edgeCorrection.root.replace(/^public\//, "")}/${assetId}.png`);
  }
  return staticFile(layer.file.path.replace(/^public\//, ""));
}

const edgeCorrected = new Set(Object.keys(registry.edgeCorrection.files));

function LayerImage({ assetId, style }: { assetId: string; style?: CSSProperties }) {
  return <Img src={assetUrl(assetId)} style={{ ...layerStyle(assetId), ...style }} />;
}

function Pivot({
  x, y, rotate = 0, translateX = 0, translateY = 0, scaleX = 1, scaleY = 1, zIndex, children,
}: {
  x: number; y: number; rotate?: number; translateX?: number; translateY?: number;
  scaleX?: number; scaleY?: number; zIndex?: number; children: ReactNode;
}) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transformOrigin: `${x}px ${y}px`,
        zIndex,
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

// Cross-sections enclose each arm silhouette and exclude residual bowl pixels
// along the inner edge of the original transparent arm plates.
const armRows = {
  L: [[558, 305, 336], [578, 291, 334], [594, 277, 332], [611, 263, 310],
    [638, 250, 289], [665, 243, 284], [685, 239, 282], [701, 237, 293],
    [716, 237, 322], [741, 238, 327], [770, 242, 316], [800, 248, 313]],
  R: [[557, 685, 723], [577, 685, 736], [593, 702, 749], [612, 715, 762],
    [641, 738, 777], [662, 743, 783], [681, 740, 787], [700, 719, 791],
    [720, 709, 794], [747, 721, 794], [773, 734, 784], [785, 747, 771]],
};

function drawArmTriangle(
  context: CanvasRenderingContext2D, texture: CanvasImageSource,
  [a, b, c]: [Vec2, Vec2, Vec2], [p, q, r]: [Vec2, Vec2, Vec2],
  overlap = 1.25,
) {
  const sx = b.x - a.x;
  const sy = c.y - a.y;
  const skew = c.x - a.x;
  const xx = (q.x - p.x) / sx;
  const xy = (q.y - p.y) / sx;
  const yx = (r.x - p.x - xx * skew) / sy;
  const yy = (r.y - p.y - xy * skew) / sy;
  const vertices = [p, q, r];
  const winding = Math.sign((q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x));
  const normal = (start: Vec2, end: Vec2) => {
    const length = Math.hypot(end.x - start.x, end.y - start.y) || 1;
    return { x: winding * (end.y - start.y) / length, y: winding * (start.x - end.x) / length };
  };
  context.save();
  context.beginPath();
  for (let i = 0; i < vertices.length; i += 1) {
    const point = vertices[i];
    const before = normal(vertices[(i + 2) % 3], point);
    const after = normal(point, vertices[(i + 1) % 3]);
    // Expand perpendicular to the shared edges. Radial expansion leaves seams
    // on long, thin triangles even when their vertices appear to overlap.
    const miter = overlap / Math.max(0.23, 1 + before.x * after.x + before.y * after.y);
    context.lineTo(point.x + (before.x + after.x) * miter, point.y + (before.y + after.y) * miter);
  }
  context.closePath();
  context.clip();
  context.transform(xx, xy, yx, yy, p.x - xx * a.x - yx * a.y, p.y - xy * a.x - yy * a.y);
  context.drawImage(texture, 0, 0);
  context.restore();
}

const armAngles = (side: "L" | "R", state: MascotFrameState) => side === "L"
  ? { shoulder: state.shoulderL, elbow: state.elbowL, wrist: state.wristL }
  : { shoulder: state.shoulderR, elbow: state.elbowR, wrist: state.wristR };

function ArmRig({ side, state, accessories, seconds, redesigned, cinematic, polish, optics, active, plate, preserveContact, refined }: {
  side: "L" | "R"; state: MascotFrameState; accessories: readonly MascotAccessory[]; seconds: number; redesigned: boolean;
  cinematic: boolean; polish: boolean; optics?: ReactNode; active?: ActiveArm; plate?: HandPlate; preserveContact?: boolean;
  refined?: boolean;
}) {
  const rig = (redesigned ? redesign.arms : registry.rig.arms)[side];
  const grips = redesigned ? redesign.grips : handGrips;
  const suffix = side === "L" ? "left" : "right";
  const canvas = useRef<HTMLCanvasElement>(null);
  const fingers = useRef<HTMLCanvasElement>(null);
  const arm = useRef<HTMLImageElement | null>(null);
  const hand = useRef<HTMLImageElement | null>(null);
  const texture = useRef<HTMLCanvasElement | null>(null);
  const armTexture = useRef<HTMLCanvasElement | null>(null);
  const releaseHand = useRef<HTMLCanvasElement | null>(null);
  const fingerTexture = useRef<HTMLCanvasElement | null>(null);
  const cuffImage = useRef<{ src: string; image: HTMLImageElement } | null>(null);
  const cuffProfile = useRef<{ plate: HandPlate; texture: ReturnType<typeof sampleCuffProfile> } | null>(null);
  const armId = `CC01-RECON-ARM-${side}-01`;
  const handId = `CC01-RECON-HAND-${side}-01`;
  const rest = armAngles(side, state);
  const held = accessories.filter((accessory) =>
    accessory.anchor.space === "hand" && accessory.anchor.side === side &&
    (sampleAccessory(accessory, seconds)?.opacity ?? 0) > 0,
  );
  const lens = cinematic && held.find((a) => a.kind === "magnifier" && a.inspect);
  const inspection = lens ? inspectionReach(seconds - lens.at, lens.duration) : 0;
  const sign = side === "L" ? 1 : -1;
  const angles = inspectionAngles(side, inspection, rest);
  const deform = (point: Vec2) => deformArmPoint(point, rig, angles);
  const armEnd = reachRows[side].at(-1)![0];
  const restDeform = (point: Vec2) => {
    if (!refined || point.y >= armEnd) return deform(point);
    const center = modularArmSource(side, point.y);
    const fullness = armFullness(clamp((point.y - 573) / (armEnd - 573), 0, 1));
    return deform({ ...point, x: center.x + (point.x - center.x) * fullness });
  };
  const close = cinematic ? state.greeting : 0;
  const turn = greetingArmTurn(close, polish);
  const handMix = greetingWeights(close, polish).hands;
  const needsFingers = held.some((accessory) => accessory.layer === undefined);
  const socketOcclusion = smoothstep(46, 76, Math.abs(angles.shoulder));
  // The thinking arm folds across the front wall below the rim. Masking that
  // entire reach at the socket leaves the hand visibly detached.
  const socketMask = lens
    ? `ellipse(60px 28px at ${rig.shoulder.x}px ${rig.shoulder.y - 4}px)`
    : redesigned && (state.gesture === "think" || state.gesture === "ponder")
    ? `ellipse(60px 17px at ${rig.shoulder.x}px ${rig.shoulder.y - 6}px)`
    : `circle(82px at ${rig.shoulder.x}px ${rig.shoulder.y}px)`;
  const modular = active && plate && (() => {
    const source = modularArmSource(side, reachRows[side].at(-1)![0]);
    const restWrist = deform(source);
    const grip = deform(grips[side].contact);
    const restAngle = Math.atan2(grip.x - restWrist.x, restWrist.y - grip.y) * 180 / Math.PI;
    return sampleModularArm(side, active, plate, deform, restAngle, preserveContact, refined);
  })();

  const draw = () => {
    const context = canvas.current?.getContext("2d");
    if (!context || !arm.current || !hand.current) return;
    if (!texture.current) {
      texture.current = document.createElement("canvas");
      texture.current.width = texture.current.height = CANVAS;
      const source = texture.current.getContext("2d")!;
      source.drawImage(arm.current, 0, 0);
      source.drawImage(hand.current, 0, 0);
    }
    const fingerContext = fingers.current?.getContext("2d");
    if (fingerContext && !fingerTexture.current) {
      fingerTexture.current = document.createElement("canvas");
      fingerTexture.current.width = fingerTexture.current.height = CANVAS;
      const source = fingerTexture.current.getContext("2d")!;
      source.clip(new Path2D(grips[side].fingers));
      source.drawImage(hand.current, 0, 0);
    }
    context.clearRect(0, 0, CANVAS, CANVAS);
    fingerContext?.clearRect(0, 0, CANVAS, CANVAS);
    const restWrist = deform(rig.wrist);
    const drawRest = (raster: CanvasRenderingContext2D, handOnly: boolean, transform = restDeform, limbOnly = false) => {
      const rows = (redesigned ? redesignArmRows : armRows)[side];
      const source = handOnly ? hand.current! : limbOnly ? arm.current! : texture.current!;
      const overlap = limbOnly ? .8 : undefined;
      for (let i = 1; i < rows.length; i += 1) {
        const [y0, left0, right0] = rows[i - 1];
        const [y1, left1, right1] = rows[i];
        const slices = Math.ceil((y1 - y0) / (limbOnly ? 4 : 7));
        for (let slice = 0; slice < slices; slice += 1) {
          const point = (x0: number, x1: number, row: number) => ({
            x: x0 + (x1 - x0) * row / slices,
            y: y0 + (y1 - y0) * row / slices,
          });
          const a = point(left0, left1, slice);
          const b = point(right0, right1, slice);
          const c = point(left0, left1, slice + 1);
          const d = point(right0, right1, slice + 1);
          if (handOnly && !polish && c.y < reachRows[side].at(-1)![0]) continue;
          const [p, q, r, s] = [a, b, c, d].map(transform);
          drawArmTriangle(raster, source, [a, b, c], [p, q, r], overlap);
          drawArmTriangle(raster, source, [d, c, b], [s, r, q], overlap);
          if ((!polish || !handOnly) && fingerContext && fingerTexture.current && y1 >= rig.hand.y) {
            drawArmTriangle(fingerContext, fingerTexture.current, [a, b, c], [p, q, r]);
            drawArmTriangle(fingerContext, fingerTexture.current, [d, c, b], [s, r, q]);
          }
        }
      }
    };
    if (modular && plate) {
      const { restWrist, restTurn, restAnchor, handAngle, palmMix, cuffWidth, section, last } = modular;
      const anchor = section(last).center;
      const sections = new Map<number, ReturnType<typeof section>>();
      drawRest(context, false, (point) => {
        const row = sections.get(point.y) ?? section(point.y);
        sections.set(point.y, row);
        const across = (point.x - modularArmSource(side, point.y).x) * row.width;
        return { x: row.center.x + row.across.x * across, y: row.center.y + row.across.y * across };
      }, true);
      const loadedCuff = cuffImage.current;
      if (plate.cuffWidth && loadedCuff?.src === plate.src) {
        if (cuffProfile.current?.plate !== plate) {
          cuffProfile.current = { plate, texture: sampleCuffProfile(loadedCuff.image, plate) };
        }
        blendCuffProfile(context, anchor, handAngle, cuffWidth, cuffProfile.current.texture, palmMix);
      }
      if (palmMix < 1) {
        if (!releaseHand.current) {
          releaseHand.current = document.createElement("canvas");
          releaseHand.current.width = releaseHand.current.height = CANVAS;
        }
        const scratch = releaseHand.current.getContext("2d")!;
        scratch.clearRect(0, 0, CANVAS, CANVAS);
        drawRest(scratch, true, (point) => {
          const turned = rotateAround(deform(point), restWrist, restTurn);
          return { x: turned.x + restAnchor.x - restWrist.x, y: turned.y + restAnchor.y - restWrist.y };
        });
        context.save();
        context.globalAlpha = 1 - palmMix;
        context.drawImage(releaseHand.current, 0, 0);
        context.restore();
      }
      return;
    }
    // Keep the ordinary rig and finger-occlusion path for all other actions.
    if (turn <= 0) {
      drawRest(context, false);
      return;
    }
    if (!releaseHand.current) {
      releaseHand.current = document.createElement("canvas");
      releaseHand.current.width = releaseHand.current.height = CANVAS;
    }
    const scratch = releaseHand.current.getContext("2d")!;
    const armMix = polish ? smoothstep(.035, .205, close) : 1;
    const reachRaster = armMix < 1 ? scratch : context;
    if (armMix < 1) {
      scratch.clearRect(0, 0, CANVAS, CANVAS);
      drawRest(context, false);
    }
    if (turn > 0) {
      if (!armTexture.current) {
        armTexture.current = document.createElement("canvas");
        armTexture.current.width = armTexture.current.height = CANVAS;
        armTexture.current.getContext("2d")!.drawImage(arm.current, 0, 0);
      }
      const path = reachRows[side];
      const first = path[0][0];
      const last = path[path.length - 1][0];
      const shoulder = { x: rig.shoulder.x + sign * 23, y: first };
      const section = ([y, center, width]: number[]) => {
        const t = (y - first) / (last - first);
        const { center: point, normal } = reachingSection(side, close, t, shoulder, restWrist, polish);
        const half = lerp(width / 2, 15.5, smoothstep(.79, 1, t)) * (refined ? armFullness(t) : 1);
        return [-1, 1].map((direction) => {
          const source = { x: center + direction * width / 2, y };
          const restPoint = restDeform(source);
          return { source, target: {
            x: lerp(restPoint.x, point.x + normal.x * half * direction, turn),
            y: lerp(restPoint.y, point.y + normal.y * half * direction, turn),
          } };
        });
      };
      for (let i = 1; i < path.length; i++) {
        const before = path[i - 1];
        const after = path[i];
        const count = Math.ceil((after[0] - before[0]) / 3);
        for (let j = 0; j < count; j++) {
          const [a, b] = section(before.map((v, k) => lerp(v, after[k], j / count)));
          const [c, d] = section(before.map((v, k) => lerp(v, after[k], (j + 1) / count)));
          const grade = smoothstep(.58, .98, (a.source.y - first) / (last - first)) * turn;
          reachRaster.filter = `brightness(${1 + grade * (side === "L" ? .16 : -.14)})`;
          drawArmTriangle(reachRaster, armTexture.current, [a.source, b.source, c.source], [a.target, b.target, c.target]);
          drawArmTriangle(reachRaster, armTexture.current, [d.source, c.source, b.source], [d.target, c.target, b.target]);
        }
      }
      reachRaster.filter = "none";
    }
    if (handMix < 1) {
      if (reachRaster !== scratch) scratch.clearRect(0, 0, CANVAS, CANVAS);
      const wrist = greetingWrist(side, close, restWrist, polish);
      const opening = smoothstep(.29, .56, close);
      drawRest(scratch, true, polish ? (point) => {
        // Register the resting texture around the measured wrist before the open palm takes over.
        const restPoint = deform(point);
        const handPoint = rotateAround({
          x: restWrist.x + (restPoint.x - restWrist.x) * (1 - .23 * opening),
          y: restWrist.y + (restPoint.y - restWrist.y) * (1 + .46 * opening),
        }, restWrist, greetingRestHandTurn(side, close));
        return { x: handPoint.x + turn * (wrist.x - restWrist.x), y: handPoint.y + turn * (wrist.y - restWrist.y) };
      } : deform);
      if (polish && handMix > 0) {
        // The open palm and relaxed texture share complementary mattes along the
        // hand axis. The arm is already opaque on the main canvas.
        const { axis, cut, feather } = greetingPalmTransfer(side, handMix);
        const direction = rotateAround(axis, { x: 0, y: 0 }, greetingHandAngle(side, close, true));
        const gradient = scratch.createLinearGradient(
          wrist.x + direction.x * (cut - feather), wrist.y + direction.y * (cut - feather),
          wrist.x + direction.x * (cut + feather), wrist.y + direction.y * (cut + feather),
        );
        gradient.addColorStop(0, "#000");
        gradient.addColorStop(1, "transparent");
        scratch.save();
        scratch.globalCompositeOperation = "destination-in";
        scratch.fillStyle = gradient;
        scratch.fillRect(0, 0, CANVAS, CANVAS);
        scratch.restore();
      }
      context.save();
      context.globalAlpha = armMix < 1 ? armMix : polish ? 1 : 1 - handMix;
      context.drawImage(releaseHand.current, 0, 0);
      context.restore();
    }
  };
  useLayoutEffect(draw);

  const heldProps = (layer: MascotAccessory["layer"]) => held.map((accessory) => {
    if (accessory.anchor.space !== "hand" || accessory.layer !== layer) return null;
    // The resting V2 hand has a curved thumb and tucked fingers. Register
    // through the middle of that opening so the handle reaches into the palm.
    const gripOffset = refined && accessory.kind === "magnifier" && !accessory.inspect
      ? { x: (accessory.anchor.offset?.x ?? 0) + sign * 6, y: (accessory.anchor.offset?.y ?? 0) + 18 }
      : accessory.anchor.offset;
    const grip = resolveHandGrip(side, rig, angles, gripOffset, grips);
    if (cinematic && accessory.kind === "magnifier") {
      const visible = sampleAccessory(accessory, seconds)!;
      const angle = magnifierAngle(side, grip.angle, inspection) -
        (refined && !accessory.inspect ? sign * 30 : 0);
      return <CinematicMagnifier key={accessory.id} grip={grip.position}
        angle={angle}
        size={(accessory.size ?? 296) * visible.scale} opacity={visible.opacity} optics={optics} />;
    }
    return <MascotAccessoryView key={accessory.id} accessory={accessory} seconds={seconds}
      position={grip.position} angle={grip.angle} flip={side === "R"} />;
  });

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 80,
      opacity: redesigned && !cinematic ? 1 - smoothstep(0, .16, state.greeting) : undefined }}>
      {heldProps("behind")}
      <canvas ref={canvas} width={CANVAS} height={CANVAS} style={{ position: "absolute", inset: 0 }} />
      {(modular || refined && turn <= 0) && <RedesignPlate name="davara-front" style={{
        zIndex: 0,
        ...(refined
          ? { maskImage: `radial-gradient(ellipse 40px 34px at ${rig.shoulder.x}px ${rig.shoulder.y - 2}px, black 48%, transparent 100%)` }
          : { clipPath: `ellipse(25px 26px at ${rig.shoulder.x}px ${rig.shoulder.y - 9}px)` }),
      }} />}
      {!modular && socketOcclusion > 0 && (redesigned
        ? <RedesignPlate name="davara-front" style={{
          zIndex: 0, opacity: socketOcclusion,
          clipPath: socketMask,
        }} />
        : <LayerImage assetId={VESSEL} style={{
          zIndex: 0, opacity: socketOcclusion,
          clipPath: socketMask,
        }} />)}
      {heldProps(undefined)}
      {needsFingers && <canvas ref={fingers} width={CANVAS} height={CANVAS} style={{ position: "absolute", inset: 0 }} />}
      {heldProps("front")}
      {modular && plate && modular.palmMix > 0 && <ModularHand plate={plate} anchor={modular.section(modular.last).center}
        angle={modular.handAngle} opacity={modular.palmMix} onLoad={(image) => {
          cuffImage.current = { src: plate.src, image };
          cuffProfile.current = null;
          draw();
        }} />}
      <Img src={redesigned ? redesignAsset(`arm-${suffix}`) : assetUrl(armId)} style={{ display: "none" }} onLoad={(event) => { arm.current = event.currentTarget; draw(); }} />
      <Img src={redesigned ? redesignAsset(`hand-${suffix}`) : assetUrl(handId)} style={{ display: "none" }} onLoad={(event) => { hand.current = event.currentTarget; draw(); }} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Face                                                                       */
/* -------------------------------------------------------------------------- */

function Eyelids({ expression, blinkOpen, uid, acting }: {
  expression: MascotExpressionParams; blinkOpen: number; uid: string; acting?: MascotFacePose;
}) {
  const eyes: Array<[string, FaceEye]> = [
    ["left", registry.face.eyeL],
    ["right", registry.face.eyeR],
  ];
  return (
    <svg
      viewBox={`0 0 ${CANVAS} ${CANVAS}`}
      width={CANVAS}
      height={CANVAS}
      style={{ position: "absolute", inset: 0, zIndex: 66, pointerEvents: "none" }}
      aria-hidden
    >
      <defs>
        {eyes.map(([id, eye], index) => {
          const { x, y } = eye.center;
          return (
            <g key={id}>
              <clipPath id={`mascot-eye-clip-${uid}-${id}`}>
                {acting ? <path d={actingApertures[index]} /> :
                  <ellipse cx={x} cy={y} rx={eye.radius.x} ry={eye.radius.y} transform={`rotate(${eye.tilt} ${x} ${y})`} />}
              </clipPath>
              <linearGradient id={`mascot-lid-${uid}-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={shade(eye.lidTone, 1.08)} />
                <stop offset="70%" stopColor={rgb(eye.lidTone)} />
                <stop offset="100%" stopColor={shade(eye.lidTone, 0.8)} />
              </linearGradient>
              <linearGradient id={`mascot-lower-lid-${uid}-${id}`} x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor={shade(eye.lidTone, 0.94)} />
                <stop offset="60%" stopColor={shade(eye.lidTone, 1.04)} />
                <stop offset="100%" stopColor={shade(eye.lidTone, 0.86)} />
              </linearGradient>
            </g>
          );
        })}
      </defs>
      {eyes.map(([id, eye]) => {
        const pose = id === "left" ? acting?.eyeL : acting?.eyeR;
        const open = pose ? actingEyeOpenness(pose, blinkOpen) : clamp((expression.eyeOpen + 0.06) * blinkOpen, 0, 1);
        const lower = clamp((pose ? pose.lower * 0.7 : (expression.lowerLid - 0.08) * 0.42) + (1 - blinkOpen) * 0.13, 0, 1);
        const slant = (pose?.slant ?? 0) * blinkOpen * 17;
        const { x, y } = eye.center;
        const { x: rx, y: ry } = eye.radius;
        const top = pose ? 442 : y - ry;
        const bottom = pose ? 492 : y + ry;
        const lashY = top + (1 - open) * (bottom - top + 6);
        const lashCurve = Math.min(10, (1 - open) * 32);
        const lid = `M ${x - rx - 8} ${top - 12} L ${x + rx + 8} ${top - 12} L ${x + rx + 8} ${lashY + slant} Q ${x} ${lashY + lashCurve} ${x - rx - 8} ${lashY - slant} Z`;
        const lash = `M ${x - rx} ${lashY - slant} Q ${x} ${lashY + lashCurve} ${x + rx} ${lashY + slant}`;
        const lowerY = bottom - lower * (ry * (pose ? 1.05 : 1.55));
        const lowerCurve = lower * (pose ? 36 : 20);
        const lowerShape = `M ${x - rx - 8} ${bottom + 12} L ${x + rx + 8} ${bottom + 12} L ${x + rx + 8} ${lowerY} Q ${x} ${lowerY - lowerCurve} ${x - rx - 8} ${lowerY} Z`;
        const lowerLash = `M ${x - rx} ${lowerY} Q ${x} ${lowerY - lowerCurve} ${x + rx} ${lowerY}`;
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

function EyeTracking({ expression, uid, acting, gaze }: {
  expression: MascotExpressionParams; uid: string; acting?: MascotFacePose; gaze?: Vec2;
}) {
  const eyes = [
    { ...registry.face.eyeL, iris: { x: 445, y: 466 } },
    { ...registry.face.eyeR, iris: { x: 570, y: 464 } },
  ];
  const pupils = acting ? actingGaze(acting, gaze) : { x: expression.pupilX, y: expression.pupilY };
  return (
    <svg width={CANVAS} height={CANVAS} style={{ position: "absolute", inset: 0, zIndex: 64 }} aria-hidden>
      <defs>
        <radialGradient id={`gaze-feather-${uid}`}>
          <stop offset="62%" stopColor="white" />
          <stop offset="100%" stopColor="white" stopOpacity={0} />
        </radialGradient>
        {eyes.map((eye, index) => <g key={index}>
          <clipPath id={`gaze-aperture-${uid}-${index}`}><path d={actingApertures[index]} /></clipPath>
          <mask id={`gaze-${uid}-${index}`} maskUnits="userSpaceOnUse" x="0" y="0" width={CANVAS} height={CANVAS}>
            <ellipse cx={eye.center.x} cy={eye.center.y} rx={eye.radius.x} ry={eye.radius.y}
              fill={`url(#gaze-feather-${uid})`} />
          </mask>
        </g>)}
      </defs>
      {eyes.map(({ iris }, index) => {
        const scale = 1 + ((acting?.pupilScale ?? expression.pupilScale) - 1) * (acting ? 0.8 : 0.48);
        const x = iris.x + pupils.x * (acting ? 14 : 11);
        const y = iris.y + pupils.y * (acting ? 11 : 8);
        return (
          <g key={index} mask={`url(#gaze-${uid}-${index})`}
            clipPath={acting ? `url(#gaze-aperture-${uid}-${index})` : undefined}>
            <image href={assetUrl(BASE, false)} width={CANVAS} height={CANVAS}
              transform={`translate(${x} ${y}) scale(${scale}) translate(${-iris.x} ${-iris.y})`} />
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
  if (open <= 0.01) return null;
  const width = 58 * expression.mouthWidth;
  const height = 5 + 40 * open;
  const x = ANCHORS.mouthAnchor.x + expression.mouthX * 5 - width / 2;
  const y = ANCHORS.mouthAnchor.y - 16 + expression.mouthY * 3 - height / 2;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        zIndex: 65,
        opacity: smoothstep(0.01, 0.5, open),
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

function ActingFaceCover({ uid }: { uid: string }) {
  return <svg width={CANVAS} height={CANVAS} style={{ position: "absolute", inset: 0, zIndex: 61 }} aria-hidden>
    <defs>
      <filter id={`cover-feather-${uid}`}><feGaussianBlur stdDeviation={2.6} /></filter>
      <mask id={`cover-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width={CANVAS} height={CANVAS}>
        <g fill="white" stroke="white" strokeWidth={9} filter={`url(#cover-feather-${uid})`}>
          <path d={browContours.L} /><path d={browContours.R} />
          <path d="M 468 524 C 487 526 517 544 550 520 L 552 532 C 530 554 494 552 473 541 Z" />
        </g>
      </mask>
    </defs>
    <image href={assetUrl("CC01-RECON-FACE-COVER-01")} width={CANVAS} height={CANVAS} mask={`url(#cover-${uid})`} />
  </svg>;
}

function FaceBrow({ side, acting, uid }: { side: "L" | "R"; acting: boolean; uid: string }) {
  const assetId = `CC01-RECON-BROW-${side}-01`;
  if (!acting) return <LayerImage assetId={assetId} />;
  const clip = `brow-contour-${uid}-${side}`;
  return <svg width={CANVAS} height={CANVAS} aria-hidden>
    <defs><clipPath id={clip}><path d={browContours[side]} /></clipPath></defs>
    <image href={assetUrl(assetId)} width={CANVAS} height={CANVAS} clipPath={`url(#${clip})`} />
  </svg>;
}

function ActingMouth({ pose, uid }: { pose: MascotFacePose["mouth"]; uid: string }) {
  const x = ANCHORS.mouthAnchor.x;
  const y = ANCHORS.mouthAnchor.y - 14;
  const half = pose.width * 37;
  const height = pose.open * 28;
  const curve = pose.curve * 18;
  const skew = pose.skew * 12;
  const left = y + skew;
  const right = y - skew;
  const upper = y + curve - height * (0.34 + pose.round * 1.22);
  const lower = y + curve + height * 1.62 + 4;
  const spread = half * (0.71 + pose.round * 0.6);
  const outline = `M ${x - half} ${left} C ${x - spread} ${upper} ${x + spread} ${upper} ${x + half} ${right}
    C ${x + spread} ${lower} ${x - spread} ${lower} ${x - half} ${left} Z`;
  return <svg width={CANVAS} height={CANVAS} style={{ position: "absolute", inset: 0, zIndex: 65 }} aria-hidden>
    <defs>
      <linearGradient id={`mouth-depth-${uid}`} x2="0%" y2="100%">
        <stop stopColor="#211009" />
        <stop offset="0.66" stopColor="#35170e" />
        <stop offset="1" stopColor="#713826" />
      </linearGradient>
    </defs>
    <path d={outline} fill={`url(#mouth-depth-${uid})`} stroke="#381d11" strokeWidth={1.8} />
    <path d={`M ${x + half * 0.55} ${y + (lower - y) * 0.55 - skew * 0.55}
      Q ${x} ${y + (lower - y) * 0.92} ${x - half * 0.55} ${y + (lower - y) * 0.55 + skew * 0.55}`}
      fill="none" stroke="#ffd398" strokeOpacity={0.36} strokeWidth={2.2} strokeLinecap="round" />
  </svg>;
}

function MascotFace({ state, uid, acting, gaze }: {
  state: MascotFrameState; uid: string; acting?: MascotFacePose; gaze?: Vec2;
}) {
  const e = state.expression;
  const browScale = (lift: number) => 1 + clamp(lift, -0.5, 1) * 0.08;
  return (
    <>
      {acting ? <ActingFaceCover uid={uid} /> : <LayerImage assetId="CC01-RECON-FACE-COVER-01" />}
      {acting ? <ActingMouth pose={acting.mouth} uid={uid} /> : <>
        <OpenMouth expression={e} />
        <Pivot
          x={ANCHORS.mouthAnchor.x}
          zIndex={63}
          y={ANCHORS.mouthAnchor.y - 16}
          rotate={e.mouthCurve * 7}
          translateX={e.mouthX * 5}
          translateY={e.mouthY * 3}
          scaleX={e.mouthWidth}
          scaleY={1 + e.mouthOpen * 0.3}
        >
          <LayerImage assetId="CC01-RECON-MOUTH-01" style={{ opacity: 1 - smoothstep(0.05, 0.52, e.mouthOpen) }} />
        </Pivot>
      </>}
      <Pivot zIndex={63} x={ANCHORS.browL.x} y={ANCHORS.browL.y}
        rotate={acting?.browL.angle ?? e.browTiltL} translateY={-(acting?.browL.lift ?? e.browLiftL * 12)}
        scaleX={acting ? 1 : browScale(e.browLiftL)} scaleY={acting?.browL.arch ?? browScale(e.browLiftL)}>
        <FaceBrow side="L" acting={Boolean(acting)} uid={uid} />
      </Pivot>
      <Pivot zIndex={63} x={ANCHORS.browR.x} y={ANCHORS.browR.y}
        rotate={acting?.browR.angle ?? e.browTiltR} translateY={-(acting?.browR.lift ?? e.browLiftR * 12)}
        scaleX={acting ? 1 : browScale(e.browLiftR)} scaleY={acting?.browR.arch ?? browScale(e.browLiftR)}>
        <FaceBrow side="R" acting={Boolean(acting)} uid={uid} />
      </Pivot>
      {!acting && <Cheeks amount={e.cheek} />}
      <Eyelids expression={e} blinkOpen={state.blinkOpen} uid={uid} acting={acting} />
      <EyeTracking expression={e} uid={uid} acting={acting} gaze={gaze} />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Steam                                                                      */
/* -------------------------------------------------------------------------- */

function MascotSteam({ frame, fps, intensity, uid, rim = ANCHORS.rimCenter }: {
  frame: number; fps: number; intensity: number; uid: string; rim?: Vec2;
}) {
  if (intensity <= 0) return null;
  const strands = steamRibbons(frame, fps, {
    intensity, seed: 5, count: 6, origin: { x: rim.x, y: rim.y + 10 },
  });
  const blur = `steam-blur-${uid}`;
  const fade = `steam-fade-${uid}`;
  const haze = `steam-haze-${uid}`;
  return (
    <svg width={CANVAS} height={CANVAS} style={{ position: "absolute", inset: 0, zIndex: 90, pointerEvents: "none" }} aria-hidden>
      <defs>
        <linearGradient id={fade} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#fff7eb" stopOpacity={0} />
          <stop offset="30%" stopColor="#fff7eb" stopOpacity={0.93} />
          <stop offset="70%" stopColor="#f5f1eb" stopOpacity={0.53} />
          <stop offset="100%" stopColor="#ebe6df" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={haze} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#95877b" stopOpacity={0} />
          <stop offset="48%" stopColor="#9d9288" stopOpacity={0.77} />
          <stop offset="100%" stopColor="#b2aaa0" stopOpacity={0} />
        </linearGradient>
        <filter id={blur} filterUnits="userSpaceOnUse" x="260" y="50" width="500" height="330">
          <feGaussianBlur stdDeviation="6.5" />
        </filter>
      </defs>
      <g filter={`url(#${blur})`}>
        {strands.map((strand) => (
          <path key={`${strand.id}-haze`} d={strand.d} stroke={`url(#${haze})`}
            fill={`url(#${haze})`} strokeWidth="12" opacity={strand.opacity * 0.64} />
        ))}
        {strands.map((strand) => (
          <path key={strand.id} d={strand.d} fill={`url(#${fade})`} opacity={strand.opacity} />
        ))}
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Shadow                                                                     */
/* -------------------------------------------------------------------------- */

function MascotShadow({ bob, opacity = 1, settings, ground = ANCHORS.ground }: {
  ground?: Vec2; bob: number; opacity?: number; settings?: Exclude<MascotLighting["shadow"], false>;
}) {
  const width = (settings?.width ?? 470) - Math.min(0, bob) * 2;
  const depth = settings?.depth ?? 68;
  const color = settings?.color ?? "#1f1007b8";
  return (
    <div
      style={{
        position: "absolute",
        zIndex: 0,
        left: ground.x - width / 2 + (settings?.offset?.x ?? 0),
        top: ground.y - depth / 2 + (settings?.offset?.y ?? 0),
        width,
        height: depth,
        opacity: clamp(1 - Math.abs(bob) * 0.036, 0, 1) * (settings?.opacity ?? 0.55) * opacity,
        background: `radial-gradient(ellipse, ${color} 0%, transparent 72%)`,
      }}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Mascot                                                                     */
/* -------------------------------------------------------------------------- */

export function KWKCh001Mascot({
  design = DEFAULT_MASCOT_DESIGN,
  artworkPack,
  cinematicPolish,
  realismReview = DEFAULT_MASCOT_FACE_FINISH,
  scale,
  focus,
  idle,
  wave,
  showShadow = true,
  acting,
  facePose,
  actingAt = 0,
  appearance,
  cues,
  accessories = [],
  modularGesture,
  modularHandPack,
  gazeTarget,
  pointAt,
  lighting,
  zIndex,
  foreground,
  background,
  ...apiProps
}: KWKCh001MascotProps) {
  const redesigned = design === "v02";
  const cinematic = redesigned && artworkPack === "cinematic-v1";
  const polish = cinematic && cinematicPolish === true;
  const anchors = redesigned ? redesign.anchors : ANCHORS;
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const reactId = useId();
  const uid = reactId.replace(/[^a-zA-Z0-9]/g, "") || "kwk";

  const appearanceState = sampleAppearance(frame, fps, durationInFrames, appearance ?? {});
  const seconds = appearanceState.localFrame / fps;
  const placement = apiProps.placement ?? {};
  const choreography = cues && sampleMascotCues(cues, seconds, {
    position: placement.position ?? DEFAULT_MASCOT_POSITION,
    scale: scale ?? placement.scale ?? 1,
    expression: apiProps.expression ?? "warm",
    intensity: apiProps.intensity ?? idle ?? 1,
    speed: apiProps.timing?.speed ?? 1,
    gazeTarget,
    pointTarget: pointAt,
  });
  const ground = groundPlacement({ width, height }, {
    ...placement, position: choreography?.position ?? placement.position, scale: choreography?.scale ?? scale ?? placement.scale,
  }, anchors.ground);
  const anchored = Boolean(placement.position || choreography);
  const direction = placement.orientation === "mirrored" ? -1 : 1;
  const finalScale = scale ?? placement.scale ?? 1;
  const finalFocus = focus ?? placement.focus ?? { x: 0.5, y: 0.5 };
  const tx = width / 2 - finalFocus.x * CANVAS * finalScale * direction;
  const ty = height / 2 - finalFocus.y * CANVAS * finalScale;
  const unproject = anchored ? ground.unproject : (point: Vec2) => ({
    x: (point.x * width - tx) * direction / (finalScale || 1), y: (point.y * height - ty) / (finalScale || 1),
  });
  const gaze = choreography ? choreography.gaze : gazeTarget && { position: gazeTarget, influence: 1 };
  const gazeReference = gaze ? unproject(gaze.position) : undefined;
  const gazeDirection = gazeReference && gaze ? {
    x: clamp((gazeReference.x - anchors.faceCenter.x) / 340, -1, 1) * gaze.influence,
    y: clamp((gazeReference.y - anchors.faceCenter.y) / 340, -1, 1) * gaze.influence,
  } : apiProps.gaze;
  const point = choreography ? choreography.point : pointAt;
  const gesture = choreography?.gesture ?? apiProps.gesture ?? (wave !== undefined && wave > 0 ? "wave" : "none");
  const modular = redesigned && modularGesture ? sampleModularGesture(modularGesture, seconds, accessories) : undefined;
  const handPlates = resolveHandPlates(modular, modularHandPack);
  const modularArms = registerContactArms(modular, handPlates);
  const api: MascotPerformanceApi = {
    ...apiProps,
    gesture: gesture === "vanakkam" && !redesigned ? "none" : gesture,
    expression: choreography?.expression ?? apiProps.expression,
    gaze: gazeDirection,
    pointTarget: point ? unproject(point) : apiProps.pointTarget,
    gestureTime: choreography?.gesture === undefined ? apiProps.gestureTime : choreography.gestureTime,
    gestureDuration: choreography?.gesture === undefined ? apiProps.gestureDuration : choreography.gestureDuration,
    gestureStrength: choreography?.gesture === undefined ? apiProps.gestureStrength ?? wave ?? 1 : choreography.gestureStrength,
    intensity: choreography?.intensity ?? apiProps.intensity ?? idle ?? 1,
    idleIntensity: apiProps.idleIntensity ?? (choreography ? idle ?? 0.18 : undefined),
    timing: { ...apiProps.timing, speed: choreography?.speed ?? apiProps.timing?.speed },
  };
  if (modular) {
    api.gesture = modular.vanakkamTime === undefined ? "none" : "vanakkam";
    api.gestureDuration = 1;
    api.gestureTime = (modular.vanakkamTime ?? 0) / (api.timing?.speed || 1);
    api.gestureStrength = modular.intensity ?? 0;
    api.timing = { ...api.timing, speed: api.timing?.speed || 1, anticipation: 0 };
  }
  const state = resolvePerformance(appearanceState.localFrame, fps, api, {
    rig: redesigned ? redesignRig : RIG, durationInFrames: appearance?.duration === undefined ? durationInFrames - frame + appearanceState.localFrame : Math.round(appearance.duration * fps),
  });
  const faceFrames = appearance?.duration === undefined ? durationInFrames - Math.round((appearance?.at ?? 0) * fps)
    : Math.round(appearance.duration * fps);
  const face = facePose ?? (acting && sampleMascotActing(acting, seconds - actingAt, Math.max(0, (faceFrames - 1) / fps - actingAt)));
  const entranceScale = 0.965 + 0.035 * state.entrance;
  const entranceY = (1 - state.entrance) * 26 - (1 - state.exit) * 26;
  const stageScale = (anchored ? ground.scale : finalScale) * entranceScale * appearanceState.scale;
  const stageX = (anchored ? ground.x - stageScale * ground.direction * anchors.ground.x : tx) + appearanceState.offset.x;
  const stageY = (anchored ? ground.y - stageScale * anchors.ground.y : ty) + appearanceState.offset.y;
  const grade = lighting && [
    `brightness(${lighting.brightness ?? 1})`, `contrast(${lighting.contrast ?? 1})`,
    `saturate(${lighting.saturation ?? 1})`, `sepia(${clamp(lighting.warmth ?? 0, 0, 1)})`,
    lighting.key && `drop-shadow(${(lighting.key.from === "left" ? -4 : 4) * direction}px 0 5px color-mix(in srgb, ${lighting.key.color} ${clamp(lighting.key.opacity, 0, 1) * 100}%, transparent))`,
  ].filter(Boolean).join(" ");

  const bodyX = state.sway + state.davaraX * 0.35;
  const bodyY = state.bob + state.lift + entranceY + state.davaraY;
  const bodyTransform = `translate(${bodyX}px, ${bodyY}px) rotate(${state.tilt}deg) scale(${state.squashX}, ${state.squashY})`;
  const bodyStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    transformOrigin: `${anchors.ground.x}px ${anchors.ground.y}px`,
    transform: bodyTransform,
    filter: grade,
  };
  const floatingEffects = (layer: "behind" | "front") => accessories.map((accessory) => {
    const { anchor } = accessory;
    if (anchor.space === "hand" || (accessory.layer ?? "front") !== layer) return null;
    const sceneRelative = anchor.space === "scene";
    const position = sceneRelative
      ? { x: anchor.position.x * width, y: anchor.position.y * height }
      : { x: stageX + anchor.position.x * stageScale * direction, y: stageY + anchor.position.y * stageScale };
    return <MascotAccessoryView key={accessory.id} accessory={accessory} seconds={seconds}
      position={position} scale={sceneRelative ? 1 : stageScale} cinematic={cinematic} polish={polish} />;
  });
  const redesignFace = () => <>
    <RedesignPlate name="tumbler" />
    <RedesignPlate name="coffee" />
    <MascotRedesignFace realismReview={realismReview} pose={face ?? legacyFacePose(state.expression)} blink={state.blinkOpen}
      legacy={face ? undefined : state.expression}
      gaze={face ? actingGaze(face, state.secondaryGaze ? {
        x: (gazeDirection?.x ?? 0) + state.secondaryGaze.x,
        y: (gazeDirection?.y ?? 0) + state.secondaryGaze.y,
      } : gazeDirection) : { x: state.expression.pupilX, y: state.expression.pupilY }} />
  </>;
  const optics = cinematic && accessories.some((a) => a.kind === "magnifier" && a.anchor.space === "hand")
    ? <div style={{ position: "absolute", inset: 0 }}>
      <RedesignPlate name="davara-back" />
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${state.peek}px)` }}>{redesignFace()}</div>
      <RedesignPlate name="davara-front" />
    </div> : undefined;
  const reflection = cinematic ? accessories.find((a) => a.kind === "bulb" && a.anchor.space !== "hand" && sampleAccessory(a, seconds)) : undefined;
  const emission = reflection ? bulbEmission(seconds - reflection.at, polish) * (sampleAccessory(reflection, seconds)?.opacity ?? 0) : 0;
  const bulbAtLeft = reflection?.anchor.space === "mascot" ? reflection.anchor.position.x < anchors.faceCenter.x
    : reflection?.anchor.space === "scene" && (reflection.anchor.position.x * width < stageX + anchors.faceCenter.x * stageScale * direction) === (direction > 0);
  const leg = (side: "L" | "R") => {
    const hip = anchors[side === "L" ? "hipL" : "hipR"];
    const suffix = side === "L" ? "left" : "right";
    const idleAngle = side === "L" ? state.legL : state.legR;
    const walk = redesigned ? api.walk : undefined;
    const plant = Math.max(smoothstep(0, .16, state.greeting), walk?.weight ?? 0);
    if (plant <= 0) {
      return <Pivot x={hip.x} y={hip.y} rotate={idleAngle} zIndex={20}>
        {redesigned ? <><RedesignPlate name={`leg-${suffix}`} /><RedesignPlate name={`foot-${suffix}`} /></>
          : <LayerImage assetId={`CC01-RECON-LEG-${side}-01`} />}
      </Pivot>;
    }
    const offset = walk?.[suffix] ?? { x: 0, y: 0 };
    const ankle = { x: hip.x, y: 829 };
    const transformLegPoint = (point: Vec2) => {
      const idle = rotateAround(point, hip, idleAngle * (1 - plant));
      const local = rotateAround({
        x: anchors.ground.x + (idle.x - anchors.ground.x) * state.squashX,
        y: anchors.ground.y + (idle.y - anchors.ground.y) * state.squashY,
      }, anchors.ground, state.tilt);
      return { x: local.x + bodyX, y: local.y + bodyY };
    };
    const root = transformLegPoint(hip);
    const looseAnkle = transformLegPoint(ankle);
    const planted = {
      x: lerp(looseAnkle.x, ankle.x, plant) + offset.x,
      y: lerp(looseAnkle.y, ankle.y, plant) + offset.y,
    };
    const shaft = ankle.y - hip.y;
    // Cancel the parent transform, then stretch between the moving hip and
    // the independently anchored ankle in stage reference space.
    return <div style={{ position: "absolute", inset: 0, zIndex: 20, transformOrigin: bodyStyle.transformOrigin,
      transform: `scale(${1 / state.squashX}, ${1 / state.squashY}) rotate(${-state.tilt}deg) translate(${-bodyX}px, ${-bodyY}px)` }}>
      <RedesignPlate name={`leg-${suffix}`} style={{ transformOrigin: `${hip.x}px ${hip.y}px`,
        transform: `translate(${root.x - hip.x}px, ${root.y - hip.y}px)
          matrix(1, 0, ${(planted.x - root.x) / shaft}, ${(planted.y - root.y) / shaft}, 0, 0)` }} />
      <RedesignPlate name={`foot-${suffix}`} style={{ transformOrigin: `${ankle.x}px ${ankle.y}px`,
        transform: `translate(${planted.x - ankle.x}px, ${planted.y - ankle.y}px)
          rotate(${(state.tilt + idleAngle) * (1 - plant)}deg)
          scale(${lerp(state.squashX, 1, plant)}, ${lerp(state.squashY, 1, plant)})` }} />
    </div>;
  };

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", zIndex, pointerEvents: "none" }}>
      {background}
      {appearanceState.visible && <div style={{ position: "absolute", inset: 0,
        opacity: clamp(placement.opacity ?? 1, 0, 1) * state.entrance * state.exit * appearanceState.opacity }}>
        {floatingEffects("behind")}
        <div style={{ ...stageStyle, transform: `translate(${stageX}px, ${stageY}px) scale(${stageScale * direction}, ${stageScale})` }}>
          {showShadow && lighting?.shadow !== false ? <MascotShadow bob={state.bob} settings={lighting?.shadow} ground={anchors.ground} /> : null}
          <div style={bodyStyle}>
            {redesigned ? <>
              <RedesignPlate name="davara-back" style={{ zIndex: 10 }} />
              <div style={{ position: "absolute", inset: 0, zIndex: 31, transform: `translateY(${state.peek}px)` }}>
                {redesignFace()}
                <MascotSteam frame={frame} fps={fps} intensity={state.steamIntensity} uid={uid} rim={anchors.rimCenter} />
              </div>
              <RedesignPlate name="davara-front" style={{ zIndex: 70 }} />
            </> : <>
              {/* The visible davara is registered as one shell. The nested tumbler
                  slides behind the curved front lip during the peek. */}
              <LayerImage assetId={VESSEL} style={{
                clipPath: state.peek === 0 ? undefined : 'path("M 0 443 H 343 L 359 543 Q 366 554 379 558 C 440 573 575 578 646 556 Q 656 553 663 542 L 679 443 H 1024 V 1024 H 0 Z")',
              }} />
              <div style={{
                position: "absolute", inset: 0, zIndex: 31,
                clipPath: state.peek === 0 ? undefined : 'path("M 0 0 H 1024 V 445 H 677 L 666 542 Q 660 556 647 560 C 575 582 440 577 377 562 Q 362 558 356 545 L 343 445 H 0 Z")',
              }}>
                <div style={{ position: "absolute", inset: 0, transform: `translateY(${state.peek}px)` }}>
                  {state.peek !== 0 ? <LayerImage assetId={BASE} style={{ clipPath: "inset(0 0 446px 0)" }} /> : null}
                  <MascotFace state={state} uid={uid} acting={face} gaze={gazeDirection} />
                  <MascotSteam frame={frame} fps={fps} intensity={state.steamIntensity} uid={uid} />
                </div>
              </div>
            </>}
            {leg("L")}
            {leg("R")}
            <ArmRig redesigned={redesigned} side="L" state={state} accessories={accessories} seconds={seconds}
              cinematic={cinematic} polish={polish} optics={optics} active={modularArms?.L} plate={handPlates.L} preserveContact={!!modular?.contact}
              refined={redesigned && modularHandPack?.finish === "refined"} />
            <ArmRig redesigned={redesigned} side="R" state={state} accessories={accessories} seconds={seconds}
              cinematic={cinematic} polish={polish} optics={optics} active={modularArms?.R} plate={handPlates.R} preserveContact={!!modular?.contact}
              refined={redesigned && modularHandPack?.finish === "refined"} />
            {redesigned && state.greeting > 0 && <>
              {cinematic ? <CinematicGreeting close={state.greeting} polish={polish} wrists={{
                L: deformArmPoint(redesignRig.armL.wrist, redesignRig.armL, armAngles("L", state)),
                R: deformArmPoint(redesignRig.armR.wrist, redesignRig.armR, armAngles("R", state)),
              }} /> : <MascotVanakkam close={state.greeting} uid={uid} />}
              <RedesignPlate name="davara-front" style={{ zIndex: 82, opacity: polish ? smoothstep(.035, .38, state.greeting) : undefined,
                ...(modularHandPack?.finish === "refined" && cinematic
                  ? { maskImage: "radial-gradient(ellipse 48px 45px at 320px 567px, black 55%, transparent 100%), radial-gradient(ellipse 48px 45px at 705px 567px, black 55%, transparent 100%)" }
                  : { clipPath: cinematic ? 'path("M 255 540 H 350 V 618 H 255 Z M 675 540 H 770 V 618 H 675 Z")'
                    : 'path("M 278 540 H 350 V 593 H 278 Z M 675 540 H 745 V 593 H 675 Z")' }) }} />
            </>}
            {emission > 0 && <RedesignPlate name="tumbler" style={{ zIndex: 76, opacity: emission * (polish ? .48 : .34),
              filter: polish ? "sepia(1) saturate(2.5) brightness(1.44)" : "sepia(1) saturate(2.3) brightness(1.42)",
              mixBlendMode: polish ? "screen" : undefined,
              maskImage: polish
                ? `radial-gradient(ellipse 94px 125px at ${bulbAtLeft ? 352 : 674}px 431px, #000b, #0004 54%, transparent)`
                : `radial-gradient(ellipse 75px 150px at ${bulbAtLeft ? 368 : 650}px 468px, #000a, transparent)`,
              transform: `translateY(${state.peek}px)` }} />}
          </div>
        </div>
        {floatingEffects("front")}
      </div>}
      {foreground}
    </div>
  );
}
