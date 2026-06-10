import { unstable_cache } from "next/cache";
import { draftMode } from "next/headers";
import { normalizeAdamHomeSections } from "@/data/adam-home-page-sections";
import { normalizeStaynexAboutSections } from "@/data/staynex-about-page-sections";
import { getFallbackPageView } from "@/data/fallback-pages";
import { defaultPageSeoBySlug } from "@/data/site-defaults";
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

  let effectiveSections = toPlainSections(source);
  const slugOrder =
    page.slug === "home"
      ? {
          hero: 0,
          homeServicesGrid: 1,
          homeSpecialists: 2,
          homeWhyChoose: 3,
          homeTestimonials: 4,
          cta: 5,
        }
      : page.slug === "about"
        ? {
            aboutHero: 0,
            aboutOverview: 1,
            aboutMission: 2,
            aboutAdvantage: 3,
            aboutLeadership: 4,
            aboutCTA: 5,
          }
        : page.slug === "services"
          ? {
              servicesConsultingHero: 0,
              servicesConsultingGrid: 1,
              servicesConsultingCta: 2,
              servicesStats: 3,
            }
          : page.slug === "properties"
            ? {
                propertiesDirectory: 0,
              }
          : page.slug === "investment"
            ? {
                investmentAdvisory: 0,
                investmentMarketInsights: 1,
                investmentRoiOpportunities: 2,
                investmentStrategies: 3,
              }
            : null;

  if (slugOrder) {
    const orderMap = slugOrder as unknown as Record<string, number>;
    effectiveSections = effectiveSections
      .filter((s) => orderMap[String(s.type)] !== undefined)
      .map((s) => {
        const t = String(s.type);
        if (s.order === orderMap[t]) return s;
        return { ...s, order: orderMap[t] };
      })
      .sort((a, b) => a.order - b.order);
  }

  if (page.slug === "home") {
    effectiveSections = normalizeAdamHomeSections(effectiveSections, nanoid);
  }
  if (page.slug === "about") {
    effectiveSections = normalizeStaynexAboutSections(effectiveSections, nanoid);
  }

  let seoTitle = page.seoTitle ?? undefined;
  let seoDescription = page.seoDescription ?? undefined;
  if (page.slug === "about") {
    const legacySeo =
      !seoTitle ||
      /adam clinic/i.test(seoTitle) ||
      /adam clinic/i.test(seoDescription ?? "") ||
      /medical team/i.test(seoDescription ?? "");
    if (legacySeo) {
      seoTitle = defaultPageSeoBySlug.about.seoTitle;
      seoDescription = defaultPageSeoBySlug.about.seoDescription;
    }
  }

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
