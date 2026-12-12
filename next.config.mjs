import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function normalizeSiteUrl(raw) {
  const fallback = "http://localhost:3000";
  if (!raw?.trim()) return fallback;

  const value = raw.trim();
  if (/^https?:\/\//i.test(value)) return value;

  const protocol = /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(value) ? "http" : "https";
  return `${protocol}://${value}`;
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    localPatterns: [{ pathname: "/**" }],
  },
  serverExternalPackages: ["mongoose"],
  turbopack: {
    root: __dirname,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; img-src 'self' data: blob: https:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; connect-src 'self' https:; font-src 'self' data:",
          },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
    ];
  },
  /**
   * next-auth/react still reads NEXTAUTH_URL in the client bundle. Mirror AUTH_URL so
   * session/csrf requests stay aligned and avoid ClientFetchError from wrong origins.
   */
  env: {
    NEXTAUTH_URL: normalizeSiteUrl(
      process.env.AUTH_URL || process.env.NEXTAUTH_URL || process.env.VERCEL_URL,
    ),
  },
};

export default nextConfig;

