"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { scrollToSiteTarget } from "@/lib/site-scroll";

/** Scroll to hash targets after cross-page navigation. */
export default function SiteScrollManager() {
  const pathname = usePathname();

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;

    const timeout = window.setTimeout(() => scrollToSiteTarget(hash), 0);
    return () => window.clearTimeout(timeout);
  }, [pathname]);

  return null;
}
