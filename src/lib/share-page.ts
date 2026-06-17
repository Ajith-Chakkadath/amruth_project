type SharePageInput = {
  title: string;
  text?: string;
  url: string;
};

export type SharePageResult = "shared" | "copied" | "cancelled" | "failed";

function getAbsoluteUrl(url: string): string {
  if (typeof window === "undefined") return url;
  if (/^https?:\/\//i.test(url)) return url;
  const path = url.startsWith("/") ? url : `/${url}`;
  return `${window.location.origin}${path}`;
}

export async function sharePageContent({
  title,
  text,
  url,
}: SharePageInput): Promise<SharePageResult> {
  const absoluteUrl = getAbsoluteUrl(url);

  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({
        title,
        text: text?.trim() || undefined,
        url: absoluteUrl,
      });
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return "cancelled";
      }
    }
  }

  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(absoluteUrl);
      return "copied";
    } catch {
      // Fall through to prompt.
    }
  }

  if (typeof window !== "undefined") {
    window.prompt("Copy this link:", absoluteUrl);
    return "copied";
  }

  return "failed";
}
