import type { Metadata } from "next";

import { RegexPlayground } from "@/features/regex/components/regex-playground";

export const metadata: Metadata = {
  title: "Regex Playground | DevKit",
  description:
    "Test regular expressions, highlight matches and inspect capture groups directly in your browser.",
};

export default function RegexPage() {
  return <RegexPlayground />;
}
