import type { StudioTheme } from "../theme/theme";

export function OrbitStudy({
  size,
  progress,
  theme,
}: {
  size: number;
  progress: number;
  theme: StudioTheme;
}) {
  const angle = (progress - 0.25) * Math.PI * 2;

  return (
    <svg width={size} height={size} viewBox="0 0 480 480" aria-hidden="true">
      <circle cx="240" cy="240" r="214" fill={theme.surface} />
      <circle cx="240" cy="240" r="190" fill="none" stroke={theme.line} strokeWidth="2" />
      <circle cx="240" cy="240" r="152" fill="none" stroke={theme.line} strokeDasharray="2 8" />
      <path d="M26 240h428M240 26v428" stroke={theme.line} opacity=".5" />
      <path
        d="M240 88C327 88 392 155 392 240S327 392 240 392 88 327 88 240 155 88 240 88Z"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - progress}
        stroke={theme.accent}
        strokeWidth={4}
        fill="none"
      />
      <path d="m240 164 76 76-76 76-76-76Z" fill="none" stroke={theme.foreground} strokeWidth="2" />
      <circle cx="240" cy="240" r="16" fill={theme.accent} />
      <circle
        cx={240 + Math.cos(angle) * 152}
        cy={240 + Math.sin(angle) * 152}
        r={9}
        fill={theme.accent}
      />
    </svg>
  );
}
