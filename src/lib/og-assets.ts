import { readFile } from "node:fs/promises";
import { join } from "node:path";

const fontsDir = join(process.cwd(), "src/assets/fonts");

const [geistRegular, geistBold, logo] = await Promise.all([
  readFile(join(fontsDir, "Geist-Regular.ttf")),
  readFile(join(fontsDir, "Geist-Bold.ttf")),
  readFile(join(process.cwd(), "src/app/icon.svg"), "base64"),
]);

export const ogFonts = [
  {
    name: "Geist",
    data: geistRegular,
    style: "normal" as const,
    weight: 400 as const,
  },
  {
    name: "Geist",
    data: geistBold,
    style: "normal" as const,
    weight: 700 as const,
  },
];

export const ogLogoSrc = `data:image/svg+xml;base64,${logo}`;
