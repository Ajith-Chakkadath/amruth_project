import type { NextAuthConfig } from "next-auth";

export const authConfig: NextAuthConfig = {
  trustHost: process.env.NODE_ENV !== "production" || process.env.AUTH_TRUST_HOST === "true",
  session: { strategy: "jwt", maxAge: 60 * 60 * 8 },
  pages: { signIn: "/admin/login" },
  callbacks: {
    authorized({ auth, request }) {
      const p = request.nextUrl.pathname;
      if (
        (p.startsWith("/admin") && !p.startsWith("/admin/login")) ||
        p.startsWith("/api/v1/admin")
      ) {
        return !!auth?.user;
      }
      return true;
    },
    jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
        token.role = (user as { role?: "admin" }).role ?? "admin";
      }
      return token;
    },
    session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
        session.user.role = token.role === "admin" ? token.role : "admin";
      }
      return session;
    },
  },
  providers: [],
};
