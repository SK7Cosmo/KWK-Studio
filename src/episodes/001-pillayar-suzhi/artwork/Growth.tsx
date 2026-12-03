import { useId } from "react";
import { AmbientEffects } from "../../../engines/AmbientEffects";
import { LayeredIllustration } from "../../../engines/LayeredIllustration";
import { ShapeAnimation } from "../../../engines/ShapeAnimation";
import { seededUnit } from "../../../utils/timing";

const viewBox = "0 0 960 540";
const stem = "M700 431C698 390 711 364 713 328C715 282 679 273 692 230C700 205 716 180 713 143";
const roots = [
  "M700 417Q678 434 676 461T652 496",
  "M700 421Q711 454 721 464T737 514",
  "M693 431Q660 447 638 450T598 480",
  "M707 441Q741 434 758 458T790 486",
  "M677 457Q653 458 644 477",
  "M720 460Q699 480 702 510",
  "M757 456Q778 454 794 470",
] as const;
const leaves = [
  { x: 711, y: 316, angle: -22, size: 1.08, color: "#708857" },
  { x: 708, y: 284, angle: 184, size: .85, color: "#475e44" },
  { x: 693, y: 249, angle: -29, size: .97, color: "#657d4c" },
  { x: 700, y: 217, angle: 182, size: 1, color: "#527047" },
  { x: 713, y: 179, angle: -39, size: .8, color: "#73905b" },
  { x: 713, y: 157, angle: 233, size: .61, color: "#83956a" },
];

export type GrowthTiming = { roots: number; stem: number; leaves: number };

export function Growth({ seconds, beat, timing }: { seconds: number; beat: number; timing?: GrowthTiming }) {
  const id = useId();
  const url = (name: string) => "url(#" + id + name + ")";
  return <>
    <svg viewBox={viewBox} width="100%" height="100%" aria-hidden="true">
      <defs>
        <radialGradient id={id + "sky"} cx="79%" cy="22%" r="72%">
          <stop stopColor="#fff5ce" /><stop offset=".62" stopColor="#e7d6a4" /><stop offset="1" stopColor="#d3c296" />
        </radialGradient>
        <linearGradient id={id + "earth"} x2=".13" y2="1">
          <stop stopColor="#89573f" /><stop offset="1" stopColor="#493228" />
        </linearGradient>
      </defs>
      <rect width="960" height="540" fill={url("sky")} />
      <circle cx="810" cy="112" r="55" fill="#fff0ad" opacity=".85" />
      <circle cx="810" cy="112" r="71" fill="none" stroke="#fff2c2" strokeWidth="2" />
      <path d="M0 357Q130 264 284 319T551 329Q719 285 960 276V439H0Z" fill="#bec297" />
      <path d="M0 370Q120 306 293 357T620 349Q820 304 960 355V456H0Z" fill="#969f75" />
      <path d="M0 387Q178 338 340 379T678 378Q821 345 960 369V540H0Z" fill={url("earth")} />
      <path d="M0 387Q178 338 340 379T678 378Q821 345 960 369"
        fill="none" stroke="#d8b57b" strokeWidth="8" />
      <path d="M0 419q168-38 351 3t330-7q172-41 279-18M0 493q190-40 336-5t352-20q162-34 272-12"
        fill="none" stroke="#e0ad74" strokeWidth="2" opacity=".29" />
      {Array.from({ length: 186 }, (_, i) => {
        const x = 960 * seededUnit(39, i * 4);
        const y = 405 + 138 * seededUnit(39, i * 4 + 1);
        return <ellipse key={i} cx={x} cy={y} rx={1 + seededUnit(39, i * 4 + 2) * 5} ry="1.4"
          fill={i % 4 ? "#e1b483" : "#33251f"} opacity={.13 + seededUnit(39, i * 4 + 3) * .25} />;
      })}
      <path d="M901 347q-12-40-38-58m34 58q8-33 36-47m-37 49q-15-19-41-20M545 373q-6-20-20-28m20 28q5-26 23-35"
        fill="none" stroke="#647657" strokeWidth="3" strokeLinecap="round" />
    </svg>
    <ShapeAnimation viewBox={viewBox} style={{ position: "absolute", inset: 0 }} shapes={[
      ...roots.map((d, i) => ({ kind: "path" as const, id: d, d,
        at: timing ? timing.roots + i * .085 : beat * (i * .035 + .17), duration: timing ? 2 : beat * .93,
        stroke: i < 4 ? "#e7bb83" : "#bd946c", width: i < 4 ? 2.6 : 1.55 })),
      { kind: "path", id: "stem", d: stem, at: timing?.stem ?? beat * .52,
        duration: timing ? timing.leaves - timing.stem : beat * 1.38, stroke: "#455d3e", width: 7 },
    ]} />
    <LayeredIllustration width={960} height={540} style={{ position: "absolute", inset: 0 }} layers={[
      { id: "seed", content: <g transform="rotate(-24 700 419)">
        <ellipse cx="701" cy="421" rx="19" ry="10" fill="#43291f" opacity=".45" />
        <path d="M683 419Q697 399 717 414Q710 431 683 419Z" fill="#dc9b61" stroke="#f4c58c" strokeWidth="1.5" />
        <path d="M687 419q12-9 24-6" fill="none" stroke="#965839" strokeWidth="1.5" />
      </g> },
      ...leaves.map(({ x, y, angle, size, color }, i) => {
        const at = timing ? timing.leaves + i * .18 : beat * (1.10 + .16 * i);
        return {
          id: "leaf-" + i, origin: [x, y] as const,
          reveal: { at, duration: beat * .54 },
          motion: { from: { scale: .1, rotation: 12 }, to: { scale: 1 }, at, duration: beat * .67 },
          content: <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}>
            <path d="M1 2Q24-45 98-29Q76 5 43 7Q20 6 1 2Z" fill="#5b5437" opacity=".23" transform="translate(1 4)" />
            <path d="M1 2Q24-45 98-29Q76 5 43 7Q20 6 1 2Z" fill={color} />
            <path d="M3 1Q39-19 85-26M29-10l12-16m3 11 15 8m9-13 10-10"
              stroke="#d4d7a0" strokeWidth="1.3" fill="none" opacity=".72" />
          </g>,
        };
      }),
    ]} />
    <AmbientEffects viewBox={viewBox} style={{ position: "absolute", inset: 0 }} effects={[
      { kind: "glow", color: "#fff0a4", x: 807, y: 108, size: 164, intensity: .55, duration: seconds + .5 },
      { kind: "particles", color: "#fffcdd", x: 781, y: 307, size: 135, intensity: .53, duration: seconds + .5, seed: 14 },
    ]} />
  </>;
}
