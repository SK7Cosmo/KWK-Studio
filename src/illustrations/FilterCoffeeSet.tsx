import { useId } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { fadeAtFrame, progressAtFrame, seededUnit } from "../utils/timing";
import { secondsToFrames } from "../utils/video";

export type FilterCoffeePalette = {
  darkMetal: string;
  midMetal: string;
  gold: string;
  lightMetal: string;
  specular: string;
  coffee: string;
  crema: string;
  foam: string;
  steam: string;
  shadow: string;
};

const polishedBrass: FilterCoffeePalette = {
  darkMetal: "#4d2a12", midMetal: "#a96528", gold: "#dba957", lightMetal: "#f6d28a",
  specular: "#fff1ca", coffee: "#613117", crema: "#c17f43", foam: "#f0c18b",
  steam: "#fff1d5", shadow: "#21100d",
};
const materials = {
  polishedBrass,
  agedBrass: { ...polishedBrass, darkMetal: "#41321a", midMetal: "#856234", gold: "#b08a4f",
    lightMetal: "#d4b87c", specular: "#ebd8aa" },
  copper: { ...polishedBrass, darkMetal: "#49251d", midMetal: "#97462c", gold: "#c7784d",
    lightMetal: "#e9ae7d", specular: "#ffe1bd" },
};

export type FilterCoffeeSetProps = {
  material?: keyof typeof materials;
  palette?: Partial<FilterCoffeePalette>;
  coffeeLevel?: number;
  froth?: number;
  steamIntensity?: number;
  steamOpacity?: number;
  steamSpeed?: number;
  highlightIntensity?: number;
  shadowIntensity?: number;
  position?: readonly [number, number];
  scale?: number;
  duration?: number;
  reveal?: "none" | "fade" | "settle";
  revealDuration?: number;
};

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const davaraBody = "M-149-63C-146-40-124-15-84-8C-39 2 39 2 84-8C123-15 146-40 149-63Z";
const tumblerBody = "M-75-191C-74-157-62-100-54-66C-50-49-27-42 0-42C27-42 50-49 54-66C62-100 74-157 75-191Z";
const bubbles = Array.from({ length: 60 }, (_, index) => {
  const theta = seededUnit(62, index * 4) * 2 * Math.PI;
  const radial = .2 + .75 * Math.sqrt(seededUnit(62, index * 4 + 1));
  return {
    x: Math.cos(theta) * radial,
    y: Math.sin(theta) * radial,
    radius: .26 + 1.12 * seededUnit(62, index * 4 + 2) ** 2,
    opacity: .16 + .56 * seededUnit(62, index * 4 + 3),
  };
});

export function FilterCoffeeSet({
  material = "polishedBrass", palette, coffeeLevel = .83, froth = .5, steamIntensity = .75,
  steamOpacity = .66, steamSpeed = 1, highlightIntensity = .78, shadowIntensity = .76,
  position = [0, 0], scale = 1, duration = 4, reveal = "none", revealDuration = .65,
}: FilterCoffeeSetProps = {}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const id = useId();
  const url = (key: string) => `url(#${id}-${key})`;
  const color = { ...materials[material], ...palette };
  const level = clamp01(coffeeLevel);
  const foam = clamp01(froth);
  const highlight = clamp01(highlightIntensity);
  const shadow = clamp01(shadowIntensity);
  const total = Math.max(0, secondsToFrames(duration, fps));
  const entrance = reveal === "none" ? 1 : progressAtFrame(frame, {
    duration: Math.min(total, Math.max(0, secondsToFrames(revealDuration, fps))), easing: "outCubic",
  });
  const lift = reveal === "settle" ? -7 * (1 - entrance) : 0;
  const steamTime = frame / fps * Math.max(0, steamSpeed);
  const steamEnvelope = total > 0 ? fadeAtFrame(frame, {
    duration: Math.min(fps * .6, total / 4),
  }, { delay: Math.max(0, total - fps * .55), duration: Math.min(fps * .55, total) }) : 0;
  const surfaceY = -175 - 13 * level;
  const surfaceWidth = 64 + level * 4;

  return <g aria-hidden="true" transform={`translate(${position[0]} ${position[1]}) scale(${scale})`} opacity={entrance}>
    <defs>
      <linearGradient id={`${id}-metal`}>
        <stop stopColor={color.darkMetal} />
        <stop offset=".13" stopColor={color.midMetal} />
        <stop offset=".24" stopColor={color.lightMetal} />
        <stop offset=".37" stopColor={color.gold} />
        <stop offset=".58" stopColor={color.midMetal} />
        <stop offset=".71" stopColor={color.darkMetal} />
        <stop offset=".84" stopColor={color.gold} />
        <stop offset=".94" stopColor={color.lightMetal} />
        <stop offset="1" stopColor={color.midMetal} />
      </linearGradient>
      <linearGradient id={`${id}-shade`} x2="0" y2="1">
        <stop stopColor={color.darkMetal} stopOpacity=".2" />
        <stop offset=".33" stopColor={color.darkMetal} stopOpacity="0" />
        <stop offset=".77" stopColor={color.darkMetal} stopOpacity=".25" />
        <stop offset="1" stopColor={color.darkMetal} stopOpacity=".68" />
      </linearGradient>
      <linearGradient id={`${id}-rim`} x1="0" y1="0" x2=".2" y2="1">
        <stop stopColor={color.lightMetal} />
        <stop offset=".38" stopColor={color.midMetal} />
        <stop offset=".72" stopColor={color.gold} />
        <stop offset="1" stopColor={color.lightMetal} />
      </linearGradient>
      <radialGradient id={`${id}-bowl`} cx=".49" cy=".62" r=".65">
        <stop stopColor={color.darkMetal} />
        <stop offset=".46" stopColor={color.midMetal} />
        <stop offset=".78" stopColor={color.gold} />
        <stop offset=".93" stopColor={color.lightMetal} />
        <stop offset="1" stopColor={color.midMetal} />
      </radialGradient>
      <radialGradient id={`${id}-liquid`} cx=".33" cy=".32" r=".76">
        <stop stopColor={color.crema} />
        <stop offset=".59" stopColor={color.crema} />
        <stop offset="1" stopColor={color.coffee} />
      </radialGradient>
      <radialGradient id={`${id}-contact`}>
        <stop stopColor={color.shadow} stopOpacity=".95" />
        <stop offset=".57" stopColor={color.shadow} stopOpacity=".62" />
        <stop offset="1" stopColor={color.shadow} stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-glint`}>
        <stop stopColor={color.specular} stopOpacity="0" />
        <stop offset=".35" stopColor={color.specular} stopOpacity=".56" />
        <stop offset=".66" stopColor={color.specular} stopOpacity=".15" />
        <stop offset="1" stopColor={color.specular} stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${id}-vapor`} x1="0" y1="1" x2=".2" y2="0">
        <stop stopColor={color.steam} stopOpacity=".28" />
        <stop offset=".31" stopColor={color.steam} stopOpacity=".78" />
        <stop offset=".72" stopColor={color.steam} stopOpacity=".37" />
        <stop offset="1" stopColor={color.steam} stopOpacity="0" />
      </linearGradient>
      <filter id={`${id}-soft`} x="-.4" y="-.3" width="1.8" height="1.6">
        <feGaussianBlur stdDeviation="1.65" />
      </filter>
      <clipPath id={`${id}-mouth`}><ellipse cy="-191" rx="71" ry="22.5" /></clipPath>
      <clipPath id={`${id}-surface`}><ellipse cy={surfaceY} rx={surfaceWidth} ry="20.5" /></clipPath>
    </defs>
    <ellipse cx="13" cy="0" rx="177" ry="28" fill={url("contact")} opacity={shadow * .84} />
    <ellipse cy="-7" rx="129" ry="13" fill={url("contact")} opacity={shadow} />
    <g transform={`translate(0 ${lift})`}>
      <path d={davaraBody} fill={url("metal")} />
      <path d={davaraBody} fill={url("shade")} />
      <path d="M-123-32C-80-7 64-5 118-33M-90-11C-35 .5 37 .5 89-11"
        fill="none" stroke={color.lightMetal} strokeWidth="1.15" opacity={highlight * .43} />
      <ellipse cy="-63" rx="149" ry="38" fill={url("rim")} stroke={color.darkMetal} strokeWidth="1.4" />
      <ellipse cy="-63" rx="140" ry="33" fill={url("bowl")} stroke={color.midMetal} strokeWidth="1" />
      <path d="M-145-65C-136-107 130-110 145-65M-146-60C-108-21 94-16 144-60"
        fill="none" stroke={url("glint")} strokeWidth="2.7" opacity={highlight} />
      <path d="M-124-56C-100-38-66-35-44-36M45-40C79-40 114-53 129-63"
        fill="none" stroke={color.lightMetal} strokeWidth="1.4" opacity={highlight * .32} />
      <ellipse cx="6" cy="-47" rx="82" ry="26" fill={url("contact")} opacity={shadow} />
      <ellipse cy="-47" rx="58" ry="15" fill={url("contact")} opacity={shadow * .8} />
      <path d={tumblerBody} fill={url("metal")} stroke={color.darkMetal} strokeWidth="1.2" />
      <path d={tumblerBody} fill={url("shade")} />
      <path d="M-58-176C-57-149-54-123-49-102C-46-118-47-155-46-174Z"
        fill={url("glint")} opacity={highlight * .9} />
      <path d="M52-170C53-142 48-114 44-102C53-121 59-158 61-173Z"
        fill={color.specular} opacity={highlight * .22} />
      <g fill="none">
        <path d="M-70-166C-42-147 38-147 70-166M-56-83C-39-67 39-67 56-83M-53-71C-35-55 35-55 53-71"
          stroke={color.darkMetal} strokeWidth="1.25" opacity=".55" />
        <path d="M-70-164C-42-145 38-145 70-164M-56-81C-39-65 39-65 56-81M-53-69C-35-53 35-53 53-69"
          stroke={color.lightMetal} strokeWidth="1.15" opacity={highlight * .7} />
        <path d="M-51-61C-40-46 26-41 51-61" stroke={url("glint")} strokeWidth="2.4" opacity={highlight} />
      </g>
      <ellipse cy="-191" rx="76" ry="26.1" fill={url("rim")} stroke={color.darkMetal} strokeWidth="1.3" />
      <ellipse cy="-191" rx="71" ry="22.5" fill={color.darkMetal} stroke={color.midMetal} strokeWidth=".85" />
      {level > 0 && <g clipPath={url("mouth")}>
        <ellipse cy={surfaceY} rx={surfaceWidth} ry="20.5" fill={url("liquid")} />
        <g clipPath={url("surface")}>
          <g transform={`translate(0 ${surfaceY})`} opacity={foam}>
            <path d="M-69 4C-47-21 19-23 57-8C29-17-9-14-24-6C-42 4-56 6-69 4Z"
              fill={color.foam} opacity=".62" />
            <path d="M-60 8C-23 15 29 14 62-5C43 16 3 23-41 16Z" fill={color.foam} opacity=".44" />
            {bubbles.slice(0, Math.round(bubbles.length * foam)).map(({ x, y, radius, opacity }, index) => (
              <ellipse key={index} cx={x * surfaceWidth} cy={y * 20} rx={radius * 1.12} ry={radius * .65}
                fill={index % 4 === 0 ? color.coffee : color.foam} opacity={opacity} />
            ))}
          </g>
        </g>
      </g>}
      <path d="M-72-193C-56-227 56-223 73-194M-73-188C-45-158 37-159 73-188"
        fill="none" stroke={url("glint")} strokeWidth="2.25" opacity={highlight} />
      <path d="M-66-180C-42-166-9-166 11-169" fill="none" stroke={color.specular}
        strokeWidth="1" strokeLinecap="round" opacity={highlight * .58} />
      {level > 0 && steamEnvelope > 0 && <g fill="none" stroke={url("vapor")} strokeLinecap="round"
        opacity={steamEnvelope * clamp01(steamOpacity)}>
        {Array.from({ length: 4 }, (_, index) => {
          const strength = clamp01(steamIntensity) * 4 - index;
          if (strength <= 0) return null;
          const life = (steamTime * (.27 + .026 * index) + index * .24 + .11) % 1;
          const sway = Math.sin(steamTime * 1.8 + index * 1.45) * (9 + life * 13);
          const x = (index - 1.5) * 10 + sway * .17;
          const y = -195 - life * 38;
          const reach = 48 + life * 42;
          const path = `M${x} ${y}C${x - 13 + sway} ${y - reach * .24} ${x + 22 + sway} ${y - reach * .47} ${x + 12 + sway} ${y - reach * .63}S${x - 17 + sway} ${y - reach * .91} ${x + sway * 1.6} ${y - reach}`;
          return <g key={index} opacity={Math.sin(life * Math.PI) ** 1.4 * clamp01(strength)}>
            <path d={path} strokeWidth={6.8 + life * 5} opacity=".65" filter={url("soft")} />
            <path d={path} strokeWidth={1.25 + life * 1.65} opacity=".47" />
          </g>;
        })}
      </g>}
    </g>
  </g>;
}
