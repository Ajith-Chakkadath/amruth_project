import { z } from "zod";
import { getAdminSession, hasRole } from "@/lib/authz";
import { jsonData, jsonError } from "@/lib/api-response";
import { buildS3ObjectKey, createPresignedUpload } from "@/lib/s3";

const bodySchema = z.object({
  fileName: z
    .string()
    .trim()
    .min(1)
    .max(200)
    .regex(/^[A-Za-z0-9][A-Za-z0-9._ -]*\.[A-Za-z0-9]{1,8}$/, "Invalid file name"),
  contentType: z.enum(["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"]),
  fileSize: z.number().int().positive().max(10 * 1024 * 1024),
  folder: z.string().min(1),
});

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return jsonError("unauthorized", "Sign in required", 401);
  }
  if (!hasRole(session.user.role, "admin")) {
    return jsonError("forbidden", "Administrator role required", 403);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("bad_request", "Invalid JSON", 400);
  }

  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("validation_error", "Invalid payload", 422, parsed.error.flatten());
  }

  try {
    const key = buildS3ObjectKey(parsed.data.folder, parsed.data.fileName);
    const upload = await createPresignedUpload({
      key,
      contentType: parsed.data.contentType,
    });

    return jsonData({
      key,
      uploadUrl: upload.uploadUrl,
      assetUrl: upload.assetUrl,
    });
  } catch (error) {
    return jsonError(
      "s3_config_error",
      error instanceof Error ? error.message : "Upload configuration error",
      500,
    );
  }
}
