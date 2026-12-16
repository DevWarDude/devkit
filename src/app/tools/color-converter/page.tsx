import type { Metadata } from "next";

import { ColorConverter } from "@/features/color-converter/components/color-converter";

export const metadata: Metadata = {
  title: "Color Converter | DevKit",
  description:
    "Convert HEX, RGB and HSL colors with live previews, opacity controls and CSS-ready output.",
};

export default function ColorConverterPage() {
  return <ColorConverter />;
}
