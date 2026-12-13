import { unstable_cache } from "next/cache";
import { draftMode } from "next/headers";
import { normalizeAdamHomeSections } from "@/data/adam-home-page-sections";
import { normalizeStaynexAboutSections } from "@/data/staynex-about-page-sections";
import { getFallbackPageView } from "@/data/fallback-pages";
import { resolveLegacyPageSeo } from "@/lib/legacy-page-seo";
import { nanoid } from "nanoid";
import { cacheTags } from "@/lib/cache-tags";
import { connectMongo } from "@/lib/mongoose";
import Page from "@/models/Page";
import type { PageSection } from "@/types/section";

export type PublicPageView = {
  slug: string;
  title: string;
  status: string;
  seoTitle?: string;
  seoDescription?: string;
  ogImage?: string;
  canonicalPath?: string;
  effectiveSections: PageSection[];
  isPreview: boolean;
};

function toPlainSections(sections: unknown): PageSection[] {
  if (!Array.isArray(sections)) return [];
  return sections as PageSection[];
}

const LEGACY_CONTENT_PATTERN =
  /adam clinic|adam technology|cryptonexis|thea medical|theamedical|mohap|medical distribution|medical store|pharmaceutical|drug store|find a doctor|book appointment/i;

const UNSUPPORTED_LEGACY_SECTION_TYPES = new Set<PageSection["type"]>([
  "homeIncubationHighlight",
  "incubation",
  "doctorsDirectory",
  "appointmentBooking",
  "clientsPageHero",
  "clientsSectors",
  "clientsCompliance",
  "clientsTrustedBy",
  "clientsPartnerCta",
  "productsCatalogShowcase",
  "productsFooter",
  "projectsHero",
  "projectsGrid",
  "projectsIntegrity",
  "projectsPartners",
]);

function containsLegacyContent(value: unknown): boolean {
  if (typeof value === "string") return LEGACY_CONTENT_PATTERN.test(value);
  if (Array.isArray(value)) return value.some(containsLegacyContent);
  if (value && typeof value === "object") {
    return Object.values(value).some(containsLegacyContent);
  }
  return false;
}

function pageToPublicView(
  page: {
    slug: string;
    title: string;
    status: string;
    seoTitle?: string | null;
    seoDescription?: string | null;
    ogImage?: string | null;
    canonicalPath?: string | null;
    publishedSections?: unknown;
    sections?: unknown;
  },
  opts: { published: boolean; isPreview: boolean },
): PublicPageView {
  const source =
    opts.published && Array.isArray(page.publishedSections) && page.publishedSections.length
      ? page.publishedSections
      : page.sections;

  let effectiveSections = toPlainSections(source)
    .filter((section) => !UNSUPPORTED_LEGACY_SECTION_TYPES.has(section.type))
    .sort((a, b) => a.order - b.order);

  if (page.slug === "home") {
    effectiveSections = normalizeAdamHomeSections(effectiveSections, nanoid);
  }
  if (page.slug === "about") {
    effectiveSections = normalizeStaynexAboutSections(effectiveSections, nanoid);
  }

  // Keep stale legacy records from appearing publicly while preserving their database data.
  if (containsLegacyContent(effectiveSections)) {
    const fallback = getFallbackPageView(page.slug);
    if (fallback) effectiveSections = fallback.effectiveSections;
  }

  const { seoTitle, seoDescription } = resolveLegacyPageSeo(
    page.slug,
    page.seoTitle,
    page.seoDescription,
  );

  return {
    slug: page.slug,
    title: page.title,
    status: page.status,
    seoTitle,
    seoDescription,
    ogImage: page.ogImage ?? undefined,
    canonicalPath: page.canonicalPath ?? undefined,
    effectiveSections,
    isPreview: opts.isPreview,
  };
}

async function fetchPublishedPage(slug: string): Promise<PublicPageView | null> {
  await connectMongo();
  const page = await Page.findOne({ slug }).lean();
  if (!page) return null;

  const isDev = process.env.NODE_ENV === "development";

  if (page.status !== "published") {
    if (!isDev) return null;
    return pageToPublicView(page, { published: false, isPreview: true });
  }

  return pageToPublicView(page, { published: true, isPreview: false });
}

const getPublishedPageProduction = (slug: string) =>
  unstable_cache(() => fetchPublishedPage(slug), ["published-page", slug], {
    tags: [cacheTags.page(slug)],
  });

/** Production: cached. Development: always fresh DB read (avoids sticky `null` after `pnpm seed`). */
export async function getPublishedPageCached(slug: string): Promise<PublicPageView | null> {
  if (process.env.NODE_ENV === "development") {
    return fetchPublishedPage(slug);
  }
  return getPublishedPageProduction(slug)();
}

/** Preview / draft: bypass cache; only call when draftMode is enabled (or admin). */
export async function getPageDraftView(slug: string): Promise<PublicPageView | null> {
  await connectMongo();
  const page = await Page.findOne({ slug }).lean();
  if (!page) return null;
  return pageToPublicView(page, { published: false, isPreview: true });
}

export async function resolvePageForRequest(slug: string): Promise<PublicPageView | null> {
  const { isEnabled } = await draftMode();
  if (isEnabled) {
    const d = await getPageDraftView(slug);
    if (d) return d;
    return getFallbackPageView(slug);
  }

  const live = await getPublishedPageCached(slug);
  if (live) return live;
  return getFallbackPageView(slug);
}
