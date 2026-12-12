import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  return ["/", "/about", "/services", "/contact"].map((path) => ({
    url: new URL(path, siteUrl).toString(),
  }));
}
