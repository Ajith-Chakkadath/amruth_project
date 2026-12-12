"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { defaultFooterColumns, defaultFooterMeta, defaultNavItems } from "@/data/site-defaults";
import { normalizeSitePath } from "@/lib/site-path";
import type { FooterColumn } from "@/components/layout/SiteFooter";
import SiteGlobalFooterEditor from "@/components/admin/SiteGlobalFooterEditor";
import SiteGlobalHeaderEditor from "@/components/admin/SiteGlobalHeaderEditor";
import SiteGlobalSeoEditor from "@/components/admin/SiteGlobalSeoEditor";
import type { ContactRow, FooterLink, NavItem, PageSummary } from "@/components/admin/site-global-types";

type FooterLinkColumn = { title: string; links: FooterLink[] };
type FooterContactColumn = { title: string; contact: ContactRow[] };

function isLinkColumn(column: FooterColumn): column is FooterLinkColumn { return "links" in column; }
function isContactColumn(column: FooterColumn): column is FooterContactColumn { return "contact" in column; }
const defaultLinkColumn = defaultFooterColumns.find(isLinkColumn) as FooterLinkColumn;
const defaultContactColumn = defaultFooterColumns.find(isContactColumn) as FooterContactColumn;
function getPageHref(page: PageSummary) { return page.slug === "home" ? "/" : `/${page.slug}`; }

function parseFooterColumns(columns: FooterColumn[]) {
  const linkColumn = columns.find(isLinkColumn);
  const contactColumn = columns.find(isContactColumn);
  const storedLinks = linkColumn?.links ?? [];
  const storedContacts = contactColumn?.contact ?? [];
  return {
    linkColumnTitle: linkColumn?.title?.trim() || defaultLinkColumn.title,
    linkColumnLinks: storedLinks.some((link) => link.label?.trim() || link.href?.trim()) ? storedLinks : [...defaultLinkColumn.links],
    contactColumnTitle: contactColumn?.title?.trim() || defaultContactColumn.title,
    contactRows: storedContacts.some((row) => row.value?.trim()) ? storedContacts : [...defaultContactColumn.contact],
  };
}

export default function SiteGlobalEditClient() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [headerBrand, setHeaderBrand] = useState("CRYPTONEXIS LIMITED");
  const [navItems, setNavItems] = useState<NavItem[]>([]);
  const [pages, setPages] = useState<PageSummary[]>([]);
  const [footerBrand, setFooterBrand] = useState(defaultFooterMeta.brand);
  const [footerDescription, setFooterDescription] = useState(defaultFooterMeta.description);
  const [linkColumnTitle, setLinkColumnTitle] = useState(defaultLinkColumn.title);
  const [linkColumnLinks, setLinkColumnLinks] = useState<FooterLink[]>([...defaultLinkColumn.links]);
  const [contactColumnTitle, setContactColumnTitle] = useState(defaultContactColumn.title);
  const [contactRows, setContactRows] = useState<ContactRow[]>([...defaultContactColumn.contact]);
  const [footerCopyright, setFooterCopyright] = useState(defaultFooterMeta.copyright);
  const [footerCtaLabel, setFooterCtaLabel] = useState("REQUEST CREDENTIALS");
  const [footerCtaHref, setFooterCtaHref] = useState("/contact");
  const [seoDefaultTitle, setSeoDefaultTitle] = useState("CRYPTONEXIS LIMITED");
  const [seoDefaultDescription, setSeoDefaultDescription] = useState("Cryptonexis Limited — RAK Economic Zone licensed NFT creator and issuer for institutional digital assets in the UAE.");
  const [clientLogosFlag, setClientLogosFlag] = useState(true);
  const [preservedLegal, setPreservedLegal] = useState(defaultFooterMeta.legal);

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
        const footer = parseFooterColumns((d.footerColumns as FooterColumn[] | undefined) ?? defaultFooterColumns);
        setHeaderBrand((d.headerBrand as string) ?? (d.footerMeta?.brand as string) ?? defaultFooterMeta.brand);
        setNavItems((d.navItems as NavItem[]) ?? defaultNavItems);
        setPages((pagesJson.data ?? []) as PageSummary[]);
        setFooterBrand((d.footerMeta?.brand as string) ?? defaultFooterMeta.brand);
        setFooterDescription((d.footerMeta?.description as string) ?? defaultFooterMeta.description);
        setLinkColumnTitle(footer.linkColumnTitle);
        setLinkColumnLinks(footer.linkColumnLinks);
        setContactColumnTitle(footer.contactColumnTitle);
        setContactRows(footer.contactRows);
        setFooterCopyright((d.footerMeta?.copyright as string) ?? defaultFooterMeta.copyright);
        setFooterCtaLabel((d.footerMeta?.ctaLabel as string) ?? "REQUEST CREDENTIALS");
        setFooterCtaHref((d.footerMeta?.ctaHref as string) ?? "/contact");
        setPreservedLegal((d.footerMeta?.legal as typeof defaultFooterMeta.legal) ?? defaultFooterMeta.legal);
        setClientLogosFlag(d.featureFlags?.clientLogos !== false);
        setSeoDefaultTitle(d.seoDefaults?.defaultTitle ?? "CRYPTONEXIS LIMITED");
        setSeoDefaultDescription(d.seoDefaults?.defaultDescription ?? "Cryptonexis Limited — RAK Economic Zone licensed NFT creator and issuer for institutional digital assets in the UAE.");
      } catch (error) {
        if (!cancelled) setMessage(error instanceof Error ? error.message : "Load error");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  function updateNav(index: number, field: keyof NavItem, value: string) { setNavItems((prev) => prev.map((item, itemIndex) => itemIndex === index ? { ...item, [field]: value } : item)); }
  function addNavItem() { setNavItems((prev) => [...prev, { label: "", href: "" }]); }
  function removeNavItem(index: number) { setNavItems((prev) => prev.filter((_, itemIndex) => itemIndex !== index)); }
  function updateFooterLink(index: number, field: keyof FooterLink, value: string) { setLinkColumnLinks((prev) => prev.map((link, linkIndex) => linkIndex === index ? { ...link, [field]: value } : link)); }
  function addFooterLink() { setLinkColumnLinks((prev) => [...prev, { label: "", href: "" }]); }
  function removeFooterLink(index: number) { setLinkColumnLinks((prev) => { const next = prev.filter((_, itemIndex) => itemIndex !== index); return next.length ? next : [{ label: "", href: "" }]; }); }
  function updateContactRow(index: number, field: keyof ContactRow, value: string) { setContactRows((prev) => prev.map((row, rowIndex) => rowIndex === index ? { ...row, [field]: field === "type" ? value as ContactRow["type"] : value } : row)); }
  function addContactRow() { setContactRows((prev) => [...prev, { type: "location", value: "" }]); }
  function removeContactRow(index: number) { setContactRows((prev) => { const next = prev.filter((_, itemIndex) => itemIndex !== index); return next.length ? next : [{ type: "location", value: "" }]; }); }

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    const body = {
      headerBrand: headerBrand.trim(),
      navItems: navItems.map((item) => ({ label: item.label.trim(), href: normalizeSitePath(item.href, "/") })).filter((item) => item.label && item.href),
      footerColumns: [
        { title: linkColumnTitle.trim() || "LINK", links: linkColumnLinks.map((link) => ({ label: link.label.trim(), href: normalizeSitePath(link.href, "/") })).filter((link) => link.label && link.href) },
        { title: contactColumnTitle.trim() || "CONTACT INFO", contact: contactRows.map((row) => ({ type: row.type, value: row.value.trim() })).filter((row) => row.value) },
      ],
      footerMeta: { brand: footerBrand.trim(), description: footerDescription.trim(), social: [], copyright: footerCopyright.trim(), legal: preservedLegal, ctaLabel: footerCtaLabel.trim() || "REQUEST CREDENTIALS", ctaHref: footerCtaHref.trim() || "/contact" },
      seoDefaults: { defaultTitle: seoDefaultTitle.trim() || undefined, defaultDescription: seoDefaultDescription.trim() || undefined },
      featureFlags: { clientLogos: clientLogosFlag },
    };
    try {
      const res = await fetch("/api/v1/admin/site-global", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error?.message ?? "Save failed");
      setMessage("Saved.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Save error");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="admin-muted">Loading…</p>;
  return (
    <div className="admin-shell">
      <nav className="admin-nav"><Link href="/admin">← Dashboard</Link></nav>
      <div className="admin-card">
        <h1 style={{ marginTop: 0 }}>Site global</h1>
        <p className="admin-muted">Edit the site header and footer shown on every marketing page.</p>
        <form className="admin-form admin-section-form" onSubmit={onSave}>
          <SiteGlobalHeaderEditor headerBrand={headerBrand} setHeaderBrand={setHeaderBrand} navItems={navItems} pages={pages} updateNav={updateNav} addNavItem={addNavItem} removeNavItem={removeNavItem} getPageHref={getPageHref} />
          <SiteGlobalFooterEditor footerBrand={footerBrand} setFooterBrand={setFooterBrand} footerDescription={footerDescription} setFooterDescription={setFooterDescription} linkColumnTitle={linkColumnTitle} setLinkColumnTitle={setLinkColumnTitle} linkColumnLinks={linkColumnLinks} setLinkColumnLinks={setLinkColumnLinks} contactColumnTitle={contactColumnTitle} setContactColumnTitle={setContactColumnTitle} contactRows={contactRows} setContactRows={setContactRows} footerCopyright={footerCopyright} setFooterCopyright={setFooterCopyright} footerCtaLabel={footerCtaLabel} setFooterCtaLabel={setFooterCtaLabel} footerCtaHref={footerCtaHref} setFooterCtaHref={setFooterCtaHref} pages={pages} updateFooterLink={updateFooterLink} addFooterLink={addFooterLink} removeFooterLink={removeFooterLink} updateContactRow={updateContactRow} addContactRow={addContactRow} removeContactRow={removeContactRow} getPageHref={getPageHref} />
          <SiteGlobalSeoEditor seoDefaultTitle={seoDefaultTitle} setSeoDefaultTitle={setSeoDefaultTitle} seoDefaultDescription={seoDefaultDescription} setSeoDefaultDescription={setSeoDefaultDescription} clientLogosFlag={clientLogosFlag} setClientLogosFlag={setClientLogosFlag} />
          <button type="submit" disabled={saving}>{saving ? "Saving…" : "Save site global"}</button>
          {message ? <p className={message === "Saved." ? "contact-form__ok" : "contact-form__err"}>{message}</p> : null}
        </form>
      </div>
    </div>
  );
}
