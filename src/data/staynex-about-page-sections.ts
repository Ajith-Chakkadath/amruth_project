import type { PageSection } from "@/types/section";
import {
  staynexAboutAdvantageDefaults,
  staynexAboutOverviewDefaults,
  theaAboutCtaDefaults,
  theaAboutHeroDefaults,
  theaAboutLeadershipDefaults,
  theaAboutMissionDefaults,
} from "@/data/staynex-about-sections";

export const STAYNEX_ABOUT_SECTION_TYPES = [
  "aboutHero",
  "aboutOverview",
  "aboutMission",
  "aboutAdvantage",
  "aboutLeadership",
  "aboutCTA",
] as const;

export const STAYNEX_ABOUT_SECTION_ORDER: Record<
  (typeof STAYNEX_ABOUT_SECTION_TYPES)[number],
  number
> = {
  aboutHero: 0,
  aboutOverview: 1,
  aboutMission: 2,
  aboutAdvantage: 3,
  aboutLeadership: 4,
  aboutCTA: 5,
};

export const STAYNEX_ABOUT_SECTION_DEFAULTS: Record<
  (typeof STAYNEX_ABOUT_SECTION_TYPES)[number],
  Record<string, unknown>
> = {
  aboutHero: theaAboutHeroDefaults,
  aboutOverview: staynexAboutOverviewDefaults,
  aboutMission: theaAboutMissionDefaults,
  aboutAdvantage: staynexAboutAdvantageDefaults,
  aboutLeadership: theaAboutLeadershipDefaults,
  aboutCTA: theaAboutCtaDefaults,
};

export function isStaynexAboutSectionType(
  type: string,
): type is (typeof STAYNEX_ABOUT_SECTION_TYPES)[number] {
  return (STAYNEX_ABOUT_SECTION_TYPES as readonly string[]).includes(type);
}

function lower(value: unknown) {
  return String(value ?? "").toLowerCase();
}

function upper(value: unknown) {
  return String(value ?? "").toUpperCase();
}

function isLegacyAboutHeroData(data: Record<string, unknown>): boolean {
  const title = lower(data.title);
  const description = lower(data.description);
  const eyebrow = lower(data.eyebrow);
  const image = String(data.image ?? "");
  const hasStats = Array.isArray(data.stats) && data.stats.length > 0;
  const hasActions = Boolean(
    (data.primaryAction as { label?: string } | undefined)?.label?.trim(),
  );
  const hasBackground = String(data.backgroundImage ?? "").trim().length > 0;

  return (
    title.includes("modern medicine") ||
    title.includes("standard for modern") ||
    description.includes("adam clinic") ||
    description.includes("patient") ||
    description.includes("healthcare") ||
    eyebrow.includes("excellence in healthcare") ||
    eyebrow.includes("healthcare") ||
    image.includes("clinic-interior") ||
    hasStats ||
    (!hasBackground && !hasActions)
  );
}

function isStaynexAboutHeroData(data: Record<string, unknown>): boolean {
  const title = lower(data.title);
  const description = lower(data.description);
  const hasBackground = String(data.backgroundImage ?? "").trim().length > 0;
  const hasActions = Boolean(
    (data.primaryAction as { label?: string } | undefined)?.label?.trim(),
  );
  return (
    (title.includes("elevating luxury") || title.includes("luxury real estate")) &&
    description.includes("staynex") &&
    hasBackground &&
    hasActions
  );
}

function isLegacyAboutOverviewData(data: Record<string, unknown>): boolean {
  const eyebrow = upper(data.eyebrow);
  const title = lower(data.title);
  const description = lower(data.description);
  return (
    eyebrow.includes("EST. 2012") === false &&
    (title.includes("legacy") === false ||
      description.includes("adam clinic") ||
      description.includes("healthcare") ||
      description.includes("medical"))
  );
}

function isStaynexAboutOverviewData(data: Record<string, unknown>): boolean {
  const eyebrow = upper(data.eyebrow);
  const title = lower(data.title);
  return eyebrow.includes("EST. 2012") && title.includes("legacy of excellence");
}

function isLegacyAboutMissionData(data: Record<string, unknown>): boolean {
  const sectionTitle = lower(data.sectionTitle ?? data.label);
  const sectionDescription = lower(data.sectionDescription ?? data.description);
  const cards = Array.isArray(data.cards) ? data.cards : [];
  const cardTitles = cards.map((card) => lower((card as { title?: string })?.title));
  return (
    sectionTitle.includes("foundation") ||
    sectionTitle.includes("our foundation") ||
    sectionDescription.includes("patient") ||
    sectionDescription.includes("healthcare") ||
    cardTitles.some((title) => title.includes("core values")) ||
    cards.length > 2
  );
}

function isStaynexAboutMissionData(data: Record<string, unknown>): boolean {
  const sectionTitle = lower(data.sectionTitle);
  const cards = Array.isArray(data.cards) ? data.cards : [];
  const cardTitles = cards.map((card) => lower((card as { title?: string })?.title));
  return (
    sectionTitle.includes("core principles") &&
    cardTitles.includes("our mission") &&
    cardTitles.includes("our vision")
  );
}

function isLegacyAboutAdvantageData(data: Record<string, unknown>): boolean {
  const title = lower(data.title);
  const points = Array.isArray(data.points) ? data.points : [];
  const hasStructuredPoints = points.some(
    (point) =>
      point &&
      typeof point === "object" &&
      String((point as { title?: string }).title ?? "").trim(),
  );
  const secondaryImage = String(data.secondaryImage ?? "").trim();
  return (
    title.includes("security") ||
    title.includes("why us") ||
    upper(data.eyebrow).includes("WHY US") ||
    !hasStructuredPoints ||
    !secondaryImage
  );
}

function isStaynexAboutAdvantageData(data: Record<string, unknown>): boolean {
  const title = lower(data.title);
  const points = Array.isArray(data.points) ? data.points : [];
  const hasStructuredPoints =
    points.length >= 3 &&
    points.every(
      (point) =>
        point &&
        typeof point === "object" &&
        String((point as { title?: string }).title ?? "").trim() &&
        String((point as { description?: string }).description ?? "").trim(),
    );
  return title.includes("market expertise") && hasStructuredPoints;
}

function isLegacyAboutLeadershipData(data: Record<string, unknown>): boolean {
  const title = lower(data.title);
  const description = lower(data.description);
  const viewAllLabel = lower(data.viewAllLabel);
  const members = Array.isArray(data.members) ? data.members : [];
  const memberNames = members.map((member) => lower((member as { name?: string })?.name));
  return (
    title.includes("medical team") ||
    title.includes("our doctors") ||
    description.includes("physician") ||
    description.includes("patient") ||
    viewAllLabel.includes("doctor") ||
    memberNames.some((name) => name.includes("dr."))
  );
}

function isStaynexAboutLeadershipData(data: Record<string, unknown>): boolean {
  const title = lower(data.title);
  const members = Array.isArray(data.members) ? data.members : [];
  const hasPhotos = members.filter(
    (member) => String((member as { image?: string })?.image ?? "").trim(),
  ).length >= 3;
  return title.includes("visionaries") && members.length >= 4 && hasPhotos;
}

function isLegacyAboutCtaData(data: Record<string, unknown>): boolean {
  const title = lower(data.title);
  const description = lower(data.description);
  const hasEmailPlaceholder = String(data.emailPlaceholder ?? "").trim().length > 0;
  const hasSubscribeLabel = String(data.subscribeLabel ?? "").trim().length > 0;
  const primaryAction = data.primaryAction as { label?: string } | undefined;
  return (
    title.includes("prioritize your health") ||
    title.includes("your health") ||
    description.includes("adam clinic") ||
    description.includes("patient") ||
    Boolean(primaryAction?.label?.trim()) ||
    !hasEmailPlaceholder ||
    !hasSubscribeLabel
  );
}

function isStaynexAboutCtaData(data: Record<string, unknown>): boolean {
  const title = lower(data.title);
  const description = lower(data.description);
  return (
    title.includes("masterpiece") &&
    description.includes("mailing list") &&
    String(data.emailPlaceholder ?? "").trim().length > 0
  );
}

function shouldReplaceAboutSectionWithDefaults(
  type: (typeof STAYNEX_ABOUT_SECTION_TYPES)[number],
  data: Record<string, unknown>,
): boolean {
  switch (type) {
    case "aboutHero":
      return isLegacyAboutHeroData(data) || !isStaynexAboutHeroData(data);
    case "aboutOverview":
      return isLegacyAboutOverviewData(data) || !isStaynexAboutOverviewData(data);
    case "aboutMission":
      return isLegacyAboutMissionData(data) || !isStaynexAboutMissionData(data);
    case "aboutAdvantage":
      return isLegacyAboutAdvantageData(data) || !isStaynexAboutAdvantageData(data);
    case "aboutLeadership":
      return isLegacyAboutLeadershipData(data) || !isStaynexAboutLeadershipData(data);
    case "aboutCTA":
      return isLegacyAboutCtaData(data) || !isStaynexAboutCtaData(data);
    default:
      return true;
  }
}

function isAdamAboutContent(sections: PageSection[]): boolean {
  const types = new Set(sections.map((s) => String(s.type)));

  if (types.has("aboutRegulatory")) return true;
  if (sections.some((s) => !isStaynexAboutSectionType(String(s.type)))) return true;

  const required = STAYNEX_ABOUT_SECTION_TYPES;
  if (!required.every((type) => types.has(type))) return true;

  return sections.some((section) => {
    const type = String(section.type);
    if (!isStaynexAboutSectionType(type)) return false;
    return shouldReplaceAboutSectionWithDefaults(
      type,
      section.data as Record<string, unknown>,
    );
  });
}

export function shouldUseStaynexAboutDefaults(sections: PageSection[]): boolean {
  if (!sections.length) return true;
  return isAdamAboutContent(sections);
}

/** Replaces legacy About page sections with Staynex defaults (no merge with stale DB copy). */
export function normalizeStaynexAboutSections(
  sections: PageSection[],
  createId: () => string,
): PageSection[] {
  const kept = new Map<(typeof STAYNEX_ABOUT_SECTION_TYPES)[number], PageSection>();

  for (const section of sections) {
    const type = String(section.type);
    if (!isStaynexAboutSectionType(type) || kept.has(type)) continue;
    kept.set(type, section);
  }

  const globalLegacy = shouldUseStaynexAboutDefaults(sections);

  return STAYNEX_ABOUT_SECTION_TYPES.map((type) => {
    const existing = kept.get(type);
    const order = STAYNEX_ABOUT_SECTION_ORDER[type];
    const defaultData = structuredClone(STAYNEX_ABOUT_SECTION_DEFAULTS[type]);

    if (existing) {
      const data =
        globalLegacy ||
        shouldReplaceAboutSectionWithDefaults(type, existing.data as Record<string, unknown>)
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
