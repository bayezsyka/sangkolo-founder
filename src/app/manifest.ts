import type { MetadataRoute } from "next";
import { ICON_FOUNDER, NAMA_SINGKAT_FOUNDER } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: `Profil ${NAMA_SINGKAT_FOUNDER}`,
    short_name: "Farros",
    lang: "id",
    start_url: "/",
    scope: "/",
    display: "browser",
    theme_color: "#ffffff",
    background_color: "#ffffff",
    icons: [...ICON_FOUNDER],
  };
}
