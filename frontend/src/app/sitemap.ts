import type { MetadataRoute } from "next";
import { landingUrls, languages } from "@/lib/search";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(landingUrls).map((url) => ({ url, alternates: { languages } }));
}
