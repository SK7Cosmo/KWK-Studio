import type { CSSProperties } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { tamilFonts } from "../theme/tamilFonts";
import { mix, progressAtFrame } from "../utils/timing";
import { secondsToFrames } from "../utils/video";

export type DiagramLabel = {
  id: string; x: number; y: number; text: string; lang?: "en" | "ta"; at?: number; size?: number;
};
export type DiagramNode = DiagramLabel & { width?: number; height?: number; highlight?: boolean };
export type DiagramGroup = {
  id: string; x: number; y: number; width: number; height: number;
  label?: string; lang?: "en" | "ta"; at?: number;
};
export type DiagramLink = { from: string; to: string; at?: number; arrow?: boolean };
export type ConceptDiagramProps = {
  viewBox: string;
  nodes: readonly DiagramNode[];
  links?: readonly DiagramLink[];
  groups?: readonly DiagramGroup[];
  labels?: readonly DiagramLabel[];
  stagger?: number;
  duration?: number;
  colors?: Partial<{ text: string; fill: string; line: string; accent: string; group: string }>;
  style?: CSSProperties;
};

function edge(node: DiagramNode, dx: number, dy: number) {
  const scale = 1 / Math.max(Math.abs(dx) / ((node.width ?? 170) / 2),
    Math.abs(dy) / ((node.height ?? 88) / 2));
  return { x: node.x + dx * scale, y: node.y + dy * scale };
}

export function ConceptDiagram({
  viewBox, nodes, links = [], groups = [], labels = [], stagger = 0.22, duration = 0.45,
  colors, style,
}: ConceptDiagramProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = { text: "#142D39", fill: "#FFF", line: "#597D89", accent: "#116A70", group: "#DCEBEE", ...colors };
  const reveal = (at: number) => progressAtFrame(frame, {
    delay: secondsToFrames(at, fps), duration: secondsToFrames(duration, fps), easing: "outCubic",
  });
  const byId = new Map(nodes.map((node, index) => [node.id, { node, at: node.at ?? index * stagger }]));
  const text = (lang: DiagramLabel["lang"]) => ({
    lang, fontFamily: lang === "ta" ? tamilFonts.sans : "Arial, sans-serif",
    fill: palette.text,
  });
  return (
    <svg viewBox={viewBox} role="img" aria-label="Concept diagram" style={{ width: "100%", height: "100%", ...style }}>
      {groups.map(({ id, x, y, width, height, label, lang, at = 0 }) => (
        <g key={id} opacity={reveal(at)}>
          <rect {...{ x, y, width, height }} rx={25} fill={palette.group} />
          {label && <text x={x + 24} y={y + 41} fontSize={24} fontWeight={600} {...text(lang)}>{label}</text>}
        </g>
      ))}
      {links.map(({ from, to, at, arrow }, index) => {
        const start = byId.get(from);
        const finish = byId.get(to);
        if (!start || !finish) return null;
        const dx = finish.node.x - start.node.x;
        const dy = finish.node.y - start.node.y;
        if (dx === 0 && dy === 0) return null;
        const a = edge(start.node, dx, dy);
        const b = edge(finish.node, -dx, -dy);
        const progress = reveal(at ?? Math.max(start.at, finish.at));
        const x = mix(a.x, b.x, progress);
        const y = mix(a.y, b.y, progress);
        const angle = Math.atan2(dy, dx) * 180 / Math.PI;
        return (
          <g key={index} opacity={progress}>
            <line x1={a.x} y1={a.y} x2={x} y2={y} stroke={palette.line} strokeWidth={3} />
            {arrow && <path d="M0 0 -13 -7 -13 7Z" fill={palette.line} transform={`translate(${x} ${y}) rotate(${angle})`} />}
          </g>
        );
      })}
      {nodes.map((node, index) => {
        const { id, x, y, width = 170, height = 88, text: label, lang, size = 32, highlight } = node;
        const progress = reveal(node.at ?? index * stagger);
        return (
          <g key={id} transform={`translate(${x} ${y + (1 - progress) * 12})`} opacity={progress}>
            <rect x={-width / 2} y={-height / 2} {...{ width, height }} rx={17}
              stroke={highlight ? palette.accent : palette.line} strokeWidth={highlight ? 5 : 2} fill={palette.fill} />
            <text textAnchor="middle" dominantBaseline="central" fontSize={size} fontWeight={highlight ? 700 : 500}
              {...text(lang)} fill={highlight ? palette.accent : palette.text}>{label}</text>
          </g>
        );
      })}
      {labels.map(({ id, x, y, text: label, lang, size = 24, at = 0 }) => (
        <text key={id} {...{ x, y }} textAnchor="middle" fontSize={size} opacity={reveal(at)} {...text(lang)}>{label}</text>
      ))}
    </svg>
  );
}
