import type { Metadata } from "next";

import { JwtDecoder } from "@/features/jwt-decoder/components/jwt-decoder";

export const metadata: Metadata = {
  title: "JWT Decoder | DevKit",
  description: "Inspect JWT headers and payloads directly in your browser.",
};

export default function JwtDecoderPage() {
  return <JwtDecoder />;
}
