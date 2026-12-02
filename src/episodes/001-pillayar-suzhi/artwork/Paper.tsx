import { useId } from "react";
import { seededUnit } from "../../../utils/timing";

export function PaperGrain({ dark = false }: { dark?: boolean }) {
  const id = useId();
  const tint = dark ? "#f9d8ae" : "#5a371f";
  return <svg viewBox="0 0 960 540" width="100%" height="100%" aria-hidden="true"
    style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
    <defs><pattern id={id} width="113" height="89" patternUnits="userSpaceOnUse">
      {Array.from({ length: 160 }, (_, i) => <path key={i}
        d={`M${113 * seededUnit(58, i * 4)} ${89 * seededUnit(58, i * 4 + 1)}l${.35 + 2.5 * seededUnit(58, i * 4 + 2)} .38`}
        stroke={tint} opacity={.07 + seededUnit(58, i * 4 + 3) * .13} strokeWidth=".53" />)}
    </pattern></defs>
    <rect width="960" height="540" fill={"url(#" + id + ")"} />
  </svg>;
}

export function FountainPen() {
  const id = useId();
  return <svg viewBox="0 0 300 62" width="100%" height="100%" aria-hidden="true">
    <defs>
      <linearGradient id={id + "wood"} x2=".03" y2="1">
        <stop stopColor="#302024" /><stop offset=".25" stopColor="#7e4238" />
        <stop offset=".47" stopColor="#ad6852" /><stop offset=".73" stopColor="#653330" /><stop offset="1" stopColor="#301c22" />
      </linearGradient>
      <linearGradient id={id + "nib"} x2=".09" y2="1">
        <stop stopColor="#a47749" /><stop offset=".43" stopColor="#f4d69e" /><stop offset=".67" stopColor="#d4a972" />
        <stop offset="1" stopColor="#775039" />
      </linearGradient>
    </defs>
    <path d="M5 31q16-5 29-17l30 6v22l-30 5q-10-10-29-16Z" fill={"url(#" + id + "nib)"} stroke="#704d36" />
    <path d="M7 31h33M28 23q8 4 10 8m-10 8q8-4 10-8" stroke="#674932" fill="none" />
    <circle cx="41" cy="31" r="2.4" fill="#51382f" />
    <path d="M58 18q14-4 26-2l125-1q62 1 83 9q12 7-1 15q-33 7-81 7H85q-13 1-27-3Z"
      fill={"url(#" + id + "wood)"} stroke="#512e2a" strokeWidth="1.5" />
    <path d="M77 17v28m6-29v30m11-31v31m157-30v28m6-27v26" stroke="#e4bc82" strokeWidth="2.5" opacity=".8" />
    <path d="M110 21h99q40 0 65 7" stroke="#eeb18b" strokeWidth="1.7" opacity=".52" />
  </svg>;
}

export function Lamp() {
  const id = useId();
  return <svg viewBox="0 0 220 106" width="100%" height="100%" aria-hidden="true">
    <defs><linearGradient id={id} x2=".1" y2="1">
      <stop stopColor="#ffe0a2" /><stop offset=".4" stopColor="#c78d4f" />
      <stop offset=".8" stopColor="#6b422c" /><stop offset="1" stopColor="#c3834c" />
    </linearGradient></defs>
    <ellipse cx="113" cy="88" rx="56" ry="10" fill="#100b10" opacity=".54" />
    <path d="M103 51q9 22-20 33 24 12 57 0-26-11-18-33Z" fill={"url(#" + id + ")"} stroke="#ca985f" />
    <path d="M41 33Q62 62 106 66Q161 67 184 33Z" fill={"url(#" + id + ")"} stroke="#e6b575" />
    <path d="M41 33Q70 17 121 23Q159 26 184 33Q161 49 106 46Q60 45 41 33Z" fill="#825333" stroke="#e7bd82" />
    <path d="M48 32q32-8 71-5t58 6q-38 11-72 8t-57-9Z" fill="#da9d5c" opacity=".66" />
    <path d="M98 35q18-9 20-19" fill="none" stroke="#43302a" strokeWidth="2" strokeLinecap="round" />
    <path d="M61 44q51 24 104 1M94 83q16 5 37 0" fill="none" stroke="#ecb978" opacity=".74" />
  </svg>;
}
