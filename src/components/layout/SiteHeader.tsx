"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { normalizeSiteNavHref, parseSiteNavHref } from "@/lib/site-path";
import SiteNavLink from "@/components/layout/SiteNavLink";
import AdamClinicBrandIcon from "@/components/brand/AdamClinicBrandIcon";
import { defaultHeaderActions, defaultHeaderBrand } from "@/data/site-defaults";

export type NavItem = { label: string; href: string; active?: boolean };

function isActive(pathname: string, href: string) {
  const targetPath = parseSiteNavHref(href).pathname || href;
  if (targetPath === "/") return pathname === "/";
  return pathname === targetPath || pathname.startsWith(`${targetPath}/`);
}

const CENTER_NAV = [
  { keys: ["home"], href: "/", label: "Home" },
  { keys: ["about", "about us"], href: "/about", label: "About Us" },
  { keys: ["services", "service"], href: "/services", label: "Services" },
  { keys: ["doctors", "doctor"], href: "/doctors", label: "Doctors" },
  { keys: ["appointments", "appointment"], href: "/appointments", label: "Appointments" },
  { keys: ["contact", "contact us"], href: "/contact", label: "Contact Us" },
] as const;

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

  const displayNavItems = CENTER_NAV.map(({ keys, href, label }) => {
    const found = validNavItems.find((item) =>
      (keys as readonly string[]).includes(item.label.trim().toLowerCase()),
    );
    if (found) {
      return {
        label: found.label.trim() || label,
        href: normalizeSiteNavHref(found.href, href),
      };
    }
    return { label, href };
  });

  const brand = brandTitle.trim() || defaultHeaderBrand;
  const bookNowLabel =
    headerActions?.inquireLabel?.trim() || defaultHeaderActions.inquireLabel;
  const bookNowHref = normalizeSiteNavHref(
    headerActions?.inquireHref ?? defaultHeaderActions.inquireHref,
    "/contact?apply=1",
  );

  return (
    <header className="site-header site-header--institutional site-header--thea site-header--adam">
      <div className="site-header__shell section-shell">
        <div className="site-header__inner">
          <SiteNavLink className="brand" href="/" aria-label={`${brand} home`}>
            <AdamClinicBrandIcon className="brand__icon brand__icon--medkit" size={36} />
            <span className="brand__title">{brand}</span>
          </SiteNavLink>

          <nav
            className={`site-nav site-nav--institutional site-nav--center${isMenuOpen ? " is-open" : ""}`}
            id="site-navigation"
            aria-label="Primary"
          >
            {displayNavItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <SiteNavLink
                  key={item.label}
                  className={`site-nav__link${active ? " site-nav__link--active" : ""}`}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </SiteNavLink>
              );
            })}

            <div className="site-nav__mobile-actions">
              <SiteNavLink
                className="site-header__inquire-btn site-header__inquire-btn--mobile"
                href={bookNowHref}
                onClick={() => setIsMenuOpen(false)}
              >
                {bookNowLabel}
              </SiteNavLink>
            </div>
          </nav>

          <div className="site-header__actions">
            <SiteNavLink className="site-header__inquire-btn" href={bookNowHref}>
              {bookNowLabel}
            </SiteNavLink>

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
