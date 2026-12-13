import type { PageSection } from "@/types/section";
import {
  adamClinicHomeServicesDefaults,
  adamClinicHomeSpecialistsDefaults,
  adamClinicHomeTestimonialsDefaults,
  adamClinicHomeWhyChooseDefaults,
} from "@/data/adam-clinic-home-sections";

export const ADAM_HOME_SECTION_TYPES = [
  "hero",
  "homeServicesGrid",
  "homeWhyChoose",
  "homeSpecialists",
  "homeTestimonials",
] as const satisfies readonly PageSection["type"][];

export const ADAM_HOME_SECTION_ORDER: Record<(typeof ADAM_HOME_SECTION_TYPES)[number], number> = {
  hero: 0,
  homeServicesGrid: 1,
  homeWhyChoose: 2,
  homeSpecialists: 3,
  homeTestimonials: 4,
};

import {
  adamHomeHeroFeatureCardDefaults,
} from "@/data/adam-clinic-hero-feature-icon-options";

export const adamHomeHeroDefaults = {
  badge: "Trustworthy Healthcare",
  title: ["Your Health,", "Our Priority"],
  description:
    "Experience world-class healthcare with a personal touch. Our dedicated team is here to ensure your well-being at every step with advanced technology and compassionate care.",
  primaryAction: { label: "Get Started Today", href: "/contact" },
  secondaryAction: { label: "Learn More", href: "/about" },
  backgroundImage: "/home/hero-doctor.jpg",
  overlayLabel: "",
  overlayText: "",
  featureCards: adamHomeHeroFeatureCardDefaults,
};

export const ADAM_HOME_SECTION_DEFAULTS: Record<
  (typeof ADAM_HOME_SECTION_TYPES)[number],
  Record<string, unknown>
> = {
  hero: adamHomeHeroDefaults,
  homeServicesGrid: adamClinicHomeServicesDefaults,
  homeWhyChoose: adamClinicHomeWhyChooseDefaults,
  homeSpecialists: adamClinicHomeSpecialistsDefaults,
  homeTestimonials: adamClinicHomeTestimonialsDefaults,
};

export function isAdamHomeSectionType(type: string): type is (typeof ADAM_HOME_SECTION_TYPES)[number] {
  return (ADAM_HOME_SECTION_TYPES as readonly string[]).includes(type);
}

export function isLegacyHomeHeroData(data: Record<string, unknown>): boolean {
  const badge = String(data.badge ?? "").toUpperCase();
  const title = JSON.stringify(data.title ?? []).toUpperCase();
  const description = String(data.description ?? "").toUpperCase();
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
    title.includes("RELIABLE MEDICAL") ||
    title.includes("SUPPLIES") ||
    title.includes("POWERING") ||
    title.includes("SECURE") ||
    title.includes("FUTURE TECHNOLOGY") ||
    description.includes("PHARMACEUTICAL PRODUCTS") ||
    description.includes("MEDICAL SUPPLY DISTRIBUTION") ||
    String(data.overlayLabel ?? "").trim().length > 0
  );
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
      const data =
        type === "hero" && isLegacyHomeHeroData(existing.data as Record<string, unknown>)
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


