import type { MetadataRoute } from "next";

const publicPaths = [
  "",
  "about",
  "services",
  "doctors",
  "appointments",
  "contact",
  "privacy",
  "terms",
  "cookies",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.AUTH_URL ?? "http://localhost:3000").replace(/\/$/, "");
  return publicPaths.map((path) => ({
    url: path ? `${baseUrl}/${path}` : baseUrl,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}

