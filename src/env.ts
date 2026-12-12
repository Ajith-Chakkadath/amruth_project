import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";
import { normalizeSiteUrl } from "@/lib/site-url";

export const env = createEnv({
  server: {
    MONGODB_URI: z.string().min(1),
    AUTH_SECRET: z.string().min(32),
    AUTH_URL: z.preprocess(
      (val) => (typeof val === "string" && val ? normalizeSiteUrl(val) : val),
      z.string().url(),
    ),
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    ENABLE_DEV_API: z.enum(["0", "1"]).default("0"),
    PREVIEW_SECRET: z.string().min(1).optional(),
    RESEND_API_KEY: z.string().optional(),
    CONTACT_TO_EMAIL: z.string().email().optional(),
    CONTACT_FROM_EMAIL: z.string().trim().min(1).optional(),
    AWS_ACCESS_KEY_ID: z.string().min(1).optional(),
    AWS_SECRET_ACCESS_KEY: z.string().min(1).optional(),
    AWS_REGION: z.string().min(1).optional(),
    AWS_BUCKET_NAME: z.string().min(1).optional(),
    AWS_FOLDER: z.string().min(1).optional(),
  },
  client: {},
  runtimeEnv: {
    MONGODB_URI: process.env.MONGODB_URI,
    AUTH_SECRET: process.env.AUTH_SECRET,
    AUTH_URL: process.env.AUTH_URL,
    NODE_ENV: process.env.NODE_ENV,
    ENABLE_DEV_API: process.env.ENABLE_DEV_API,
    PREVIEW_SECRET: process.env.PREVIEW_SECRET,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
    AWS_ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID,
    AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY,
    AWS_REGION: process.env.AWS_REGION,
    AWS_BUCKET_NAME: process.env.AWS_BUCKET_NAME,
    AWS_FOLDER: process.env.AWS_FOLDER,
  },
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
  emptyStringAsUndefined: true,
});
