import {FilterCoffeeSet} from "../../illustrations/FilterCoffeeSet";
import {ConceptDiagram} from "../../engines/ConceptDiagram";
import {tamilFonts} from "../../theme/tamilFonts";
import type {Beat, Scene} from "./storyboard";

const pine = "#104d47";
const brick = "#a04123";
const ink = "#402318";
const paper = "#fff5db";

const titles: Record<Exclude<Scene, "kitchen">, [string, string]> = {
  welcome: ["ஃபில்டர் காபி", "Filter coffee"],
  ingredients: ["தேவையானவை", "Two ingredients"],
  coffee: ["ஒரு கப் காபிக்கு", "Coffee decoction"],
  milk: ["ஒரு கப் காபிக்கு", "Hot milk"],
  double: ["இரண்டு கப் காபிக்கு", "Double the recipe"],
  measure: ["இரண்டு கப் காபிக்கு", "Measure both"],
  serve: ["காபி தயார்", "Coffee for two"],
  guests: ["இன்னும் இரண்டு பேர்!", "Four cups?"],
  compare: ["நான்கு கப் காபிக்கு", "Coffee for four"],
  finish: ["எல்லோருக்கும் காபி", "Coffee for everyone"],
};

function Tumblers({count, x, y, scale}: {count: number; x: number; y: number; scale: number}) {
  return <svg width={1920} height={1080} style={{position: "absolute", inset: 0}}>
    {Array.from({length: count}, (_, i) =>
      <FilterCoffeeSet key={i} position={[x + (i - (count - 1) / 2) * scale * 320, y]}
        scale={scale} steamIntensity={.5} duration={4} />)}
  </svg>;
}

const colors = {text: ink, fill: "#fffaf0", line: pine, accent: brick};
function Measures({focus}: {focus: boolean}) {
  return <ConceptDiagram viewBox="0 0 1050 220" colors={colors} duration={.41}
    style={{position: "absolute", width: 1050, height: 220, left: -525, top: 233}}
    nodes={[
      {id: "coffee", text: "½ cup decoction", x: 268, y: 110, width: 475, height: 145, size: 48, at: 0},
      {id: "milk", text: "1½ cups milk", x: 782, y: 110, width: 452, height: 145, size: 48, at: .5, highlight: focus},
    ]} />;
}

function FourCups({focus}: {focus: boolean}) {
  return <div style={{position: "absolute", top: 219, left: -470, width: 940, fontFamily: "Georgia, serif"}}>
    <div style={{display: "grid", gridTemplateColumns: "1.45fr 1fr 1fr", alignItems: "center",
      fontSize: 53, lineHeight: "112px", color: ink, textAlign: "center"}}>
      <div />
      <div style={{fontSize: 37, color: pine}}>One cup</div>
      <div style={{fontSize: 37, color: pine}}>Four cups</div>
      {["Decoction", "¼ cup", "1 cup", "Hot milk", "¾ cup", "3 cups"].map((value, i) =>
        <div key={value} style={{borderTop: "2px solid #cda76e", textAlign: i % 3 === 0 ? "left" : "center",
          paddingLeft: i % 3 === 0 ? 46 : 0,
          color: i % 3 === 2 ? brick : ink, fontWeight: i % 3 === 2 ? 700 : 400}}>{value}</div>)}
    </div>
    {focus && <ConceptDiagram viewBox="0 0 300 356" colors={{...colors, fill: "transparent"}}
      style={{position: "absolute", width: 276, height: 356, left: 665, top: 0}}
      nodes={[{id: "result", x: 150, y: 178, text: "", width: 288, height: 335, highlight: true, at: .32}]} />}
  </div>;
}

export function Recipe({beat}: {beat: Beat}) {
  const {scene, emphasis} = beat;
  if (scene === "kitchen") return null;
  const [ta, en] = titles[scene];
  const question = scene === "guests" || scene === "finish";
  const side = beat.kamala.role === "companion" ? (beat.kamala.placement ?? "right") : undefined;
  const center = question ? 1380 : scene === "compare" ? 960 : side === "left" ? 1220 : 695;
  const single = scene === "coffee" || scene === "milk";
  const top = question ? 310 : 164;
  return <>
    <div style={{position: "absolute", left: center, top, color: question ? paper : pine,
      textAlign: "center", whiteSpace: "nowrap", fontFamily: "Georgia, serif"}}>
      <div lang="ta" style={{position: "absolute", left: 0, transform: "translateX(-50%)",
        fontFamily: tamilFonts.serif, fontSize: 42, color: question ? "#ffda90" : brick, fontWeight: 700}}>{ta}</div>
      <div style={{position: "absolute", top: 86, transform: "translateX(-50%)", fontSize: question ? 88 : 99,
        fontWeight: 700, letterSpacing: -3}}>{en}</div>
      {single && <div style={{position: "absolute", top: 223, transform: "translateX(-50%)", fontSize: 214,
        color: brick, fontWeight: 700}}>{scene === "coffee" ? "¼" : "¾"}<span style={{fontSize: 98}}> cup</span></div>}
      {scene === "ingredients" && <div style={{position: "absolute", top: 269, transform: "translateX(-50%)",
        fontSize: 68, color: ink}}>Coffee decoction <span style={{color: brick}}>+</span> hot milk</div>}
      {(single || scene === "ingredients" || scene === "measure") && <div style={{
        position: "absolute", left: -431, top: 523, width: 862, display: "flex", gap: 9,
      }}>
        {["Decoction", "Milk", "Milk", "Milk"].map((part, i) => {
          const selected = !single || (scene === "coffee" ? i === 0 : i > 0);
          return <div key={i} style={{flex: 1, background: i ? "#fffcf4" : "#713920",
            color: i ? ink : paper, border: "2px solid #ba864e", lineHeight: "84px",
            fontSize: 35, opacity: selected ? 1 : .23}}>{part}</div>;
        })}
      </div>}
      {scene === "double" && <ConceptDiagram viewBox="0 0 720 172" duration={.42}
        colors={colors} nodes={[
          {id: "one", text: "1 cup", x: 146, y: 86, width: 250, height: 120, size: 55, at: 0},
          {id: "two", text: "2 cups", x: 571, y: 86, width: 250, height: 120, size: 55, at: .36},
        ]} links={[{from: "one", to: "two", at: .62, arrow: emphasis === "arrow"}]}
        style={{position: "absolute", left: -540, top: 229, width: 1080, height: 258}} />}
      {scene === "measure" && <Measures focus={emphasis === "highlight"} />}
      {scene === "compare" && <FourCups focus={emphasis === "highlight"} />}
    </div>
    {scene === "welcome" && <Tumblers count={1} x={center} y={992} scale={1.8} />}
    {scene === "serve" && <Tumblers count={2} x={center} y={994} scale={1.45} />}
    {scene === "finish" && <Tumblers count={4} x={center} y={1008} scale={.75} />}
  </>;
}
