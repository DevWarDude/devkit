import type { Metadata } from "next";

import { JsonToTypeScript } from "@/features/json-to-typescript/components/json-to-typescript";

export const metadata: Metadata = {
  title: "JSON to TypeScript | DevKit",
  description: "Convert JSON into TypeScript types directly in your browser.",
};

export default function JsonToTypeScriptPage() {
  return <JsonToTypeScript />;
}
