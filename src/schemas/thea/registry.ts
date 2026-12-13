import { z } from "zod";
import { SECTION_TYPES, type SectionType } from "@/types/section";
import * as common from "./common";
import * as home from "./home";
import * as projects from "./projects";
import * as services from "./services";
import * as clients from "./clients";
import * as products from "./products";
import * as contact from "./contact";
import * as about from "./about";

const sectionDataValidators: Record<string, z.ZodType<unknown>> = {
  hero: home.heroDataSchema,
  intro: home.introDataSchema,
  services: services.servicesDataSchema,
  servicesGrid: services.servicesGridDataSchema,
  servicesAccordion: services.servicesAccordionDataSchema,
  servicesCTA: services.servicesCtaDataSchema,
  servicesLicensing: services.servicesLicensingDataSchema,
  coursesCatalog: home.coursesCatalogDataSchema,
  whyChoose: home.whyChooseDataSchema,
  investment: contact.investmentDataSchema,
  clientLogos: contact.clientLogosDataSchema,
  cta: contact.ctaDataSchema,
  contact: contact.contactDataSchema,
  contactHero: contact.contactHeroDataSchema,
  contactInquiry: contact.contactInquiryDataSchema,
  servicesHero: services.serviceHeroDataSchema,
  industriesHero: contact.industriesHeroDataSchema,
  industriesGrid: contact.industriesGridDataSchema,
  industriesCta: contact.industriesCtaDataSchema,
  homeIncubationHighlight: home.homeIncubationHighlightDataSchema,
  incubation: home.incubationDataSchema,
  globalStandards: home.globalStandardsDataSchema,
  homeAbout: home.homeAboutDataSchema,
  homeServicesGrid: home.homeServicesGridDataSchema,
  homeProductCategories: home.homeProductCategoriesDataSchema,
  homeTrustedBy: home.homeTrustedByDataSchema,
  homeQuickInquiry: home.homeQuickInquiryDataSchema,
  homeWhyChoose: home.homeWhyChooseDataSchema,
  servicesPageHero: services.servicesPageHeroDataSchema,
  servicesCapabilityCards: services.servicesCapabilityCardsDataSchema,
  servicesSpecialized: services.servicesSpecializedDataSchema,
  servicesProductCatalog: services.servicesProductCatalogDataSchema,
  servicesRegulatory: services.servicesRegulatoryDataSchema,
  servicesFooter: services.servicesFooterDataSchema,
  clientsPageHero: clients.clientsPageHeroDataSchema,
  clientsSectors: clients.clientsSectorsDataSchema,
  clientsCompliance: clients.clientsComplianceDataSchema,
  clientsTrustedBy: clients.clientsTrustedByDataSchema,
  clientsPartnerCta: clients.clientsPartnerCtaDataSchema,
  productsCatalogShowcase: products.productsCatalogShowcaseDataSchema,
  productsFooter: products.productsFooterDataSchema,
  aboutHero: about.aboutHeroDataSchema,
  aboutOverview: about.aboutOverviewDataSchema,
  aboutIntro: about.aboutOverviewDataSchema,
  aboutMission: about.aboutMissionDataSchema,
  aboutLeadership: about.aboutLeadershipDataSchema,
  aboutRegulatory: about.aboutRegulatoryDataSchema,
  aboutInquiry: about.aboutInquiryDataSchema,
  aboutFooter: about.aboutFooterDataSchema,
  aboutVisionMission: about.aboutVisionMissionDataSchema,
  aboutFramework: about.aboutFrameworkDataSchema,
  aboutAdvantage: about.aboutAdvantageDataSchema,
  aboutValues: about.aboutValuesDataSchema,
  aboutCTA: about.aboutCtaDataSchema,
  researchHub: about.researchHubDataSchema,
  projectsHero: projects.projectsHeroDataSchema,
  projectsGrid: projects.projectsGridDataSchema,
  projectsIntegrity: projects.projectsIntegrityDataSchema,
  projectsPartners: projects.projectsPartnersDataSchema,
};

export function parseSectionData(type: string, data: unknown): unknown {
  const normalizedType =
    type === "industrieshero"
      ? "industriesHero"
      : type === "industriesgrid"
        ? "industriesGrid"
        : type === "industriescta"
          ? "industriesCta"
          : type === "servicesgrid"
            ? "servicesGrid"
            : type === "servicesaccordion"
              ? "servicesAccordion"
              : type === "servicescta"
                ? "servicesCTA"
                : type === "serviceslicensing"
                  ? "servicesLicensing"
                  : type === "projectshero"
                    ? "projectsHero"
                    : type === "projectsgrid"
                      ? "projectsGrid"
                      : type === "projectsintegrity"
                        ? "projectsIntegrity"
                        : type === "projectspartners"
                          ? "projectsPartners"
                          : type === "aboutoverview"
                            ? "aboutOverview"
                            : type;
  if (!SECTION_TYPES.includes(normalizedType as SectionType)) {
    throw new Error(`Unknown section type: ${type}`);
  }
  const schema = sectionDataValidators[normalizedType];
  if (!schema) {
    throw new Error(`Unknown section type: ${type}`);
  }
  return schema.parse(data);
}

export const siteGlobalPayloadSchema = z.object({
  headerBrand: z.string().optional(),
  navItems: z.array(common.navItemSchema),
  footerColumns: z.array(
    z.union([common.footerLinkColumnSchema, common.footerContactColumnSchema, common.footerBodyColumnSchema]),
  ),
  footerMeta: z.object({
    brand: z.string(),
    description: z.string(),
    social: z.array(
      z.union([
        z.string(),
        z.object({
          label: z.string(),
          href: z.string(),
          icon: z.string().optional(),
        }),
      ]),
    ),
    copyright: z.string(),
    legal: z.array(
      z.union([z.string(), z.object({ label: z.string(), href: z.string() })]),
    ),
    ctaLabel: z.string().optional(),
    ctaHref: z.string().optional(),
  }),
  logoSrc: z.string().optional(),
  featureFlags: z.record(z.string(), z.boolean()).optional(),
  seoDefaults: z
    .object({
      defaultTitle: z.string().optional(),
      defaultDescription: z.string().optional(),
    })
    .optional(),
  applyNowModal: common.applyNowModalSchema.optional(),
  headerActions: z
    .object({
      contactLabel: z.string().optional(),
      inquireLabel: z.string().optional(),
      inquireHref: z.string().optional(),
    })
    .optional(),
});

export type SiteGlobalPayload = z.infer<typeof siteGlobalPayloadSchema>;