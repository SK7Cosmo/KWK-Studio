import { TamilCoffeeRoom } from "../../illustrations/TamilCoffeeRoom";

// Dressing is drawn independently of the historical marked room plate.
export function OpeningRoomBackdrop() {
  return <>
    <TamilCoffeeRoom architectureOnly light={.7} />
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%" }} aria-hidden>
      <defs>
        <linearGradient id="ep03-walnut" x2=".8" y2="1">
          <stop stopColor="#865e43" /><stop offset=".45" stopColor="#513b30" /><stop offset="1" stopColor="#392822" />
        </linearGradient>
        <linearGradient id="ep03-alcove" x2=".5" y2="1">
          <stop stopColor="#271f1b" /><stop offset="1" stopColor="#664c38" />
        </linearGradient>
        <linearGradient id="ep03-brass" x2="1" y2=".15">
          <stop stopColor="#5a3b24" /><stop offset=".33" stopColor="#b38956" /><stop offset=".56" stopColor="#e8c987" /><stop offset="1" stopColor="#78542f" />
        </linearGradient>
        <linearGradient id="ep03-floor" x2=".06" y2="1">
          <stop stopColor="#4f463b" /><stop offset=".45" stopColor="#796652" /><stop offset="1" stopColor="#342d29" />
        </linearGradient>
        <radialGradient id="ep03-spill">
          <stop stopColor="#e9cda4" stopOpacity=".55" /><stop offset="1" stopColor="#e9cda4" stopOpacity="0" />
        </radialGradient>
        <filter id="ep03-dressing-shadow"><feGaussianBlur stdDeviation="14" /></filter>
      </defs>
      <path d="M0 691H1920V1080H0Z" fill="url(#ep03-floor)" />
      <path d="M0 687H1920v22H0Z" fill="#6c5845" />
      <path d="M0 708h1920M0 742h1920M0 823h1920M0 960h1920M159 1080 653 710m870 370-343-370m706 370-486-370" fill="none" stroke="#2d2520" strokeWidth="3" opacity=".5" />
      <ellipse cx="1455" cy="802" rx="579" ry="156" fill="url(#ep03-spill)" transform="rotate(10 1455 802)" />
      <path d="M715 271h330v462H715z" fill="#38271e" opacity=".43" filter="url(#ep03-dressing-shadow)" />
      <path d="M697 257h339v472H697z" fill="url(#ep03-walnut)" stroke="#493325" strokeWidth="4" />
      <path d="M719 277h294v385H719z" fill="url(#ep03-alcove)" stroke="#b68f64" strokeWidth="3" />
      <path d="M705 285h329m-329 133h329m-329 124h329m-329 122h329" stroke="#503a2c" strokeWidth="15" />
      <path d="M704 279h330m-328 134h328m-328 123h328m-328 122h328" stroke="#967659" strokeWidth="3" />
      <path d="M751 399c-22-27-20-61 3-78h39c22 21 19 58-2 78zM850 401c-20-24-13-47 3-57h23c19 13 23 38 4 57z" fill="url(#ep03-brass)" stroke="#4b3728" strokeWidth="3" />
      <path d="M754 321h39m60 22h24" stroke="#dfbb79" strokeWidth="5" strokeLinecap="round" />
      <path d="M929 398v-38h48v38z" fill="#8e5443" stroke="#443330" strokeWidth="4" />
      <path d="M953 360q-7-24-29-31m28 27q2-34 24-47m-22 44q18-22 33-16" fill="none" stroke="#7d8859" strokeWidth="6" strokeLinecap="round" />
      <g transform="translate(744 461)">
        <path d="M0 69V4h19v65M22 69V0h25v69M50 69V10h19v59M75 69V5h24v64" fill="#666e58" stroke="#39342b" strokeWidth="3" />
        <path d="M8 18h4m18 0h9m18 8h6m19-8h10" stroke="#c1a977" strokeWidth="4" />
        <path d="M129 68v-30h95v30z" fill="#785052" stroke="#412e2a" strokeWidth="3" />
        <path d="M127 49h99m-89 8h75" stroke="#cdaa79" strokeWidth="3" />
      </g>
      <path d="M748 632q18-27 71-27t75 27q-11 20-71 20t-75-20z" fill="url(#ep03-brass)" />
      <path d="M749 631q70-12 144 0" fill="none" stroke="#9c764a" strokeWidth="3" />
      <g transform="translate(1240 182) rotate(-1)">
        <path d="M8 9h148v190H8z" fill="#463222" opacity=".49" filter="url(#ep03-dressing-shadow)" />
        <rect width="146" height="180" rx="3" fill="url(#ep03-walnut)" />
        <rect x="11" y="11" width="124" height="158" fill="#d7c3a1" />
        <path d="M36 91q37-57 74 0-37 56-74 0zm37-37q56 37 0 74-56-37 0-74zM49 67l48 48m0-48-48 48" fill="none" stroke="#8f7661" strokeWidth="2.2" />
        <g fill="#8f7661"><circle cx="73" cy="53" r="3" /><circle cx="110" cy="91" r="3" /><circle cx="73" cy="129" r="3" /><circle cx="36" cy="91" r="3" /></g>
      </g>
      <g transform="translate(65 641)">
        <ellipse cx="17" cy="147" rx="106" ry="19" fill="#1b1b13" opacity=".64" filter="url(#ep03-dressing-shadow)" />
        <path d="M-30 76h101l-17 70h-67z" fill="url(#ep03-walnut)" />
        <path d="M19 90Q25 30 7-40m15 100Q1 18-39-8m66 62q14-35 54-54m-56 33Q20-5 52-36" fill="none" stroke="#858662" strokeWidth="4" />
        <path d="M5-26q-39-5-28-49 36 12 28 49zm19 63q-68 6-80-55 61 2 80 55zm15-13q28-47 75-41-21 42-75 41zm-8-22q-8-41 29-67 12 36-29 67z" fill="#455240" stroke="#5c6850" strokeWidth="3" />
      </g>
    </svg>
  </>;
}

export function DoorAndChair({ door, chair, seat = 0 }: { door: number; chair: number; seat?: number }) {
  return <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%" }} aria-hidden>
    <defs>
      <linearGradient id="ep03-passage">
        <stop stopColor="#514235" /><stop offset=".6" stopColor="#948767" /><stop offset="1" stopColor="#cbb889" />
      </linearGradient>
      <linearGradient id="ep03-door" x2="1" y2=".6">
        <stop stopColor="#627366" /><stop offset=".67" stopColor="#3e5550" /><stop offset="1" stopColor="#23362f" />
      </linearGradient>
    </defs>
    <path d="M1512 685V124h408v561z" fill="#584333" />
    <path d="M1530 685V143h390v542z" fill="url(#ep03-passage)" />
    <path d="M1534 652l388-80v113h-388z" fill="#81745e" opacity=".55" />
    <g transform={`translate(${1920 - 388 * door} 144) scale(${door} 1)`}>
      <path d="M0 0h388v541H0z" fill="url(#ep03-door)" stroke="#283a34" strokeWidth="9" />
      <path d="M34 35h320v210H34zM34 281h320v214H34z" fill="none" stroke="#819183" strokeWidth="8" />
      <path d="M44 45h300v190H44zM44 291h300v195H44z" fill="none" stroke="#3d5146" strokeWidth="5" />
      <circle cx="40" cy="266" r="10" fill="#c4a261" />
    </g>
    <g transform={`translate(${1050 + 128 * chair} ${559 - 9 * chair - 30 * seat}) skewX(${-13 + 10 * chair})`}>
      <path d="M3 183 1 39Q2 4 44 1h146q42 1 43 38l-5 144" fill="#563a26" stroke="#372a20" strokeWidth="6" />
      <path d="M17 169V45q0-28 33-28h134q31 0 31 28v124z" fill="#a1845a" stroke="#735138" strokeWidth="9" />
      <path d="M30 58h172m-172 13h172m-172 13h172m-172 13h172m-172 13h172" stroke="#cfab76" strokeWidth="2" opacity=".64" />
    </g>
  </svg>;
}

export function PeekJamb({ x }: { x: number }) {
  return <div aria-hidden style={{ position: "absolute", top: 0, bottom: 0, right: 0, left: x,
    background: "linear-gradient(90deg,#966e49 0px,#80604a 7px,#4c3629 25px,#37291f 64px,#261d18 100%)",
    boxShadow: "-22px 0 34px #251b1959" }} />;
}
