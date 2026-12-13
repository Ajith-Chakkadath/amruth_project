"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ContactHqIconPicker from "@/components/admin/ContactHqIconPicker";
import ImageUploadField from "@/components/admin/ImageUploadField";
import {
  defaultHeaderActions,
  defaultFooterColumns,
  defaultFooterMeta,
  defaultHeaderBrand,
  defaultNavItems,
  defaultSeoDefaults,
} from "@/data/site-defaults";
import { resolveHeaderBrand } from "@/lib/header-brand";
import { resolveFooterContent } from "@/lib/resolve-site-footer";
import { resolveHeaderActions } from "@/lib/header-actions";
import { normalizeSitePath } from "@/lib/site-path";
import SiteFooter, { type FooterColumn } from "@/components/layout/SiteFooter";

type NavItem = { label: string; href: string };
type PageSummary = { slug: string; title: string };
type FooterLink = { label: string; href: string };
type ContactRow = { type: "location" | "phone" | "mail"; value: string };
type FooterLinkColumn = { title: string; links: FooterLink[] };
type FooterContactColumn = { title: string; contact: ContactRow[] };

function isLinkColumn(column: FooterColumn): column is FooterLinkColumn {
  return "links" in column;
}

function isContactColumn(column: FooterColumn): column is FooterContactColumn {
  return "contact" in column;
}

const DEFAULT_LINK_COLUMNS = defaultFooterColumns.filter(isLinkColumn) as FooterLinkColumn[];
const DEFAULT_LINK_COLUMN = DEFAULT_LINK_COLUMNS[0] ?? {
  title: "Quick Links",
  links: [],
};
const DEFAULT_SERVICES_COLUMN = DEFAULT_LINK_COLUMNS[1] ?? {
  title: "Our Services",
  links: [],
};
const DEFAULT_CONTACT_COLUMN = defaultFooterColumns.find(isContactColumn) as FooterContactColumn;

function getPageHref(page: PageSummary) {
  return page.slug === "home" ? "/" : `/${page.slug}`;
}

function normalizeContactRowType(type: string): ContactRow["type"] {
  if (type === "phone" || type === "mail" || type === "location") return type;
  if (type === "email") return "mail";
  return "location";
}

function parseLinkColumn(
  column: FooterLinkColumn | undefined,
  fallback: FooterLinkColumn,
) {
  const storedLinks = column?.links ?? [];
  const validLinks = storedLinks.filter((link) => link.label?.trim() || link.href?.trim());

  return {
    title: column?.title?.trim() || fallback.title,
    links: validLinks.length > 0 ? storedLinks : [...fallback.links],
  };
}

function parseFooterColumns(columns: FooterColumn[]) {
  const linkColumns = columns.filter(isLinkColumn);
  const contactColumn = columns.find(isContactColumn);
  const quickLinks = parseLinkColumn(linkColumns[0], DEFAULT_LINK_COLUMN);
  const services = parseLinkColumn(linkColumns[1], DEFAULT_SERVICES_COLUMN);

  const storedContacts = (contactColumn?.contact ?? []).map((row) => ({
    type: normalizeContactRowType(row.type),
    value: row.value,
  }));
  const validContacts = storedContacts.filter((row) => row.value?.trim());

  return {
    linkColumnTitle: quickLinks.title,
    linkColumnLinks: quickLinks.links,
    servicesColumnTitle: services.title,
    servicesColumnLinks: services.links,
    contactColumnTitle:
      contactColumn?.title?.trim() || DEFAULT_CONTACT_COLUMN.title,
    contactRows:
      validContacts.length > 0 ? storedContacts : [...DEFAULT_CONTACT_COLUMN.contact],
  };
}

export default function SiteGlobalEditClient() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const [headerBrand, setHeaderBrand] = useState(defaultHeaderBrand);
  const [navItems, setNavItems] = useState<NavItem[]>([...defaultNavItems]);
  const [pages, setPages] = useState<PageSummary[]>([]);
  const [footerBrand, setFooterBrand] = useState(defaultFooterMeta.brand);
  const [footerDescription, setFooterDescription] = useState(defaultFooterMeta.description);
  const [linkColumnTitle, setLinkColumnTitle] = useState(DEFAULT_LINK_COLUMN.title);
  const [linkColumnLinks, setLinkColumnLinks] = useState<FooterLink[]>([
    ...DEFAULT_LINK_COLUMN.links,
  ]);
  const [servicesColumnTitle, setServicesColumnTitle] = useState(DEFAULT_SERVICES_COLUMN.title);
  const [servicesColumnLinks, setServicesColumnLinks] = useState<FooterLink[]>([
    ...DEFAULT_SERVICES_COLUMN.links,
  ]);
  const [contactColumnTitle, setContactColumnTitle] = useState(DEFAULT_CONTACT_COLUMN.title);
  const [contactRows, setContactRows] = useState<ContactRow[]>([
    ...DEFAULT_CONTACT_COLUMN.contact,
  ]);
  const [footerCopyright, setFooterCopyright] = useState(defaultFooterMeta.copyright);
  const [footerCtaLabel, setFooterCtaLabel] = useState(defaultFooterMeta.ctaLabel);
  const [footerCtaHref, setFooterCtaHref] = useState(defaultFooterMeta.ctaHref);
  const [legalColumnTitle, setLegalColumnTitle] = useState(defaultFooterMeta.legalTitle);
  const [headerContactLabel, setHeaderContactLabel] = useState(defaultHeaderActions.contactLabel);
  const [headerInquireLabel, setHeaderInquireLabel] = useState(defaultHeaderActions.inquireLabel);
  const [headerInquireHref, setHeaderInquireHref] = useState(defaultHeaderActions.inquireHref);

  const [seoDefaultTitle, setSeoDefaultTitle] = useState(defaultSeoDefaults.defaultTitle);
  const [seoDefaultDescription, setSeoDefaultDescription] = useState(
    defaultSeoDefaults.defaultDescription,
  );
  const [faviconSrc, setFaviconSrc] = useState("");
  const [clientLogosFlag, setClientLogosFlag] = useState(true);
  const [legalLinks, setLegalLinks] = useState(
    defaultFooterMeta.legal.map((item) =>
      typeof item === "string" ? { label: item, href: "#" } : { ...item },
    ),
  );

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/v1/admin/site-global");
        const json = await res.json();
        if (!res.ok) throw new Error(json?.error?.message ?? "Load failed");
        const pagesRes = await fetch("/api/v1/admin/pages");
        const pagesJson = await pagesRes.json();
        if (!pagesRes.ok) throw new Error(pagesJson?.error?.message ?? "Failed to load pages");
        const d = json.data;
        if (cancelled) return;

        const resolvedFooter = resolveFooterContent(
          d.footerColumns as FooterColumn[] | undefined,
          d.footerMeta as typeof defaultFooterMeta | undefined,
        );
        const footer = parseFooterColumns(resolvedFooter.columns);

        setHeaderBrand(
          resolveHeaderBrand(
            (d.headerBrand as string) ??
              (d.footerMeta?.brand as string) ??
              defaultHeaderBrand,
          ),
        );
        setNavItems((d.navItems as NavItem[]) ?? defaultNavItems);
        setPages((pagesJson.data ?? []) as PageSummary[]);
        setFooterBrand(resolvedFooter.meta.brand);
        setFooterDescription(resolvedFooter.meta.description);
        setLinkColumnTitle(footer.linkColumnTitle);
        setLinkColumnLinks(footer.linkColumnLinks);
        setServicesColumnTitle(footer.servicesColumnTitle);
        setServicesColumnLinks(footer.servicesColumnLinks);
        setContactColumnTitle(footer.contactColumnTitle);
        setContactRows(footer.contactRows);
        setFooterCopyright(resolvedFooter.meta.copyright);
        setFooterCtaLabel(resolvedFooter.meta.ctaLabel ?? defaultFooterMeta.ctaLabel);
        setFooterCtaHref(resolvedFooter.meta.ctaHref ?? defaultFooterMeta.ctaHref);
        setLegalColumnTitle(resolvedFooter.meta.legalTitle ?? defaultFooterMeta.legalTitle);
        setHeaderContactLabel(
          (d.headerActions?.contactLabel as string) ?? defaultHeaderActions.contactLabel,
        );
        const resolvedHeaderActions = resolveHeaderActions(
          d.headerActions as Partial<typeof defaultHeaderActions> | undefined,
        );
        setHeaderInquireLabel(resolvedHeaderActions.inquireLabel);
        setHeaderInquireHref(resolvedHeaderActions.inquireHref);
        setLegalLinks(
          resolvedFooter.meta.legal.map((item) =>
            typeof item === "string" ? { label: item, href: "#" } : { ...item },
          ),
        );

        setClientLogosFlag(d.featureFlags?.clientLogos !== false);
        setSeoDefaultTitle(
          d.seoDefaults?.defaultTitle ?? defaultSeoDefaults.defaultTitle,
        );
        setSeoDefaultDescription(
          d.seoDefaults?.defaultDescription ?? defaultSeoDefaults.defaultDescription,
        );
        setFaviconSrc((d.faviconSrc as string) ?? "");
      } catch (e) {
        if (!cancelled) setMessage(e instanceof Error ? e.message : "Load error");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  function updateNav(index: number, field: keyof NavItem, value: string) {
    setNavItems((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  }

  function addNavItem() {
    setNavItems((prev) => [...prev, { label: "", href: "" }]);
  }

  function removeNavItem(index: number) {
    setNavItems((prev) => prev.filter((_, itemIndex) => itemIndex !== index));
  }

  function updateFooterLink(index: number, field: keyof FooterLink, value: string) {
    setLinkColumnLinks((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  }

  function addFooterLink() {
    setLinkColumnLinks((prev) => [...prev, { label: "", href: "" }]);
  }

  function removeFooterLink(index: number) {
    setLinkColumnLinks((prev) => {
      const next = prev.filter((_, itemIndex) => itemIndex !== index);
      return next.length > 0 ? next : [{ label: "", href: "" }];
    });
  }

  function updateServicesLink(index: number, field: keyof FooterLink, value: string) {
    setServicesColumnLinks((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  }

  function addServicesLink() {
    setServicesColumnLinks((prev) => [...prev, { label: "", href: "" }]);
  }

  function removeServicesLink(index: number) {
    setServicesColumnLinks((prev) => {
      const next = prev.filter((_, itemIndex) => itemIndex !== index);
      return next.length > 0 ? next : [{ label: "", href: "" }];
    });
  }

  function updateContactRow(index: number, field: keyof ContactRow, value: string) {
    setContactRows((prev) => {
      const next = [...prev];
      next[index] = {
        ...next[index],
        [field]: field === "type" ? (value as ContactRow["type"]) : value,
      };
      return next;
    });
  }

  function addContactRow() {
    setContactRows((prev) => [...prev, { type: "location", value: "" }]);
  }

  function removeContactRow(index: number) {
    setContactRows((prev) => {
      const next = prev.filter((_, itemIndex) => itemIndex !== index);
      return next.length > 0 ? next : [{ type: "location", value: "" }];
    });
  }

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    const body = {
      headerBrand: headerBrand.trim(),
      navItems: navItems
        .map((item) => ({
          label: item.label.trim(),
          href: normalizeSitePath(item.href, "/"),
        }))
        .filter((item) => item.label && item.href),
      footerColumns: [
        {
          title: linkColumnTitle.trim() || DEFAULT_LINK_COLUMN.title,
          links: linkColumnLinks
            .map((link) => ({
              label: link.label.trim(),
              href: normalizeSitePath(link.href, "/"),
            }))
            .filter((link) => link.label && link.href),
        },
        {
          title: servicesColumnTitle.trim() || DEFAULT_SERVICES_COLUMN.title,
          links: servicesColumnLinks
            .map((link) => ({
              label: link.label.trim(),
              href: normalizeSitePath(link.href, "/"),
            }))
            .filter((link) => link.label && link.href),
        },
        {
          title: contactColumnTitle.trim() || DEFAULT_CONTACT_COLUMN.title,
          contact: contactRows
            .map((row) => ({
              type: row.type,
              value: row.value.trim(),
            }))
            .filter((row) => row.value),
        },
      ],
      footerMeta: {
        brand: footerBrand.trim(),
        description: footerDescription.trim(),
        social: [],
        copyright: footerCopyright.trim(),
        legalTitle: legalColumnTitle.trim() || defaultFooterMeta.legalTitle,
        legal: legalLinks
          .map((link) => ({
            label: link.label.trim(),
            href: normalizeSitePath(link.href, "/"),
          }))
          .filter((link) => link.label && link.href),
        ctaLabel: footerCtaLabel.trim(),
        ctaHref: footerCtaHref.trim() || "/contact",
      },
      seoDefaults: {
        defaultTitle: seoDefaultTitle.trim() || undefined,
        defaultDescription: seoDefaultDescription.trim() || undefined,
      },
      faviconSrc: faviconSrc.trim() || undefined,
      featureFlags: { clientLogos: clientLogosFlag },
      headerActions: resolveHeaderActions({
        contactLabel: headerContactLabel.trim() || defaultHeaderActions.contactLabel,
        inquireLabel: headerInquireLabel.trim() || defaultHeaderActions.inquireLabel,
        inquireHref: normalizeSitePath(
          headerInquireHref.trim() || defaultHeaderActions.inquireHref,
          defaultHeaderActions.inquireHref,
        ),
      }),
    };

    try {
      const res = await fetch("/api/v1/admin/site-global", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error?.message ?? "Save failed");
      setMessage("Saved.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Save error");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="admin-muted">Loading…</p>;

  return (
    <div className="admin-shell">
      <nav className="admin-nav">
        <Link href="/admin">← Dashboard</Link>
      </nav>
      <div className="admin-card">
        <h1 style={{ marginTop: 0 }}>Site global</h1>
        <p className="admin-muted">
          Edit the site header and footer shown on every marketing page.
        </p>

        <form className="admin-form admin-section-form" onSubmit={onSave}>
          <div className="admin-section-group" id="staynex-header">
            <h2>Staynex header</h2>
            <p className="admin-muted" style={{ marginTop: 0 }}>
              Dark navy bar with the Staynex pill logo and brand on the left, navigation in the
              center (Home, Properties, Services, Investment, About Us, Contact), and a white
              Get in Touch button on the right — shown on every marketing page.
            </p>

            <label>
              Header brand name
              <input
                value={headerBrand}
                onChange={(e) => setHeaderBrand(e.target.value)}
                placeholder="Staynex"
              />
            </label>
            <p className="admin-muted" style={{ margin: "0 0 16px" }}>
              Shown next to the white pill logo in the header (e.g. <strong>Staynex</strong>).
            </p>

            <h3 style={{ marginBottom: 8 }}>Navigation links</h3>
            <p className="admin-muted" style={{ margin: "0 0 12px" }}>
              Links appear in the order listed below. Recommended defaults: Home, Properties,
              Services, Investment, About Us, Contact.
            </p>
            {navItems.map((item, index) => (
              <div key={index} className="admin-section-card">
                <label>
                  Page route
                  <select
                    value={
                      pages.some(
                        (page) => getPageHref(page) === item.href,
                      )
                        ? item.href
                        : ""
                    }
                    onChange={(e) => {
                      if (!e.target.value) return;
                      updateNav(index, "href", e.target.value);
                    }}
                  >
                    <option value="">Select page…</option>
                    {pages.map((page) => {
                      const href = getPageHref(page);
                      return (
                        <option key={page.slug} value={href}>
                          {page.title} ({href})
                        </option>
                      );
                    })}
                  </select>
                </label>
                <label>
                  Link label
                  <input
                    value={item.label}
                    onChange={(e) => updateNav(index, "label", e.target.value)}
                    placeholder="Home"
                  />
                </label>
                <label>
                  URL
                  <input
                    value={item.href}
                    onChange={(e) => updateNav(index, "href", e.target.value)}
                    placeholder="/about"
                  />
                </label>
                <button
                  type="button"
                  className="admin-button-secondary"
                  onClick={() => removeNavItem(index)}
                >
                  Remove link
                </button>
              </div>
            ))}
            <button type="button" className="admin-button-secondary" onClick={addNavItem}>
              Add navigation link
            </button>

            <div className="admin-section-card" style={{ marginTop: 16 }}>
              <h3 style={{ margin: "0 0 12px" }}>Get in Touch button</h3>
              <p className="admin-muted" style={{ margin: "0 0 12px" }}>
                White call-to-action in the top-right of the header on desktop and mobile. Set the
                link below — this is separate from editing the Contact page content under Admin →
                Pages → Contact.
              </p>
              <label>
                Button label
                <input
                  value={headerInquireLabel}
                  onChange={(e) => setHeaderInquireLabel(e.target.value)}
                  placeholder="Get in Touch"
                />
              </label>
              <label>
                Link to page
                <select
                  value={
                    pages.some((page) => getPageHref(page) === headerInquireHref)
                      ? headerInquireHref
                      : ""
                  }
                  onChange={(e) => {
                    if (!e.target.value) return;
                    setHeaderInquireHref(e.target.value);
                  }}
                >
                  <option value="">Select page…</option>
                  {pages.map((page) => {
                    const href = getPageHref(page);
                    return (
                      <option key={page.slug} value={href}>
                        {page.title} ({href})
                      </option>
                    );
                  })}
                </select>
              </label>
              <label>
                Button URL
                <input
                  value={headerInquireHref}
                  onChange={(e) => setHeaderInquireHref(e.target.value)}
                  placeholder="/contact"
                />
              </label>
            </div>
          </div>

          <div className="admin-section-group" id="staynex-footer">
            <h2>Staynex footer</h2>
            <p className="admin-muted" style={{ marginTop: 0 }}>
              Four columns (brand, Quick Links, Our Services, Contact) on a light background, with
              copyright and legal links in the bottom bar.
            </p>

            <div className="admin-section-card">
              <h3 style={{ margin: "0 0 12px" }}>Brand column</h3>
              <p className="admin-muted" style={{ margin: "0 0 12px" }}>
                Staynex logo, company name, and short description in the first column.
              </p>
              <label>
                Brand name
                <input
                  value={footerBrand}
                  onChange={(e) => setFooterBrand(e.target.value)}
                  placeholder="Staynex Real Estate"
                />
              </label>
              <label>
                Brand description
                <textarea
                  rows={3}
                  value={footerDescription}
                  onChange={(e) => setFooterDescription(e.target.value)}
                  placeholder="Providing premium real estate consulting and management services to elite clientele globally."
                />
              </label>
            </div>

            <div className="admin-section-card">
              <h3 style={{ margin: "0 0 12px" }}>Quick Links column</h3>
              <p className="admin-muted" style={{ margin: "0 0 12px" }}>
                Second column — shortcuts such as Find a Property, List Your Asset, and Market
                Insights.
              </p>
              <label>
                Column heading
                <input
                  value={linkColumnTitle}
                  onChange={(e) => setLinkColumnTitle(e.target.value)}
                  placeholder="Quick Links"
                />
              </label>
              {linkColumnLinks.map((link, index) => (
                <div key={index} className="admin-section-card" style={{ marginTop: 12 }}>
                  <h4 style={{ margin: "0 0 8px" }}>Link {index + 1}</h4>
                  <label>
                    Page route
                    <select
                      value={
                        pages.some((page) => getPageHref(page) === link.href) ? link.href : ""
                      }
                      onChange={(e) => {
                        if (!e.target.value) return;
                        updateFooterLink(index, "href", e.target.value);
                      }}
                    >
                      <option value="">Select page…</option>
                      {pages.map((page) => {
                        const href = getPageHref(page);
                        return (
                          <option key={page.slug} value={href}>
                            {page.title} ({href})
                          </option>
                        );
                      })}
                    </select>
                  </label>
                  <label>
                    Link label
                    <input
                      value={link.label}
                      onChange={(e) => updateFooterLink(index, "label", e.target.value)}
                      placeholder="Home"
                    />
                  </label>
                  <label>
                    Link URL
                    <input
                      value={link.href}
                      onChange={(e) => updateFooterLink(index, "href", e.target.value)}
                      placeholder="/"
                    />
                  </label>
                  <button
                    type="button"
                    className="admin-button-secondary"
                    onClick={() => removeFooterLink(index)}
                    disabled={linkColumnLinks.length === 1}
                  >
                    Remove link
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="admin-button-secondary"
                onClick={addFooterLink}
                style={{ marginTop: 12 }}
              >
                Add footer link
              </button>
              <button
                type="button"
                className="admin-button-secondary"
                style={{ marginTop: 8, marginLeft: 8 }}
                onClick={() => {
                  setLinkColumnTitle(DEFAULT_LINK_COLUMN.title);
                  setLinkColumnLinks([...DEFAULT_LINK_COLUMN.links]);
                }}
              >
                Reset quick links to defaults
              </button>
            </div>

            <div className="admin-section-card">
              <h3 style={{ margin: "0 0 12px" }}>Our Services column</h3>
              <p className="admin-muted" style={{ margin: "0 0 12px" }}>
                Third column — service links such as Asset Management and Investment Portfolio.
              </p>
              <label>
                Column heading
                <input
                  value={servicesColumnTitle}
                  onChange={(e) => setServicesColumnTitle(e.target.value)}
                  placeholder="Our Services"
                />
              </label>
              {servicesColumnLinks.map((link, index) => (
                <div key={index} className="admin-section-card" style={{ marginTop: 12 }}>
                  <h4 style={{ margin: "0 0 8px" }}>Service link {index + 1}</h4>
                  <label>
                    Page route
                    <select
                      value={
                        pages.some((page) => getPageHref(page) === link.href) ? link.href : ""
                      }
                      onChange={(e) => {
                        if (!e.target.value) return;
                        updateServicesLink(index, "href", e.target.value);
                      }}
                    >
                      <option value="">Select page…</option>
                      {pages.map((page) => {
                        const href = getPageHref(page);
                        return (
                          <option key={page.slug} value={href}>
                            {page.title} ({href})
                          </option>
                        );
                      })}
                    </select>
                  </label>
                  <label>
                    Link label
                    <input
                      value={link.label}
                      onChange={(e) => updateServicesLink(index, "label", e.target.value)}
                      placeholder="Asset Management"
                    />
                  </label>
                  <label>
                    Link URL
                    <input
                      value={link.href}
                      onChange={(e) => updateServicesLink(index, "href", e.target.value)}
                      placeholder="/services"
                    />
                  </label>
                  <button
                    type="button"
                    className="admin-button-secondary"
                    onClick={() => removeServicesLink(index)}
                    disabled={servicesColumnLinks.length === 1}
                  >
                    Remove link
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="admin-button-secondary"
                onClick={addServicesLink}
                style={{ marginTop: 12 }}
              >
                Add service link
              </button>
              <button
                type="button"
                className="admin-button-secondary"
                style={{ marginTop: 8, marginLeft: 8 }}
                onClick={() => {
                  setServicesColumnTitle(DEFAULT_SERVICES_COLUMN.title);
                  setServicesColumnLinks([...DEFAULT_SERVICES_COLUMN.links]);
                }}
              >
                Reset services to defaults
              </button>
            </div>

            <div className="admin-section-card">
              <h3 style={{ margin: "0 0 12px" }}>Bottom bar legal links</h3>
              <p className="admin-muted" style={{ margin: "0 0 12px" }}>
                Privacy Policy, Terms of Service, and other legal pages shown beside the copyright.
              </p>
              <label>
                Legal nav label (accessibility)
                <input
                  value={legalColumnTitle}
                  onChange={(e) => setLegalColumnTitle(e.target.value)}
                  placeholder="Legal"
                />
              </label>
              {legalLinks.map((link, index) => (
                <div key={index} className="admin-section-card" style={{ marginTop: 12 }}>
                  <h4 style={{ margin: "0 0 8px" }}>Legal link {index + 1}</h4>
                  <label>
                    Label
                    <input
                      value={link.label}
                      onChange={(e) => {
                        const next = [...legalLinks];
                        next[index] = { ...next[index], label: e.target.value };
                        setLegalLinks(next);
                      }}
                      placeholder="Privacy Policy"
                    />
                  </label>
                  <label>
                    URL
                    <input
                      value={link.href}
                      onChange={(e) => {
                        const next = [...legalLinks];
                        next[index] = { ...next[index], href: e.target.value };
                        setLegalLinks(next);
                      }}
                      placeholder="/privacy"
                    />
                  </label>
                  <button
                    type="button"
                    className="admin-button-secondary"
                    onClick={() => setLegalLinks(legalLinks.filter((_, i) => i !== index))}
                    disabled={legalLinks.length === 1}
                  >
                    Remove link
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="admin-button-secondary"
                onClick={() => setLegalLinks([...legalLinks, { label: "", href: "" }])}
                style={{ marginTop: 12 }}
              >
                Add legal link
              </button>
              <button
                type="button"
                className="admin-button-secondary"
                style={{ marginTop: 8, marginLeft: 8 }}
                onClick={() => {
                  setLegalColumnTitle(defaultFooterMeta.legalTitle);
                  setLegalLinks(
                    defaultFooterMeta.legal.map((item) =>
                      typeof item === "string" ? { label: item, href: "#" } : { ...item },
                    ),
                  );
                }}
              >
                Reset legal to defaults
              </button>
            </div>

            <div className="admin-section-card">
              <h3 style={{ margin: "0 0 12px" }}>Contact column</h3>
              <p className="admin-muted" style={{ margin: "0 0 12px" }}>
                Fourth column — address, phone, and email with icons.
              </p>
              <label>
                Column heading
                <input
                  value={contactColumnTitle}
                  onChange={(e) => setContactColumnTitle(e.target.value)}
                  placeholder="Contact"
                />
              </label>
              {contactRows.map((row, index) => (
                <div key={index} className="admin-section-card" style={{ marginTop: 12 }}>
                  <h4 style={{ margin: "0 0 8px" }}>
                    {row.type === "location"
                      ? "Address"
                      : row.type === "mail"
                        ? "Email"
                        : row.type === "phone"
                          ? "Phone"
                          : `Contact line ${index + 1}`}
                  </h4>
                  <div>
                    <span className="admin-field-label">Icon</span>
                    <ContactHqIconPicker
                      value={row.type}
                      onChange={(value) => {
                        if (value === "location" || value === "mail" || value === "phone") {
                          updateContactRow(index, "type", value);
                        }
                      }}
                    />
                  </div>
                  <label>
                    {row.type === "location"
                      ? "Address"
                      : row.type === "mail"
                        ? "Email address"
                        : "Phone number"}
                    <textarea
                      rows={row.type === "location" ? 3 : 2}
                      value={row.value}
                      onChange={(e) => updateContactRow(index, "value", e.target.value)}
                      placeholder={
                        row.type === "location"
                          ? "101 Marina Tower, Suite 400 Dubai, UAE"
                          : row.type === "mail"
                            ? "info@staynex.com"
                            : "+971 4 000 0000"
                      }
                    />
                  </label>
                  <button
                    type="button"
                    className="admin-button-secondary"
                    onClick={() => removeContactRow(index)}
                    disabled={contactRows.length === 1}
                  >
                    Remove contact line
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="admin-button-secondary"
                onClick={addContactRow}
                style={{ marginTop: 12 }}
              >
                Add contact line
              </button>
              <button
                type="button"
                className="admin-button-secondary"
                style={{ marginTop: 8, marginLeft: 8 }}
                onClick={() => {
                  setContactColumnTitle(DEFAULT_CONTACT_COLUMN.title);
                  setContactRows([...DEFAULT_CONTACT_COLUMN.contact]);
                }}
              >
                Reset contact to defaults
              </button>

            </div>

            <label>
              Copyright line
              <input
                value={footerCopyright}
                onChange={(e) => setFooterCopyright(e.target.value)}
                placeholder="© 2024 Staynex Real Estate LLC. All rights reserved."
              />
            </label>
            <button
              type="button"
              className="admin-button-secondary"
              style={{ marginTop: 8 }}
              onClick={() => {
                setFooterBrand(defaultFooterMeta.brand);
                setFooterDescription(defaultFooterMeta.description);
                setLinkColumnTitle(DEFAULT_LINK_COLUMN.title);
                setLinkColumnLinks([...DEFAULT_LINK_COLUMN.links]);
                setServicesColumnTitle(DEFAULT_SERVICES_COLUMN.title);
                setServicesColumnLinks([...DEFAULT_SERVICES_COLUMN.links]);
                setLegalColumnTitle(defaultFooterMeta.legalTitle);
                setLegalLinks(
                  defaultFooterMeta.legal.map((item) =>
                    typeof item === "string" ? { label: item, href: "#" } : { ...item },
                  ),
                );
                setContactColumnTitle(DEFAULT_CONTACT_COLUMN.title);
                setContactRows([...DEFAULT_CONTACT_COLUMN.contact]);
                setFooterCopyright(defaultFooterMeta.copyright);
              }}
            >
              Reset entire footer to reference defaults
            </button>

            <div className="admin-footer-preview">
              <h3 style={{ margin: "24px 0 8px" }}>Live preview</h3>
              <p className="admin-muted" style={{ margin: "0 0 12px" }}>
                Preview uses the same layout and styles as the live site footer.
              </p>
              <div className="admin-footer-preview__frame staynex-site">
                <SiteFooter
                  columns={[
                    {
                      title: linkColumnTitle.trim() || DEFAULT_LINK_COLUMN.title,
                      links: linkColumnLinks
                        .map((link) => ({
                          label: link.label.trim(),
                          href: normalizeSitePath(link.href, "/"),
                        }))
                        .filter((link) => link.label && link.href),
                    },
                    {
                      title: servicesColumnTitle.trim() || DEFAULT_SERVICES_COLUMN.title,
                      links: servicesColumnLinks
                        .map((link) => ({
                          label: link.label.trim(),
                          href: normalizeSitePath(link.href, "/"),
                        }))
                        .filter((link) => link.label && link.href),
                    },
                    {
                      title: contactColumnTitle.trim() || DEFAULT_CONTACT_COLUMN.title,
                      contact: contactRows
                        .map((row) => ({
                          type: normalizeContactRowType(row.type),
                          value: row.value.trim(),
                        }))
                        .filter((row) => row.value),
                    },
                  ]}
                  meta={{
                    brand: footerBrand.trim() || defaultFooterMeta.brand,
                    description: footerDescription.trim(),
                    social: [],
                    copyright: footerCopyright.trim(),
                    legalTitle: legalColumnTitle.trim() || defaultFooterMeta.legalTitle,
                    legal: legalLinks
                      .map((link) => ({
                        label: link.label.trim(),
                        href: normalizeSitePath(link.href, "/"),
                      }))
                      .filter((link) => link.label && link.href),
                  }}
                />
              </div>
            </div>
          </div>

          <div className="admin-section-group">
            <h2>SEO defaults</h2>
            <p className="admin-muted" style={{ marginTop: 0 }}>
              Used when a page has no custom SEO title or description.
            </p>
            <label>
              Default SEO title
              <input
                value={seoDefaultTitle}
                onChange={(e) => setSeoDefaultTitle(e.target.value)}
                placeholder={defaultSeoDefaults.defaultTitle}
              />
            </label>
            <label>
              Default SEO description
              <textarea
                rows={3}
                value={seoDefaultDescription}
                onChange={(e) => setSeoDefaultDescription(e.target.value)}
                placeholder={defaultSeoDefaults.defaultDescription}
              />
            </label>

            <ImageUploadField
              label="Favicon"
              value={faviconSrc}
              onChange={setFaviconSrc}
              folder="site-global/favicon"
              placeholder="Upload .ico, .png, or .svg (square, 32×32 or larger)"
            />
            <p className="admin-muted" style={{ margin: "0 0 16px" }}>
              Browser tab icon. Leave empty to use the default Staynex pill logo. Recommended: square
              PNG, SVG, or ICO at 32×32px or larger.
            </p>
            {faviconSrc.trim() ? (
              <button
                type="button"
                className="admin-button-secondary"
                style={{ marginBottom: 16 }}
                onClick={() => setFaviconSrc("")}
              >
                Use default Staynex favicon
              </button>
            ) : null}

            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={clientLogosFlag}
                onChange={(e) => setClientLogosFlag(e.target.checked)}
              />
              Show client logos section when present on a page
            </label>
          </div>

          <button type="submit" disabled={saving}>
            {saving ? "Saving…" : "Save site global"}
          </button>
          {message ? (
            <p className={message === "Saved." ? "contact-form__ok" : "contact-form__err"}>
              {message}
            </p>
          ) : null}
        </form>
      </div>
    </div>
  );
}
