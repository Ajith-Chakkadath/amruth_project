import path from "node:path";
import { mkdir, writeFile } from "node:fs/promises";
import { auth } from "@/auth";
import { jsonData, jsonError } from "@/lib/api-response";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const IMAGE_EXTENSIONS = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
} as const;

function sanitizeSegment(value: string) {
  return value
    .trim()
    .replace(/^\/+|\/+$/g, "")
    .replace(/[^a-zA-Z0-9/_-]+/g, "-")
    .replace(/\/{2,}/g, "/");
}

function sanitizeFileName(value: string) {
  const clean = value
    .trim()
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/-+/g, "-");
  return clean.length > 0 ? clean : "upload";
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return jsonError("unauthorized", "Sign in required", 401);
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return jsonError("bad_request", "Invalid form data", 400);
  }

  const file = formData.get("file");
  const folderValue = String(formData.get("folder") ?? "");
  if (!(file instanceof File)) {
    return jsonError("validation_error", "File is required", 422);
  }
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    return jsonError("validation_error", "Only JPEG, PNG, WebP, and AVIF images are allowed", 422);
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return jsonError("validation_error", "Image must be 5 MB or smaller", 422);
  }

  const folder = sanitizeSegment(folderValue || "misc");
  const fileStem = (file.name || "upload").replace(/\.[^/.]+$/, "");
  const fileName = `${sanitizeFileName(fileStem)}.${IMAGE_EXTENSIONS[file.type as keyof typeof IMAGE_EXTENSIONS]}`;
  const uniqueName = `${new Date().toISOString().slice(0, 10)}-${crypto.randomUUID()}-${fileName}`;
  const relativeDir = path.join("uploads", folder);
  const publicDir = path.join(process.cwd(), "public", relativeDir);
  const absolutePath = path.join(publicDir, uniqueName);

  try {
    await mkdir(publicDir, { recursive: true });
    const bytes = new Uint8Array(await file.arrayBuffer());
    await writeFile(absolutePath, bytes);
  } catch (error) {
    return jsonError(
      "upload_error",
      error instanceof Error ? error.message : "Failed to save upload",
      500,
    );
  }

  return jsonData({
    assetUrl: `/${relativeDir.replace(/\\/g, "/")}/${uniqueName}`,
  });
}
