import { useId, type ReactNode } from "react";
import { seededUnit, smoothstep, type Vec2 } from "./mascot-animation";
import { type AccessoryKind, type MascotAccessory, sampleAccessory } from "./mascot-accessories";
import { CinematicFloatingArt } from "./MascotCinematicArtwork";

type Art = { color: string; grip?: Vec2; draw: (id: string, progress: number) => ReactNode };

const diamond = "M0 -12 Q2 -2 12 0 Q2 2 0 12 Q-2 2 -12 0 Q-2 -2 0 -12Z";

const expressionArt: Partial<Record<AccessoryKind, Art>> = {
  thought: {
    color: "#365e56",
    draw: (_id, elapsed) => [[20, 69, 8], [47, 54, 10], [77, 35, 12]].map(([x, y, r], index) =>
      <circle key={x} cx={x} cy={y} r={r} fill="currentColor" stroke="#fff2d6" strokeWidth="2.3"
        opacity={smoothstep(index * .15, index * .15 + .16, elapsed)} />),
  },
  question: {
    color: "#754326",
    draw: () => <g stroke="#fff2d6" strokeWidth="3" paintOrder="stroke fill">
      <path d="M27 34C25 8 77 9 76 34c0 18-22 20-22 34H43c0-19 22-21 22-34
        0-13-25-13-26 0Z" fill="currentColor" />
      <circle cx="49" cy="85" r="6" fill="currentColor" />
    </g>,
  },
  sparkles: {
    color: "#ffc95f",
    draw: (_id, elapsed) => [[50, 36, 1.9], [20, 67, .95], [81, 61, 1.1]].map(([x, y, size], index) => {
      const open = smoothstep(index * .10, index * .10 + .20, elapsed);
      return <path key={x} d={diamond} fill="currentColor" stroke="#805026" strokeWidth="1.1"
        opacity={open} transform={`translate(${x} ${y}) scale(${size * (.55 + open * .45)})`} />;
    }),
  },
  exclamation: {
    color: "#a36540",
    draw: () => <g fill="currentColor" stroke="#f9e8c5" strokeWidth="2" paintOrder="stroke fill">
      <path d="M43 21q7-8 14 0l-3 40h-8Z" /><circle cx="50" cy="78" r="6.5" />
    </g>,
  },
};

const art: Record<AccessoryKind, Art> = {
  bulb: {
    color: "#ffd575",
    draw: (id) => <>
      <defs>
        <radialGradient id={id}>
          <stop stopColor="currentColor" stopOpacity=".68" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="42" r="64" fill={`url(#${id})`} />
      <path d="M39 69C39 58 27 54 27 39a23 23 0 1 1 46 0c0 15-12 19-12 30Z" fill="currentColor" stroke="#fff4cf" strokeWidth="2" />
      <path d="M45 68V49l-5-6 10 3 10-3-5 6v19" stroke="#a76b32" fill="none" />
      <path d="M38 70h24v12l-6 8H44l-6-8Z" fill="#67432d" stroke="currentColor" strokeWidth="2" />
      <path d="M40 77h20m-17 6h14M50 7V0M22 16l-6-6M78 16l6-6M15 40H6m79 0h9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </>,
  },
  question: {
    color: "#e8ba81",
    draw: () => <>
      <path d="M25 33C27 10 72 8 74 34c2 19-25 20-25 34" fill="none" stroke="currentColor" strokeWidth="11" strokeLinecap="round" />
      <circle cx="49" cy="85" r="6" fill="currentColor" />
    </>,
  },
  sparkles: {
    color: "#ffe19c",
    draw: () => <g fill="currentColor">
      <path d={diamond} transform="translate(53 42) scale(2)" />
      <path d={diamond} transform="translate(24 67) scale(.85)" opacity=".78" />
      <path d={diamond} transform="translate(83 61) scale(.7)" opacity=".85" />
      <path d={diamond} transform="translate(26 26) scale(.5)" opacity=".8" />
      <circle cx="60" cy="77" r="2.4" />
    </g>,
  },
  thought: {
    color: "#bcdbd7",
    draw: () => <>
      <path d="M23 69C5 69 6 40 23 35 21 19 44 12 55 23 69 13 90 24 88 40 101 51 91 69 75 69Z"
        fill="currentColor" fillOpacity=".18" stroke="currentColor" strokeWidth="3" />
      <path d="M36 47h1m13 0h1m13 0h1" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <circle cx="23" cy="80" r="4" fill="currentColor" /><circle cx="13" cy="89" r="2.5" fill="currentColor" />
    </>,
  },
  book: {
    color: "#a1d1bc",
    draw: () => <>
      <path d="M7 25h86v53c-19-3-31-2-43 5-13-7-27-7-43-4Z" fill="currentColor" stroke="#202e2b" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M12 20c16-4 29 0 38 7 10-7 24-11 38-7v51c-16-2-27 0-38 6-11-6-22-8-38-6Z"
        fill="#f1e2bf" stroke="#826b50" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M50 27v48M20 32q11-1 22 4m-22 7q13-1 22 4m-22 7q10-1 19 3m18-21q10-5 23-4m-23 15q10-5 23-4m-23 15q9-5 19-4"
        fill="none" stroke="#826b50" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M69 21v22l5-5 5 3V19Z" fill="currentColor" />
    </>,
  },
  magnifier: {
    color: "#e0ba80", grip: { x: 80, y: 83 },
    draw: () => <>
      <path d="m59 58 25 29" stroke="#4b3129" strokeWidth="15" strokeLinecap="round" />
      <path d="m59 58 25 29" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
      <circle cx="41" cy="39" r="27" fill="#9cd8db" fillOpacity=".27" stroke="#4b3129" strokeWidth="9" />
      <circle cx="41" cy="39" r="27" fill="none" stroke="currentColor" strokeWidth="5" />
      <path d="M25 37c0-8 7-15 14-15" fill="none" stroke="#f3fffb" strokeOpacity=".85" strokeWidth="3" strokeLinecap="round" />
    </>,
  },
  heart: {
    color: "#e58f89",
    draw: () => <>
      <path d="M50 83C38 72 13 54 13 35c0-21 25-26 37-8 12-18 37-13 37 8 0 19-25 37-37 48Z"
        fill="currentColor" stroke="#ffe2cd" strokeWidth="2.5" />
      <path d="M22 33c2-6 8-9 14-6" fill="none" stroke="#fff2e5" strokeWidth="3" strokeLinecap="round" />
    </>,
  },
  exclamation: {
    color: "#f0af78",
    draw: () => <>
      <path d="M43 17q7-9 14 0l-3 47h-8Z" fill="currentColor" />
      <circle cx="50" cy="81" r="7" fill="currentColor" />
    </>,
  },
  confetti: {
    color: "#f0bd7f",
    draw: (_id, progress) => {
      const travel = 1 - Math.pow(1 - progress, 3);
      return Array.from({ length: 26 }, (_, i) => {
        const angle = seededUnit(47, i) * 2 * Math.PI;
        const spread = 16 + seededUnit(61, i) * 36;
        const x = 50 + Math.cos(angle) * spread * travel;
        const y = 48 + Math.sin(angle) * spread * travel + 24 * progress * progress;
        const palette = ["currentColor", "#f9ddad", "#dd947d", "#87c4c8", "#f4eee0"];
        return <rect key={i} x="-1.5" y="-3" width="3" height="6" rx="1"
          fill={palette[i % palette.length]} opacity={1 - Math.max(0, progress - 0.65) * 1.2}
          transform={`translate(${x} ${y}) rotate(${i * 39 + progress * 200})`} />;
      });
    },
  },
};

export function MascotAccessoryView({ accessory, seconds, position, scale = 1, angle = 0, flip = false, cinematic = false, polish = false }: {
  accessory: MascotAccessory; seconds: number; position: Vec2; scale?: number; angle?: number; flip?: boolean; cinematic?: boolean; polish?: boolean;
}) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const state = sampleAccessory(accessory, seconds);
  if (!state || state.opacity <= 0) return null;
  const alternate = accessory.appearance === "expression" && expressionArt[accessory.kind];
  const item = alternate || art[accessory.kind];
  const size = Math.max(0, accessory.size ?? 100) * scale;
  if (cinematic && accessory.kind !== "magnifier" && accessory.kind !== "sparkles") {
    return <div aria-hidden style={{ position: "absolute", left: position.x, top: position.y + state.rise * scale,
      opacity: state.opacity, pointerEvents: "none", transform: `scale(${state.scale})` }}>
      <CinematicFloatingArt accessory={accessory} state={state} size={size} polish={polish} />
    </div>;
  }
  const pivot = accessory.anchor.space === "hand" && item.grip ? item.grip : { x: 50, y: 50 };
  return (
    <div aria-hidden style={{
      position: "absolute", left: position.x, top: position.y + state.rise * scale,
      width: 0, height: 0, opacity: state.opacity, pointerEvents: "none",
      transform: `rotate(${angle}deg) scale(${flip ? -state.scale : state.scale}, ${state.scale})`,
    }}>
      <svg width={size} height={size} viewBox="0 0 100 100" style={{
        position: "absolute", left: -pivot.x * size / 100, top: -pivot.y * size / 100,
        color: accessory.color ?? item.color, overflow: "visible",
      }}>
        {item.draw(id, alternate ? state.elapsed : state.progress)}
      </svg>
    </div>
  );
}
