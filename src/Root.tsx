import { Composition } from "remotion";
import { FormatPreview } from "./compositions/FormatPreview";
import { TamilTypographyPreview } from "./compositions/TamilTypographyPreview";
import { AnimationTimingPreview } from "./compositions/AnimationTimingPreview";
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
        id="AnimationTimingPreview"
        component={AnimationTimingPreview}
        {...videoConfig("landscape", 2)}
      />
    </>
  );
}
