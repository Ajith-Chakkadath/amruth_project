import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const imageBucket = process.env.AWS_BUCKET_NAME?.trim();
const imageRegion = process.env.AWS_REGION?.trim();
const trustedImageHostname = imageBucket
  ? imageRegion === "ap-south-1"
    ? `${imageBucket}.s3.amazonaws.com`
    : imageRegion
      ? `${imageBucket}.s3.${imageRegion}.amazonaws.com`
      : null
  : null;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: trustedImageHostname
      ? [{ protocol: "https", hostname: trustedImageHostname, pathname: "/**" }]
      : [],
  },
  serverExternalPackages: ["mongoose"],
  turbopack: {
    root: __dirname,
  },
  async headers() {
    const scriptSource =
      process.env.NODE_ENV === "development"
        ? "'self' 'unsafe-inline' 'unsafe-eval'"
        : "'self' 'unsafe-inline'";
    const securityHeaders = [
      {
        key: "Content-Security-Policy",
        value:
          `default-src 'self'; script-src ${scriptSource}; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: blob: https:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https:; frame-src 'self' https://maps.google.com https://www.google.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests`,
      },
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=()",
      },
    ];

    return [{ source: "/:path*", headers: securityHeaders }];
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

