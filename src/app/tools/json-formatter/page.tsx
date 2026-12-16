import type { Metadata } from "next";

import { JsonFormatter } from "@/features/json-formatter/components/json-formatter";

export const metadata: Metadata = {
  title: "JSON Formatter | DevKit",
  description: "Format, validate and minify JSON securely in your browser.",
};

export default function JsonFormatterPage() {
  return <JsonFormatter />;
}
