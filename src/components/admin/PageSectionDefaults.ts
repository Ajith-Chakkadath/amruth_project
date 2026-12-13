"use client";

import type { SectionType } from "@/types/section";
import { theaPropertiesDirectoryDefaults } from "@/data/staynex-properties-sections";
 import {
  staynexAboutAdvantageDefaults,
  staynexAboutOverviewDefaults,
  theaAboutHeroDefaults,
  theaAboutFooterDefaults,
  theaAboutInquiryDefaults,
  theaAboutLeadershipDefaults,
  theaAboutMissionDefaults,
  theaAboutCtaDefaults,
} from "@/data/staynex-about-sections";
 import {
  adamHomeHeroDefaults,
  ADAM_HOME_SECTION_DEFAULTS,
} from "@/data/adam-home-page-sections";
 import {
  staynexHomeCtaDefaults,
  theaHomeAboutDefaults,
  theaHomeProductsDefaults,
  theaHomeQuickInquiryDefaults,
  theaHomeTrustedByDefaults,
} from "@/data/staynex-home-sections";
 import {
  theaServicesCapabilityCardsDefaults,
  theaServicesPageHeroDefaults,
  theaServicesSpecializedDefaults,
  theaServicesProductCatalogDefaults,
  theaServicesPageCtaDefaults,
  theaServicesConsultingHeroDefaults,
  theaServicesConsultingGridDefaults,
  theaServicesConsultingCtaDefaults,
  theaServicesStatsDefaults,
  theaServicesRegulatoryDefaults,
  theaServicesFooterDefaults,
} from "@/data/staynex-services-sections";
 import { theaContactInquiryDefaults } from "@/data/staynex-contact-sections";
 import {
  theaInvestmentAdvisoryDefaults,
  theaInvestmentMarketInsightsDefaults,
  theaInvestmentRoiOpportunitiesDefaults,
  theaInvestmentStrategiesDefaults,
} from "@/data/staynex-investment-sections";
 import {
  theaClientsComplianceDefaults,
  theaClientsPageHeroDefaults,
  theaClientsPartnerCtaDefaults,
  theaClientsSectorsDefaults,
  theaClientsTrustedByDefaults,
} from "@/data/staynex-clients-sections";
 import {
  theaProductsCatalogShowcaseDefaults,
  theaProductsFooterDefaults,
} from "@/data/staynex-products-sections";

export default function defaultSectionData(type: SectionType): Record<string, unknown> {
  switch (type) {
    case "hero":
      return { ...adamHomeHeroDefaults };
    case "homeAbout":
      return { ...theaHomeAboutDefaults };
    case "homeServicesGrid":
      return { ...ADAM_HOME_SECTION_DEFAULTS.homeServicesGrid };
    case "homeSpecialists":
      return { ...ADAM_HOME_SECTION_DEFAULTS.homeSpecialists };
    case "homeProductCategories":
      return { ...theaHomeProductsDefaults };
    case "homeTrustedBy":
      return { ...theaHomeTrustedByDefaults };
    case "homeQuickInquiry":
      return { ...theaHomeQuickInquiryDefaults };
    case "homeWhyChoose":
      return { ...ADAM_HOME_SECTION_DEFAULTS.homeWhyChoose };
    case "homeTestimonials":
      return { ...ADAM_HOME_SECTION_DEFAULTS.homeTestimonials };
    case "cta":
      return { ...staynexHomeCtaDefaults };
    case "intro":
      return {
        title: ["The Foundation of", "Property Trust"],
        description:
          "Staynex Real Estate LLC stands at the forefront of premium property advisory, providing clients with market insight, discretion, and transaction support for confident real estate decisions.",
        more:
          "Our approach is built on three core pillars: market intelligence, advisory integrity, and client confidentiality. We help buyers, sellers, and investors move with confidence in premium property markets.",
        stats: [
          { value: "UAE", label: "JURISDICTION" },
          { value: "RAK", label: "ECONOMIC ZONE" },
        ],
        cardLabel: "LICENSING AUTHORITY",
        cardDescription:
          "Staynex Real Estate LLC supports clients with transparent communication, careful transaction coordination, and disciplined real estate advisory practices.",
        cardLinkLabel: "REVIEW CERTIFICATION",
        cardHref: "/about",
        highlights: [],
        image: "",
        href: "/about",
        expcount: 0,
      };
    case "globalStandards":
      return {
        eyebrow: "CAPABILITIES",
        title: "Strategic Advisory",
        description:
          "Leveraging advanced property-market expertise to deliver robust real estate solutions for the global market.",
        pillars: [
          {
            icon: "tokenize",
            title: "Property Acquisition",
            description:
              "Identifying and securing premium residences and investment-grade real estate.",
          },
          {
            icon: "compass",
            title: "Transaction Strategy",
            description:
              "Structuring offers, negotiations, and closing steps with disciplined advisory support.",
          },
          {
            icon: "gavel",
            title: "Market Advisory",
            description:
              "Navigating local and international property considerations for confident decisions.",
          },
        ],
      };
    case "services":
      return {
        eyebrow: "OUR CAPABILITIES",
        title: "CORE PILLARS",
        description:
          "Property services designed to support buyers, sellers, landlords, and investors.",
        backgroundImage: "",
        cards: [
          {
            icon: "security",
            title: "PROPERTY ADVISORY",
            description:
              "Market review, acquisition guidance, and negotiation support for premium properties.",
          },
          {
            icon: "online",
            title: "LEASING SUPPORT",
            description:
              "Tenant sourcing, listing support, and lease coordination for managed properties.",
          },
          {
            icon: "innovation",
            title: "INVESTMENT REVIEW",
            description:
              "Yield, location, and portfolio-fit guidance for property investors.",
          },
          {
            icon: "corporate",
            title: "CONSULTING",
            description:
              "Strategic advisory and transaction support for buyers, sellers, and investors.",
          },
        ],
      };
    case "whyChoose":
      return {
        title: "",
        subheading: "",
        items: [
          {
            icon: "ShieldCheck",
            title: "END-TO-END SERVICE",
            description:
              "We support clients from search and shortlisting through negotiation, documentation, and closing coordination.",
            tags: ["DUE DILIGENCE", "CLIENT-FIRST", "MARKET INSIGHT"],
          },
          {
            icon: "Sparkles",
            title: "MARKET-READY ADVICE",
            description:
              "We pair local insight with disciplined advisory so clients can act confidently in changing property markets.",
            tags: ["LOCATION REVIEW", "PORTFOLIO FIT", "CLEAR PROCESS"],
          },
        ],
      };
    case "clientLogos":
      return {
        eyebrow: "TRUSTED BY INSTITUTIONAL LEADERS",
        logos: ["GLOBAL BUYERS", "PRIVATE INVESTORS", "DUBAI OWNERS", "FAMILY OFFICES", "LANDLORDS"],
      };
    case "cta":
      return {
        title: "PROPERTY SEARCH STARTS HERE",
        description: "Start a focused property conversation with the Staynex advisory team.",
        action: { label: "BOOK CONSULTATION", href: "/contact" },
      };
    case "servicesHero":
      return {
        title: ["PROPERTY", "ADVISORY"],
        description:
          "Premium property advisory, curated listings, and transaction support for discerning clients.",
      };
    case "servicesGrid":
      return {
        title: "SERVICES",
        description: "Explore our core service lines.",
        filters: ["ALL"],
        cards: [
          {
            category: "PROPERTY ADVISORY",
            title: "PROPERTY ADVISORY",
            description: "Market guidance, acquisition support, and transaction coordination.",
            features: ["CLIENT-FIRST", "LISTINGS", "DUE DILIGENCE"],
            cta: "INQUIRE",
            icon: "security",
          },
        ],
      };
    case "servicesCTA":
      return {
        title: "PLAN YOUR NEXT MOVE",
        description: "Get tailored guidance for your property goals.",
        primaryAction: { label: "INQUIRE", href: "/contact" },
        secondaryAction: { label: "ABOUT US", href: "/about" },
      };
    case "projectsHero":
      return {
        eyebrow: "INSTITUTIONAL PORTFOLIO",
        titleLines: ["Curated Property", "Portfolio", "Advisory"],
        description:
          "Showcasing premium real estate opportunities and advisory-led property outcomes across key markets.",
      };
    case "projectsGrid":
      return {
        items: [
          {
            category: "Real Estate",
            title: "RAK Waterfront Series",
            image: "/projects/rak-waterfront.jpg",
          },
          {
            category: "Residential",
            title: "Signature Residence Advisory",
            image: "/projects/ledger-identity.jpg",
          },
          {
            category: "Investment",
            title: "Prime Investment Portfolio",
            image: "/projects/sovereign-debt.jpg",
          },
          {
            category: "Leasing",
            title: "Managed Leasing Portfolio",
            image: "/projects/supply-chain.jpg",
          },
          {
            category: "Community",
            title: "Community Living Advisory",
            image: "/projects/citizen-dao.jpg",
          },
          {
            category: "Luxury",
            title: "Heritage Property Portfolio",
            image: "/projects/heritage-vault.jpg",
          },
        ],
      };
    case "projectsIntegrity":
      return {
        heading: "Institutional Integrity by Design",
        description:
          "Staynex operates with advisory discipline and transparent communication, ensuring each client relationship is built on clarity and trust.",
        items: [
          {
            icon: "verified",
            title: "Licensed and compliant",
            description: "Operating under strict UAE regulatory frameworks and governance standards.",
          },
        ],
      };
    case "projectsPartners":
      return {
        formTitle: "Connect with our Partners",
        submitLabel: "SEND INQUIRY",
        mapImage: "/projects/rak-map.jpg",
        hqLabel: "HQ LOCATION",
        hqTitle: "RAK Economic Zone",
        hqAddress: "Al Hamra Industrial Zone-FZ, Ras Al Khaimah, United Arab Emirates",
        contactLabel: "DIRECT CONTACT",
        contactEmail: "info@staynex.ae",
      };
    case "servicesLicensing":
      return {
        eyebrow: "REAL ESTATE ADVISORY",
        title: ["Services &", "Licensing."],
        description:
          "Providing high-end architectural infrastructure for property advisory within a regulated framework. Precise. Authorized. Institutional.",
        reliabilityTitle: "Advisory Reliability.",
        reliabilityDescription:
          "Our infrastructure is built on the premise of architectural precision. We eliminate volatility through rigorous compliance and verified transaction checkpoints.",
        cards: [
          {
            title: "Property Acquisition",
            description:
              "Curating qualified property options and supporting buyers through due diligence and negotiation.",
            linkLabel: "SERVICE DETAILS →",
            linkHref: "/contact",
            icon: "blocks",
          },
          {
            title: "Investment Advisory",
            description:
              "Helping clients evaluate yield, location fundamentals, and long-term portfolio fit.",
            linkLabel: "ADVISORY FRAMEWORK →",
            linkHref: "/contact",
            icon: "shield-check",
          },
        ],
        licenses: [
          {
            licenseNumber: "STAYNEX-2026-001",
            authority: "RAK Economic Zone",
            legalType: "Real Estate Brokerage",
            location: "UAE",
            status: "LICENSED",
          },
        ],
        complianceNotice:
          "STAYNEX REAL ESTATE LLC OPERATES WITH A CLIENT-FIRST ADVISORY PROCESS, TRANSPARENT COMMUNICATION, AND CAREFUL TRANSACTION OVERSIGHT.",
      };
    case "aboutHero":
      return { ...theaAboutHeroDefaults };
    case "aboutOverview":
      return { ...staynexAboutOverviewDefaults };
    case "aboutMission":
      return { ...theaAboutMissionDefaults };
    case "aboutAdvantage":
      return { ...staynexAboutAdvantageDefaults };
    case "aboutLeadership":
      return { ...theaAboutLeadershipDefaults };
    case "aboutCTA":
      return { ...theaAboutCtaDefaults };
    case "aboutInquiry":
      return { ...theaAboutInquiryDefaults };
    case "aboutFooter":
      return { ...theaAboutFooterDefaults };
    case "servicesPageHero":
      return { ...theaServicesPageHeroDefaults };
    case "servicesCapabilityCards":
      return { ...theaServicesCapabilityCardsDefaults };
    case "servicesSpecialized":
      return { ...theaServicesSpecializedDefaults };
    case "servicesProductCatalog":
      return { ...theaServicesProductCatalogDefaults };
    case "servicesPageCta":
      return { ...theaServicesPageCtaDefaults };
    case "servicesConsultingHero":
      return { ...theaServicesConsultingHeroDefaults };
    case "servicesConsultingGrid":
      return { ...theaServicesConsultingGridDefaults };
    case "servicesConsultingCta":
      return { ...theaServicesConsultingCtaDefaults };
    case "servicesStats":
      return { ...theaServicesStatsDefaults };
    case "propertiesDirectory":
      return { ...theaPropertiesDirectoryDefaults };
    case "servicesRegulatory":
      return { ...theaServicesRegulatoryDefaults };
    case "servicesFooter":
      return { ...theaServicesFooterDefaults };
    case "clientsPageHero":
      return { ...theaClientsPageHeroDefaults };
    case "clientsSectors":
      return { ...theaClientsSectorsDefaults };
    case "clientsCompliance":
      return { ...theaClientsComplianceDefaults };
    case "clientsTrustedBy":
      return { ...theaClientsTrustedByDefaults };
    case "clientsPartnerCta":
      return { ...theaClientsPartnerCtaDefaults };
    case "productsCatalogShowcase":
      return { ...theaProductsCatalogShowcaseDefaults };
    case "productsFooter":
      return { ...theaProductsFooterDefaults };
    case "aboutVisionMission":
      return {
        items: [
          {
            title: "VISION",
            description: "Build trusted property relationships through insight, discretion, and reliable advisory.",
            accentColor: "#4ad9ff",
          },
          {
            title: "MISSION",
            description: "Deliver client-first real estate guidance with clear, measurable support.",
            accentColor: "#41ef54",
          },
        ],
      };
    case "aboutFramework":
      return {
        title: "ADVISORY FRAMEWORK",
        description: "A practical approach to market review, transaction planning, and client service.",
        pillars: [{ letter: "A", title: "ASSESS", description: "Review goals, map options, and clarify next steps." }],
      };
    case "aboutAdvantage":
      return {
        eyebrow: "WHY US",
        title: ["PROPERTY", "WITH PURPOSE"],
        description: "We guide property decisions with market discipline and clear communication.",
        points: ["Market-led planning", "Curated property search", "Transaction coordination"],
        image: "/home/headquarters.png",
      };
    case "aboutValues":
      return {
        title: "COMPLIANCE AND\nCERTIFICATIONS",
        description:
          "Staynex Real Estate LLC operates with careful advisory standards, transparent client communication, and disciplined transaction support.",
        region: "DUBAI, UNITED ARAB EMIRATES",
        items: [
          { title: "UAE\nFOCUSED", description: "Focused on premium property opportunities across UAE markets.", icon: "Award" },
          { title: "CLIENT\nFIRST", description: "Built around clear communication and client confidence.", icon: "ShieldCheck" },
          { title: "MARKET\nINSIGHT", description: "Grounded in local knowledge and property-market review.", icon: "Shield" },
        ],
      };
    case "aboutCTA":
      return {
        title: ["BUILD ON", "CERTAINTY"],
        description:
          "Connect with our institutional relations team to discuss your property goals under our regulated framework.",
        primaryAction: { label: "CONTACT ADVISORY", href: "/contact" },
        secondaryAction: { label: "VIEW SERVICES", href: "/services" },
      };
    case "contactInquiry":
      return { ...theaContactInquiryDefaults };
    case "investmentAdvisory":
      return { ...theaInvestmentAdvisoryDefaults };
    case "investmentMarketInsights":
      return { ...theaInvestmentMarketInsightsDefaults };
    case "investmentRoiOpportunities":
      return { ...theaInvestmentRoiOpportunitiesDefaults };
    case "investmentStrategies":
      return { ...theaInvestmentStrategiesDefaults };
    default:
      return {};
  }
}
