import { redesignRig } from "./mascot-redesign";
import { lerp, smoothstep, vanakkamArm, vanakkamPalm } from "./mascot-animation";

export function MascotVanakkam({ close, uid }: { close: number; uid: string }) {
  if (close <= 0) return null;
  const sides = ["L", "R"] as const;
  const arms = sides.map((side) => vanakkamArm(side === "L" ? redesignRig.armL : redesignRig.armR, side, close));
  return (
    <svg viewBox="0 0 1024 1024" width={1024} height={1024} aria-hidden
      style={{ position: "absolute", inset: 0, zIndex: 81, opacity: smoothstep(0, .16, close) }}>
      <defs>
        <linearGradient id={`${uid}-greet-arm`} x2=".24" y2="1">
          <stop stopColor="#68462c" /><stop offset=".48" stopColor="#99744d" />
          <stop offset=".77" stopColor="#bd9569" /><stop offset="1" stopColor="#795535" />
        </linearGradient>
        <linearGradient id={`${uid}-greet-rim-light`} x1="0" y1="0" x2=".42" y2="1">
          <stop stopColor="#ba9468" /><stop offset=".55" stopColor="#f0cca0" />
          <stop offset="1" stopColor="#e1bb8b" />
        </linearGradient>
        <linearGradient id={`${uid}-greet-palm`} x1="0" x2="1" y1=".54" y2=".36">
          <stop stopColor="#745134" /><stop offset=".24" stopColor="#a37c54" />
          <stop offset=".48" stopColor="#d0aa7d" /><stop offset=".69" stopColor="#ac8054" />
          <stop offset=".9" stopColor="#745031" /><stop offset="1" stopColor="#54371f" />
        </linearGradient>
        <radialGradient id={`${uid}-greet-knuckle`} cx=".46" cy=".43" r=".5">
          <stop stopColor="#f6d8a8" stopOpacity=".76" />
          <stop offset="1" stopColor="#f6d8a8" stopOpacity="0" />
        </radialGradient>
      </defs>
      {arms.map(({ shoulder, elbow, wrist }, index) => {
        const mirror = index === 0 ? 1 : -1;
        const path = `M${shoulder.x} ${shoulder.y + 2}
          C${shoulder.x - 26 * mirror} ${shoulder.y + 29}
          ${elbow.x - 29 * mirror} ${elbow.y - 24} ${elbow.x} ${elbow.y}
          S${wrist.x - 46 * mirror} ${wrist.y + 14 * close} ${wrist.x} ${wrist.y}`;
        return <g key={sides[index]} fill="none" strokeLinecap="round">
          <path d={path} stroke="#503622" strokeWidth="27" opacity=".16" transform="translate(0 3)" />
          <path d={path} stroke={`url(#${uid}-greet-arm)`} strokeWidth="24" />
          <path d={path} stroke={`url(#${uid}-greet-rim-light)`} strokeWidth="8" opacity={index === 0 ? .38 : .64}
            transform={`translate(${mirror * 2} -4)`} />
          <path d={path} stroke="#f9d5a6" strokeWidth="2.4" opacity=".35"
            transform={`translate(${mirror * 3} -5.5)`} />
        </g>;
      })}
      {arms.map(({ wrist, angle }, index) =>
        <g key={sides[index]} transform={`translate(${wrist.x} ${wrist.y}) rotate(${angle})
          scale(${index === 0 ? 1 : -1} ${lerp(.67, 1, close)})`}>
          <path d={`M-15 7 C-21 -3 -20 -32 -16 -51
            C-13 -67 -5 -84 2 -105 Q7 -119 16 -121 Q22 -135 30 -134
            Q36 -133 ${vanakkamPalm.halfGap} -124 V-42
            C34 -12 25 8 11 13 Q-5 17 -15 7Z`}
            fill={`url(#${uid}-greet-palm)`} />
          <ellipse cx="23" cy="-120" rx="13" ry="18" fill={`url(#${uid}-greet-knuckle)`} />
          <path d="M-13 -43 C-7 -69 3 -96 14 -105 Q23 -111 28 -100 C33 -88 26 -74 23 -61"
            fill="none" stroke="#6a472b" strokeWidth="3" strokeLinecap="round" opacity=".64" />
          <path d="M-13 -48 C-8 -71 4 -98 15 -105 Q23 -110 27 -102
            M16 -116 Q22 -130 29 -129" fill="none" stroke="#f6d4a5" strokeWidth="3.1"
            opacity=".62" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
