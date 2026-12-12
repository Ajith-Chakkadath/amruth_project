/** @type {import('next').NextConfig} */
const isDevelopment = process.env.NODE_ENV !== "production";
const scriptSource = `'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""}`;

const nextConfig = {
  reactStrictMode: true,
  output: "standalone",
  serverExternalPackages: ["mongoose"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.amazonaws.com" },
      { protocol: "https", hostname: "www.figma.com" },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              `default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; script-src ${scriptSource}; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data: https:; connect-src 'self' https:; frame-src 'self' https://www.google.com https://maps.google.com; form-action 'self';`,
          },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
        ],
      },
    ];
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

