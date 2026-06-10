import type { PageSection } from "@/types/section";
import {
  staynexHomeCtaDefaults,
  theaHomeServicesDefaults,
  theaHomeSpecialistsDefaults,
  theaHomeTestimonialsDefaults,
  theaHomeWhyChooseDefaults,
} from "@/data/thea-home-sections";

export const ADAM_HOME_SECTION_TYPES = [
  "hero",
  "homeServicesGrid",
  "homeSpecialists",
  "homeWhyChoose",
  "homeTestimonials",
  "cta",
] as const satisfies readonly PageSection["type"][];

export const ADAM_HOME_SECTION_ORDER: Record<(typeof ADAM_HOME_SECTION_TYPES)[number], number> = {
  hero: 0,
  homeServicesGrid: 1,
  homeSpecialists: 2,
  homeWhyChoose: 3,
  homeTestimonials: 4,
  cta: 5,
};

import {
  adamHomeHeroFeatureCardDefaults,
} from "@/data/thea-hero-feature-icon-options";

export const adamHomeHeroDefaults = {
  badge: "Luxury Real Estate LLC",
  title: ["Find Your Dream Property"],
  description:
    "Experience the pinnacle of luxury living with Staynex Real Estate LLC. Curating the world's most prestigious addresses.",
  primaryAction: { label: "Explore Properties", href: "/properties" },
  secondaryAction: { label: "Get in Touch", href: "/contact" },
  backgroundImage:
    "https://images.unsplash.com/photo-1600047509807-ba8f99d2cd7e?auto=format&fit=crop&w=1280&h=684&q=80",
  overlayLabel: "",
  overlayText: "",
  featureCards: adamHomeHeroFeatureCardDefaults,
};

export const ADAM_HOME_SECTION_DEFAULTS: Record<
  (typeof ADAM_HOME_SECTION_TYPES)[number],
  Record<string, unknown>
> = {
  hero: adamHomeHeroDefaults,
  homeServicesGrid: theaHomeServicesDefaults,
  homeWhyChoose: theaHomeWhyChooseDefaults,
  homeSpecialists: theaHomeSpecialistsDefaults,
  homeTestimonials: theaHomeTestimonialsDefaults,
  cta: staynexHomeCtaDefaults,
};

export function isAdamHomeSectionType(type: string): type is (typeof ADAM_HOME_SECTION_TYPES)[number] {
  return (ADAM_HOME_SECTION_TYPES as readonly string[]).includes(type);
}

function upper(value: unknown) {
  return String(value ?? "").toUpperCase();
}

export function isLegacyHomeHeroData(data: Record<string, unknown>): boolean {
  const badge = upper(data.badge);
  const title = JSON.stringify(data.title ?? []).toUpperCase();
  const description = upper(data.description);
  const backgroundImage = String(data.backgroundImage ?? "");
  const featureCards = data.featureCards;
  const missingCards =
    !Array.isArray(featureCards) ||
    featureCards.length === 0 ||
    featureCards.some(
      (card) =>
        !card ||
        typeof card !== "object" ||
        !String((card as { title?: string }).title ?? "").trim(),
    );
  return (
    missingCards ||
    badge.includes("MOHAP") ||
    badge.includes("ENTERPRISE GRADE") ||
    badge.includes("TRUSTWORTHY HEALTHCARE") ||
    badge.includes("ADAM") ||
    title.includes("RELIABLE MEDICAL") ||
    title.includes("SUPPLIES") ||
    title.includes("POWERING") ||
    title.includes("SECURE") ||
    title.includes("FUTURE TECHNOLOGY") ||
    title.includes("YOUR HEALTH") ||
    title.includes("OUR PRIORITY") ||
    description.includes("PHARMACEUTICAL PRODUCTS") ||
    description.includes("MEDICAL SUPPLY DISTRIBUTION") ||
    description.includes("HEALTHCARE") ||
    description.includes("WELL-BEING") ||
    backgroundImage.includes("hero-doctor") ||
    String(data.overlayLabel ?? "").trim().length > 0
  );
}

function isLegacyHomeServicesData(data: Record<string, unknown>): boolean {
  const title = upper(data.title);
  const eyebrow = upper(data.eyebrow);
  const items = JSON.stringify(data.items ?? []).toUpperCase();
  return (
    title.includes("MEDICAL") ||
    title.includes("COMPREHENSIVE") ||
    eyebrow.includes("EXPERTISE") ||
    items.includes("GENERAL CONSULTATION") ||
    items.includes("DIAGNOSTICS") ||
    items.includes("SPECIALIZED TREATMENTS")
  );
}

function isLegacyHomeSpecialistsData(data: Record<string, unknown>): boolean {
  const title = upper(data.title);
  const eyebrow = upper(data.eyebrow);
  const doctors = JSON.stringify(data.doctors ?? []).toUpperCase();
  return (
    title.includes("SPECIALIST") ||
    title.includes("DOCTOR") ||
    eyebrow.includes("OUR TEAM") ||
    doctors.includes("DR.") ||
    doctors.includes("CARDIOLOGY") ||
    doctors.includes("PEDIATRIC")
  );
}

function isLegacyHomeWhyChooseData(data: Record<string, unknown>): boolean {
  const eyebrow = upper(data.eyebrow);
  const title = upper(data.title);
  const description = upper(data.description);
  const image = String(data.image ?? "");
  return (
    eyebrow.includes("ADAM") ||
    title.includes("PATIENT") ||
    description.includes("HEALTHCARE") ||
    image.includes("clinic-interior")
  );
}

function isLegacyHomeTestimonialsData(data: Record<string, unknown>): boolean {
  const title = upper(data.title);
  const items = JSON.stringify(data.items ?? []).toUpperCase();
  return (
    title.includes("PATIENT") ||
    items.includes("ADAM CLINIC") ||
    items.includes("JOHN DAVIS") ||
    items.includes("LINDA MILLER")
  );
}

function isStaynexHomeHeroData(data: Record<string, unknown>): boolean {
  const title = JSON.stringify(data.title ?? []).toUpperCase();
  const description = upper(data.description);
  return title.includes("DREAM PROPERTY") && description.includes("STAYNEX");
}

function isStaynexHomeServicesData(data: Record<string, unknown>): boolean {
  const title = upper(data.title);
  const items = Array.isArray(data.items) ? data.items : [];
  const itemTitles = items.map((item) =>
    upper((item as { title?: string })?.title),
  );
  return (
    title.includes("HOW CAN WE HELP") &&
    itemTitles.includes("BUY") &&
    itemTitles.includes("SELL") &&
    itemTitles.includes("RENT") &&
    itemTitles.includes("INVEST")
  );
}

function isStaynexHomeSpecialistsData(data: Record<string, unknown>): boolean {
  const title = upper(data.title);
  const viewAll = upper(data.viewAllLabel);
  const description = upper(data.description);
  const doctors = Array.isArray(data.doctors) ? data.doctors : [];
  const hasPropertyFields = doctors.every(
    (doctor) =>
      doctor &&
      typeof doctor === "object" &&
      String((doctor as { price?: string }).price ?? "").trim() !== "" &&
      typeof (doctor as { beds?: number }).beds === "number",
  );
  return (
    title.includes("FEATURED PROPERTIES") &&
    viewAll.includes("VIEW ALL PROPERTIES") &&
    description.includes("CURATED SELECTION") &&
    hasPropertyFields
  );
}

function isStaynexHomeWhyChooseData(data: Record<string, unknown>): boolean {
  const title = upper(data.title);
  const description = upper(data.description);
  const statValue = String(data.statValue ?? "").trim();
  const items = Array.isArray(data.items) ? data.items : [];
  const hasDescriptions = items.every(
    (item) =>
      item &&
      typeof item === "object" &&
      String((item as { description?: string }).description ?? "").trim() !== "",
  );
  return (
    title.includes("WHY CHOOSE STAYNEX") &&
    description.includes("ELITE LIFESTYLES") &&
    statValue.length > 0 &&
    hasDescriptions
  );
}

function isStaynexHomeTestimonialsData(data: Record<string, unknown>): boolean {
  const eyebrow = upper(data.eyebrow);
  const title = upper(data.title);
  const items = Array.isArray(data.items) ? data.items : [];
  const quotes = items.map((item) => upper((item as { quote?: string })?.quote));
  const hasImages = items.some(
    (item) => String((item as { image?: string })?.image ?? "").trim().length > 0,
  );
  return (
    eyebrow.includes("TESTIMONIALS") &&
    title.includes("CLIENT EXPERIENCES") &&
    quotes.some((quote) => quote.includes("STAYNEX")) &&
    hasImages
  );
}

function isStaynexHomeCtaData(data: Record<string, unknown>): boolean {
  const title = upper(data.title);
  const description = upper(data.description);
  const secondary = data.secondaryAction as { label?: string } | undefined;
  return (
    title.includes("PIECE OF PARADISE") &&
    description.includes("GLOBAL EXPERTS") &&
    String(secondary?.label ?? "").trim().length > 0
  );
}

function shouldUseStaynexHomeDefaults(
  type: (typeof ADAM_HOME_SECTION_TYPES)[number],
  data: Record<string, unknown>,
): boolean {
  if (isLegacyHomeHeroData(data) || isLegacyHomeServicesData(data)) return true;
  if (isLegacyHomeSpecialistsData(data) || isLegacyHomeWhyChooseData(data)) return true;
  if (isLegacyHomeTestimonialsData(data)) return true;

  switch (type) {
    case "hero":
      return !isStaynexHomeHeroData(data);
    case "homeServicesGrid":
      return !isStaynexHomeServicesData(data);
    case "homeSpecialists":
      return !isStaynexHomeSpecialistsData(data);
    case "homeWhyChoose":
      return !isStaynexHomeWhyChooseData(data);
    case "homeTestimonials":
      return !isStaynexHomeTestimonialsData(data);
    case "cta":
      return !isStaynexHomeCtaData(data);
    default:
      return false;
  }
}

/** Keep one section per Adam Clinic home type and drop legacy blocks (intro, services, etc.). */
export function normalizeAdamHomeSections(
  sections: PageSection[],
  createId: () => string,
): PageSection[] {
  const kept = new Map<(typeof ADAM_HOME_SECTION_TYPES)[number], PageSection>();

  for (const section of sections) {
    const type = String(section.type);
    if (!isAdamHomeSectionType(type) || kept.has(type)) continue;
    kept.set(type, section);
  }

  return ADAM_HOME_SECTION_TYPES.map((type) => {
    const existing = kept.get(type);
    const order = ADAM_HOME_SECTION_ORDER[type];
    const defaultData = structuredClone(ADAM_HOME_SECTION_DEFAULTS[type]);

    if (existing) {
      const data = shouldUseStaynexHomeDefaults(type, existing.data as Record<string, unknown>)
        ? defaultData
        : existing.data;
      const next = { ...existing, order, data };
      return existing.order === order && existing.data === data ? existing : next;
    }

    return {
      id: createId(),
      type,
      order,
      data: defaultData,
    };
  });
}
