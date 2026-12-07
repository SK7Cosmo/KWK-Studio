import type { CSSProperties } from "react";
import { Img, staticFile } from "remotion";
import { davaraAspect, davaraSprites, tumblerAspect, tumblerSprites, type SpriteSpec } from "./davara-sprites";

function spriteUrl(spec: SpriteSpec) {
  return staticFile(spec.file);
}

type MascotSpriteProps = {
  spec: SpriteSpec;
  width: number;
  moodOpacity: number;
  style?: CSSProperties;
};

function MascotSprite({ spec, width, moodOpacity, style }: MascotSpriteProps) {
  const height = width * spec.height / spec.width;
  return (
    <Img
      src={spriteUrl(spec)}
      style={{
        position: "absolute",
        left: 0,
        bottom: 0,
        width,
        height,
        objectFit: "contain",
        opacity: moodOpacity,
        ...style,
      }}
    />
  );
}

export type TumblerProps = {
  x: number;
  bottom: number;
  width: number;
  mood?: keyof typeof tumblerSprites;
  rotation?: number;
  squash?: number;
  armLift?: number;
  legKick?: number;
  opacity?: number;
};

export function Tumbler({
  x, bottom, width, mood = "happy", rotation = 0, squash = 1, armLift = 0, legKick = 0, opacity = 1,
}: TumblerProps) {
  const { width: sw, height: sh } = tumblerAspect(mood);
  const height = width * sh / sw;
  const armColor = "#5F3A22";
  const shoulderY = height * 0.42;
  const shoulder = width * 0.52;
  const lift = armLift * height * 0.34;
  const flail = Math.sin(armLift * Math.PI) * 8;
  const kick = legKick * width * 0.34;

  return (
    <div style={{
      position: "absolute",
      left: x - width / 2,
      bottom,
      width,
      height,
      opacity,
      transform: `scaleX(${squash}) scaleY(${1 / squash}) rotate(${rotation}deg)`,
      transformOrigin: "50% 100%",
    }}>
      <MascotSprite spec={tumblerSprites[mood]} width={width} moodOpacity={1} />
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}
        style={{ position: "absolute", left: 0, bottom: 0, overflow: "visible" }}>
        <g fill="none" stroke={armColor} strokeWidth={Math.max(3, width * 0.055)} strokeLinecap="round">
          <path d={`M${shoulder} ${shoulderY} Q${shoulder + width * 0.16 - flail} ${shoulderY - lift * 0.5} ${shoulder + width * 0.15 - flail} ${shoulderY - lift}`} />
          <path d={`M${width - shoulder} ${shoulderY} Q${width - shoulder - width * 0.16 + flail} ${shoulderY - lift * 0.5} ${width - shoulder - width * 0.15 + flail} ${shoulderY - lift}`} />
        </g>
        <g fill={armColor}>
          <circle cx={shoulder + width * 0.15 - flail} cy={shoulderY - lift} r={width * 0.07} />
          <circle cx={width - shoulder - width * 0.15 + flail} cy={shoulderY - lift} r={width * 0.07} />
        </g>
        <g fill="none" stroke={armColor} strokeWidth={Math.max(3, width * 0.055)} strokeLinecap="round">
          <path d={`M${width * 0.5} ${height} Q${width * 0.5 - width * 0.13 - kick} ${height} ${width * 0.5 - width * 0.13 - kick} ${height + height * 0.22 + kick}`}
            style={{ opacity: legKick === 0 ? 0 : 1 }} />
          <path d={`M${width * 0.5} ${height} Q${width * 0.5 + width * 0.13 + kick} ${height} ${width * 0.5 + width * 0.13 + kick} ${height + height * 0.22 + kick}`}
            style={{ opacity: legKick === 0 ? 0 : 1 }} />
        </g>
      </svg>
    </div>
  );
}

export type DavaraProps = {
  x: number;
  bottom: number;
  width: number;
  mood?: keyof typeof davaraSprites;
  frontBand?: number;
  opacity?: number;
};

export function Davara({
  x, bottom, width, mood = "happy", frontBand = 0, opacity = 1,
}: DavaraProps) {
  const { width: sw, height: sh } = davaraAspect(mood);
  const height = width * sh / sw;
  const clip = frontBand > 0 && frontBand < 1
    ? { clipPath: `inset(${(1 - frontBand) * 100}% 0 0 0)` }
    : undefined;
  return (
    <div style={{
      position: "absolute",
      left: x - width / 2,
      bottom,
      width,
      height,
      opacity,
      ...clip,
    }}>
      <MascotSprite spec={davaraSprites[mood]} width={width} moodOpacity={1} />
    </div>
  );
}
