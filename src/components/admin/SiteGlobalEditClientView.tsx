"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ContactHqIconPicker from "@/components/admin/ContactHqIconPicker";
import {
  defaultHeaderActions,
  defaultFooterColumns,
  defaultFooterMeta,
  defaultHeaderBrand,
  defaultNavItems,
  defaultSeoDefaults,
  defaultFaviconSrc,
} from "@/data/site-defaults";
import { resolveHeaderBrand } from "@/lib/header-brand";
import { resolveFooterContent } from "@/lib/resolve-site-footer";
import { normalizeSitePath } from "@/lib/site-path";
import SiteFooter, { type FooterColumn } from "@/components/layout/SiteFooter";
import ImageUploadField from "@/components/admin/ImageUploadField";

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

const DEFAULT_LINK_COLUMN = defaultFooterColumns.find(isLinkColumn) as FooterLinkColumn;
const DEFAULT_CONTACT_COLUMN = defaultFooterColumns.find(isContactColumn) as FooterContactColumn;

function getPageHref(page: PageSummary) {
  return page.slug === "home" ? "/" : `/${page.slug}`;
}

function normalizeContactRowType(type: string): ContactRow["type"] {
  if (type === "phone" || type === "mail" || type === "location") return type;
  if (type === "email") return "mail";
  return "location";
}

function parseFooterColumns(columns: FooterColumn[]) {
  const linkColumn = columns.find(isLinkColumn);
  const contactColumn = columns.find(isContactColumn);

  const storedLinks = linkColumn?.links ?? [];
  const validLinks = storedLinks.filter((link) => link.label?.trim() || link.href?.trim());

  const storedContacts = (contactColumn?.contact ?? []).map((row) => ({
    type: normalizeContactRowType(row.type),
    value: row.value,
  }));
  const validContacts = storedContacts.filter((row) => row.value?.trim());

  return {
    linkColumnTitle: linkColumn?.title?.trim() || DEFAULT_LINK_COLUMN.title,
    linkColumnLinks:
      validLinks.length > 0 ? storedLinks : [...DEFAULT_LINK_COLUMN.links],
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
  const [navItems, setNavItems] = useState<NavItem[]>([]);
  const [pages, setPages] = useState<PageSummary[]>([]);
  const [footerBrand, setFooterBrand] = useState(defaultFooterMeta.brand);
  const [footerDescription, setFooterDescription] = useState(defaultFooterMeta.description);
  const [linkColumnTitle, setLinkColumnTitle] = useState(DEFAULT_LINK_COLUMN.title);
  const [linkColumnLinks, setLinkColumnLinks] = useState<FooterLink[]>([
    ...DEFAULT_LINK_COLUMN.links,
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
  const [faviconSrc, setFaviconSrc] = useState(defaultFaviconSrc);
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
        setContactColumnTitle(footer.contactColumnTitle);
        setContactRows(footer.contactRows);
        setFooterCopyright(resolvedFooter.meta.copyright);
        setFooterCtaLabel(resolvedFooter.meta.ctaLabel ?? defaultFooterMeta.ctaLabel);
        setFooterCtaHref(resolvedFooter.meta.ctaHref ?? defaultFooterMeta.ctaHref);
        setLegalColumnTitle(resolvedFooter.meta.legalTitle ?? defaultFooterMeta.legalTitle);
        setHeaderContactLabel(
          (d.headerActions?.contactLabel as string) ?? defaultHeaderActions.contactLabel,
        );
        setHeaderInquireLabel(
          (d.headerActions?.inquireLabel as string) ?? defaultHeaderActions.inquireLabel,
        );
        setHeaderInquireHref(
          (d.headerActions?.inquireHref as string) ?? defaultHeaderActions.inquireHref,
        );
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
        setFaviconSrc((d.faviconSrc as string)?.trim() || defaultFaviconSrc);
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
      faviconSrc: faviconSrc.trim() || defaultFaviconSrc,
      featureFlags: { clientLogos: clientLogosFlag },
      headerActions: {
        contactLabel: headerContactLabel.trim() || defaultHeaderActions.contactLabel,
        inquireLabel: headerInquireLabel.trim() || defaultHeaderActions.inquireLabel,
        inquireHref: headerInquireHref.trim() || defaultHeaderActions.inquireHref,
      },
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
          <div className="admin-section-group" id="adam-header">
            <h2>Adam Clinic header</h2>
            <p className="admin-muted" style={{ marginTop: 0 }}>
              Medical bag icon and brand text on the left, centered navigation (Home, About Us,
              Services, Doctors, Appointments, Contact Us), and a blue Book Now button on the right
              — shown on every marketing page.
            </p>

            <label>
              Header brand name
              <input
                value={headerBrand}
                onChange={(e) => setHeaderBrand(e.target.value)}
                placeholder="Adam Clinic"
              />
            </label>
            <p className="admin-muted" style={{ margin: "0 0 16px" }}>
              Shown next to the blue medical bag icon in the header (e.g.{" "}
              <strong>Adam Clinic</strong>).
            </p>

            <h3 style={{ marginBottom: 8 }}>Navigation links</h3>
            <p className="admin-muted" style={{ margin: "0 0 12px" }}>
              Labels are matched to the standard menu.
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
              <h3 style={{ margin: "0 0 12px" }}>Book Now button</h3>
              <p className="admin-muted" style={{ margin: "0 0 12px" }}>
                Blue call-to-action in the top-right of the header (desktop) and in the mobile menu.
              </p>
              <label>
                Button label
                <input
                  value={headerInquireLabel}
                  onChange={(e) => setHeaderInquireLabel(e.target.value)}
                  placeholder="Book Now"
                />
              </label>
              <label>
                Button URL
                <input
                  value={headerInquireHref}
                  onChange={(e) => setHeaderInquireHref(e.target.value)}
                  placeholder="/contact?apply=1"
                />
              </label>
            </div>
          </div>

          <div className="admin-section-group" id="adam-footer">
            <h2>Footer</h2>
            <p className="admin-muted" style={{ marginTop: 0 }}>
              Matches the site footer reference: four columns (brand, Quick Links, Legal, Contact
              Us) on a light gray background, with a centered copyright line below a divider.
            </p>

            <div className="admin-section-card">
              <h3 style={{ margin: "0 0 12px" }}>Brand column</h3>
              <p className="admin-muted" style={{ margin: "0 0 12px" }}>
                Logo, clinic name, and short description shown in the first column.
              </p>
              <label>
                Brand name
                <input
                  value={footerBrand}
                  onChange={(e) => setFooterBrand(e.target.value)}
                  placeholder="Adam Clinic"
                />
              </label>
              <label>
                Brand description
                <textarea
                  rows={3}
                  value={footerDescription}
                  onChange={(e) => setFooterDescription(e.target.value)}
                  placeholder="Leading provider of comprehensive healthcare services with a focus on innovation and excellence."
                />
              </label>
            </div>

            <div className="admin-section-card">
              <h3 style={{ margin: "0 0 12px" }}>Quick Links column</h3>
              <p className="admin-muted" style={{ margin: "0 0 12px" }}>
                Second column — shortcuts such as Find a Doctor, Our Services, and Book Appointment.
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
                Reset links to defaults
              </button>
            </div>

            <div className="admin-section-card">
              <h3 style={{ margin: "0 0 12px" }}>Legal column</h3>
              <p className="admin-muted" style={{ margin: "0 0 12px" }}>
                Third column — Privacy Policy, Terms of Service, Cookie Policy, and other legal pages.
              </p>
              <label>
                Column heading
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
              <h3 style={{ margin: "0 0 12px" }}>Contact Us column</h3>
              <p className="admin-muted" style={{ margin: "0 0 12px" }}>
                Fourth column — location, phone, and email with icons.
              </p>
              <label>
                Column heading
                <input
                  value={contactColumnTitle}
                  onChange={(e) => setContactColumnTitle(e.target.value)}
                  placeholder="Contact Us"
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
                          ? "123 Health Ave, Medical City"
                          : row.type === "mail"
                            ? "info@adamclinic.com"
                            : "(555) 0123 4567"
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
                placeholder="© 2024 Adam Clinic LLC. All rights reserved."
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
              <div className="admin-footer-preview__frame adam-clinic-site">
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
            <div className="admin-section-card" style={{ marginTop: 16 }}>
              <h3 style={{ margin: "0 0 12px" }}>Favicon</h3>
              <p className="admin-muted" style={{ margin: "0 0 12px" }}>
                Small icon shown in the browser tab. Use a square image (SVG, PNG, or ICO). Leave
                empty to use the default clinic logo icon.
              </p>
              <ImageUploadField
                label="Favicon image URL"
                value={faviconSrc}
                onChange={setFaviconSrc}
                folder="site-global/favicon"
                placeholder={defaultFaviconSrc}
              />
              {faviconSrc.trim() ? (
                <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 12 }}>
                  <img
                    src={faviconSrc}
                    alt="Favicon preview"
                    width={32}
                    height={32}
                    style={{ borderRadius: 6, border: "1px solid #e5e7eb" }}
                  />
                  <button
                    type="button"
                    className="admin-button-secondary"
                    onClick={() => setFaviconSrc(defaultFaviconSrc)}
                  >
                    Reset to default
                  </button>
                </div>
              ) : null}
            </div>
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
