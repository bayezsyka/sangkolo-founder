import type { MetadataRoute } from "next";
import { URL_SITUS } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: URL_SITUS }];
}
