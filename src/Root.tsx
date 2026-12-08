import { Composition } from "remotion";
import { MascotAnimationShowcase, MascotNeutral, MascotRigDemo } from "./mascot/MascotPreviews";
import { FormatPreview } from "./compositions/FormatPreview";
import { TamilTypographyPreview } from "./compositions/TamilTypographyPreview";
import { AnimationTimingPreview } from "./compositions/AnimationTimingPreview";
import { AnimationShowcase, enginePreviews, previewSeconds } from "./compositions/EnginePreviews";
import { PillayarSuzhiPreviews } from "./episodes/001-pillayar-suzhi/previews";
import { GenerationsPreviews } from "./episodes/002-generations/Episode";
import { PillayarSuzhiVisualPreviews } from "./episodes/001-pillayar-suzhi/visual-previews";
import { PillayarSuzhiCuts } from "./episodes/001-pillayar-suzhi/Episode";
import { videoConfig } from "./utils/video";

export function Root() {
  return (
    <>
      <Composition
        id="LandscapePreview"
        component={FormatPreview}
        defaultProps={{ preset: "parchment" }}
        {...videoConfig("landscape", 3)}
      />
      <Composition
        id="PortraitPreview"
        component={FormatPreview}
        defaultProps={{ preset: "cinematic" }}
        {...videoConfig("portrait", 3)}
      />
      <Composition
        id="TamilTypographyPreview"
        component={TamilTypographyPreview}
        {...videoConfig("landscape", 3)}
      />
      <Composition
        id="KWK-Mascot-Neutral"
        component={MascotNeutral}
        defaultProps={{ background: "light" }}
        {...videoConfig("landscape", 6)}
      />
      <Composition
        id="KWK-Mascot-RigDemo"
        component={MascotRigDemo}
        defaultProps={{ background: "dark" }}
        {...videoConfig("landscape", 12)}
      />
      <Composition
        id="KWK-Mascot-AnimationShowcase"
        component={MascotAnimationShowcase}
        defaultProps={{ background: "auto" }}
        {...videoConfig("landscape", 36)}
      />
      <Composition
        id="AnimationTimingPreview"
        component={AnimationTimingPreview}
        {...videoConfig("landscape", 2)}
      />
      {Object.entries(enginePreviews).map(([id, component]) => (
        <Composition key={id} id={id} component={component} {...videoConfig("landscape", previewSeconds)} />
      ))}
      <Composition id="AnimationShowcase" component={AnimationShowcase}
        {...videoConfig("landscape", Object.keys(enginePreviews).length * previewSeconds)} />
      <PillayarSuzhiPreviews />
      <PillayarSuzhiVisualPreviews />
      <PillayarSuzhiCuts />
      <GenerationsPreviews />
    </>
  );
}
