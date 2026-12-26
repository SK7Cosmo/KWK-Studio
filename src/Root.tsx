import {
  MascotCanonicalMouthComparison, MascotCanonicalMouthExpressions, MascotCanonicalMouthFocused,
  MascotCanonicalMouthPreview, MascotFacialRealismContact, MascotFacialRealismPreview, R2_PREVIEW_SECONDS,
} from "./mascot/MascotFacialRealismReview";
import { FACE_REALISM_BEAT_SECONDS, FACE_REALISM_EMOTIONS } from "./mascot/mascot-face-realism";
import { Composition } from "remotion";
import { KamalaShowcase, showcaseSeconds } from "./compositions/KamalaShowcase";
import { mascotCapabilities } from "./mascot/mascot-presets";
import { MascotAnimationShowcase, MascotNeutral, MascotRigDemo, SHOWCASE_DURATION_SECONDS } from "./mascot/MascotPreviews";
import {
  CINEMATIC_SECONDS, HELD_PROP_REVIEW_SECONDS, MascotCinematicShowcase, MascotHeldPropPreview,
  MascotPortraitPreview, PORTRAIT_SECONDS,
} from "./mascot/MascotCinematicPreviews";
import { MascotProductionRehearsal } from "./mascot/MascotProductionRehearsal";
import { CINEMATIC_V1_SECONDS, MascotCinematicV1Review } from "./mascot/MascotCinematicV1Review";
import { MascotPerformanceReview } from "./mascot/MascotPerformanceReview";
import { PERFORMANCE_REVIEW_SECONDS } from "./mascot/mascot-performance-review";
import { MASTER_SHOWCASE_SECONDS, MascotMasterShowcase, MascotRedesignCinematic, REDESIGN_CINEMATIC_PREVIEW_SECONDS } from "./mascot/MascotMasterShowcase";
import { CANONICAL_SHOWCASE_SECONDS, CINEMATIC_MASTER_SHOWCASE_SECONDS } from "./mascot/mascot-master-showcase";
import { MascotExpressionBlind, MascotExpressionComparison, MascotExpressionContact, MascotRedesignScales, MascotRedesignStill } from "./mascot/MascotExpressionReview";
import { BLIND_SECONDS, COMPARISON_SECONDS, contactEmotions } from "./mascot/mascot-expression-review";
import { MASCOT_REHEARSAL_SECONDS } from "./mascot/mascot-rehearsal";
import { FormatPreview } from "./compositions/FormatPreview";
import { TamilTypographyPreview } from "./compositions/TamilTypographyPreview";
import { AnimationTimingPreview } from "./compositions/AnimationTimingPreview";
import { AnimationShowcase, enginePreviews, previewSeconds } from "./compositions/EnginePreviews";
import { PillayarSuzhiPreviews } from "./episodes/001-pillayar-suzhi/previews";
import { GenerationsPreviews } from "./episodes/002-generations/Episode";
import { KWK11BReviewRegistration } from "./episodes/003-mascot-intro/KWK11BReview";
import { Episode003StagingRegistration } from "./episodes/003-mascot-intro/Episode003Staging";
import { PillayarSuzhiVisualPreviews } from "./episodes/001-pillayar-suzhi/visual-previews";
import { PillayarSuzhiCuts } from "./episodes/001-pillayar-suzhi/Episode";
import { BankingEpisodeRegistration } from "./episodes/004-banking-kyc/BankingEpisode";
import { BankingReviewRegistration } from "./episodes/004-banking-kyc/BankingVisualShowcase";
import { videoConfig } from "./utils/video";
import { CHOREOGRAPHY_DEMO_ID, CHOREOGRAPHY_DEMO_SECONDS, MascotChoreographyDemo } from "./mascot/MascotChoreographyDemo";
import { MascotGestureReview } from "./mascot/MascotGestureReview";
import { gestureBeatSeconds, gestureCloseupBeats, gestureHeartBeats, gestureMasterBeats, gesturePortraitBeats,
  gestureReviewIds, gestureShowcaseBeats } from "./mascot/mascot-gesture-review";

import { EverydayAIRegistration } from "./episodes/005-everyday-ai/EverydayAI";

export function Root() {
  return (
    <>
      <KWK11BReviewRegistration />
      <Episode003StagingRegistration />
      <BankingReviewRegistration />
      <BankingEpisodeRegistration />
      <EverydayAIRegistration />
      <Composition id="KamalaShowcase" component={KamalaShowcase}
        {...videoConfig("landscape", showcaseSeconds)} />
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
      <Composition id="KWK-Mascot-CinematicV1Review" component={MascotCinematicV1Review}
        defaultProps={{ backdrop: "varied" }} {...videoConfig("landscape", CINEMATIC_V1_SECONDS)} />
      <Composition id="KWK-Mascot-PerformanceReview" component={MascotPerformanceReview}
        {...videoConfig("landscape", PERFORMANCE_REVIEW_SECONDS)} />
      <Composition id={CHOREOGRAPHY_DEMO_ID} component={MascotChoreographyDemo}
        {...videoConfig("landscape", CHOREOGRAPHY_DEMO_SECONDS)} />
      <Composition id={gestureReviewIds.showcase} component={MascotGestureReview} defaultProps={{ view: "showcase" }}
        {...videoConfig("landscape", gestureShowcaseBeats.length * gestureBeatSeconds)} />
      <Composition id={gestureReviewIds.master} component={MascotGestureReview} defaultProps={{ view: "master" }}
        {...videoConfig("landscape", gestureMasterBeats.length * gestureBeatSeconds)} />
      <Composition id={gestureReviewIds.portrait} component={MascotGestureReview} defaultProps={{ view: "portrait" }}
        {...videoConfig("portrait", gesturePortraitBeats.length * gestureBeatSeconds)} />
      <Composition id={gestureReviewIds.closeups} component={MascotGestureReview} defaultProps={{ view: "closeups" }}
        {...videoConfig("landscape", gestureCloseupBeats.length * gestureBeatSeconds)} />
      <Composition id={gestureReviewIds.heart} component={MascotGestureReview} defaultProps={{ view: "heart" }}
        {...videoConfig("landscape", gestureHeartBeats.length * gestureBeatSeconds)} />
      <Composition id="KWK-Mascot-RehearsalLandscape" component={MascotProductionRehearsal}
        {...videoConfig("landscape", MASCOT_REHEARSAL_SECONDS)} />
      <Composition id="KWK-Mascot-RehearsalPortrait" component={MascotProductionRehearsal}
        {...videoConfig("portrait", MASCOT_REHEARSAL_SECONDS)} />
      <Composition id="KWK-Mascot-MasterShowcase" component={MascotMasterShowcase}
        {...videoConfig("landscape", MASTER_SHOWCASE_SECONDS)} />
      <Composition id="KWK-Mascot-MasterShowcase-D2" component={MascotMasterShowcase}
        defaultProps={{ cinematic: true }} {...videoConfig("landscape", CINEMATIC_MASTER_SHOWCASE_SECONDS)} />
      <Composition id="KWK-Mascot-ExpressionContact" component={MascotExpressionContact}
        width={2200} height={1300} fps={30} durationInFrames={1} />
      <Composition id="KWK-Mascot-ExpressionBlind" component={MascotExpressionBlind}
        {...videoConfig("landscape", BLIND_SECONDS)} width={960} height={540} />
      <Composition id="KWK-Mascot-ExpressionComparison" component={MascotExpressionComparison}
        {...videoConfig("landscape", COMPARISON_SECONDS)} width={1440} height={448} />
      <Composition id="KWK-Mascot-FacialRealismContact" component={MascotFacialRealismContact}
        width={1510} height={864} fps={30} durationInFrames={1} />
      <Composition id="KWK-Mascot-FacialRealismPreview" component={MascotFacialRealismPreview}
        width={1014} height={458} fps={30} durationInFrames={Math.round(FACE_REALISM_BEAT_SECONDS * FACE_REALISM_EMOTIONS.length * 30)} />
      <Composition id="KWK-Mascot-CanonicalMouthComparison" component={MascotCanonicalMouthComparison}
        width={1510} height={458} fps={30} durationInFrames={1} />
      <Composition id="KWK-Mascot-CanonicalMouthFocused" component={MascotCanonicalMouthFocused}
        width={1510} height={864} fps={30} durationInFrames={1} />
      <Composition id="KWK-Mascot-CanonicalMouthExpressions" component={MascotCanonicalMouthExpressions}
        width={1780} height={908} fps={30} durationInFrames={1} />
      <Composition id="KWK-Mascot-CanonicalMouthPreview" component={MascotCanonicalMouthPreview}
        width={1014} height={458} fps={30} durationInFrames={Math.round(R2_PREVIEW_SECONDS * 30)} />
      <Composition id="KWK-Mascot-RedesignStill" component={MascotRedesignStill}
        {...videoConfig("landscape", 6)} />
      <Composition id="KWK-Mascot-RedesignExpressions" component={MascotExpressionContact} defaultProps={{ design: "v02" }}
        width={2200} height={1300} fps={30} durationInFrames={1} />
      <Composition id="KWK-Mascot-RedesignScales" component={MascotRedesignScales}
        width={1840} height={675} fps={30} durationInFrames={contactEmotions.length} />
      <Composition id="KWK-Mascot-RedesignBlind" component={MascotExpressionBlind} defaultProps={{ design: "v02" }}
        {...videoConfig("landscape", BLIND_SECONDS)} width={960} height={540} />
      <Composition id="KWK-Mascot-RedesignCinematic" component={MascotRedesignCinematic}
        {...videoConfig("landscape", REDESIGN_CINEMATIC_PREVIEW_SECONDS)} />
      <Composition id="KWK-Mascot-MasterShowcase-Redesign" component={MascotMasterShowcase}
        defaultProps={{ cinematic: true, design: "v02" }} {...videoConfig("landscape", CINEMATIC_MASTER_SHOWCASE_SECONDS)} />
      <Composition id={mascotCapabilities.cinematicShowcase.canonicalId} component={MascotMasterShowcase}
        defaultProps={{ cinematic: true, design: "v02", canonical: true }}
        {...videoConfig("landscape", CANONICAL_SHOWCASE_SECONDS)} />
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
