import type { SectionType } from "@/types/section";

export const PAGE_SECTION_TYPES: Record<string, SectionType[]> = {
  home: ["hero", "intro", "globalStandards", "whyChoose", "clientLogos"],
  services: ["servicesLicensing"],
  about: ["aboutHero", "aboutMission", "aboutLeadership", "aboutRegulatory", "aboutCTA"],
  contact: ["contactInquiry"],
  projects: ["projectsHero", "projectsGrid", "projectsIntegrity", "projectsPartners"],
};
