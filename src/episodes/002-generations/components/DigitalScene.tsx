import { createContext, useContext, useId, useState, type ReactNode } from "react";
import { Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { resolveTheme, type StudioTheme } from "../../../theme/theme";
import { mix, progressAtFrame } from "../../../utils/timing";
import { secondsToFrames } from "../../../utils/video";
import { resolveDigitalArtwork } from "../artwork/artwork";
import { digitalCueWindows } from "../audio-sync/digital-cues";
import { sceneTiming, type DigitalSceneId } from "../timing";
import { GenerationTitle } from "./GenerationTitle";
import { SceneCanvas } from "./SceneCanvas";

const sceneColors = {
  S05: { background: "#141d1d", surface: "#14292d", accent: "#82e2d1" },
  S06: { background: "#15172a", surface: "#212640", accent: "#aab9ff" },
  S07: { background: "#102327", surface: "#142f37", accent: "#8ae8ee" },
  S08: { background: "#172322", surface: "#28362f", accent: "#f3d999" },
  S09: { background: "#231b11", surface: "#30291b", accent: "#f2cd8e" },
  S10: { background: "#161b1b", surface: "#182628", accent: "#edc88e" },
} satisfies Record<DigitalSceneId, object>;

export type DigitalThemeOverride = Partial<Pick<StudioTheme, "background" | "surface" | "accent" | "foreground">>;
const DigitalTheme = createContext(resolveTheme("cinematic"));
export const useDigitalTheme = () => useContext(DigitalTheme);

export function DigitalPalette({ id, theme, children }: {
  id: DigitalSceneId;
  theme?: DigitalThemeOverride;
  children: ReactNode;
}) {
  return (
    <DigitalTheme.Provider value={resolveTheme("cinematic", { ...sceneColors[id], ...theme })}>
      {children}
    </DigitalTheme.Provider>
  );
}

type DigitalBeat = ReactNode | ((seconds: number) => ReactNode);

export function DigitalScene({ id, withAudio, theme, beats, children }: {
  id: DigitalSceneId;
  withAudio?: boolean;
  theme?: DigitalThemeOverride;
  beats: Record<number, DigitalBeat>;
  children?: ReactNode;
}) {
  const { fps } = useVideoConfig();
  const bounds = sceneTiming(id);
  const cues = digitalCueWindows(id, fps);
  const shots: { plate: string; from: number; end: number }[] = [];
  for (const cue of cues) {
    const previous = shots.at(-1);
    if (previous && previous.plate === cue.plate && previous.end === cue.from) previous.end = cue.end;
    else if (cue.plate) shots.push({ plate: cue.plate, from: cue.from, end: cue.end });
  }

  return (
    <DigitalPalette id={id} theme={theme}>
      <SceneCanvas withAudio={withAudio} audioStartFrame={bounds.startFrame} audioEndFrame={bounds.endFrame}>
        {children}
        {shots.map(({ plate, from, end }) => (
          <Sequence key={from} layout="none" name={plate} from={from} durationInFrames={end - from}>
            <DigitalPlate assetId={plate} seconds={(end - from) / fps} />
          </Sequence>
        ))}
        {cues.map(({ id: cueId, number, name, from, end }) => {
          const beat = beats[number];
          if (beat === undefined) throw new Error(`Missing picture for ${cueId}`);
          return (
            <Sequence key={cueId} layout="none" name={`${cueId} · ${name}`} from={from} durationInFrames={end - from}>
              {typeof beat === "function" ? beat((end - from) / fps) : beat}
            </Sequence>
          );
        })}
      </SceneCanvas>
    </DigitalPalette>
  );
}

export function DigitalPlate({ assetId, seconds }: { assetId: string; seconds: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useDigitalTheme();
  const [failed, setFailed] = useState(false);
  const asset = resolveDigitalArtwork(assetId);
  if (!asset || failed) return <RoomFallback />;

  // A shallow move within the contain bounds keeps the original mark in frame.
  const progress = progressAtFrame(frame, { duration: secondsToFrames(seconds, fps), easing: "inOutCubic" });
  const scale = Math.min(1920 / asset.width, 1080 / asset.height) * mix(0.986, 1, progress);
  const width = asset.width * scale;
  const height = asset.height * scale;

  return (
    <g>
      <rect width={1920} height={1080} fill={theme.background} />
      <foreignObject x={(1920 - width) / 2} y={(1080 - height) / 2} width={width} height={height}>
        <Img src={staticFile(asset.path)} alt="" maxRetries={0} onError={() => setFailed(true)}
          style={{ display: "block", width: "100%", height: "100%", objectFit: "contain" }} />
      </foreignObject>
    </g>
  );
}

function RoomFallback() {
  const theme = useDigitalTheme();
  const id = useId();
  return (
    <g>
      <defs>
        <linearGradient id={id} x2="1" y2="1">
          <stop stopColor={theme.surface} />
          <stop offset="1" stopColor={theme.background} />
        </linearGradient>
      </defs>
      <rect width={1920} height={1080} fill={`url(#${id})`} />
      <path d="M0 820L1920 690V1080H0Z" fill={theme.background} />
      <path d="M1080 100h640v550h-640ZM1400 100v550M1080 375h640" fill="none"
        stroke={theme.accent} strokeWidth={12} opacity={0.24} />
      <path d="M980 700h670l104 116H885Zm46 116-32 214m611-214 35 214" fill={theme.surface}
        stroke={theme.accent} strokeWidth={5} opacity={0.65} />
    </g>
  );
}

export function DigitalTitle({ name, years, tamil, y = 300, exitAt }: {
  name: string;
  years: string;
  tamil: string;
  y?: number;
  exitAt?: number;
}) {
  const theme = useDigitalTheme();
  return (
    <GenerationTitle name={name} years={years} tamil={tamil} x={154} y={y} titleSize={72}
      paper={theme.foreground} accent={theme.accent} accentDeep={theme.accent} yearPlate={theme.surface}
      scrim={theme.background} scrimOpacity={0.94} exitAt={exitAt} />
  );
}

export function SideLight({ opacity = 0.85 }: { opacity?: number }) {
  const id = useId();
  const theme = useDigitalTheme();
  return (
    <g>
      <defs>
        <linearGradient id={id}>
          <stop stopColor={theme.background} stopOpacity={opacity} />
          <stop offset="46%" stopColor={theme.background} stopOpacity={opacity * 0.78} />
          <stop offset="74%" stopColor={theme.background} stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect width={1920} height={1080} fill={`url(#${id})`} />
    </g>
  );
}
