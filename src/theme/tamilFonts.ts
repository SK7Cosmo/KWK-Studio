import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

export const tamilFonts = {
  sans: "Noto Sans Tamil",
  serif: "Noto Serif Tamil",
} as const;

for (const [family, file] of [
  [tamilFonts.sans, "NotoSansTamil.ttf"],
  [tamilFonts.serif, "NotoSerifTamil.ttf"],
]) {
  void loadFont({
    family,
    url: staticFile(`fonts/${file}`),
    weight: "100 900",
  });
}
