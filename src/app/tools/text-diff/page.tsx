import type { Metadata } from "next";

import { TextDiff } from "@/features/text-diff/components/text-diff";

export const metadata: Metadata = {
  title: "Text Diff Checker | DevKit",
  description:
    "Compare text and code with side-by-side differences, highlighted changes and line statistics.",
};

export default function TextDiffPage() {
  return <TextDiff />;
}
