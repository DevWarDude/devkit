import type { Metadata } from "next";

import { CssPlayground } from "@/features/css-playground/components/css-playground";

export const metadata: Metadata = {
  title: "CSS Playground | DevKit",
  description:
    "Experiment with CSS gradients, borders, spacing and shadows using interactive controls and live previews.",
};

export default function CssPlaygroundPage() {
  return <CssPlayground />;
}
