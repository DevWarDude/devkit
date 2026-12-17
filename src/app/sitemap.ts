import type { MetadataRoute } from "next";

import { siteUrl } from "@/config/site";
import { tools } from "@/config/tools";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) {
    return [];
  }

  const paths = [
    "/",
    ...tools.flatMap((tool) =>
      tool.href ? [`${tool.href.replace(/\/+$/, "")}/`] : [],
    ),
  ];

  return paths.map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
