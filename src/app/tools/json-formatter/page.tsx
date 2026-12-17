import { createPageMetadata } from "@/lib/page-metadata";

import { JsonFormatter } from "@/features/json-formatter/components/json-formatter";

export const metadata = createPageMetadata(
  "/tools/json-formatter/",
  "JSON Formatter | DevKit",
  "Format, validate and minify JSON directly in your browser.",
);

export default function JsonFormatterPage() {
  return <JsonFormatter />;
}
