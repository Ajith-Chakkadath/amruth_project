"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import ImageUploadField from "@/components/admin/ImageUploadField";
import PageSectionEditor from "./PageSectionEditor";
import { parseJsonResponse, fetchWithFallback } from "./page-editor-api";
import type { SectionRow, SectionSaveState } from "./page-editor-types";

function normalizeSlugForPath(value: string | undefined | null) {
  return String(value ?? "")
    .trim()
    .replace(/^\/+/, "")
    .replace(/\/+$/, "");
}

function slugPathSegment(value: string | undefined | null) {
  return encodeURIComponent(normalizeSlugForPath(value));
}

function idPathSegment(value: string | undefined | null) {
  return encodeURIComponent(String(value ?? "").trim());
}

function normalizeSectionType(value: string) {
  const trimmed = String(value).trim();
  if (trimmed === "aboutIntro") return "aboutOverview";
  if (trimmed === "industrieshero") return "industriesHero";
  if (trimmed === "industriesgrid") return "industriesGrid";
  if (trimmed === "industriescta") return "industriesCta";
  if (trimmed === "servicesgrid") return "servicesGrid";
  if (trimmed === "servicesaccordion") return "servicesAccordion";
  if (trimmed === "servicescta") return "servicesCTA";
  return trimmed;
}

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

  const reload = useCallback(async () => {
    const { res, json } = await fetchWithFallback([
      `/api/v1/admin/pages/${slugPathSegment(slug)}`,
      `/api/admin/pages/${slugPathSegment(slug)}`,
    ]);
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

  async function saveMeta(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!page) return;
    setSectionSaveState(null);
    const fd = new FormData(e.currentTarget);
    const nextSlug = normalizeSlugForPath(String(fd.get("slug") ?? ""));
    const { res, json } = await fetchWithFallback(
      [
        `/api/v1/admin/pages/${slugPathSegment(slug)}`,
        `/api/admin/pages/${slugPathSegment(slug)}`,
      ],
      {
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
      },
    );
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
      fetchWithFallback(
        [
          `/api/v1/admin/sections/${idPathSegment(sectionId)}`,
          `/api/v1/admin/pages/${slugPathSegment(targetSlug)}/sections/${idPathSegment(sectionId)}`,
          `/api/admin/pages/${slugPathSegment(targetSlug)}/sections/${idPathSegment(sectionId)}`,
        ],
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ data, type: section.type, order: section.order }),
        },
      );

    let { res, json } = await patchSection(section.id);

    if (!res.ok && res.status === 404) {
      await reload();
      const { res: latestRes, json: latestJson } = await fetchWithFallback([
        `/api/v1/admin/pages/${slugPathSegment(targetSlug)}`,
        `/api/admin/pages/${slugPathSegment(targetSlug)}`,
      ]);
      const latestPage = latestJson?.data as { sections?: SectionRow[] } | undefined;
      const targetType = normalizeSectionType(section.type);
      const replacement = latestPage?.sections?.find(
        (s) =>
          normalizeSectionType(s.type) === targetType &&
          (s.order === section.order || s.id === section.id),
      );
      if (replacement) {
        const retry = await patchSection(replacement.id);
        res = retry.res;
        json = retry.json;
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
  const currentSlugSegment = slugPathSegment(currentSlug);
  const sorted = [...page.sections].sort((a, b) => a.order - b.order);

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
        {sorted.map((section) => (
          <PageSectionEditor
            key={section.id}
            section={section}
            onSave={(data) => saveSection(section, data)}
            previewHref={`/api/v1/admin/pages/${currentSlugSegment}/preview`}
            saveMessage={sectionSaveState?.sectionId === section.id ? sectionSaveState.message : null}
            saveMessageTone={sectionSaveState?.sectionId === section.id ? sectionSaveState.tone : "success"}
          />
        ))}
      </div>
    </div>
  );
}
