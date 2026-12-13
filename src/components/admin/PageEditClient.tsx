"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { defaultPageSeoBySlug, defaultSeoDefaults } from "@/data/site-defaults";
import PageEditorView from "./page-editor/PageEditorView";
import {
  defaultSectionData,
  PAGE_SECTION_TYPES,
  idPathSegment,
  normalizeSectionType,
  normalizeSlugForPath,
  slugPathSegment,
  toAllowedSectionType,
  type SectionRow,
  type InquiryRow,
  type SectionSaveState,
} from "./page-editor/PageEditorConfig";
import type { SectionType } from "@/types/section";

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
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);
  const [inquiriesError, setInquiriesError] = useState<string | null>(null);

  async function parseJsonResponse(res: Response) {
    const contentType = res.headers.get("content-type") ?? "";
    if (contentType.includes("application/json")) {
      return res.json();
    }
    const text = await res.text();
    return {
      error: {
        message: `HTTP ${res.status}: ${text.slice(0, 140) || "Non-JSON response"}`,
      },
    };
  }

  const reload = useCallback(async () => {
    const res = await fetch(`/api/v1/admin/pages/${slugPathSegment(slug)}`);
    const json = await parseJsonResponse(res);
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

  useEffect(() => {
    if (!page || !["home", "about", "contact"].includes(page.slug)) return;
    let cancelled = false;
    setInquiriesLoading(true);
    setInquiriesError(null);
    (async () => {
      try {
        const res = await fetch(`/api/v1/admin/inquiries?sourcePage=${page.slug}`);
        const json = await parseJsonResponse(res);
        if (!res.ok) throw new Error(json?.error?.message ?? "Inquiry load failed");
        if (!cancelled) setInquiries((json.data ?? []) as InquiryRow[]);
      } catch (e) {
        if (!cancelled) setInquiriesError(e instanceof Error ? e.message : "Inquiry load failed");
      } finally {
        if (!cancelled) setInquiriesLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [page?.slug]);

  async function saveMeta(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!page) return;
    setSectionSaveState(null);
    const fd = new FormData(e.currentTarget);
    const nextSlug = normalizeSlugForPath(String(fd.get("slug") ?? ""));
    const res = await fetch(`/api/v1/admin/pages/${slugPathSegment(slug)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug: nextSlug,
        title: fd.get("title"),
        seoTitle: fd.get("seoTitle") || undefined,
        seoDescription: fd.get("seoDescription") || undefined,
        ogImage: fd.get("ogImage") || undefined,
        canonicalPath: fd.get("canonicalPath") || undefined,
      }),
    });
    const json = await parseJsonResponse(res);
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
    const patchSection = async (sectionId: string) =>
      fetch(`/api/v1/admin/pages/${slugPathSegment(targetSlug)}/sections/${idPathSegment(sectionId)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data, type: section.type, order: section.order }),
      });

    let res = await patchSection(section.id);
    let json = await parseJsonResponse(res);

    if (!res.ok && res.status === 404) {
      await reload();
      const latestRes = await fetch(`/api/v1/admin/pages/${slugPathSegment(targetSlug)}`);
      const latestJson = await parseJsonResponse(latestRes);
      const latestPage = latestJson?.data as { sections?: SectionRow[] } | undefined;
      const targetType = normalizeSectionType(section.type);
      const replacement = latestPage?.sections?.find(
        (s) =>
          normalizeSectionType(s.type) === targetType &&
          (s.order === section.order || s.id === section.id),
      );
      if (replacement) {
        res = await patchSection(replacement.id);
        json = await parseJsonResponse(res);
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
      const res = await fetch(`/api/v1/admin/pages/${slugPathSegment(targetSlug)}/publish`, {
        method: "POST",
      });
      const json = await parseJsonResponse(res);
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
    <PageEditorView
      page={page}
      pageSeoHints={pageSeoHints}
      message={message}
      publishing={publishing}
      inquiries={inquiries}
      inquiriesLoading={inquiriesLoading}
      inquiriesError={inquiriesError}
      newSectionType={newSectionType}
      allowedSectionTypes={allowedSectionTypes}
      visibleSections={visibleSections}
      sectionSaveState={sectionSaveState}
      currentSlugSegment={currentSlugSegment}
      onSaveMeta={saveMeta}
      onPublish={publish}
      onOgImageChange={(value) =>
        setPage((current) => (current ? { ...current, ogImage: value } : current))
      }
      onCanonicalPathChange={(value) =>
        setPage((current) => (current ? { ...current, canonicalPath: value } : current))
      }
      onInquiryDeleted={(id) =>
        setInquiries((current) => current.filter((inquiry) => inquiry.id !== id))
      }
      onNewSectionTypeChange={setNewSectionType}
      onAddSection={addSection}
      onDeleteSection={deleteSection}
      onSwapOrder={swapOrder}
      onSaveSection={saveSection}
    />
  );
}
