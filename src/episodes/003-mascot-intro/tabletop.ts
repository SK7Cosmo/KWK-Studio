import type { EnvironmentCamera } from "../../illustrations/CinematicEnvironment";

// Coordinates are on the unprojected 1920 × 1080 E02 plate. Prop bases reference
// the playing surface, including in inserts. The apron begins near y=890.
export const tabletop = {
  plate: { x: 82, y: 636, width: 1644 },
  books: { x: 218, y: 631, width: 210, contact: [319, 787] },
  notebook: { x: 442, y: 708, width: 321, contact: [601, 837] },
  coffee: { x: 826, y: 787, scale: .55 },
  card: { x: 894, y: 851, width: 132 },
  mascot: { left: 907, right: 1698, contactY: 869.4 },
  safe: { left: 96, top: 54, right: 1824, bottom: 1012 },
} as const;

export const roomShots = {
  wide: { x: 960, y: 540, zoom: 1 },
  doorway: { x: 1690, y: 794, zoom: 1.11 },
  medium: { x: 1580, y: 782, zoom: 1.16 },
  close: { x: 1740, y: 753, zoom: 1.30 },
} satisfies Record<string, EnvironmentCamera>;

// Insets share the table projection but have their own crop and prop selection.
export function tabletopInsert(x: number, y: number, zoom: number, screenX = 960, screenY = 540): EnvironmentCamera {
  return { x: (x * zoom - screenX) / (zoom - 1), y: (y * zoom - screenY) / (zoom - 1), zoom };
}
