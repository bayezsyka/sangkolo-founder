import type { MetadataRoute } from "next";
import { URL_KANONIS } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: URL_KANONIS,
      lastModified: new Date(),
    },
  ];
}
