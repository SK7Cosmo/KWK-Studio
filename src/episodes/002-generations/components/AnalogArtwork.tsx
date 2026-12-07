import { useId, useState, type ReactNode } from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { resolveAnalogArtwork } from "../artwork/artwork";
import { cameraTransform, type CameraOptions } from "./SceneCanvas";

const grades = {
  village: { backing: "#231e16", filter: "saturate(.88) contrast(1.03) brightness(1.02)", light: "#f3d39a" },
  town: { backing: "#252827", filter: "saturate(.91) contrast(1.04) brightness(1.06)", light: "#e9cf9e" },
  home: { backing: "#222a28", filter: "saturate(.86) contrast(1.04) brightness(1.07)", light: "#c6e0d7" },
};

type Grade = keyof typeof grades;

type ArtworkBoxProps = {
  assetId: string;
  x: number;
  y: number;
  width: number;
  height: number;
  grade: Grade;
  fit?: "contain" | "cover";
  onMissing?: () => void;
  fallback?: ReactNode;
};

export function ArtworkBox(props: ArtworkBoxProps) {
  return <ArtworkImage key={props.assetId} {...props} />;
}

function ArtworkImage({ assetId, x, y, width, height, grade, fit = "contain", onMissing, fallback }: ArtworkBoxProps) {
  const asset = resolveAnalogArtwork(assetId);
  const [failed, setFailed] = useState(false);
  if (!asset || failed) return fallback ?? null;

  return (
    <foreignObject x={x} y={y} width={width} height={height} style={{ pointerEvents: "none" }}>
      <Img
        src={staticFile(asset.path)}
        alt=""
        maxRetries={0}
        onError={() => {
          setFailed(true);
          onMissing?.();
        }}
        style={{ display: "block", width: "100%", height: "100%", objectFit: asset.visibleProviderMark ? "contain" : fit,
          filter: grades[grade].filter }}
      />
    </foreignObject>
  );
}

type ArtworkShotProps = {
  assetId: string;
  grade: Grade;
  camera: CameraOptions;
  fallback: ReactNode;
  children?: ReactNode;
};

export function ArtworkShot(props: ArtworkShotProps) {
  return <ArtworkShotContent key={props.assetId} {...props} />;
}

export function PlateScreen({ points, color, children }: { points: string; color: string; children?: ReactNode }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip = useId();
  return (
    <g clipPath={`url(#${clip})`}>
      <defs><clipPath id={clip}><polygon points={points} /></clipPath></defs>
      {children}
      <polygon points={points} fill={color} opacity={0.09 + Math.sin(frame / fps * 6) * 0.025} />
      <g transform={`translate(0 ${frame % 8})`} opacity={0.16}>
        {Array.from({ length: 60 }, (_, i) => <rect key={i} y={i * 8 + 220} width={1920} height={1.3} fill="#172824" />)}
      </g>
    </g>
  );
}

function ArtworkShotContent({ assetId, grade, camera, fallback, children }: ArtworkShotProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lightId = useId();
  const [failed, setFailed] = useState(false);
  const asset = resolveAnalogArtwork(assetId);
  if (!asset || failed) return fallback;

  const { backing, light } = grades[grade];
  const preserveBounds = Boolean(asset.visibleProviderMark);
  const transform = preserveBounds ? undefined : cameraTransform(frame, fps, camera).transform;

  return (
    <g>
      <rect width={1920} height={1080} fill={backing} />
      <g transform={transform}>
        <ArtworkBox assetId={assetId} x={0} y={0} width={1920} height={1080} grade={grade} fit="cover" onMissing={() => setFailed(true)} />
        {children}
      </g>
      {!preserveBounds && <g>
        <defs>
          <radialGradient id={lightId} cx="46%" cy="38%" r="67%">
            <stop offset="0%" stopColor={light} stopOpacity={0.07} />
            <stop offset="60%" stopColor={light} stopOpacity={0} />
            <stop offset="100%" stopColor={backing} stopOpacity={0.28} />
          </radialGradient>
        </defs>
        <rect width={1920} height={1080} fill={`url(#${lightId})`} />
      </g>}
    </g>
  );
}
