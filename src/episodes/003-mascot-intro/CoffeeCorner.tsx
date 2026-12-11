import type { ReactNode } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { EnvironmentArtwork, TableContact,
  type EnvironmentCamera, type EnvironmentGrade } from "../../illustrations/CinematicEnvironment";
import { FilterCoffeeSet } from "../../illustrations/FilterCoffeeSet";
import { lerp, smoothstep } from "../../mascot/mascot-animation";
import { episode003SourceFrames } from "./review-timing";
import { BrassSprite, ThoughtTrail } from "./CinematicEffects";
import { KWKCh001Mascot } from "../../mascot/KWKCh001Mascot";
import { DoorAndChair, OpeningRoomBackdrop, PeekJamb } from "./OpeningRoomBackdrop";
import { arrivalStartX, openingPeek, openingShots } from "./opening-shots";
import { closingThanksFrame, stagingCue } from "./staging-timing";
import { roomShots, tabletop, tabletopInsert } from "./tabletop";
import { tamilFonts } from "../../theme/tamilFonts";

type Prop = "books" | "notebook" | "coffee" | "card";

function NameCard() {
  const { x, y, width } = tabletop.card;
  return <>
    <TableContact x={x + width / 2} y={y + 27} width={width + 19} depth={27} />
    <svg width={width} height={85 * width / 156} viewBox="0 0 156 85"
      style={{ position: "absolute", left: x, top: y - 45, overflow: "visible" }}>
      <g>
        <path d="M16 22 145 5 155 59 142 66Z" fill="#aa815a" stroke="#6e4c39" strokeWidth="1.6" />
        <path d="M16 22 145 5 137 61 2 80Z" fill="#f1dbb1" stroke="#876342" strokeWidth="2" strokeLinejoin="round" />
        <path d="M22 28 137 12 131 55 12 72Z" fill="#fff0d0" stroke="#b7986f" strokeWidth="1.2" />
      </g>
    </svg>
  </>;
}

function Notebook({ opening, bookmark, grade }: { opening: number; bookmark: number; grade?: string }) {
  const { x, y, width, contact } = tabletop.notebook;
  // E03 contains both objects. Hold the glasses in their original position while the
  // procedural cover gives way to the approved open plate. The crop follows the lenses.
  const glasses = "polygon(56% 64%, 65% 60%, 71% 64%, 77% 62%, 85% 60%, 96% 64%, 100% 70%, 100% 100%, 48% 100%, 48% 87%, 54% 76%)";
  const spread = smoothstep(.28, .88, opening);
  const cover = 1 - smoothstep(.05, .58, opening);
  return <>
    <TableContact x={contact[0]} y={contact[1]} width={304} depth={79} />
    {cover > 0 && <svg width="321" height="168" viewBox="0 0 321 168"
      style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      <defs><linearGradient id="burgundy-cover" x1="0" y1="0" x2="0.9" y2="1">
        <stop stopColor="#713b41" /><stop offset="1" stopColor="#3d161f" />
      </linearGradient></defs>
      <g transform={`translate(${134 * (1 - cover)} ${-35 * (1 - cover)}) scale(${cover} 1)`}>
        <path d="M17 58 164 15 240 84 55 146 18 70Z" fill="#d8b88d" stroke="#57382b" strokeWidth="3" />
        <path d="M14 56 162 11 242 79 54 139Z" fill="url(#burgundy-cover)" stroke="#471d27" strokeWidth="4" />
        <path d="M27 58 161 18 226 78 57 131Z" fill="none" stroke="#cb9a68" strokeWidth="1.5" />
        <path d="m55 138 10 19 4-9 9 5-9-20Z" fill="#913634" />
        <path d="m107 69 12-11 22 3-12 11Z" fill="none" stroke="#c89360" strokeWidth="1.2" />
      </g>
    </svg>}
    {spread > 0 && <div style={{ position: "absolute", left: x, top: y, width, height: width * 827 / 1731,
      clipPath: `inset(0 ${48 * (1 - spread)}% 0 ${48 * (1 - spread)}%)` }}>
      <EnvironmentArtwork plate="E03" x={0} y={0} width={width} filter={grade} />
    </div>}
    {spread < 1 && <div style={{ position: "absolute", left: x, top: y, width, height: width * 827 / 1731,
      clipPath: glasses }}>
      <EnvironmentArtwork plate="E03" x={0} y={0} width={width} filter={grade} />
    </div>}
    {bookmark > 0 && <svg width="321" height="168" style={{ position: "absolute", left: x, top: y }} viewBox="0 0 321 168">
      <path d="m95 34 15-3 15 26-10-2-6 5Z" fill="#4d7573" opacity={bookmark} />
      <path d="m98 37 10-2 10 17" fill="none" stroke="#b7c7a6" opacity={bookmark * .68} />
    </svg>}
  </>;
}

function Room({ grade, camera, props, performer, opening = 1, bookmark = 0, insert = false,
  coffeeOffset = 0, door = .7, chair = 1, seat = 0, overlay }: {
  grade: EnvironmentGrade; camera: EnvironmentCamera; props: readonly Prop[]; performer?: ReactNode;
  opening?: number; bookmark?: number; insert?: boolean; coffeeOffset?: number; door?: number; chair?: number; seat?: number;
  overlay?: ReactNode;
}) {
  const { fps } = useVideoConfig();
  const filter = grade === "cool" ? "saturate(.82) brightness(.89)" : undefined;
  const { books, notebook, coffee, plate } = tabletop;
  return <AbsoluteFill style={{ background: "#302017", overflow: "hidden" }}>
      <AbsoluteFill style={{ filter: insert ? "blur(25px) brightness(.66)" : camera !== roomShots.wide ? "blur(3px) brightness(.88)" : "brightness(.95)",
        transformOrigin: "72% 64%", transform: `scale(${1 + Math.min((camera.zoom - 1) * .24, .26)})` }}>
        <OpeningRoomBackdrop />
        <DoorAndChair door={door} chair={chair} seat={seat} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 70% 38%,#f8d5a91f 0%,#362f2929 48%,#211810a3 100%)" }} />
    <AbsoluteFill style={{ transformOrigin: `${camera.x}px ${camera.y}px`,
      transform: `translateX(${camera.slide ?? 0}px) scale(${camera.zoom})` }}>
      <TableContact x={895} y={1036} width={1700} depth={142} strength={.71} />
      <EnvironmentArtwork plate="E02" {...plate} filter={filter} />
      {props.includes("books") && <>
        <TableContact x={books.contact[0]} y={books.contact[1]} width={202} depth={50} />
        <EnvironmentArtwork plate="E06" x={books.x} y={books.y} width={books.width} filter={filter} />
      </>}
      {props.includes("notebook") && <Notebook opening={opening} bookmark={bookmark} grade={filter} />}
      {props.includes("coffee") && <svg width="1920" height="1080" style={{ position: "absolute", inset: 0 }}>
        <FilterCoffeeSet material="copper" position={[coffee.x + coffeeOffset, coffee.y]} scale={coffee.scale}
          duration={episode003SourceFrames / fps} froth={.79} steamOpacity={.57} highlightIntensity={.82} />
      </svg>}
      {props.includes("card") && <NameCard />}
      {performer}
    </AbsoluteFill>
    {overlay}
  </AbsoluteFill>;
}

function WaitingGuest({ x, audience = false }: { x: number; audience?: boolean }) {
  return <KWKCh001Mascot design="v02" artworkPack="cinematic-v1" cinematicPolish
    expression={audience ? "warm" : "curious"} intensity={.68} blink={false}
    placement={{ position: { x: x / 1920, y: tabletop.mascot.contactY / 1080 }, scale: .87 }}
    gazeTarget={audience ? undefined : { x: .36, y: .48 }} />;
}

export function NarrationFirstOpening({ grade }: { grade: EnvironmentGrade }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { id, start } = openingShots.filter((shot) => frame >= shot.start).at(-1)!;
  const second = (frame - start) / fps;
  const s = (from: number, to: number) => smoothstep(from, to, second);
  const mark = arrivalStartX * 1920;

  switch (id) {
    case "peek": {
      const lean = smoothstep(openingPeek.from, openingPeek.eyeContact, frame)
        * (1 - smoothstep(openingPeek.retreat, 92, frame));
      return <Room grade={grade} camera={tabletopInsert(mark, 511, 2.62, 1490, 501)} props={[]}
        performer={<WaitingGuest x={mark + 275 * (1 - lean)} audience />}
        overlay={<PeekJamb x={1458} />} />;
    }
    case "welcome":
      return <Room grade={grade} camera={roomShots.wide} props={["books", "notebook"]}
        opening={0} chair={s(2.35, 3.94)} />;
    case "door":
      return <Room grade={grade} camera={tabletopInsert(1375, 435, 1.32, 1040, 486)}
        props={["books"]} door={lerp(.98, .70, s(.24, 3.52))} />;
    case "coffee":
      return <Room grade={grade} camera={tabletopInsert(tabletop.coffee.x, 728, 2.85, 958, 579)}
        props={["coffee"]} insert coffeeOffset={-95 * (1 - s(.03, .86))} />;
    case "seat":
      return <Room grade={grade} camera={tabletopInsert(870, 698, 1.36, 783, 603)}
        props={["coffee", "notebook"]} opening={0} seat={s(.03, .68)} />;
    case "talk":
      return <Room grade={grade} camera={tabletopInsert(840, 577, 1.56, 940, 653)}
        props={["coffee", "notebook"]} opening={0} />;
    case "return":
      return <Room grade={grade} camera={tabletopInsert(mark, 552, 1.91, 1530, 543)}
        props={["coffee"]} performer={<WaitingGuest x={mark + lerp(105, -30, s(.28, 2.75))} />}
        overlay={<PeekJamb x={1458} />} />;
    case "look-back":
      return <Room grade={grade} camera={tabletopInsert(mark, 525, 2.12, 1410, 480)}
        props={[]} performer={<WaitingGuest x={mark + lerp(29, 0, s(.18, 1.30))} audience />}
        overlay={<PeekJamb x={1458} />} />;
    case "face":
      return <Room grade={grade} camera={tabletopInsert(mark, 535, 2.12, 1200, 508)}
        props={[]} performer={<WaitingGuest x={mark - 13 * s(1.53, 2.04)} audience />}
        overlay={<PeekJamb x={1570} />} />;
  }
}

export function CoffeeCornerScene({ cue, frame, performer, grade }: {
  cue: string; frame: number; performer: ReactNode; grade: EnvironmentGrade;
}) {
  const { fps } = useVideoConfig();
  const second = frame / fps;
  const s = (start: number, end: number) => smoothstep(start, end, second);
  const surprise = cue === "S03-05" && second >= 2.52;
  const thanks = (closingThanksFrame - stagingCue("S06-05").startFrame) / fps;

  const cameras: Record<string, EnvironmentCamera> = {
    "S02-01": roomShots.medium,
    "S02-02": roomShots.medium,
    "S02-03": roomShots.medium,
    "S03-02": { x: 972, y: 688, zoom: 1.12 },
    "S03-03": { x: 1470, y: 646, zoom: 1.55 },
    "S03-04": { x: 1545, y: 655, zoom: 1.44 },
    "S03-05": surprise ? { x: 1395, y: 652, zoom: 1.52 } : roomShots.medium,
    "S03-06": second < 1.9 ? { x: 1395, y: 652, zoom: 1.52 } : roomShots.wide,
    "S04-01": roomShots.wide,
    "topic-return": roomShots.wide,
    "S05-01": { x: 1560, y: 763, zoom: lerp(1, 1.16, s(1.6, 5.4)) },
    "S06-01": roomShots.wide,
    "S06-03": { x: 1290, y: 728, zoom: 1.91 },
    "S06-04": { x: 1360, y: 700, zoom: 1.76 },
    "S06-05": { x: 1450, y: 738, zoom: lerp(1.33, 1.16, s(thanks - .8, thanks)) },
  };
  const props: Prop[] = [];
  if (cue.startsWith("S05")) props.push("card");
  if (!cue.startsWith("S02")) props.push("notebook");
  props.push("coffee");
  const closed = cue.startsWith("S02") || cue === "S03-01";
  return <Room grade={grade} camera={cameras[cue] ?? roomShots.medium} props={props}
    opening={closed ? 0 : cue === "S03-02" ? s(.47, 2.02) : 1}
    bookmark={cue === "S03-02" ? s(1.38, 2.10) : closed ? 0 : 1}
    performer={performer} overlay={cue === "S03-03" ? <>
      <BrassSprite name="curiosity-question-mark" x={722} y={393} width={106} height={150}
        opacity={s(.10, .40) * (1 - s(1.21, 1.68))} />
      <AbsoluteFill style={{ opacity: 1 - s(3.46, 3.99) }}>
        <ThoughtTrail points={[[830, 553, 22], [779, 505, 34], [718, 459, 50]]} progress={s(1.29, 2.62)} />
      </AbsoluteFill>
    </> : surprise ? <BrassSprite name="surprise-exclamation-mark" x={1485} y={377} width={99} height={154}
      opacity={s(2.62, 2.81) * (1 - s(3.38, 3.74))} />
      : <SignatureSlogan cue={cue} second={second} />} />;
}

function SignatureSlogan({ cue, second }: { cue: string; second: number }) {
  const laugh = cue === "S06-03";
  const thought = cue === "S06-04";
  const farewell = cue === "S06-05";
  if (!laugh && !thought && !farewell) return null;
  const opacity = farewell ? 1 - smoothstep(.16, .76, second) : smoothstep(0, .18, second);
  if (opacity === 0) return null;
  return <div lang="ta" style={{ position: "absolute", left: 150, top: 291, width: 768,
    padding: "23px 27px", borderRadius: 22, background: "linear-gradient(90deg,#2f211ce6,#3b281bc4 75%,#3b281b00)",
    color: "#fff0ce", textShadow: "0 4px 14px #201811", fontFamily: tamilFonts.serif,
    fontSize: 58, fontWeight: 750, lineHeight: 1.39, opacity: thought ? 1 : opacity }}>
    <div>லைட்டா சிரிப்போம்,</div>
    {!laugh && <div style={{ color: "#fff6e5", opacity: thought ? opacity : 1 }}>டீப்பா யோசிப்போம்!</div>}
  </div>;
}
