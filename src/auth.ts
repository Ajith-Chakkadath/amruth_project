import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { authConfig } from "@/auth.config";
import { connectMongo } from "@/lib/mongoose";
import { rateLimit } from "@/lib/rate-limit";
import User from "@/models/User";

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
        const normalizedEmail = email.toLowerCase().trim();
        const limited = rateLimit(`login:${normalizedEmail}`, {
          limit: 5,
          windowMs: 60 * 1000,
        });
        if (!limited.allowed) {
          return null;
        }
        await connectMongo();
        const user = await User.findOne({ email: normalizedEmail }).select("+passwordHash");
        if (!user?.passwordHash) return null;
        const ok = await bcrypt.compare(password, user.passwordHash);
        if (!ok) return null;
        return { id: user._id.toString(), email: user.email, role: user.role };
      },
    }),
  ],
});
