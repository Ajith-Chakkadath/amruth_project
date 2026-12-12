import { RENDERED_SECTION_TYPES } from "@/types/section";
import {
  aboutAdvantageDataSchema, aboutCtaDataSchema, aboutFrameworkDataSchema, aboutHeroDataSchema,
  aboutLeadershipDataSchema, aboutMissionDataSchema, aboutOverviewDataSchema, aboutRegulatoryDataSchema,
  aboutValuesDataSchema, aboutVisionMissionDataSchema,
} from "./about";
import {
  clientLogosDataSchema, ctaDataSchema, globalStandardsDataSchema,
  heroDataSchema, introDataSchema,
} from "./home";
import { contactDataSchema, contactHeroDataSchema, contactInquiryDataSchema } from "./contact";
import {
  homeIncubationHighlightDataSchema, whyChooseDataSchema,
} from "./specialized";
import {
  projectsGridDataSchema, projectsHeroDataSchema, projectsIntegrityDataSchema, projectsPartnersDataSchema,
} from "./projects";
import {
  serviceHeroDataSchema, servicesAccordionDataSchema, servicesCtaDataSchema, servicesDataSchema,
  servicesGridDataSchema, servicesLicensingDataSchema,
} from "./services";
import { z } from "zod";

const sectionDataValidators: Record<string, z.ZodType<unknown>> = {
  hero: heroDataSchema, intro: introDataSchema, services: servicesDataSchema,
  servicesGrid: servicesGridDataSchema, servicesAccordion: servicesAccordionDataSchema,
  servicesCTA: servicesCtaDataSchema, servicesLicensing: servicesLicensingDataSchema,
  whyChoose: whyChooseDataSchema,
  clientLogos: clientLogosDataSchema, cta: ctaDataSchema, contact: contactDataSchema,
  contactHero: contactHeroDataSchema, contactInquiry: contactInquiryDataSchema,
  servicesHero: serviceHeroDataSchema,
  homeIncubationHighlight: homeIncubationHighlightDataSchema,
  globalStandards: globalStandardsDataSchema, aboutHero: aboutHeroDataSchema,
  aboutOverview: aboutOverviewDataSchema, aboutIntro: aboutOverviewDataSchema,
  aboutMission: aboutMissionDataSchema, aboutLeadership: aboutLeadershipDataSchema,
  aboutRegulatory: aboutRegulatoryDataSchema, aboutVisionMission: aboutVisionMissionDataSchema,
  aboutFramework: aboutFrameworkDataSchema, aboutAdvantage: aboutAdvantageDataSchema,
  aboutValues: aboutValuesDataSchema, aboutCTA: aboutCtaDataSchema,
  projectsHero: projectsHeroDataSchema,
  projectsGrid: projectsGridDataSchema, projectsIntegrity: projectsIntegrityDataSchema,
  projectsPartners: projectsPartnersDataSchema,
};

export function parseSectionData(type: string, data: unknown): unknown {
  const normalizedType =
    type === "servicesgrid" ? "servicesGrid" :
    type === "servicesaccordion" ? "servicesAccordion" :
    type === "servicescta" ? "servicesCTA" :
    type === "serviceslicensing" ? "servicesLicensing" :
    type === "projectshero" ? "projectsHero" :
    type === "projectsgrid" ? "projectsGrid" :
    type === "projectsintegrity" ? "projectsIntegrity" :
    type === "projectspartners" ? "projectsPartners" :
    type === "aboutoverview" ? "aboutOverview" : type;
  if (!RENDERED_SECTION_TYPES.includes(normalizedType as (typeof RENDERED_SECTION_TYPES)[number])) {
    throw new Error(`Unknown section type: ${type}`);
  }
  const schema = sectionDataValidators[normalizedType];
  if (!schema) throw new Error(`Unknown section type: ${type}`);
  return schema.parse(data);
}
