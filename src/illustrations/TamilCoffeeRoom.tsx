import { useId } from "react";
import { Freeze, useCurrentFrame } from "remotion";
import { FilterCoffeeSet } from "./FilterCoffeeSet";

export const tamilCoffeeRoomPalette = { cream: "#F2E3CC", coffee: "#634435", teal: "#52796E" };

/** 1920 × 1080 scene coordinates. The table contact line is y=869. */
export function TamilCoffeeRoom({ coffee = true, quiet = false, light = 0, coffeeDetail = false, steamOffset = 0, architectureOnly = false }: {
  coffee?: boolean;
  quiet?: boolean;
  light?: number;
  coffeeDetail?: boolean;
  steamOffset?: number;
  architectureOnly?: boolean;
}) {
  const frame = useCurrentFrame();
  const id = useId();
  const ref = (name: string) => `url(#${id}-${name})`;
  return <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ position: "absolute", inset: 0 }} aria-hidden>
    <defs>
      <radialGradient id={`${id}-wall`} cx=".40" cy=".42" r=".76">
        <stop stopColor="#fff0d2" /><stop offset=".52" stopColor={tamilCoffeeRoomPalette.cream} />
        <stop offset="1" stopColor="#806044" />
      </radialGradient>
      <linearGradient id={`${id}-wood`} x2="0" y2="1" gradientUnits="objectBoundingBox">
        <stop stopColor="#93694e" /><stop offset=".38" stopColor={tamilCoffeeRoomPalette.coffee} /><stop offset="1" stopColor="#392722" />
      </linearGradient>
      <linearGradient id={`${id}-window`} x2=".9" y2="1">
        <stop stopColor="#d4dbb9" /><stop offset=".56" stopColor="#92a583" /><stop offset="1" stopColor="#5e7b65" />
      </linearGradient>
      <radialGradient id={`${id}-light`}>
        <stop stopColor="#ffedc1" stopOpacity=".68" /><stop offset="1" stopColor="#ffe7b2" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-edge`} x2="1" y2=".3">
        <stop stopColor="#221c1b" stopOpacity=".53" /><stop offset=".19" stopColor="#221c1b" stopOpacity="0" />
        <stop offset=".73" stopColor="#221c1b" stopOpacity="0" /><stop offset="1" stopColor="#221c1b" stopOpacity=".41" />
      </linearGradient>
      <linearGradient id={`${id}-cloth`} x2=".3" y2="1">
        <stop stopColor="#9cb0a0" /><stop offset=".46" stopColor="#526b62" /><stop offset="1" stopColor="#253e3a" />
      </linearGradient>
      <filter id={`${id}-blur`}><feGaussianBlur stdDeviation="17" /></filter>
      <filter id={`${id}-grain`} x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".22" numOctaves="2" seed="9" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <pattern id={`${id}-plaster`} width="192" height="192" patternUnits="userSpaceOnUse">
        <rect width="192" height="192" filter={ref("grain")} />
      </pattern>
      <pattern id={`${id}-woodgrain`} width="930" height="70" patternUnits="userSpaceOnUse">
        <path d="M0 8Q310 1 600 11T930 8M0 25Q203 15 490 26T930 25M0 48Q230 58 440 46T930 48M0 63Q290 56 530 62T930 63"
          fill="none" stroke="#e8b183" strokeWidth="1.5" opacity=".16" />
      </pattern>
    </defs>
    <rect width="1920" height="1080" fill={ref("wall")} />
    <g opacity={quiet ? .25 : 1}>
      <path d="M110 553V147h466v406z" fill="#866045" opacity=".24" filter={ref("blur")} />
      <path d="M129 539V141h418v398z" fill="#574838" />
      <path d="M149 513V161h378v352z" fill={ref("window")} />
      <path d="M151 400q43-48 103-31t92-24q43-52 179 14v152H151z" fill="#435f4f" opacity=".48" />
      <path d="M150 443q39-87 97-32t66-39q70-56 121 38t92-9v113H150z" fill="#557754" opacity=".61" />
      <g filter={ref("blur")} opacity=".59" fill="#e2d7a8">
        <ellipse cx="201" cy="255" rx="32" ry="50" /><ellipse cx="355" cy="293" rx="26" ry="32" />
        <ellipse cx="472" cy="229" rx="37" ry="48" /><ellipse cx="471" cy="398" rx="29" ry="25" />
      </g>
      <path d="M145 155h386v365H145zM274 157v359m127-359v359m-254-190h380" fill="none"
        stroke={tamilCoffeeRoomPalette.teal} strokeWidth="13" />
      <path d="M144 161h384m-380 169h376m-246-162v340m127-340v340" fill="none" stroke="#c7c8a4" strokeWidth="2.5" opacity=".65" />
      <path d="M113 527h448v22H113z" fill="#725342" /><path d="M113 527h448" stroke="#d4ae86" strokeWidth="5" />
      <path d="M0 664H1920 M0 680H1920" stroke="#a08264" strokeWidth="3" opacity=".37" />
      <path d="M1570 134h350v542h-350z" fill="#745b46" opacity=".34" filter={ref("blur")} />
      <path d="M1605 139h315v541h-315z" fill="#8d7255" />
      <path d="M1628 161h292v499h-292z" fill="#594f3f" />
      <path d="M1651 185h269v451h-269z" fill="#9e8b70" />
      <path d="M1648 464h272v15h-272z" fill="#604233" />
      <path d="M1699 460q-24-21-23-59 4-20 21-29l5-19h30l4 19q22 12 22 29-1 40-25 59z" fill="#995b44" />
      <path d="M1702 353h31m-52 65h73" stroke="#d5a37a" strokeWidth="3" opacity=".77" />
      <path d="M1793 457q-11-22-10-49h72q-2 30-18 49z" fill="#42635c" />
    </g>
    <g filter={ref("blur")}>
      <path d="M237 368l245-21 1002 415-590 12z" fill="#fff0bb" opacity={.23 + .21 * light} />
      <path d="M344 362l42-8 857 410-104 4z" fill="#846346" opacity=".28" />
      <path d="M538 577l60-13 565 197-144 4z" fill="#8b6042" opacity=".17" />
    </g>
    <rect width="1920" height="765" fill={ref("plaster")} style={{ mixBlendMode: "multiply" }} opacity=".11" />
    {!architectureOnly && <>
    <path d="M-40 774Q960 752 1960 774V1110H-40z" fill="#312822" opacity=".35" filter={ref("blur")} />
    <path d="M-40 777Q960 753 1960 777V1110H-40z" fill={ref("wood")} />
    <path d="M-40 777Q960 753 1960 777V1110H-40z" fill={ref("woodgrain")} />
    <path d="M-40 779Q960 755 1960 779" fill="none" stroke="#d1a078" strokeWidth="3" opacity=".59" />
    <ellipse cx="1190" cy="838" rx="567" ry="103" fill={ref("light")} opacity={.28 + light * .45} />
    <ellipse cx="441" cy="854" rx="325" ry="86" fill={ref("light")} opacity={quiet ? .08 : .28} />
    <path d="M-50 922Q180 910 398 953L252 1089H-50Z" fill="#261f1a" opacity=".62" filter={ref("blur")} />
    <g opacity={quiet ? .45 : .85}>
      <path d="M-36 915Q181 899 370 949L475 1086H-36Z" fill={ref("cloth")} />
      <path d="M-32 937q233-12 415 38M-30 947q227-12 423 40M-30 985q239-5 454 46"
        fill="none" stroke="#d6d6b1" strokeWidth="4" opacity=".34" />
    </g>
    <path d="M-20 1020H1940" stroke="#2c201d" opacity=".7" strokeWidth="32" filter={ref("blur")} />
    <rect width="1920" height="1080" fill={ref("edge")} />
    {coffee && <Freeze frame={frame + steamOffset + 24}>
      <FilterCoffeeSet position={[430, 869]} scale={1.38} steamIntensity={coffeeDetail ? .88 : .65}
        steamOpacity={coffeeDetail ? .8 : .68} froth={.87} highlightIntensity={.91} material="copper" duration={120} />
    </Freeze>}
    </>}
  </svg>;
}
