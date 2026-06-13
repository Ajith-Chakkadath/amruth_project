"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import { isSameSitePath, parseSiteNavHref } from "@/lib/site-path";
import { scrollToSiteTarget } from "@/lib/site-scroll";

type SiteNavLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
};

export default function SiteNavLink({ href, onClick, ...rest }: SiteNavLinkProps) {
  const pathname = usePathname();
  const router = useRouter();
  const parsed = parseSiteNavHref(href);

  if (parsed.external) {
    return <a href={parsed.href} onClick={onClick} {...(rest as ComponentProps<"a">)} />;
  }

  const linkHref =
    parsed.hash && !parsed.pathname
      ? `${pathname}${parsed.search}${parsed.hash}`
      : parsed.href;

  const targetPathname = parsed.pathname || pathname;

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;

    const samePage = isSameSitePath(pathname, targetPathname);
    if (!samePage) return;

    event.preventDefault();

    if (parsed.search && !parsed.hash) {
      router.push(linkHref);
      window.requestAnimationFrame(() => scrollToSiteTarget(null));
      return;
    }

    window.history.pushState(null, "", linkHref);

    if (parsed.hash) {
      scrollToSiteTarget(parsed.hash);
      return;
    }

    scrollToSiteTarget(null);
  }

  return <Link href={linkHref} onClick={handleClick} {...rest} />;
}
