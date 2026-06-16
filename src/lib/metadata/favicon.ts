import type { Metadata } from "next";
import { defaultFaviconSrc } from "@/data/site-defaults";

const FAVICON_MIME_BY_EXTENSION: Record<string, string> = {
  svg: "image/svg+xml",
  png: "image/png",
  ico: "image/x-icon",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
};

function faviconMimeType(url: string): string | undefined {
  const extension = url.split("?")[0]?.split("#")[0]?.split(".").pop()?.toLowerCase();
  return extension ? FAVICON_MIME_BY_EXTENSION[extension] : undefined;
}

export function resolveFaviconMetadata(faviconSrc?: string | null): Metadata["icons"] {
  const url = faviconSrc?.trim() || defaultFaviconSrc;
  const type = faviconMimeType(url);
  return {
    icon: type ? [{ url, type }] : [{ url }],
  };
}
