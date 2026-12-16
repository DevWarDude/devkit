import type { Metadata } from "next";

import { UrlEncoder } from "@/features/url-encoder/components/url-encoder";

export const metadata: Metadata = {
  title: "URL Encoder & Decoder | DevKit",
  description:
    "Encode and decode URLs, URI components and form values directly in your browser.",
};

export default function UrlEncoderPage() {
  return <UrlEncoder />;
}
