"use client";

import Link from "next/link";
import type { Dispatch, SetStateAction } from "react";
import ImageUploadField from "@/components/admin/ImageUploadField";
import SectionEditor from "@/components/admin/PageSectionEditor";
import defaultSectionData from "@/components/admin/PageSectionDefaults";
import { defaultPageSeoBySlug, defaultSeoDefaults } from "@/data/site-defaults";
import { SECTION_TYPES, type SectionType } from "@/types/section";

type SectionRow = { id: string; type: string; order: number; data: Record<string, unknown> };
type PageState = { slug: string; title: string; seoTitle?: string; seoDescription?: string; ogImage?: string; canonicalPath?: string; status: string; sections: SectionRow[] };
type SectionSaveState = { sectionId: string; message: string; tone: "success" | "error" } | null;
type JsonResponse = { data: { page: PageState; section?: SectionRow }; error?: { message?: string } };
type Props = {
  page: PageState; slug: string; message: string | null; publishing: boolean; newSectionType: SectionType;
  setPage: Dispatch<SetStateAction<PageState | null>>; setMessage: Dispatch<SetStateAction<string | null>>;
  setSectionSaveState: Dispatch<SetStateAction<SectionSaveState>>; setNewSectionType: Dispatch<SetStateAction<SectionType>>;
  sectionSaveState: SectionSaveState; parseJsonResponse: (res: Response) => Promise<JsonResponse>;
  saveMeta: (e: React.FormEvent<HTMLFormElement>) => Promise<void>; publish: () => Promise<void>;
  saveSection: (section: SectionRow, data: Record<string, unknown>) => Promise<void>;
};

const PAGE_SECTION_TYPES: Record<string, SectionType[]> = {
  home: ["hero", "homeServicesGrid", "homeSpecialists", "homeWhyChoose", "homeTestimonials", "cta"],
  services: ["servicesConsultingHero", "servicesConsultingGrid", "servicesConsultingCta", "servicesStats"],
  properties: ["propertiesDirectory"],
  investment: ["investmentAdvisory", "investmentMarketInsights", "investmentRoiOpportunities", "investmentStrategies"],
  about: ["aboutHero", "aboutOverview", "aboutMission", "aboutAdvantage", "aboutLeadership", "aboutCTA"],
  contact: ["contactInquiry"],
};

function normalizeSlugForPath(value: string | undefined | null) { return String(value ?? "").trim().replace(/^\/+/, "").replace(/\/+$/, ""); }
function slugPathSegment(value: string | undefined | null) { return encodeURIComponent(normalizeSlugForPath(value)); }
function idPathSegment(value: string | undefined | null) { return encodeURIComponent(String(value ?? "").trim()); }
function normalizeSectionType(value: string) {
  const trimmed = String(value).trim();
  if (trimmed === "aboutIntro") return "aboutOverview";
  if (trimmed === "industrieshero") return "industriesHero";
  if (trimmed === "industriesgrid") return "industriesGrid";
  if (trimmed === "industriescta") return "industriesCta";
  if (trimmed === "servicesgrid") return "servicesGrid";
  if (trimmed === "servicesaccordion") return "servicesAccordion";
  if (trimmed === "servicescta") return "servicesCTA";
  if (trimmed === "serviceslicensing") return "servicesLicensing";
  if (trimmed === "projectshero") return "projectsHero";
  if (trimmed === "projectsgrid") return "projectsGrid";
  if (trimmed === "projectsintegrity") return "projectsIntegrity";
  if (trimmed === "projectspartners") return "projectsPartners";
  return trimmed;
}
function toAllowedSectionType(value: string): SectionType | null {
  const normalized = normalizeSectionType(value);
  return SECTION_TYPES.includes(normalized as SectionType) ? (normalized as SectionType) : null;
}

export default function PageEditContent({ page, slug, message, publishing, newSectionType, setPage, setMessage, setSectionSaveState, setNewSectionType, sectionSaveState, parseJsonResponse, saveMeta, publish, saveSection }: Props) {
  const currentSlug = page.slug;
  const pageSeoHints =
    defaultPageSeoBySlug[currentSlug] ?? {
      seoTitle: defaultSeoDefaults.defaultTitle,
      seoDescription: defaultSeoDefaults.defaultDescription,
    };
  const currentSlugSegment = slugPathSegment(currentSlug);
  const sorted = [...page.sections].sort((a, b) => a.order - b.order);
  const allowedSectionTypes = PAGE_SECTION_TYPES[currentSlug] ?? [];
  const visibleSections = sorted.filter((section) => {
    if (allowedSectionTypes.length === 0) return true;
    const normalized = toAllowedSectionType(section.type);
    return normalized ? allowedSectionTypes.includes(normalized) : false;
  });
  const dedupedVisibleSections =
    currentSlug === "home"
      ? (() => {
          const seen = new Set<SectionType>();
          return visibleSections.filter((section) => {
            const normalized = toAllowedSectionType(section.type);
            if (!normalized || seen.has(normalized)) return false;
            seen.add(normalized);
            return true;
          });
        })()
      : visibleSections;

  async function addSection() {
    const targetSlug = normalizeSlugForPath(page?.slug ?? slug);
    setMessage(null);
    setSectionSaveState(null);
    try {
      const res = await fetch(`/api/v1/admin/pages/${slugPathSegment(targetSlug)}/sections`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: newSectionType,
          data: defaultSectionData(newSectionType),
        }),
      });
      const json = await parseJsonResponse(res);
      if (!res.ok) throw new Error(json?.error?.message ?? "Add section failed");
      setPage(json.data.page);
      setMessage(`Added section ${newSectionType}.`);
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Add section error");
    }
  }

  async function deleteSection(sectionId: string) {
    const targetSlug = normalizeSlugForPath(page?.slug ?? slug);
    setMessage(null);
    setSectionSaveState(null);
    try {
      const res = await fetch(
        `/api/v1/admin/pages/${slugPathSegment(targetSlug)}/sections/${idPathSegment(sectionId)}`,
        { method: "DELETE" },
      );
      const json = await parseJsonResponse(res);
      if (!res.ok) throw new Error(json?.error?.message ?? "Delete failed");
      setPage(json.data.page);
      setMessage("Section removed.");
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Delete error");
    }
  }

  async function swapOrder(a: SectionRow, b: SectionRow) {
    const targetSlug = normalizeSlugForPath(page?.slug ?? slug);
    setMessage(null);
    setSectionSaveState(null);
    try {
      const patch = async (id: string, order: number, type: string) =>
        fetch(
          `/api/v1/admin/pages/${slugPathSegment(targetSlug)}/sections/${idPathSegment(id)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ order, type }),
          },
        );
      const res1 = await patch(a.id, b.order, a.type);
      const j1 = await parseJsonResponse(res1);
      if (!res1.ok) throw new Error(j1?.error?.message ?? "Reorder failed");
      const res2 = await patch(b.id, a.order, b.type);
      const j2 = await parseJsonResponse(res2);
      if (!res2.ok) throw new Error(j2?.error?.message ?? "Reorder failed");
      setPage(j2.data.page);
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Reorder error");
    }
  }

  return (
    <div className="admin-shell">
      <nav className="admin-nav">
        <Link href="/admin">← Dashboard</Link>
        <div style={{ display: "flex", gap: 8 }}>
          <a
            href={`/api/v1/admin/pages/${currentSlugSegment}/preview`}
            target="_blank"
            rel="noreferrer"
            className="admin-button-secondary"
          >
            Preview draft
          </a>
          <button type="button" onClick={() => publish()} disabled={publishing}>
            {publishing ? "Publishing…" : "Publish draft to live"}
          </button>
        </div>
      </nav>
      <div className="admin-card">
        <h1 style={{ marginTop: 0 }}>Edit page: {currentSlug}</h1>
        <p className="admin-muted">
          Status: <strong>{page.status}</strong>. Editing <strong>draft</strong> sections; visitors see
          published content until you publish.
        </p>
        {message ? <p className="contact-form__ok">{message}</p> : null}

        <form className="admin-form" onSubmit={saveMeta}>
          <h2>Page & SEO</h2>
          <p className="admin-muted" style={{ marginTop: 0 }}>
            Use Staynex Real Estate branding in titles and descriptions for search results.
          </p>
          <label>
            Title
            <input name="title" key={page.title} defaultValue={page.title} required />
          </label>
          <label>
            SEO title
            <input
              name="seoTitle"
              key={page.seoTitle}
              defaultValue={page.seoTitle ?? ""}
              placeholder={pageSeoHints.seoTitle}
            />
          </label>
          <label>
            SEO description
            <textarea
              name="seoDescription"
              key={page.seoDescription}
              defaultValue={page.seoDescription ?? ""}
              placeholder={pageSeoHints.seoDescription}
              rows={3}
            />
          </label>
          <label>
            Slug (page url)
            <input
              name="slug"
              key={page.slug}
              defaultValue={page.slug}
              required
              disabled={page.slug === "home"}
              placeholder="about-us"
            />
          </label>
          {page.slug === "home" ? (
            <p className="admin-muted" style={{ margin: 0 }}>
              Home stays on the root route `/`.
            </p>
          ) : null}
          <ImageUploadField
            label="Open Graph image URL"
            name="ogImage"
            value={page.ogImage ?? ""}
            onChange={(value) =>
              setPage((current) => (current ? { ...current, ogImage: value } : current))
            }
            folder={`pages/${page.slug}/seo`}
          />
          <label>
            Canonical path
            <input
              name="canonicalPath"
              value={page.canonicalPath ?? ""}
              onChange={(e) =>
                setPage((current) =>
                  current ? { ...current, canonicalPath: e.target.value } : current,
                )
              }
              placeholder="https://example.com/about"
            />
          </label>
          <button type="submit">Save meta</button>
        </form>

        <h2>Sections (draft)</h2>
        {allowedSectionTypes.length > 0 ? (
          <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 16 }}>
            <select
              value={newSectionType}
              onChange={(e) => setNewSectionType(e.target.value as SectionType)}
            >
              {allowedSectionTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <button type="button" className="admin-button-secondary" onClick={addSection}>
              Add section
            </button>
          </div>
        ) : null}
        {dedupedVisibleSections.map((section) => (
          <div key={section.id} style={{ marginBottom: 8 }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
              <button
                type="button"
                className="admin-button-secondary"
                onClick={() => deleteSection(section.id)}
              >
                Remove
              </button>
              <button
                type="button"
                className="admin-button-secondary"
                onClick={() => {
                  const idx = dedupedVisibleSections.findIndex((s) => s.id === section.id);
                  if (idx > 0) swapOrder(dedupedVisibleSections[idx], dedupedVisibleSections[idx - 1]);
                }}
              >
                Move up
              </button>
              <button
                type="button"
                className="admin-button-secondary"
                onClick={() => {
                  const idx = dedupedVisibleSections.findIndex((s) => s.id === section.id);
                  if (idx >= 0 && idx < dedupedVisibleSections.length - 1) {
                    swapOrder(dedupedVisibleSections[idx], dedupedVisibleSections[idx + 1]);
                  }
                }}
              >
                Move down
              </button>
            </div>
            <SectionEditor
              section={section}
              onSave={(data) => saveSection(section, data)}
              previewHref={`/api/v1/admin/pages/${currentSlugSegment}/preview`}
              saveMessage={sectionSaveState?.sectionId === section.id ? sectionSaveState.message : null}
              saveMessageTone={sectionSaveState?.sectionId === section.id ? sectionSaveState.tone : "success"}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
