/**
 * Static page content when Mongo has no row yet (before `pnpm seed`)
 * or when a slug is missing. Keeps the marketing site usable on first run.
 */
import type { PublicPageView } from "@/lib/content/pages";
import type { PageSection } from "@/types/section";
import {
  staynexAboutAdvantageDefaults,
  staynexAboutOverviewDefaults,
  theaAboutHeroDefaults,
  theaAboutLeadershipDefaults,
  theaAboutMissionDefaults,
  theaAboutFooterDefaults,
  theaAboutInquiryDefaults,
  theaAboutCtaDefaults,
} from "@/data/thea-about-sections";
import {
  staynexHomeCtaDefaults,
  theaHomeServicesDefaults,
  theaHomeSpecialistsDefaults,
  theaHomeTestimonialsDefaults,
  theaHomeWhyChooseDefaults,
} from "@/data/thea-home-sections";
import {
  theaServicesConsultingHeroDefaults,
  theaServicesConsultingGridDefaults,
  theaServicesConsultingCtaDefaults,
  theaServicesStatsDefaults,
} from "@/data/thea-services-sections";
import { theaPropertiesDirectoryDefaults } from "@/data/thea-properties-sections";
import { adamHomeHeroDefaults } from "@/data/adam-home-page-sections";
import { theaContactInquiryDefaults } from "@/data/thea-contact-sections";
import {
  theaInvestmentAdvisoryDefaults,
  theaInvestmentMarketInsightsDefaults,
  theaInvestmentRoiOpportunitiesDefaults,
  theaInvestmentStrategiesDefaults,
} from "@/data/thea-investment-sections";

function sid(slug: string, type: string, order: number): string {
  return `fb-${slug}-${type}-${order}`;
}

function sections(
  slug: string,
  list: { type: PageSection["type"]; order: number; data: Record<string, unknown> }[],
): PageSection[] {
  return list.map((s) => ({
    id: sid(slug, s.type, s.order),
    type: s.type,
    order: s.order,
    data: s.data,
  }));
}

const homeHeroData = { ...adamHomeHeroDefaults };

const homeFoundationData = {
  eyebrow: "",
  title: ["The Foundation of", "Digital Trust"],
  description:
    "Cryptonexis Limited stands at the forefront of the UAE’s evolving digital economy. As a regulated issuer of non-fungible tokens, we provide institutional clients with the legal and technical scaffolding required for sophisticated asset management.",
  highlights: [],
  image: "",
  href: "",
  expcount: 0,
  more:
    "Our approach is built on three core pillars: regulatory compliance, architectural integrity, and cryptographic security. We do not participate in speculative retail markets; we build utility-driven ecosystems for the modern enterprise.",
};

const homeCapabilitiesData = {
  eyebrow: "CAPABILITIES",
  title: "Strategic Issuance",
  description:
    "Leveraging advanced smart contract engineering to deliver robust digital asset solutions for the global market.",
  pillars: [
    {
      icon: "tokenize",
      title: "Asset Tokenization",
      description:
        "Converting physical and intellectual property into compliant digital representations.",
    },
    {
      icon: "compass",
      title: "Contract Architecture",
      description:
        "Custom smart contract development with rigorous multi-stage security auditing.",
    },
    {
      icon: "gavel",
      title: "Regulatory Advisory",
      description:
        "Navigating complex international digital asset laws for seamless issuance.",
    },
  ],
};

const aboutHeroData = { ...theaAboutHeroDefaults };
const aboutOverviewData = { ...staynexAboutOverviewDefaults };
const aboutMissionData = { ...theaAboutMissionDefaults };
const aboutAdvantageData = { ...staynexAboutAdvantageDefaults };
const aboutLeadershipData = { ...theaAboutLeadershipDefaults };
const aboutInquiryData = { ...theaAboutInquiryDefaults };
const aboutFooterData = { ...theaAboutFooterDefaults };

const servicesLicensingData = {
  eyebrow: "INSTITUTIONAL DIGITAL ASSETS",
  title: ["Services &", "Licensing."],
  description:
    "Providing high-end architectural infrastructure for digital asset issuance within a regulated framework. Precise. Authorized. Institutional.",
  reliabilityTitle: "Institutional Reliability.",
  reliabilityDescription:
    "Our infrastructure is built on the premise of architectural precision. We eliminate volatility through rigorous compliance and verified blockchain stamps.",
  cards: [
    {
      title: "NFT Creation",
      description:
        "Architecting bespoke smart contract environments for large-scale digital asset minting. Ensuring structural integrity across multiple chain protocols.",
      linkLabel: "PROTOCOL DETAILS →",
      linkHref: "/contact",
      icon: "blocks",
    },
    {
      title: "NFT Issuance",
      description:
        "Managed deployment of verified digital stamps and high-volume asset issuance. Integrated provenance tracking for institutional-grade reliability.",
      linkLabel: "ISSUANCE FRAMEWORK →",
      linkHref: "/contact",
      icon: "shield-check",
    },
  ],
  licenses: [
    {
      licenseNumber: "RAK-CNX-2024-001",
      authority: "RAK Economic Zone",
      legalType: "Commercial Digital Assets",
      location: "UAE",
      status: "LICENSED",
    },
    {
      licenseNumber: "IF-UAE-9932-A",
      authority: "Freezone Authority",
      legalType: "Technology Infrastructure",
      location: "Dubai",
      status: "LICENSED",
    },
    {
      licenseNumber: "GB-SEC-LP-8812",
      authority: "Global Blockchain Council",
      legalType: "Security Protocol Member",
      location: "International",
      status: "LICENSED",
    },
  ],
  complianceNotice:
    "CRYPTONEXIS LIMITED OPERATES UNDER STRICT COMPLIANCE MANDATES AS REQUIRED BY UAE RAK ECONOMIC ZONE REGULATIONS. ALL ASSET MINTING PROTOCOLS ARE AUDITED QUARTERLY FOR STRUCTURAL INTEGRITY.",
};

const contactInquiryData = { ...theaContactInquiryDefaults };

const FALLBACK_BY_SLUG: Record<string, PublicPageView> = {
  home: {
    slug: "home",
    title: "Home",
    status: "published",
    seoTitle: "Staynex Real Estate LLC | Find Your Dream Property",
    seoDescription:
      "Experience the pinnacle of luxury living with Staynex Real Estate LLC. Curating the world's most prestigious addresses.",
    effectiveSections: sections("home", [
      { type: "hero", order: 0, data: homeHeroData },
      { type: "homeServicesGrid", order: 1, data: theaHomeServicesDefaults },
      { type: "homeSpecialists", order: 2, data: theaHomeSpecialistsDefaults },
      { type: "homeWhyChoose", order: 3, data: theaHomeWhyChooseDefaults },
      { type: "homeTestimonials", order: 4, data: theaHomeTestimonialsDefaults },
      { type: "cta", order: 5, data: staynexHomeCtaDefaults },
    ]),
    isPreview: false,
  },
  about: {
    slug: "about",
    title: "About Us",
    status: "published",
    seoTitle: "About Us | Staynex Real Estate LLC",
    seoDescription:
      "Learn about Staynex Real Estate LLC — our legacy, core principles, market expertise, and visionary leadership team.",
    effectiveSections: sections("about", [
      { type: "aboutHero", order: 0, data: aboutHeroData },
      { type: "aboutOverview", order: 1, data: aboutOverviewData },
      { type: "aboutMission", order: 2, data: aboutMissionData },
      { type: "aboutAdvantage", order: 3, data: aboutAdvantageData },
      { type: "aboutLeadership", order: 4, data: aboutLeadershipData },
      { type: "aboutCTA", order: 5, data: theaAboutCtaDefaults },
    ]),
    isPreview: false,
  },
  services: {
    slug: "services",
    title: "Services",
    status: "published",
    seoTitle: "Services | Staynex Real Estate LLC",
    seoDescription:
      "Tailored real estate solutions — property buying, selling, leasing, and investment advisory backed by local market intelligence and global best practices.",
    effectiveSections: sections("services", [
      { type: "servicesConsultingHero", order: 0, data: theaServicesConsultingHeroDefaults },
      { type: "servicesConsultingGrid", order: 1, data: theaServicesConsultingGridDefaults },
      { type: "servicesConsultingCta", order: 2, data: theaServicesConsultingCtaDefaults },
      { type: "servicesStats", order: 3, data: theaServicesStatsDefaults },
    ]),
    isPreview: false,
  },
  properties: {
    slug: "properties",
    title: "Properties",
    status: "published",
    seoTitle: "Premium Listings | Staynex Real Estate LLC",
    seoDescription:
      "Browse curated high-end residences in the world's most sought-after locations. Filter by location, price, property type, and bedrooms.",
    effectiveSections: sections("properties", [
      { type: "propertiesDirectory", order: 0, data: theaPropertiesDirectoryDefaults },
    ]),
    isPreview: false,
  },
  contact: {
    slug: "contact",
    title: "Contact Us",
    status: "published",
    seoTitle: "Contact Us | Staynex Real Estate LLC",
    seoDescription:
      "Contact Staynex Real Estate LLC. Reach our team by phone, email, or send an inquiry — we're here to help with property listings, viewings, and investment advisory.",
    effectiveSections: sections("contact", [
      { type: "contactInquiry", order: 0, data: contactInquiryData },
    ]),
    isPreview: false,
  },
  investment: {
    slug: "investment",
    title: "Investment",
    status: "published",
    seoTitle: "Investment Advisory | Staynex Real Estate LLC",
    seoDescription:
      "Elite real estate capital deployment for high-net-worth individuals and institutional investors. Explore market insights, ROI opportunities, and investment strategies.",
    effectiveSections: sections("investment", [
      { type: "investmentAdvisory", order: 0, data: theaInvestmentAdvisoryDefaults },
      { type: "investmentMarketInsights", order: 1, data: theaInvestmentMarketInsightsDefaults },
      {
        type: "investmentRoiOpportunities",
        order: 2,
        data: theaInvestmentRoiOpportunitiesDefaults,
      },
      { type: "investmentStrategies", order: 3, data: theaInvestmentStrategiesDefaults },
    ]),
    isPreview: false,
  },
};

export function getFallbackPageView(slug: string): PublicPageView | null {
  return FALLBACK_BY_SLUG[slug] ?? null;
}

