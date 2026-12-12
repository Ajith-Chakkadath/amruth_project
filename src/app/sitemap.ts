import type { MetadataRoute } from "next";

const publicPaths = ["/", "/about", "/services", "/courses", "/incubation", "/research", "/contact", "/apply-now"];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.AUTH_URL ?? "http://localhost:3000";
  return publicPaths.map((path) => ({
    url: new URL(path, baseUrl).toString(),
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
