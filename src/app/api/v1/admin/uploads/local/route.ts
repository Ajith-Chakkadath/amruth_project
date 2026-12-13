import path from "node:path";
import { mkdir, writeFile } from "node:fs/promises";
import { auth } from "@/auth";
import { jsonData, jsonError } from "@/lib/api-response";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const IMAGE_SIGNATURES = {
  "image/jpeg": (bytes: Uint8Array) => bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff,
  "image/png": (bytes: Uint8Array) =>
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a,
  "image/webp": (bytes: Uint8Array) =>
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50,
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
  if (session?.user?.role !== "admin") {
    return jsonError("forbidden", "Admin access required", 403);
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

  if (file.size > MAX_IMAGE_BYTES) {
    return jsonError("validation_error", "Image must be 5 MB or smaller", 422);
  }

  const signatureCheck = IMAGE_SIGNATURES[file.type as keyof typeof IMAGE_SIGNATURES];
  if (!signatureCheck) {
    return jsonError("validation_error", "Only JPEG, PNG, and WebP images are allowed", 422);
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  if (!signatureCheck(bytes)) {
    return jsonError("validation_error", "The uploaded file is not a valid image", 422);
  }

  const folder = sanitizeSegment(folderValue || "misc");
  const fileName = sanitizeFileName(file.name || "upload");
  const uniqueName = `${new Date().toISOString().slice(0, 10)}-${crypto.randomUUID()}-${fileName}`;
  const relativeDir = path.join("uploads", folder);
  const publicDir = path.join(process.cwd(), "public", relativeDir);
  const absolutePath = path.join(publicDir, uniqueName);

  try {
    await mkdir(publicDir, { recursive: true });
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
