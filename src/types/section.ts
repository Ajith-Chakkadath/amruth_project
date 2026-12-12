export const SECTION_TYPES = [
  "hero",
  "intro",
  "services",
  "servicesGrid",
  "servicesAccordion",
  "servicesCTA",
  "servicesLicensing",
  "whyChoose",
  "clientLogos",
  "cta",
  "contact",
  "aboutHero",
  "aboutOverview",
  "aboutIntro",
  "aboutCTA",
  "aboutMission",
  "aboutLeadership",
  "aboutRegulatory",
  "aboutVisionMission",
  "aboutFramework",
  "aboutAdvantage",
  "aboutValues",
  "globalStandards",
  "contactHero",
  "contactInquiry",
  "servicesHero",
  "projectsHero",
  "projectsGrid",
  "projectsIntegrity",
  "projectsPartners",
] as const;

export type SectionType = (typeof SECTION_TYPES)[number];

export const RENDERED_SECTION_TYPES = SECTION_TYPES;

export type PageSection = {
  id: string;
  type: SectionType;
  order: number;
  data: Record<string, unknown>;
};
