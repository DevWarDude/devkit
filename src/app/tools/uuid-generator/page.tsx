import type { Metadata } from "next";

import { UuidGenerator } from "@/features/uuid-generator/components/uuid-generator";

export const metadata: Metadata = {
  title: "UUID Generator | DevKit",
  description:
    "Generate cryptographically secure UUID v4 identifiers directly in your browser.",
};

export default function UuidGeneratorPage() {
  return <UuidGenerator />;
}
