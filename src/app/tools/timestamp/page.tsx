import type { Metadata } from "next";

import { TimestampConverter } from "@/features/timestamp/components/timestamp-converter";

export const metadata: Metadata = {
  title: "Timestamp Converter | DevKit",
  description:
    "Convert Unix timestamps, milliseconds, ISO 8601, UTC and local dates directly in your browser.",
};

export default function TimestampPage() {
  return <TimestampConverter />;
}
