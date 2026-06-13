const DEFAULT_HEADER_OFFSET = 72;

export function getStickyHeaderOffset(): number {
  if (typeof document === "undefined") return DEFAULT_HEADER_OFFSET;
  const header = document.querySelector<HTMLElement>(".site-header--institutional");
  if (!header) return DEFAULT_HEADER_OFFSET;
  return Math.ceil(header.getBoundingClientRect().height);
}

export function scrollToSiteTarget(
  hash: string | null | undefined,
  opts?: { behavior?: ScrollBehavior },
): void {
  if (typeof window === "undefined") return;

  const behavior = opts?.behavior ?? "smooth";

  if (!hash || hash === "#") {
    window.scrollTo({ top: 0, behavior });
    return;
  }

  const id = decodeURIComponent(hash.replace(/^#/, ""));

  const scrollToElement = (): boolean => {
    const element = document.getElementById(id);
    if (!element) return false;

    const top =
      element.getBoundingClientRect().top + window.scrollY - getStickyHeaderOffset();
    window.scrollTo({ top: Math.max(0, top), behavior });
    return true;
  };

  if (scrollToElement()) return;

  let attempts = 0;
  const interval = window.setInterval(() => {
    attempts += 1;
    if (scrollToElement() || attempts >= 24) {
      window.clearInterval(interval);
      if (attempts >= 24) window.scrollTo({ top: 0, behavior });
    }
  }, 50);
}
