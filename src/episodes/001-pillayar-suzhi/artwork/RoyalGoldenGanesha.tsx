import { useId } from "react";
import { Img, staticFile } from "remotion";

const source = "episodes/001-pillayar-suzhi/ganesha-golden.jpg";
const sourceWidth = 847;
const sourceHeight = 851;
// Mask coordinates are measured on a 647px-wide copy of the supplied image.
const width = 647;
const height = width * sourceHeight / sourceWidth;

const rim = [
  "M320 142A186 186 0 0 1 320 514",
  "M320 142A186 186 0 0 0 320 514",
];
const face = [
  "M319 214Q282 214 275 262Q250 268 241 281Q247 296 275 310Q275 328 280 344",
  "M319 214Q352 214 365 266Q391 270 396 279Q392 290 364 308Q362 329 355 345",
  "M304 308C299 331 306 343 320 361C330 377 346 407 324 413C304 418 293 398 311 363",
];

type Lighting = { x: number; y: number; rx: number; ry: number; amount: number };

export function RoyalGoldenGanesha({
  light, rimReveal, faceReveal, detailLights, sweep, sweepOpacity, zoom,
}: {
  light: number; rimReveal: number; faceReveal: number; detailLights: Lighting[];
  sweep: number; sweepOpacity: number; zoom: number;
}) {
  const id = useId();
  const svg = (name: string) => `url(#${id}-${name})`;
  const src = staticFile(source);
  const image = { href: src, width, height };
  const rimOpacity = (1 - light) * .93;
  const detailOpacity = 1 - light;

  return <div style={{
    position: "absolute", top: 36, left: "50%", width: 832, aspectRatio: `${sourceWidth} / ${sourceHeight}`,
    transform: `translateX(-50%) scale(${zoom})`,
    maskImage: "linear-gradient(90deg, transparent, black 5%, black 95%, transparent), linear-gradient(transparent, black 4%, black 96%, transparent)",
    maskComposite: "intersect",
  }}>
    <Img src={src} alt="Royal golden Ganesha within a circular floral ornament"
      style={{ display: "block", width: "100%", height: "100%", objectFit: "contain", opacity: light }} />
    <svg aria-hidden="true" viewBox={`0 0 ${width} ${height}`} width="100%" height="100%"
      style={{ position: "absolute", inset: 0 }}>
      <defs>
        <filter id={`${id}-gold`} colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 1   0 0 0 0 .84   0 0 0 0 .56   0 1.75 0 0 -.32" />
        </filter>
        <filter id={`${id}-soft`} x="-.15" y="-.15" width="1.3" height="1.3">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <radialGradient id={`${id}-pool`}>
          <stop stopColor="white" /><stop offset=".44" stopColor="white" stopOpacity=".85" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}-contours`} maskUnits="userSpaceOnUse" x="0" y="0" width={width} height={height}>
          <g fill="none" stroke="white" strokeLinecap="round" filter={svg("soft")}>
            {rimReveal > 0 && rim.map((d) => <path key={d} d={d} strokeWidth="24" pathLength={1}
              strokeDasharray="1 1" strokeDashoffset={1 - rimReveal} />)}
            {faceReveal > 0 && face.map((d) => <path key={d} d={d} strokeWidth="36" pathLength={1}
              strokeDasharray="1 1" strokeDashoffset={1 - faceReveal} />)}
          </g>
        </mask>
        <mask id={`${id}-details`} maskUnits="userSpaceOnUse" x="0" y="0" width={width} height={height}>
          {detailLights.map(({ x, y, rx, ry, amount }) => (
            <ellipse key={x + ":" + y} cx={x} cy={y} rx={rx} ry={ry} fill={svg("pool")} opacity={amount} />
          ))}
        </mask>
        <mask id={`${id}-sweep`} maskUnits="userSpaceOnUse" x="0" y="0" width={width} height={height}>
          <g fill="none" stroke="white" strokeLinecap="round" filter={svg("soft")}>
            {[...rim, face[2]].map((d) => <path key={d} d={d} strokeWidth="25" pathLength={1}
              strokeDasharray=".135 1" strokeDashoffset={.14 - 1.15 * sweep} />)}
          </g>
        </mask>
      </defs>
      <g filter={svg("gold")} mask={svg("contours")} opacity={rimOpacity}><image {...image} /></g>
      <g filter={svg("gold")} mask={svg("details")} opacity={detailOpacity * .91}><image {...image} /></g>
      <g filter={svg("gold")} mask={svg("sweep")} opacity={sweepOpacity}><image {...image} /></g>
    </svg>
  </div>;
}
