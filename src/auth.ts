import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { authConfig } from "@/auth.config";
import { connectMongo } from "@/lib/mongoose";
import User from "@/models/User";
import { clearRateLimit, getClientIp, isRateLimited, recordRateLimitAttempt } from "@/lib/rate-limit";

const AUTH_RATE_LIMIT = 5;
const AUTH_RATE_WINDOW_MS = 15 * 60 * 1000;

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, request) {
        const email = credentials?.email;
        const password = credentials?.password;
        const ipKey = `auth:ip:${getClientIp(request)}`;
        const accountKey =
          typeof email === "string"
            ? `auth:account:${email.toLowerCase().trim()}`
            : "auth:account:unknown";
        if (isRateLimited(ipKey, AUTH_RATE_LIMIT) || isRateLimited(accountKey, AUTH_RATE_LIMIT)) {
          return null;
        }
        if (!email || !password || typeof email !== "string" || typeof password !== "string") {
          recordRateLimitAttempt(ipKey, AUTH_RATE_WINDOW_MS);
          recordRateLimitAttempt(accountKey, AUTH_RATE_WINDOW_MS);
          return null;
        }
        await connectMongo();
        const user = await User.findOne({ email: email.toLowerCase().trim() }).select(
          "+passwordHash",
        );
        if (!user?.passwordHash) {
          recordRateLimitAttempt(ipKey, AUTH_RATE_WINDOW_MS);
          recordRateLimitAttempt(accountKey, AUTH_RATE_WINDOW_MS);
          return null;
        }
        const ok = await bcrypt.compare(password, user.passwordHash);
        if (!ok) {
          recordRateLimitAttempt(ipKey, AUTH_RATE_WINDOW_MS);
          recordRateLimitAttempt(accountKey, AUTH_RATE_WINDOW_MS);
          return null;
        }
        clearRateLimit(ipKey);
        clearRateLimit(accountKey);
        return { id: user._id.toString(), email: user.email };
      },
    }),
  ],
});
