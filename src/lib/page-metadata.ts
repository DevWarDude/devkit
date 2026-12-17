import type { Metadata } from "next";

import { siteConfig, siteUrl } from "@/config/site";

export function createPageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = siteUrl ? new URL(path, siteUrl).href : undefined;

  return {
    title,
    description,

    alternates: url
      ? {
          canonical: url,
        }
      : undefined,

    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title,
      description,
      url,
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
