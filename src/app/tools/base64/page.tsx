import type { Metadata } from "next";

import { Base64Converter } from "@/features/base64/components/base64-converter";

export const metadata: Metadata = {
  title: "Base64 Converter | DevKit",
  description:
    "Encode and decode Base64 and Base64URL strings directly in your browser.",
};

export default function Base64Page() {
  return <Base64Converter />;
}
