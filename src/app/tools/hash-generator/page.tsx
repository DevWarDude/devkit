import type { Metadata } from "next";

import { HashGenerator } from "@/features/hash-generator/components/hash-generator";

export const metadata: Metadata = {
  title: "Hash Generator | DevKit",
  description:
    "Generate SHA-256, SHA-384 and SHA-512 hashes directly in your browser.",
};

export default function HashGeneratorPage() {
  return <HashGenerator />;
}
