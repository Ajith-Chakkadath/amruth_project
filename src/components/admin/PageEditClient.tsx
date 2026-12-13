"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import PageEditContent from "@/components/admin/PageEditContent";
import { SECTION_TYPES, type SectionType } from "@/types/section";

type SectionRow = { id: string; type: string; order: number; data: Record<string, unknown> };

type PageState = {
  slug: string;
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  ogImage?: string;
  canonicalPath?: string;
  status: string;
  sections: SectionRow[];
};
type SectionSaveState = {
  sectionId: string;
  message: string;
  tone: "success" | "error";
} | null;

const PAGE_SECTION_TYPES: Record<string, SectionType[]> = {
  home: ["hero", "homeServicesGrid", "homeSpecialists", "homeWhyChoose", "homeTestimonials", "cta"],
  services: [
    "servicesConsultingHero",
    "servicesConsultingGrid",
    "servicesConsultingCta",
    "servicesStats",
  ],
  properties: ["propertiesDirectory"],
  investment: [
    "investmentAdvisory",
    "investmentMarketInsights",
    "investmentRoiOpportunities",
    "investmentStrategies",
  ],
  about: [
    "aboutHero",
    "aboutOverview",
    "aboutMission",
    "aboutAdvantage",
    "aboutLeadership",
    "aboutCTA",
  ],
  contact: ["contactInquiry"],
};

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
  if (trimmed === "serviceslicensing") return "servicesLicensing";
  if (trimmed === "projectshero") return "projectsHero";
  if (trimmed === "projectsgrid") return "projectsGrid";
  if (trimmed === "projectsintegrity") return "projectsIntegrity";
  if (trimmed === "projectspartners") return "projectsPartners";
  return trimmed;
}

function toAllowedSectionType(value: string): SectionType | null {
  const normalized = normalizeSectionType(value);
  return SECTION_TYPES.includes(normalized as SectionType)
    ? (normalized as SectionType)
    : null;
}

export default function PageEditClient({ slug }: { slug: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState<PageState | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [sectionSaveState, setSectionSaveState] = useState<SectionSaveState>(null);
  const [publishing, setPublishing] = useState(false);
  const [newSectionType, setNewSectionType] = useState<SectionType>("hero");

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
    if (!page) return;
    const savedSection = json.data.section as SectionRow;
    const savedPage = json.data.page as PageState;
    setPage({
      ...page,
      ...savedPage,
      sections: savedPage.sections.map((s) => (s.id === savedSection.id ? savedSection : s)),
    });
    setMessage(null);
    setSectionSaveState({
      sectionId: section.id,
      message: `Section ${section.type} saved.`,
      tone: "success",
    });
    router.refresh();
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

  return <PageEditContent page={page} slug={slug} message={message} publishing={publishing} newSectionType={newSectionType} setPage={setPage} setMessage={setMessage} setSectionSaveState={setSectionSaveState} setNewSectionType={setNewSectionType} sectionSaveState={sectionSaveState} parseJsonResponse={parseJsonResponse} saveMeta={saveMeta} publish={publish} saveSection={saveSection} />;
}
