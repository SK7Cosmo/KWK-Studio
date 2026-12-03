import { useId, type ReactElement } from "react";
import { AmbientEffects } from "../../../engines/AmbientEffects";
import { LayeredIllustration, type LayerMotion } from "../../../engines/LayeredIllustration";
import { seededUnit } from "../../../utils/timing";

const canvas = { width: 960, height: 540 };

export function Coffee({ seconds, evening, vessel, camera = { to: { x: evening ? -9 : 9, scale: 1.025 }, duration: seconds } }: {
  seconds: number; evening: boolean; vessel?: ReactElement; camera?: LayerMotion;
}) {
  const id = useId();
  const url = (name: string) => "url(#" + id + name + ")";
  const horizon = evening ? "#5c392d" : "#b77345";
  return <LayeredIllustration {...canvas} camera={camera}
      layers={[
        { id: "room", plane: "background", content: <>
          <defs>
            <radialGradient id={id + "wall"} cx="76%" cy="23%" r="72%">
              <stop stopColor={evening ? "#c48b52" : "#ecc88a"} />
              <stop offset=".56" stopColor={horizon} /><stop offset="1" stopColor="#2d1717" />
            </radialGradient>
            <linearGradient id={id + "sky"} x2=".25" y2="1">
              <stop stopColor="#e7ae69" /><stop offset="1" stopColor="#f8e1ad" />
            </linearGradient>
            <linearGradient id={id + "table"} x2=".3" y2="1">
              <stop stopColor="#985c3e" /><stop offset=".53" stopColor="#5a3229" /><stop offset="1" stopColor="#321d20" />
            </linearGradient>
            <linearGradient id={id + "brass"}>
              <stop stopColor="#543024" /><stop offset=".13" stopColor="#94602f" /><stop offset=".30" stopColor="#f4c375" />
              <stop offset=".43" stopColor="#fbe4ac" /><stop offset=".64" stopColor="#bc7f3d" />
              <stop offset=".84" stopColor="#654129" /><stop offset=".95" stopColor="#b67d44" /><stop offset="1" stopColor="#72472c" />
            </linearGradient>
            <linearGradient id={id + "lip"} x2=".1" y2="1">
              <stop stopColor="#f0cd86" /><stop offset=".57" stopColor="#9b642f" /><stop offset="1" stopColor="#f7ce7c" />
            </linearGradient>
            <radialGradient id={id + "coffee"}>
              <stop stopColor="#dfab6c" /><stop offset=".79" stopColor="#bb773d" />
              <stop offset=".94" stopColor="#e7b879" /><stop offset="1" stopColor="#603622" />
            </radialGradient>
            <radialGradient id={id + "shadow"}>
              <stop stopColor="#1c0e12" stopOpacity=".84" /><stop offset="1" stopColor="#211014" stopOpacity="0" />
            </radialGradient>
            <pattern id={id + "weave"} width="12" height="12" patternUnits="userSpaceOnUse">
              <path d="M0 6h12M6 0v12M0 0l12 12" stroke="#f5bc7c" opacity=".28" fill="none" />
            </pattern>
          </defs>
          <path d="M-50-40H1020V560H-50Z" fill={url("wall")} />
          <path d="M607 323V117a131 131 0 0 1 262 0v206Z" fill="#75503a" opacity=".54" />
          <path d="M620 313V119a118 118 0 0 1 236 0v194Z" fill={url("sky")} />
          <path d="M623 257q75-48 109 3t121-26v76H623Z" fill="#898568" opacity=".61" />
          <path d="M623 281q67-29 116 3t114-25v53H623Z" fill="#586651" opacity=".68" />
          <circle cx="779" cy="123" r="29" fill="#ffebaf" opacity=".9" />
          <path d="M738 4v311m-117-139h234M614 313h251" stroke="#815438" strokeWidth="8" opacity=".7" />
          <path d="M751 13v293m-124-124h223" stroke="#f4d398" strokeWidth="2" opacity=".42" />
          <path d="M873 81Q927 166 901 310m-11-128q-34-43-58-30 19 40 58 37m15 23q33-68 65-61-10 31-66 69m0 30q-36-48-58-42 11 36 57 48"
            fill="#545a38" stroke="#525539" strokeWidth="2" opacity=".63" />
          <path d="M-40 352Q375 325 1000 349V572H-40Z" fill={url("table")} />
          <path d="M604 333 844 333 1005 472 529 430Z" fill="#edb87c" opacity=".11" />
          {Array.from({ length: 18 }, (_, i) => <path key={i}
            d={`M-20 ${366 + i * 10}q260 ${-17 + (i % 4) * 6} 546 1t480 4`}
            fill="none" stroke={i % 3 ? "#e2a16c" : "#31191a"} opacity=".14" />)}
        </> },
        { id: "tray-and-cloth", content: <>
          <path d="M517 438 671 363 941 398 935 546H602Z" fill="#752f2d" />
          <path d="M517 438 671 363 941 398 935 546H602Z" fill={url("weave")} />
          <path d="M540 449 676 382 938 414M552 462l131-65 256 33M572 482l120-66 247 36"
            fill="none" stroke="#e3ac76" strokeWidth="2" opacity=".54" />
          {!vessel && <>
            <ellipse cx="745" cy="443" rx="211" ry="56" fill={url("shadow")} />
            <path d="M581 398q17 73 152 78 136-1 152-78Z" fill={url("brass")} stroke="#deb172" strokeWidth="2" />
            <ellipse cx="733" cy="398" rx="153" ry="36" fill={url("lip")} stroke="#f1d29b" strokeWidth="2" />
            <ellipse cx="733" cy="400" rx="131" ry="27" fill="#795032" />
            <ellipse cx="733" cy="403" rx="113" ry="22" fill={url("brass")} />
            <path d="M598 429c50 48 210 55 270 0M610 440c55 42 188 48 246 1" fill="none" stroke="#ffda91" opacity=".55" />
          </>}
        </> },
        { id: "tumbler", plane: "foreground", content: vessel ?? <>
          <ellipse cx="733" cy="409" rx="95" ry="19" fill={url("shadow")} />
          <path d="M643 264 663 390q4 18 68 20 61-1 69-22l21-124Z" fill={url("brass")} stroke="#d4a064" strokeWidth="2" />
          <path d="M657 331c32 17 110 17 151 0m-148 15c34 17 106 17 146 0m-140 33c34 16 90 18 133-1"
            fill="none" stroke="#6e472b" strokeWidth="3" opacity=".64" />
          <path d="M660 337c33 16 106 16 145 0m-140 18c34 14 98 17 136 1m-129 32c36 13 85 13 121 0"
            fill="none" stroke="#ffda91" strokeWidth="1.5" opacity=".77" />
          <path d="M683 286l9 98m6-96 7 105m54-105-5 111" stroke="#fff2b6" strokeWidth="3" opacity=".29" />
          <ellipse cx="732" cy="263" rx="90" ry="26" fill={url("lip")} stroke="#f6dc9d" strokeWidth="2.5" />
          <ellipse cx="732" cy="263" rx="78" ry="20" fill={url("coffee")} />
          {Array.from({ length: 67 }, (_, i) => {
            const a = seededUnit(61, i * 3) * Math.PI * 2;
            const r = .94 * Math.sqrt(seededUnit(61, i * 3 + 1));
            return <ellipse key={i} cx={732 + 77 * r * Math.cos(a)} cy={263 + 19 * r * Math.sin(a)}
              rx={.55 + seededUnit(61, i * 3 + 2) * 1.75} ry=".74"
              fill={i % 3 ? "#f6d6a1" : "#814c31"} opacity=".56" />;
          })}
          <path d="M661 260q22-17 68-14" fill="none" stroke="#ffe3ab" strokeWidth="1.5" opacity=".7" />
          <AmbientEffects viewBox="0 0 960 540" effects={[
            { kind: "steam", x: 730, y: 257, color: "#fff4ce", size: 110, intensity: .88, duration: seconds + .4, seed: 7 },
            { kind: "particles", x: 787, y: 229, color: "#ffe3a6", size: 100, intensity: .25, duration: seconds + .4, seed: 19 },
          ]} />
        </> },
      ]} />
}
