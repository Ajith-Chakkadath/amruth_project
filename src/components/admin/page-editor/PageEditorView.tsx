"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import ImageUploadField from "@/components/admin/ImageUploadField";
import InquiriesList, { toAdminInquiry } from "@/components/admin/InquiriesList";
import SectionEditor from "./SectionEditor";
import type { SectionRow, InquiryRow, SectionSaveState } from "./PageEditorConfig";
import type { SectionType } from "@/types/section";

type PageEditorPage = {
  slug: string;
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  ogImage?: string;
  canonicalPath?: string;
  status: string;
  sections: SectionRow[];
};

type PageEditorViewProps = {
  page: PageEditorPage;
  pageSeoHints: { seoTitle: string; seoDescription: string };
  message: string | null;
  publishing: boolean;
  inquiries: InquiryRow[];
  inquiriesLoading: boolean;
  inquiriesError: string | null;
  newSectionType: SectionType;
  allowedSectionTypes: SectionType[];
  visibleSections: SectionRow[];
  sectionSaveState: SectionSaveState;
  currentSlugSegment: string;
  onSaveMeta: (event: FormEvent<HTMLFormElement>) => void;
  onPublish: () => void;
  onOgImageChange: (value: string) => void;
  onCanonicalPathChange: (value: string) => void;
  onInquiryDeleted: (id: string) => void;
  onNewSectionTypeChange: (value: SectionType) => void;
  onAddSection: () => void;
  onDeleteSection: (id: string) => void;
  onSwapOrder: (a: SectionRow, b: SectionRow) => void;
  onSaveSection: (section: SectionRow, data: Record<string, unknown>) => void;
};

export default function PageEditorView({
  page,
  pageSeoHints,
  message,
  publishing,
  inquiries,
  inquiriesLoading,
  inquiriesError,
  newSectionType,
  allowedSectionTypes,
  visibleSections,
  sectionSaveState,
  currentSlugSegment,
  onSaveMeta,
  onPublish,
  onOgImageChange,
  onCanonicalPathChange,
  onInquiryDeleted,
  onNewSectionTypeChange,
  onAddSection,
  onDeleteSection,
  onSwapOrder,
  onSaveSection,
}: PageEditorViewProps) {
  const currentSlug = page.slug;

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
          <button type="button" onClick={onPublish} disabled={publishing}>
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

        <form className="admin-form" onSubmit={onSaveMeta}>
          <h2>Page & SEO</h2>
          <p className="admin-muted" style={{ marginTop: 0 }}>
            Use THEA Medical Store branding in titles and descriptions for search results.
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
            onChange={onOgImageChange}
            folder={`pages/${page.slug}/seo`}
          />
          <label>
            Canonical path
            <input
              name="canonicalPath"
              value={page.canonicalPath ?? ""}
              onChange={(e) => onCanonicalPathChange(e.target.value)}
              placeholder="https://example.com/about"
            />
          </label>
          <button type="submit">Save meta</button>
        </form>

        {["home", "about", "contact"].includes(page.slug) ? (
          <section className="admin-section-form" style={{ marginTop: 24 }}>
            <h3>
              {page.slug === "home"
                ? "Thea Inquiries"
                : `${page.title || page.slug} Requests`}
            </h3>
            <p className="admin-muted" style={{ marginTop: 0 }}>
              Latest messages sent from the {page.slug} page request form.
            </p>
            {inquiriesLoading ? <p className="admin-muted">Loading inquiries...</p> : null}
            {inquiriesError ? <p className="contact-form__err">{inquiriesError}</p> : null}
            {!inquiriesLoading && !inquiriesError ? (
              <InquiriesList
                inquiries={inquiries.map(toAdminInquiry)}
                onDeleted={(id) =>
                  onInquiryDeleted(id)
                }
              />
            ) : null}
          </section>
        ) : null}

        <h2>Sections (draft)</h2>
        {allowedSectionTypes.length > 0 ? (
          <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 16 }}>
            <select
              value={newSectionType}
              onChange={(e) => onNewSectionTypeChange(e.target.value as SectionType)}
            >
              {allowedSectionTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <button type="button" className="admin-button-secondary" onClick={onAddSection}>
              Add section
            </button>
          </div>
        ) : null}
        {visibleSections.map((section) => (
          <div key={section.id} style={{ marginBottom: 8 }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
              <button
                type="button"
                className="admin-button-secondary"
                onClick={() => onDeleteSection(section.id)}
              >
                Remove
              </button>
              <button
                type="button"
                className="admin-button-secondary"
                onClick={() => {
                  const idx = visibleSections.findIndex((s) => s.id === section.id);
                  if (idx > 0) onSwapOrder(visibleSections[idx], visibleSections[idx - 1]);
                }}
              >
                Move up
              </button>
              <button
                type="button"
                className="admin-button-secondary"
                onClick={() => {
                  const idx = visibleSections.findIndex((s) => s.id === section.id);
                  if (idx >= 0 && idx < visibleSections.length - 1) {
                    onSwapOrder(visibleSections[idx], visibleSections[idx + 1]);
                  }
                }}
              >
                Move down
              </button>
            </div>
            <SectionEditor
              section={section}
              onSave={(data) => onSaveSection(section, data)}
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
