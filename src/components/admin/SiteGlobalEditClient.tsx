"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import SiteGlobalNavigationSection from "./SiteGlobalNavigationSection";
import SiteGlobalFooterSection from "./SiteGlobalFooterSection";
import SiteGlobalMetaSection from "./SiteGlobalMetaSection";
import type {
  FooterColumn,
  FooterLink,
  FooterMetaLink,
  ContactRow,
  NavItem,
  PageSummary,
} from "./site-global-types";
import {
  emptyContactColumn,
  emptyLinkColumn,
  formatMetaLinks,
  getPageHref,
  isLinkColumn,
  parseLegalMetaLinks,
  toEditableSocialLinks,
} from "./site-global-utils";

export default function SiteGlobalEditClient() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [navItems, setNavItems] = useState<NavItem[]>([]);
  const [pages, setPages] = useState<PageSummary[]>([]);
  const [logoSrc, setLogoSrc] = useState("");
  const [footerColumns, setFooterColumns] = useState<FooterColumn[]>([]);
  const [brand, setBrand] = useState("");
  const [description, setDescription] = useState("");
  const [copyright, setCopyright] = useState("");
  const [socialLinks, setSocialLinks] = useState<FooterMetaLink[]>([
    { icon: "globe", label: "", href: "/contact" },
  ]);
  const [legalLinks, setLegalLinks] = useState("");
  const [clientLogosFlag, setClientLogosFlag] = useState(true);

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
        setNavItems(d.navItems ?? []);
        setPages((pagesJson.data ?? []) as PageSummary[]);
        setLogoSrc(d.logoSrc ?? "/home/logo.png");
        setFooterColumns((d.footerColumns ?? []) as FooterColumn[]);
        setBrand(d.footerMeta?.brand ?? "");
        setDescription(d.footerMeta?.description ?? "");
        setCopyright(d.footerMeta?.copyright ?? "");
        setSocialLinks(
          toEditableSocialLinks((d.footerMeta?.social ?? []) as Array<string | FooterMetaLink>),
        );
        setLegalLinks(formatMetaLinks((d.footerMeta?.legal ?? []) as Array<string | FooterMetaLink>, "/contact"));
        setClientLogosFlag(d.featureFlags?.clientLogos !== false);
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

  function updateNav(i: number, field: keyof NavItem, value: string) {
    setNavItems((prev) => {
      const next = [...prev];
      next[i] = { ...next[i], [field]: value };
      return next;
    });
  }

  function addNavItem() {
    setNavItems((prev) => [...prev, { label: "", href: "" }]);
  }

  function removeNavItem(index: number) {
    setNavItems((prev) => prev.filter((_, itemIndex) => itemIndex !== index));
  }

  function updateFooterColumnTitle(index: number, title: string) {
    setFooterColumns((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], title } as FooterColumn;
      return next;
    });
  }

  function updateFooterLink(
    columnIndex: number,
    linkIndex: number,
    field: keyof FooterLink,
    value: string,
  ) {
    setFooterColumns((prev) => {
      const next = [...prev];
      const column = next[columnIndex];
      if (!column || !isLinkColumn(column)) return prev;
      const links = [...column.links];
      links[linkIndex] = { ...links[linkIndex], [field]: value };
      next[columnIndex] = { ...column, links };
      return next;
    });
  }

  function addFooterLink(columnIndex: number) {
    setFooterColumns((prev) => {
      const next = [...prev];
      const column = next[columnIndex];
      if (!column || !isLinkColumn(column)) return prev;
      next[columnIndex] = {
        ...column,
        links: [...column.links, { label: "", href: "" }],
      };
      return next;
    });
  }

  function removeFooterLink(columnIndex: number, linkIndex: number) {
    setFooterColumns((prev) => {
      const next = [...prev];
      const column = next[columnIndex];
      if (!column || !isLinkColumn(column)) return prev;
      const links = column.links.filter((_, index) => index !== linkIndex);
      next[columnIndex] = {
        ...column,
        links: links.length > 0 ? links : [{ label: "", href: "" }],
      };
      return next;
    });
  }

  function updateFooterContact(
    columnIndex: number,
    rowIndex: number,
    field: keyof ContactRow,
    value: string,
  ) {
    setFooterColumns((prev) => {
      const next = [...prev];
      const column = next[columnIndex];
      if (!column || isLinkColumn(column)) return prev;
      const contact = [...column.contact];
      contact[rowIndex] = {
        ...contact[rowIndex],
        [field]: value,
      } as ContactRow;
      next[columnIndex] = { ...column, contact };
      return next;
    });
  }

  function addFooterContactRow(columnIndex: number) {
    setFooterColumns((prev) => {
      const next = [...prev];
      const column = next[columnIndex];
      if (!column || isLinkColumn(column)) return prev;
      next[columnIndex] = {
        ...column,
        contact: [...column.contact, { type: "location", value: "" }],
      };
      return next;
    });
  }

  function removeFooterContactRow(columnIndex: number, rowIndex: number) {
    setFooterColumns((prev) => {
      const next = [...prev];
      const column = next[columnIndex];
      if (!column || isLinkColumn(column)) return prev;
      const contact = column.contact.filter((_, index) => index !== rowIndex);
      next[columnIndex] = {
        ...column,
        contact: contact.length > 0 ? contact : [{ type: "location", value: "" }],
      };
      return next;
    });
  }

  function addFooterColumn(kind: "links" | "contact") {
    setFooterColumns((prev) => [
      ...prev,
      kind === "links" ? emptyLinkColumn() : emptyContactColumn(),
    ]);
  }

  function removeFooterColumn(index: number) {
    setFooterColumns((prev) => prev.filter((_, columnIndex) => columnIndex !== index));
  }

  function updateSocialLink(index: number, field: keyof FooterMetaLink, value: string) {
    setSocialLinks((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  }

  function addSocialLink() {
    setSocialLinks((prev) => [...prev, { icon: "globe", label: "", href: "/contact" }]);
  }

  function removeSocialLink(index: number) {
    setSocialLinks((prev) => {
      const next = prev.filter((_, itemIndex) => itemIndex !== index);
      return next.length > 0 ? next : [{ icon: "globe", label: "", href: "/contact" }];
    });
  }

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    const body = {
      navItems,
      logoSrc,
      footerColumns: footerColumns.map((col) => {
        if ("links" in col) {
          return {
            ...col,
            links: col.links.map((l) => ({ ...l, href: "" })),
          };
        }
        return col;
      }),
      footerMeta: {
        brand,
        description,
        social: socialLinks
          .map((item) => ({
            icon: (item.icon || "globe").trim(),
            label: item.label.trim(),
            href: (item.href || "/contact").trim() || "/contact",
          }))
          .filter((item) => item.label),
        copyright,
        legal: parseLegalMetaLinks(legalLinks),
      },
      featureFlags: { clientLogos: clientLogosFlag },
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
        <p className="admin-muted">Manage the website navigation (header navlinks) and footer content.</p>
        <form className="admin-form" onSubmit={onSave}>
          <SiteGlobalNavigationSection
            navItems={navItems}
            pages={pages}
            updateNav={updateNav}
            addNavItem={addNavItem}
            removeNavItem={removeNavItem}
          />
          <SiteGlobalFooterSection
            footerColumns={footerColumns}
            updateFooterColumnTitle={updateFooterColumnTitle}
            updateFooterLink={updateFooterLink}
            addFooterLink={addFooterLink}
            removeFooterLink={removeFooterLink}
            updateFooterContact={updateFooterContact}
            addFooterContactRow={addFooterContactRow}
            removeFooterContactRow={removeFooterContactRow}
            addFooterColumn={addFooterColumn}
            removeFooterColumn={removeFooterColumn}
          />
          <SiteGlobalMetaSection
            brand={brand}
            description={description}
            copyright={copyright}
            legalLinks={legalLinks}
            setBrand={setBrand}
            setDescription={setDescription}
            setCopyright={setCopyright}
            setLegalLinks={setLegalLinks}
          />
          <button type="submit" disabled={saving}>
            {saving ? "Saving…" : "Save"}
          </button>
          {message ? <p className={message === "Saved." ? "contact-form__ok" : "contact-form__err"}>{message}</p> : null}
        </form>
      </div>
    </div>
  );
}
