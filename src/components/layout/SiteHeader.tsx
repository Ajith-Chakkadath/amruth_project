"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import StaynexBrandIcon from "@/components/brand/StaynexBrandIcon";
import { normalizeSitePath } from "@/lib/site-path";
import { defaultHeaderActions, defaultHeaderBrand, defaultNavItems } from "@/data/site-defaults";

export type NavItem = { label: string; href: string; active?: boolean };

function isActive(pathname: string, href: string) {
  const base = href.split("#")[0] || "/";
  if (base === "/") return pathname === "/";
  return pathname === base || pathname.startsWith(`${base}/`);
}

const FALLBACK_NAV = defaultNavItems;

export default function SiteHeader({
  navItems,
  brandTitle = defaultHeaderBrand,
  headerActions,
}: {
  navItems: NavItem[];
  brandTitle?: string;
  headerActions?: {
    contactLabel?: string;
    inquireLabel?: string;
    inquireHref?: string;
  };
}) {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isMenuOpen]);

  const validNavItems = navItems.filter(
    (item): item is { label: string; href: string; active?: boolean } =>
      typeof item?.href === "string" &&
      item.href.trim() !== "" &&
      typeof item?.label === "string" &&
      item.label.trim() !== "",
  );

  const displayNavItems =
    validNavItems.length > 0
      ? validNavItems.map((item) => ({
          label: item.label.trim(),
          href: normalizeSitePath(item.href, item.href),
        }))
      : FALLBACK_NAV;

  const brand = brandTitle.trim() || defaultHeaderBrand;
  const ctaLabel =
    headerActions?.inquireLabel?.trim() || defaultHeaderActions.inquireLabel;
  const ctaHref = normalizeSitePath(
    headerActions?.inquireHref ?? defaultHeaderActions.inquireHref,
    "/contact",
  );

  return (
    <header className="site-header site-header--institutional site-header--staynex">
      <div className="site-header__shell section-shell">
        <div className="site-header__inner">
          <Link className="brand" href="/" aria-label={`${brand} home`}>
            <StaynexBrandIcon className="brand__icon brand__icon--staynex" size={32} />
            <span className="brand__title">{brand}</span>
          </Link>

          <nav
            className={`site-nav site-nav--institutional site-nav--center${isMenuOpen ? " is-open" : ""}`}
            id="site-navigation"
            aria-label="Primary"
          >
            {displayNavItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={`${item.label}-${item.href}`}
                  className={`site-nav__link${active ? " site-nav__link--active" : ""}`}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="site-nav__mobile-actions">
              <Link
                className="site-header__inquire-btn site-header__inquire-btn--mobile"
                href={ctaHref}
                onClick={() => setIsMenuOpen(false)}
              >
                {ctaLabel}
              </Link>
            </div>
          </nav>

          <div className="site-header__actions">
            <Link className="site-header__inquire-btn" href={ctaHref}>
              {ctaLabel}
            </Link>

            <button
              suppressHydrationWarning
              className={`menu-toggle menu-toggle--institutional${isMenuOpen ? " is-open" : ""}`}
              type="button"
              aria-expanded={isMenuOpen}
              aria-controls="site-navigation"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              <span className="menu-toggle__icon" aria-hidden="true">
                <span className="menu-toggle__line" />
                <span className="menu-toggle__line" />
                <span className="menu-toggle__line" />
              </span>
              <span className="visually-hidden">
                {isMenuOpen ? "Close menu" : "Open menu"}
              </span>
            </button>
          </div>

          {isMenuOpen ? (
            <button
              type="button"
              className="site-nav-backdrop site-nav-backdrop--institutional"
              aria-label="Close menu"
              onClick={() => setIsMenuOpen(false)}
            />
          ) : null}
        </div>
      </div>
    </header>
  );
}
