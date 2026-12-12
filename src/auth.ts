import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { authConfig } from "@/auth.config";
import { connectMongo } from "@/lib/mongoose";
import User from "@/models/User";
import { headers } from "next/headers";
import { checkLoginLockout, clearLoginFailures, recordLoginFailure } from "@/lib/rate-limit";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = credentials?.email;
        const password = credentials?.password;
        if (!email || !password || typeof email !== "string" || typeof password !== "string") {
          return null;
        }
        const emailKey = email.toLowerCase().trim();
        const requestHeaders = await headers();
        const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
        const lockoutKey = `${ip}:${emailKey}`;
        const lockout = checkLoginLockout(lockoutKey);
        if (lockout.locked) return null;
        if (lockout.delayMs > 0) {
          await new Promise((resolve) => setTimeout(resolve, lockout.delayMs));
        }

        await connectMongo();
        const user = await User.findOne({ email: emailKey }).select(
          "+passwordHash",
        );
        if (!user?.passwordHash) {
          recordLoginFailure(lockoutKey);
          return null;
        }
        const ok = await bcrypt.compare(password, user.passwordHash);
        if (!ok) {
          recordLoginFailure(lockoutKey);
          return null;
        }
        clearLoginFailures(lockoutKey);
        return {
          id: user._id.toString(),
          email: user.email,
          role: user.role === "editor" ? "editor" : "admin",
        };
      },
    }),
  ],
});
