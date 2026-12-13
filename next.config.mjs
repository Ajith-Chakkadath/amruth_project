import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ["mongoose"],
  turbopack: {
    root: __dirname,
  },
  images: {
    localPatterns: [
      { pathname: "/uploads/**" },
      { pathname: "/about/**" },
      { pathname: "/properties/**" },
      { pathname: "/home/**" },
      { pathname: "/contact/**" },
    ],
    remotePatterns: [
      { protocol: "https", hostname: "**.amazonaws.com" },
      { protocol: "https", hostname: "**.cloudfront.net" },
        { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async headers() {
    const securityHeaders = [
      {
        key: "Content-Security-Policy",
        value: [
          "default-src 'self'",
          "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "style-src-elem 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "img-src 'self' data: blob: https:",
          "font-src 'self' data: https://fonts.gstatic.com",
          "connect-src 'self' https:",
          "frame-src https://www.google.com https://maps.google.com",
          "object-src 'none'",
          "base-uri 'self'",
          "frame-ancestors 'self'",
          "form-action 'self'",
        ].join("; "),
      },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];

    if (process.env.NODE_ENV === "production") {
      securityHeaders.push({
        key: "Strict-Transport-Security",
        value: "max-age=31536000; includeSubDomains",
      });
    }

    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  /**
   * next-auth/react still reads NEXTAUTH_URL in the client bundle. Mirror AUTH_URL so
   * session/csrf requests stay aligned and avoid ClientFetchError from wrong origins.
   */
  env: {
    NEXTAUTH_URL:
      process.env.AUTH_URL || process.env.NEXTAUTH_URL || "http://localhost:3000",
  },
};

export default nextConfig;

