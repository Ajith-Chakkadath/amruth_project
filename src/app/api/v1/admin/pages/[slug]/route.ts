import { auth } from "@/auth";
import { jsonData, jsonError } from "@/lib/api-response";
import { revalidatePage, revalidateSiteGlobal } from "@/lib/revalidate-content";
import { slugToHref, normalizePageSlug } from "@/lib/slugs";
import { connectMongo } from "@/lib/mongoose";
import Page from "@/models/Page";
import SiteGlobal from "@/models/SiteGlobal";
import { parseSectionData } from "@/schemas/sections";
import { z } from "zod";
import type { PageSection } from "@/types/section";
import { nanoid } from "nanoid";
import {
  ADAM_HOME_SECTION_DEFAULTS,
  ADAM_HOME_SECTION_ORDER,
  ADAM_HOME_SECTION_TYPES,
  normalizeAdamHomeSections,
} from "@/data/adam-home-page-sections";
import {
  STAYNEX_ABOUT_SECTION_DEFAULTS,
  STAYNEX_ABOUT_SECTION_ORDER,
  STAYNEX_ABOUT_SECTION_TYPES,
  normalizeStaynexAboutSections,
} from "@/data/staynex-about-page-sections";
import { defaultPageSeoBySlug } from "@/data/site-defaults";
import { isLegacyPageSeo } from "@/lib/legacy-page-seo";
import { theaPropertiesDirectoryDefaults } from "@/data/staynex-properties-sections";
import {
  theaInvestmentAdvisoryDefaults,
  theaInvestmentMarketInsightsDefaults,
  theaInvestmentRoiOpportunitiesDefaults,
  theaInvestmentStrategiesDefaults,
} from "@/data/staynex-investment-sections";

const UNSUPPORTED_LEGACY_SECTION_TYPES = new Set([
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

function buildStaynexHomeSections(): PageSection[] {
  return ADAM_HOME_SECTION_TYPES.map((type) => ({
    id: nanoid(),
    type,
    order: ADAM_HOME_SECTION_ORDER[type],
    data: parseSectionData(type, ADAM_HOME_SECTION_DEFAULTS[type]) as Record<string, unknown>,
  }));
}

function ensureHomeHasSections(sections: PageSection[]): PageSection[] {
  return normalizeAdamHomeSections(sections, nanoid);
}

function buildStaynexAboutSections(): PageSection[] {
  return STAYNEX_ABOUT_SECTION_TYPES.map((type) => ({
    id: nanoid(),
    type,
    order: STAYNEX_ABOUT_SECTION_ORDER[type],
    data: parseSectionData(type, STAYNEX_ABOUT_SECTION_DEFAULTS[type]) as Record<string, unknown>,
  }));
}

function buildPropertiesPageSections(): PageSection[] {
  return [
    {
      id: nanoid(),
      type: "propertiesDirectory",
      order: 0,
      data: parseSectionData(
        "propertiesDirectory",
        theaPropertiesDirectoryDefaults,
      ) as Record<string, unknown>,
    },
  ];
}

function buildInvestmentPageSections(): PageSection[] {
  const sections = [
    { type: "investmentAdvisory", order: 0, data: theaInvestmentAdvisoryDefaults },
    {
      type: "investmentMarketInsights",
      order: 1,
      data: theaInvestmentMarketInsightsDefaults,
    },
    {
      type: "investmentRoiOpportunities",
      order: 2,
      data: theaInvestmentRoiOpportunitiesDefaults,
    },
    { type: "investmentStrategies", order: 3, data: theaInvestmentStrategiesDefaults },
  ] as const;

  return sections.map((item) => ({
    id: nanoid(),
    type: item.type,
    order: item.order,
    data: parseSectionData(item.type, item.data) as Record<string, unknown>,
  }));
}

function ensureAboutHasSections(sections: PageSection[]): PageSection[] {
  return normalizeStaynexAboutSections(sections, nanoid);
}

function normalizeSectionsForCompare(list: PageSection[]) {
  return JSON.stringify(
    list.map((s) => ({
      id: s.id,
      type: s.type,
      order: s.order,
      data: s.data,
    })),
  );
}

async function migrateLegacyPageSeo(
  existingDoc: InstanceType<typeof Page>,
  slug: string,
): Promise<boolean> {
  const seoDefaults = defaultPageSeoBySlug[slug];
  if (!seoDefaults) return false;

  const seoTitle = String(existingDoc.seoTitle ?? "");
  const seoDescription = String(existingDoc.seoDescription ?? "");
  if (!isLegacyPageSeo(seoTitle, seoDescription)) return false;

  existingDoc.set("seoTitle", seoDefaults.seoTitle);
  existingDoc.set("seoDescription", seoDefaults.seoDescription);
  return true;
}

async function migratePageSections(
  existingDoc: InstanceType<typeof Page>,
  slug: "home" | "about",
) {
  const normalize =
    slug === "home" ? ensureHomeHasSections : ensureAboutHasSections;
  const nextSections = normalize(existingDoc.sections as PageSection[]);
  const nextPublished = normalize((existingDoc.publishedSections as PageSection[]) ?? []);

  const currentSections = existingDoc.sections as PageSection[];
  const currentPublished = (existingDoc.publishedSections as PageSection[]) ?? [];

  const sectionsChanged =
    normalizeSectionsForCompare(nextSections) !== normalizeSectionsForCompare(currentSections);
  const publishedChanged =
    normalizeSectionsForCompare(nextPublished) !==
    normalizeSectionsForCompare(currentPublished);

  if (sectionsChanged) {
    existingDoc.set("sections", JSON.parse(JSON.stringify(nextSections)));
  }
  if (publishedChanged) {
    existingDoc.set("publishedSections", JSON.parse(JSON.stringify(nextPublished)));
  }

  const seoChanged = await migrateLegacyPageSeo(existingDoc, slug);

  if (sectionsChanged || publishedChanged || seoChanged) {
    await existingDoc.save();
    revalidatePage(slug);
  }
}

const patchBodySchema = z.object({
  title: z.string().min(1).optional(),
  slug: z.string().min(1).optional(),
  status: z.enum(["draft", "published"]).optional(),
  sections: z
    .array(
      z.object({
        id: z.string(),
        type: z.string(),
        order: z.number(),
        data: z.unknown(),
      }),
    )
    .optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  ogImage: z.string().optional(),
  canonicalPath: z.string().optional(),
});

type RouteContext = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, context: RouteContext) {
  const session = await auth();
  if (!session?.user?.id) {
    return jsonError("unauthorized", "Sign in required", 401);
  }
  const { slug } = await context.params;
  await connectMongo();

  if (slug === "home" || slug === "about") {
    const existingDoc = await Page.findOne({ slug });
    if (existingDoc) {
      await migratePageSections(existingDoc, slug);
      return jsonData(existingDoc.toObject());
    }
  } else {
    const existingDoc = await Page.findOne({ slug });
    if (existingDoc) {
      const seoChanged = await migrateLegacyPageSeo(existingDoc, slug);
      if (seoChanged) {
        await existingDoc.save();
        revalidatePage(slug);
      }
      return jsonData(existingDoc.toObject());
    }
  }

  if (slug === "home") {
    const created = await Page.create({
      slug: "home",
      title: "Home",
      status: "draft",
      sections: buildStaynexHomeSections(),
      publishedSections: [],
      seoTitle: "Staynex Real Estate LLC | Find Your Dream Property",
      seoDescription:
        "Experience the pinnacle of luxury living with Staynex Real Estate LLC. Curating the world's most prestigious addresses.",
    });
    return jsonData(created.toObject());
  }

  if (slug === "about") {
    const created = await Page.create({
      slug: "about",
      title: "About Us",
      status: "published",
      sections: buildStaynexAboutSections(),
      publishedSections: buildStaynexAboutSections(),
      seoTitle: defaultPageSeoBySlug.about.seoTitle,
      seoDescription: defaultPageSeoBySlug.about.seoDescription,
    });
    return jsonData(created.toObject());
  }

  if (slug === "properties") {
    const sections = buildPropertiesPageSections();
    const created = await Page.create({
      slug: "properties",
      title: "Properties",
      status: "published",
      sections,
      publishedSections: structuredClone(sections),
      seoTitle: defaultPageSeoBySlug.properties.seoTitle,
      seoDescription: defaultPageSeoBySlug.properties.seoDescription,
    });
    return jsonData(created.toObject());
  }

  if (slug === "investment") {
    const sections = buildInvestmentPageSections();
    const created = await Page.create({
      slug: "investment",
      title: "Investment",
      status: "published",
      sections,
      publishedSections: structuredClone(sections),
      seoTitle: defaultPageSeoBySlug.investment.seoTitle,
      seoDescription: defaultPageSeoBySlug.investment.seoDescription,
    });
    return jsonData(created.toObject());
  }

  return jsonError("not_found", "Page not found", 404);
}

export async function PATCH(request: Request, context: RouteContext) {
  const session = await auth();
  if (!session?.user?.id) {
    return jsonError("unauthorized", "Sign in required", 401);
  }
  const { slug } = await context.params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("bad_request", "Invalid JSON", 400);
  }
  const parsed = patchBodySchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("validation_error", "Invalid payload", 422, parsed.error.flatten());
  }
  if (parsed.data.status === "published") {
    return jsonError("validation_error", "Use the publish endpoint to publish pages", 422);
  }

  let normalizedSections: PageSection[] | undefined;
  const normalizedSlug =
    parsed.data.slug !== undefined ? normalizePageSlug(parsed.data.slug) : undefined;

  if (slug === "home" && normalizedSlug !== undefined && normalizedSlug !== "home") {
    return jsonError("validation_error", "Home page slug cannot be changed", 422);
  }

  if (parsed.data.sections) {
    normalizedSections = [];
    for (const s of parsed.data.sections) {
      if (UNSUPPORTED_LEGACY_SECTION_TYPES.has(s.type)) {
        return jsonError("validation_error", `Section ${s.id}: unsupported legacy section type`, 422);
      }

      try {
        const data = parseSectionData(s.type, s.data);
        normalizedSections.push({
          id: s.id,
          type: s.type as PageSection["type"],
          order: s.order,
          data: data as Record<string, unknown>,
        });
      } catch (e) {
        return jsonError(
          "validation_error",
          `Section ${s.id}: ${e instanceof Error ? e.message : "invalid"}`,
          422,
        );
      }
    }
    if (slug === "home") {
      normalizedSections = ensureHomeHasSections(normalizedSections);
    }
  }

  await connectMongo();
  const existingPage = await Page.findOne({ slug }).lean();
  if (!existingPage) {
    return jsonError("not_found", "Page not found", 404);
  }

  if (normalizedSlug !== undefined && normalizedSlug !== slug) {
    const conflictingPage = await Page.findOne({ slug: normalizedSlug }).lean();
    if (conflictingPage) {
      return jsonError("validation_error", "Slug is already in use", 422);
    }
  }

  const update: Record<string, unknown> = {};
  if (parsed.data.title !== undefined) update.title = parsed.data.title;
  if (normalizedSlug !== undefined) update.slug = normalizedSlug;
  if (parsed.data.status !== undefined) update.status = parsed.data.status;
  if (normalizedSections !== undefined) update.sections = normalizedSections;
  if (parsed.data.seoTitle !== undefined) update.seoTitle = parsed.data.seoTitle;
  if (parsed.data.seoDescription !== undefined)
    update.seoDescription = parsed.data.seoDescription;
  if (parsed.data.ogImage !== undefined) update.ogImage = parsed.data.ogImage;
  if (parsed.data.canonicalPath !== undefined)
    update.canonicalPath = parsed.data.canonicalPath;

  const page = await Page.findOneAndUpdate({ slug }, { $set: update }, { new: true }).lean();
  if (!page) {
    return jsonError("not_found", "Page not found", 404);
  }

  const oldHref = slugToHref(existingPage.slug);
  const newHref = slugToHref(page.slug);
  const titleChanged =
    parsed.data.title !== undefined && parsed.data.title !== existingPage.title;
  const slugChanged = page.slug !== existingPage.slug;

  if (titleChanged || slugChanged) {
    const siteGlobal = await SiteGlobal.findOne({ key: "default" });
    if (siteGlobal && Array.isArray(siteGlobal.navItems)) {
      siteGlobal.navItems = siteGlobal.navItems.map((item: unknown) => {
        if (!item || typeof item !== "object") return item;

        const navItem = item as { label?: string; href?: string };
        if (navItem.href !== oldHref) {
          return item;
        }

        return {
          ...navItem,
          href: slugChanged ? newHref : navItem.href,
          label: titleChanged ? page.title : navItem.label,
        };
      });
      await siteGlobal.save();
    }
    revalidateSiteGlobal();
  }

  revalidatePage(slug, page.sections as PageSection[]);
  if (page.slug !== slug) {
    revalidatePage(page.slug, page.sections as PageSection[]);
  }
  return jsonData(page);
}
