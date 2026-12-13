import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { authConfig } from "@/auth.config";
import { connectMongo } from "@/lib/mongoose";
import LoginRateLimit from "@/models/LoginRateLimit";
import User from "@/models/User";

const LOGIN_BLOCK_THRESHOLD = 5;
const LOGIN_MAX_BACKOFF_MS = 15 * 60_000;

function loginKeys(email: string, request?: Request) {
  const ip =
    request?.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request?.headers.get("x-real-ip")?.trim() ||
    "unknown";
  const normalizedEmail = email.toLowerCase().trim();
  return [`account:${normalizedEmail}`, `ip:${ip}`];
}

async function isLoginBlocked(keys: string[]) {
  const now = new Date();
  const blocked = await LoginRateLimit.exists({
    key: { $in: keys },
    blockedUntil: { $gt: now },
  });
  return Boolean(blocked);
}

async function recordLoginFailure(keys: string[]) {
  const now = new Date();
  await Promise.all(
    keys.map(async (key) => {
      const state = await LoginRateLimit.findOneAndUpdate(
        { key },
        {
          $inc: { failures: 1 },
          $set: { lastFailedAt: now },
          $setOnInsert: { key },
        },
        { upsert: true, new: true, setDefaultsOnInsert: true },
      ).lean();

      if (!state || state.failures < LOGIN_BLOCK_THRESHOLD) return;

      const backoffMs = Math.min(
        LOGIN_MAX_BACKOFF_MS,
        30_000 * 2 ** Math.min(state.failures - LOGIN_BLOCK_THRESHOLD, 5),
      );
      await LoginRateLimit.updateOne(
        { key },
        { $set: { blockedUntil: new Date(now.getTime() + backoffMs) } },
      );
    }),
  );
}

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
        if (!email || !password || typeof email !== "string" || typeof password !== "string") {
          return null;
        }
        await connectMongo();
        const keys = loginKeys(email, request);
        if (await isLoginBlocked(keys)) return null;
        const user = await User.findOne({ email: email.toLowerCase().trim() }).select(
          "+passwordHash",
        );
        if (!user?.passwordHash) {
          await recordLoginFailure(keys);
          return null;
        }
        const ok = await bcrypt.compare(password, user.passwordHash);
        if (!ok) {
          await recordLoginFailure(keys);
          return null;
        }
        await LoginRateLimit.deleteMany({ key: { $in: keys } });
        return { id: user._id.toString(), email: user.email, role: user.role };
      },
    }),
  ],
});
