"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import ImageUploadField from "@/components/admin/ImageUploadField";
import SectionEditor from "./SectionEditor";
import type { SectionType } from "@/types/section";
import type { SectionRow, SectionSaveState } from "./page-editor-types";
import { PAGE_SECTION_TYPES } from "./page-editor-constants";

import { defaultSectionData } from "./page-editor-defaults";

import {
  normalizeSectionType,
  normalizeSlugForPath,
  slugPathSegment,
  toAllowedSectionType,
} from "./page-editor-utils";
import {
  addSection as addSectionRequest,
  deleteSection as deleteSectionRequest,
  loadPage,
  publishPage,
  reorderSection as reorderSectionRequest,
  savePageMeta,
  saveSection as saveSectionRequest,
} from "./page-editor-api";

export default function PageEditClient({ slug }: { slug: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState<{
    slug: string;
    title: string;
    seoTitle?: string;
    seoDescription?: string;
    ogImage?: string;
    canonicalPath?: string;
    status: string;
    sections: SectionRow[];
  } | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [sectionSaveState, setSectionSaveState] = useState<SectionSaveState>(null);
  const [publishing, setPublishing] = useState(false);
  const [newSectionType, setNewSectionType] = useState<SectionType>("hero");

  const reload = useCallback(async () => {
    const { response: res, json } = await loadPage(slug);
    if (!res.ok) throw new Error(json?.error?.message ?? "Load failed");
    setPage(json.data);
  }, [slug]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await reload();
      } catch (e) {
        if (!cancelled) setMessage(e instanceof Error ? e.message : "Error");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [reload]);

  useEffect(() => {
    const current = page?.slug ?? slug;
    const allowed = PAGE_SECTION_TYPES[current] ?? [];
    if (allowed.length > 0) {
      setNewSectionType((prev) => (allowed.includes(prev) ? prev : allowed[0]));
    }
  }, [page?.slug, slug]);

  async function saveMeta(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!page) return;
    setSectionSaveState(null);
    const fd = new FormData(e.currentTarget);
    const nextSlug = normalizeSlugForPath(String(fd.get("slug") ?? ""));
    const { response: res, json } = await savePageMeta(slug, {
        slug: nextSlug,
        title: fd.get("title"),
        seoTitle: fd.get("seoTitle") || undefined,
        seoDescription: fd.get("seoDescription") || undefined,
        ogImage: fd.get("ogImage") || undefined,
        canonicalPath: fd.get("canonicalPath") || undefined,
    });
    if (!res.ok) {
      setMessage(json?.error?.message ?? "Save failed");
      return;
    }
    setPage(json.data);
    setMessage("Meta saved.");
    if (json.data.slug && json.data.slug !== slug) {
      router.replace(`/admin/pages/${json.data.slug}`);
    }
  }

  async function saveSection(section: SectionRow, data: Record<string, unknown>) {
    const targetSlug = normalizeSlugForPath(page?.slug ?? slug);
    const patchSection = (sectionId: string) =>
      saveSectionRequest(targetSlug, sectionId, { data, type: section.type, order: section.order });

    let { response: res, json } = await patchSection(section.id);

    if (!res.ok && res.status === 404) {
      await reload();
      const { response: latestRes, json: latestJson } = await loadPage(targetSlug);
      const latestPage = latestJson?.data as { sections?: SectionRow[] } | undefined;
      const targetType = normalizeSectionType(section.type);
      const replacement = latestPage?.sections?.find(
        (s) =>
          normalizeSectionType(s.type) === targetType &&
          (s.order === section.order || s.id === section.id),
      );
      if (replacement) {
        ({ response: res, json } = await patchSection(replacement.id));
      }
    }

    if (!res.ok) {
      setSectionSaveState({
        sectionId: section.id,
        message:
          json?.error?.message ??
          "Section save failed. Refresh this page once and try again.",
        tone: "error",
      });
      return;
    }
    setPage(json.data.page);
    setMessage(null);
    setSectionSaveState({
      sectionId: section.id,
      message: `Section ${section.type} saved.`,
      tone: "success",
    });
  }

  async function publish() {
    setPublishing(true);
    setMessage(null);
    setSectionSaveState(null);
    try {
      const targetSlug = normalizeSlugForPath(page?.slug ?? slug);
      const { response: res, json } = await publishPage(targetSlug);
      if (!res.ok) throw new Error(json?.error?.message ?? "Publish failed");
      setPage(json.data);
      setMessage("Published.");
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Publish error");
    } finally {
      setPublishing(false);
    }
  }

  if (loading) return <p className="admin-muted">Loading…</p>;
  if (!page) return <p className="contact-form__err">Page not found</p>;

  const currentSlug = page.slug;
  const currentSlugSegment = slugPathSegment(currentSlug);
  const sorted = [...page.sections].sort((a, b) => a.order - b.order);
  const allowedSectionTypes = PAGE_SECTION_TYPES[currentSlug] ?? [];
  const visibleSections = sorted.filter((section) => {
    if (allowedSectionTypes.length === 0) return true;
    const normalized = toAllowedSectionType(section.type);
    return normalized ? allowedSectionTypes.includes(normalized) : false;
  });
  const hiddenSectionTypes = Array.from(
    new Set(
      sorted
        .filter((section) => !visibleSections.some((visible) => visible.id === section.id))
        .map((section) => section.type),
    ),
  );

  async function addSection() {
    const targetSlug = normalizeSlugForPath(page?.slug ?? slug);
    setMessage(null);
    setSectionSaveState(null);
    try {
      const { response: res, json } = await addSectionRequest(
        targetSlug,
        newSectionType,
        defaultSectionData(newSectionType),
      );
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
      const { response: res, json } = await deleteSectionRequest(targetSlug, sectionId);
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
      const first = await reorderSectionRequest(targetSlug, a.id, b.order, a.type);
      const res1 = first.response;
      const j1 = first.json;
      if (!res1.ok) throw new Error(j1?.error?.message ?? "Reorder failed");
      const second = await reorderSectionRequest(targetSlug, b.id, a.order, b.type);
      const res2 = second.response;
      const j2 = second.json;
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
          <label>
            Title
            <input name="title" key={page.title} defaultValue={page.title} required />
          </label>
          <label>
            SEO title
            <input name="seoTitle" key={page.seoTitle} defaultValue={page.seoTitle ?? ""} />
          </label>
          <label>
            SEO description
            <textarea
              name="seoDescription"
              key={page.seoDescription}
              defaultValue={page.seoDescription ?? ""}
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
        {hiddenSectionTypes.length > 0 ? (
          <p className="contact-form__err" role="status">
            The current page whitelist hides these draft section types from the public page: {hiddenSectionTypes.join(", ")}.
          </p>
        ) : null}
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
        {visibleSections.map((section) => (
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
                  const idx = visibleSections.findIndex((s) => s.id === section.id);
                  if (idx > 0) swapOrder(visibleSections[idx], visibleSections[idx - 1]);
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
                    swapOrder(visibleSections[idx], visibleSections[idx + 1]);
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



