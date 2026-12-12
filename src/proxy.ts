import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";

/** NextAuth edge handler; wrapped so the default export is named `proxy` (Next.js 16+ file convention). */
const auth = NextAuth(authConfig).auth;

export default function proxy(...args: Parameters<typeof auth>) {
  const startedAt = Date.now();
  const request = args[0] as unknown as {
    method: string;
    nextUrl: { pathname: string };
  };
  const result = auth(...args) as unknown as Response | null | Promise<Response | null>;
  void Promise.resolve(result).then((response) => {
    console.info(
      JSON.stringify({
        event: "request",
        method: request.method,
        path: request.nextUrl.pathname,
        status: response?.status ?? 200,
        durationMs: Date.now() - startedAt,
      }),
    );
  });
  return result;
}

/** API routes perform their own `auth()` checks and return JSON 401 (no HTML redirect). */
export const config = {
  matcher: ["/admin/:path*"],
};
