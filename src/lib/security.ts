const IMAGE_CONTENT_TYPES = [
  "image/avif",
  "image/gif",
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

const IMAGE_CONTENT_TYPE_SET = new Set<string>(IMAGE_CONTENT_TYPES);

export const MAX_IMAGE_UPLOAD_BYTES = 5 * 1024 * 1024;

export function isAllowedImageContentType(value: string) {
  return IMAGE_CONTENT_TYPE_SET.has(value.toLowerCase());
}

export function getAllowedImageContentTypes() {
  return IMAGE_CONTENT_TYPES;
}

export function isSafeRelativeOrHttpUrl(value: string) {
  const trimmed = value.trim();
  if (trimmed.startsWith("/")) {
    return !trimmed.startsWith("//");
  }

  try {
    const url = new URL(trimmed);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

