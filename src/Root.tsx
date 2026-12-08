import { Composition } from "remotion";
import { MascotAnimationShowcase, MascotNeutral, MascotRigDemo, SHOWCASE_DURATION_SECONDS } from "./mascot/MascotPreviews";
import {
  CINEMATIC_SECONDS, HELD_PROP_REVIEW_SECONDS, MascotCinematicShowcase, MascotHeldPropPreview,
  MascotPortraitPreview, PORTRAIT_SECONDS,
} from "./mascot/MascotCinematicPreviews";
import { MascotProductionRehearsal } from "./mascot/MascotProductionRehearsal";
import { MASTER_SHOWCASE_SECONDS, MascotMasterShowcase } from "./mascot/MascotMasterShowcase";
import { MASCOT_REHEARSAL_SECONDS } from "./mascot/mascot-rehearsal";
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
        {...videoConfig("landscape", SHOWCASE_DURATION_SECONDS)}
      />
      <Composition id="KWK-Mascot-CinematicShowcase" component={MascotCinematicShowcase}
        {...videoConfig("landscape", CINEMATIC_SECONDS)} />
      <Composition id="KWK-Mascot-PortraitPreview" component={MascotPortraitPreview}
        {...videoConfig("portrait", PORTRAIT_SECONDS)} />
      <Composition id="KWK-Mascot-HeldPropPreview" component={MascotHeldPropPreview}
        {...videoConfig("landscape", HELD_PROP_REVIEW_SECONDS)} />
      <Composition id="KWK-Mascot-RehearsalLandscape" component={MascotProductionRehearsal}
        {...videoConfig("landscape", MASCOT_REHEARSAL_SECONDS)} />
      <Composition id="KWK-Mascot-RehearsalPortrait" component={MascotProductionRehearsal}
        {...videoConfig("portrait", MASCOT_REHEARSAL_SECONDS)} />
      <Composition id="KWK-Mascot-MasterShowcase" component={MascotMasterShowcase}
        {...videoConfig("landscape", MASTER_SHOWCASE_SECONDS)} />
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
