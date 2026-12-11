import type { ReactNode } from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import pack from "../../public/shared/artwork/environments/koffee-corner/v1/manifest.json";

type Plate = keyof typeof pack.assets;
export type EnvironmentGrade = "original" | "cool";
export type EnvironmentCamera = { x: number; y: number; zoom: number; slide?: number };
export const roomFraming = {
  wide: { x: 960, y: 540, zoom: 1 },
  medium: { x: 1610, y: 765, zoom: 1.15 },
  close: { x: 1750, y: 724, zoom: 1.47 },
} satisfies Record<string, EnvironmentCamera>;

export function EnvironmentArtwork({ plate, x, y, width, filter }: {
  plate: Plate; x: number; y: number; width: number; filter?: string;
}) {
  const asset = pack.assets[plate];
  const crop = asset.presentationBounds;
  const scale = width / crop.width;
  return <div style={{ position: "absolute", left: x, top: y, width, height: crop.height * scale,
    overflow: "hidden", filter }}>
    <Img src={staticFile(asset.path)} alt="" style={{ position: "absolute", left: -crop.x * scale,
      top: -crop.y * scale, width: asset.width * scale, height: asset.height * scale }} />
  </div>;
}

export function EnvironmentBackdrop({ plate, grade = "original", drift = 0 }: {
  plate: "E01" | "E07"; grade?: EnvironmentGrade; drift?: number;
}) {
  const room = plate === "E01";
  return <AbsoluteFill style={{ background: room ? "#32261d" : "#091e2e" }}>
    <Img src={staticFile(pack.assets[plate].path)} alt="" style={{
      width: "100%", height: "100%", objectFit: room ? "fill" : "cover",
      transformOrigin: room ? "94% 92%" : "50% 45%",
      transform: `scale(${1 + drift})`,
      filter: grade === "cool" ? room ? "saturate(.79) sepia(.10) hue-rotate(8deg) brightness(.87)" : "saturate(.88)" : undefined,
    }} />
  </AbsoluteFill>;
}

export function TableContact({ x, y, width, depth, strength = .58 }: {
  x: number; y: number; width: number; depth: number; strength?: number;
}) {
  return <div style={{ position: "absolute", left: x - width / 2, top: y - depth / 2, width, height: depth,
    borderRadius: "50%", opacity: strength, background: "radial-gradient(ellipse, #1b110e 8%, #1b110e66 55%, transparent 72%)" }} />;
}

/** All set pieces and the performer share the same ground-plane transform. */
export function CinematicEnvironment({ grade = "cool", camera = roomFraming.wide, tabletopOnly = false,
  midground, performance, foreground, atmosphere, backgroundDrift = 0 }: {
  grade?: EnvironmentGrade; camera?: EnvironmentCamera; tabletopOnly?: boolean; backgroundDrift?: number;
  midground?: ReactNode; performance?: ReactNode; foreground?: ReactNode; atmosphere?: ReactNode;
}) {
  const { x, y, zoom, slide = 0 } = camera;
  const gradeTable = grade === "cool" ? "saturate(.8) brightness(.91)" : undefined;
  return <AbsoluteFill style={{ background: "#2b1a14", overflow: "hidden" }}>
    {!tabletopOnly && <EnvironmentBackdrop plate="E01" grade={grade} drift={backgroundDrift} />}
    <AbsoluteFill style={{ transformOrigin: `${x}px ${y}px`, transform: `translateX(${slide}px) scale(${zoom})` }}>
      <EnvironmentArtwork plate="E02" x={82} y={tabletopOnly ? 589 : 636} width={1644} filter={gradeTable} />
      {midground}
      {performance}
      {foreground}
      {atmosphere}
    </AbsoluteFill>
  </AbsoluteFill>;
}
