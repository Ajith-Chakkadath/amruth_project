import {
  theaAboutHeroDefaults,
  theaAboutFooterDefaults,
  theaAboutInquiryDefaults,
  theaAboutLeadershipDefaults,
  theaAboutMissionDefaults,
  theaAboutRegulatoryDefaults,
} from "@/data/thea-about-sections";
import {
  theaHomeAboutDefaults,
  theaHomeProductsDefaults,
  theaHomeQuickInquiryDefaults,
  theaHomeServicesDefaults,
  theaHomeTrustedByDefaults,
  theaHomeWhyChooseDefaults,
} from "@/data/thea-home-sections";
import {
  theaServicesCapabilityCardsDefaults,
  theaServicesPageHeroDefaults,
  theaServicesSpecializedDefaults,
  theaServicesProductCatalogDefaults,
  theaServicesRegulatoryDefaults,
  theaServicesFooterDefaults,
} from "@/data/thea-services-sections";
import {
  theaClientsComplianceDefaults,
  theaClientsPageHeroDefaults,
  theaClientsPartnerCtaDefaults,
  theaClientsSectorsDefaults,
  theaClientsTrustedByDefaults,
} from "@/data/thea-clients-sections";
import {
  theaProductsCatalogShowcaseDefaults,
  theaProductsFooterDefaults,
} from "@/data/thea-products-sections";
import { SECTION_TYPES, type SectionType } from "@/types/section";

export type SectionRow = { id: string; type: string; order: number; data: Record<string, unknown> };
export type InquiryRow = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  inquiryType?: string;
  sourcePage?: string;
  message: string;
  createdAt?: string;
};
export type SectionSaveState = {
  sectionId: string;
  message: string;
  tone: "success" | "error";
} | null;

export const PAGE_SECTION_TYPES: Record<string, SectionType[]> = {
  home: ["hero", "homeAbout", "homeServicesGrid", "homeProductCategories", "homeWhyChoose", "homeTrustedBy", "homeQuickInquiry"],
  services: [
    "servicesPageHero",
    "servicesCapabilityCards",
    "servicesSpecialized",
    "servicesProductCatalog",
    "servicesRegulatory",
  ],
  about: [
    "aboutHero",
    "aboutMission",
    "aboutRegulatory",
    "aboutLeadership",
    "aboutInquiry",
  ],
  clients: [
    "clientsPageHero",
    "clientsSectors",
    "clientsCompliance",
    "clientsTrustedBy",
    "clientsPartnerCta",
  ],
  products: ["productsCatalogShowcase"],
  "product-detail": ["servicesProductCatalog", "productsFooter"],
  contact: ["contactInquiry"],
  projects: ["projectsHero", "projectsGrid", "projectsIntegrity", "projectsPartners"],
};

export function defaultSectionData(type: SectionType): Record<string, unknown> {
  switch (type) {
    case "hero":
      return {
        badge: "MOHAP CERTIFIED MEDICAL SUPPLIER",
        title: ["Reliable Medical", "Supplies &", "Equipment", "Solutions"],
        description:
          "Delivering clinical excellence through premium pharmaceutical products and cutting-edge medical equipment solutions tailored for modern healthcare providers.",
        primaryAction: { label: "Contact Us", href: "/contact" },
        secondaryAction: { label: "View Catalog", href: "/products" },
        backgroundImage: "/home/thea medical.png",
        overlayLabel: "99.9%",
        overlayText: "Accuracy in medical supply distribution across UAE.",
      };
    case "homeAbout":
      return { ...theaHomeAboutDefaults };
    case "homeServicesGrid":
      return { ...theaHomeServicesDefaults };
    case "homeProductCategories":
      return { ...theaHomeProductsDefaults };
    case "homeTrustedBy":
      return { ...theaHomeTrustedByDefaults };
    case "homeQuickInquiry":
      return { ...theaHomeQuickInquiryDefaults };
    case "homeWhyChoose":
      return { ...theaHomeWhyChooseDefaults };
    case "intro":
      return {
        title: ["The Foundation of", "Reliable Care"],
        description:
          "THEA Medical Store supports healthcare providers across the UAE with dependable pharmaceutical products, medical equipment, and supply coordination.",
        more:
          "Our approach is built on three core pillars: regulatory compliance, product quality, and responsive service for healthcare teams.",
        stats: [
          { value: "UAE", label: "JURISDICTION" },
          { value: "RAK", label: "ECONOMIC ZONE" },
        ],
        cardLabel: "LICENSING AUTHORITY",
        cardDescription:
          "THEA Medical Store works within UAE healthcare and supply requirements, helping providers source essential products with confidence.",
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
        title: "Healthcare Supply",
        description:
          "Supporting healthcare providers with dependable pharmaceutical products and medical equipment solutions.",
        pillars: [
          {
            icon: "package",
            title: "Pharmaceutical Supply",
            description:
              "Coordinating compliant sourcing and delivery of essential healthcare products.",
          },
          {
            icon: "compass",
            title: "Contract Architecture",
            description:
              "Medical equipment coordination with clear specifications and quality checks.",
          },
          {
            icon: "gavel",
            title: "Regulatory Advisory",
            description:
              "Supporting documentation and compliance requirements for healthcare supply.",
          },
        ],
      };
    case "services":
      return {
        eyebrow: "OUR CAPABILITIES",
        title: "HEALTHCARE CAPABILITIES",
        description:
          "Modular solutions designed to scale with the complexity of your operational demands.",
        backgroundImage: "",
        cards: [
          {
            icon: "security",
            title: "MEDICAL EQUIPMENT",
            description:
              "Reliable medical equipment sourcing and coordination for healthcare facilities.",
          },
          {
            icon: "online",
            title: "PHARMACEUTICALS",
            description:
              "Licensed pharmaceutical products supplied with clear documentation and support.",
          },
          {
            icon: "innovation",
            title: "SURGICAL SUPPLIES",
            description:
              "Clinical and surgical products coordinated for dependable facility operations.",
          },
          {
            icon: "corporate",
            title: "SUPPLY COORDINATION",
            description:
              "Responsive procurement support for healthcare teams across the UAE.",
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
            title: "LICENSED AND COMPLIANT",
            description:
              "Medical products and equipment coordinated in line with UAE healthcare requirements.",
            tags: ["MOHAP", "QUALITY", "DOCUMENTED"],
          },
          {
            icon: "Sparkles",
            title: "RESPONSIVE HEALTHCARE SUPPORT",
            description:
              "Dependable products and practical coordination for changing healthcare supply needs.",
            tags: ["EQUIPMENT", "SUPPLY", "UAE SUPPORT"],
          },
        ],
      };
    case "clientLogos":
      return {
        eyebrow: "TRUSTED BY INSTITUTIONAL LEADERS",
        logos: ["GLOBAL BANK", "TECH LOGISTICS", "DUBAI URBAN", "GOV SECTOR", "CORE ENERGY"],
      };
    case "cta":
      return {
        title: "HEALTHCARE SUPPORT STARTS HERE",
        description: "Connect with THEA Medical Store for dependable healthcare supply support across the UAE.",
        action: { label: "BOOK CONSULTATION", href: "/contact" },
      };
    case "servicesHero":
      return {
        title: ["HEALTHCARE", "SUPPLY SERVICES"],
        description:
          "Dependable pharmaceutical, equipment, and clinical supply support for healthcare providers.",
      };
    case "servicesGrid":
      return {
        title: "SERVICES",
        description: "Explore our core service lines.",
        filters: ["ALL"],
        cards: [
          {
            category: "MEDICAL SUPPLY",
            title: "MEDICAL SUPPLY",
            description: "Pharmaceutical, equipment, and consumable supply coordination.",
            features: ["PHARMACEUTICALS", "EQUIPMENT", "CONSUMABLES"],
            cta: "INQUIRE",
            icon: "security",
          },
        ],
      };
    case "servicesCTA":
      return {
        title: "PLAN YOUR MEDICAL SUPPLY",
        description: "Get a tailored supply plan for your healthcare organization.",
        primaryAction: { label: "INQUIRE", href: "/contact" },
        secondaryAction: { label: "ABOUT US", href: "/about" },
      };
    case "projectsHero":
      return {
        eyebrow: "HEALTHCARE PORTFOLIO",
        titleLines: ["Healthcare Supply", "Projects &", "Deployments"],
        description:
          "Selected healthcare supply and equipment coordination work serving providers across the UAE.",
      };
    case "projectsGrid":
      return {
        items: [
          {
            category: "Hospital Supply",
            title: "Regional Hospital Supply",
            image: "/Clients/Modern hospital hallway with clean lines.png",
          },
          {
            category: "Equipment",
            title: "Clinical Equipment Rollout",
            image: "/services/equipment-trading.jpg",
          },
          {
            category: "Pharmaceuticals",
            title: "Essential Medicines Support",
            image: "/products/Pharmaceutical collection.png",
          },
          {
            category: "Logistics",
            title: "Healthcare Supply Chain",
            image: "/Clients/supply-chain.jpg",
          },
          {
            category: "Care Network",
            title: "Clinical Provider Network",
            image: "/home/Medical Equipment.png",
          },
          {
            category: "Storage",
            title: "Medical Storage Coordination",
            image: "/services/Pharmaceutical storage facility.png",
          },
        ],
      };
    case "projectsIntegrity":
      return {
        heading: "Institutional Integrity by Design",
        description:
          "THEA Medical Store operates at the intersection of healthcare compliance and dependable supply, ensuring each partnership is built on clarity and service discipline.",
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
        mapImage: "/Clients/rak-map.jpg",
        hqLabel: "HQ LOCATION",
        hqTitle: "Dubai, UAE",
        hqAddress: "Business Bay, Dubai, United Arab Emirates",
        contactLabel: "DIRECT CONTACT",
          contactEmail: "info@theamedical.ae",
      };
    case "servicesLicensing":
      return {
        eyebrow: "HEALTHCARE SUPPLY SERVICES",
        title: ["Services &", "Licensing."],
        description:
          "Providing dependable pharmaceutical and medical equipment supply within a regulated healthcare framework. Precise. Authorized. Reliable.",
        reliabilityTitle: "Institutional Reliability.",
        reliabilityDescription:
          "Our service is built on accurate product information, rigorous coordination, and dependable support for healthcare teams.",
        cards: [
          {
            title: "Pharmaceutical Supply",
            description:
              "Coordinated sourcing and delivery of essential medicines for healthcare providers and facilities.",
            linkLabel: "SUPPLY DETAILS →",
            linkHref: "/contact",
            icon: "blocks",
          },
          {
            title: "Medical Equipment",
            description:
              "Equipment supply support for clinical environments, with clear specifications and dependable coordination.",
            linkLabel: "SERVICE DETAILS →",
            linkHref: "/contact",
            icon: "shield-check",
          },
        ],
        licenses: [
          {
            licenseNumber: "THEA-UAE-2024-001",
            authority: "UAE Healthcare Supply",
            legalType: "Medical Products Supply",
            location: "UAE",
            status: "LICENSED",
          },
        ],
        complianceNotice:
          "THEA MEDICAL STORE OPERATES UNDER STRICT HEALTHCARE SUPPLY REQUIREMENTS. PRODUCT SOURCING AND DELIVERY PROCESSES ARE REVIEWED FOR QUALITY, TRACEABILITY, AND SERVICE RELIABILITY.",
      };
    case "aboutHero":
      return { ...theaAboutHeroDefaults };
    case "aboutMission":
      return { cards: theaAboutMissionDefaults.cards };
    case "aboutLeadership":
      return { ...theaAboutLeadershipDefaults };
    case "aboutRegulatory":
      return { ...theaAboutRegulatoryDefaults };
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
            description: "Support dependable healthcare supply for providers across the UAE.",
            accentColor: "#4ad9ff",
          },
          {
            title: "MISSION",
            description: "Deliver reliable medical products and equipment with clear coordination.",
            accentColor: "#41ef54",
          },
        ],
      };
    case "aboutFramework":
      return {
        title: "HEALTHCARE QUALITY FRAMEWORK",
        description: "A practical approach to compliance, quality, and dependable delivery.",
        pillars: [{ letter: "A", title: "ASSESS", description: "Audit, map, and baseline risk." }],
      };
    case "aboutAdvantage":
      return {
        eyebrow: "WHY US",
        title: ["QUALITY", "BY DESIGN"],
        description: "We support healthcare teams with operational discipline and measurable service standards.",
        points: ["Compliant sourcing", "Quality documentation", "Responsive support"],
        image: "/home/headquarters.png",
      };
    case "aboutValues":
      return {
        title: "COMPLIANCE AND\nCERTIFICATIONS",
        description:
          "THEA Medical Store operates under strict healthcare and supply standards, supporting dependable service for providers across the UAE.",
        region: "DUBAI, UNITED ARAB EMIRATES",
        items: [
          { title: "DUBAI\nLICENSED", description: "Fully registered and regulated by Dubai authorities.", icon: "Award" },
          { title: "MOHAP\nCOMPLIANT", description: "Supporting medical supply requirements under UAE healthcare standards.", icon: "ShieldCheck" },
          { title: "QUALITY\nCONTROL", description: "Clear product and service documentation for healthcare providers.", icon: "Shield" },
        ],
      };
    case "aboutCTA":
      return {
        title: ["BUILD ON", "CERTAINTY"],
        description:
          "Connect with our healthcare supply team to discuss products, equipment, and provider requirements.",
        primaryAction: { label: "CONTACT RELATIONS", href: "/contact" },
        secondaryAction: { label: "VIEW LICENSING", href: "/services" },
      };
    case "contactInquiry":
      return {
        heroEyebrow: "REACH OUT TO OUR EXPERTS",
        heroTitle: "Clinical Precision at Your Service.",
        submitLabel: "Submit Request",
        formFields: {
          fullNameLabel: "FULL NAME",
          fullNamePlaceholder: "Dr. Sarah Al-Maktoum",
          workEmailLabel: "EMAIL",
          workEmailPlaceholder: "sarah.a@facility.ae",
          companyLabel: "FACILITY NAME",
          companyPlaceholder: "Dubai Medical Center",
          phoneLabel: "DEPARTMENT",
          phonePlaceholder: "Radiology / Procurement",
          interestLabel: "REQUEST TYPE",
          interestPlaceholder: "Select a service category",
          messageLabel: "MESSAGE",
          messagePlaceholder: "Detail your clinical requirements here...",
          successMessage: "Thank you. Our team will contact you shortly.",
          errorMessage: "Something went wrong. Please try again.",
        },
        inquiryOptions: [
          "General Inquiry",
          "Procurement Support",
          "Equipment Supply",
          "Clinical Support",
        ],
        hqHeading: "Direct Contact",
        hqContacts: [
          {
            icon: "spark",
            label: "EMERGENCY LINE",
            value: "+971 4 000 0000",
          },
          {
            icon: "mail",
            label: "EMAIL CORRESPONDENCE",
            value: "inquiry@theamedical.ae",
          },
          {
            icon: "clock",
            label: "CLINICAL SUPPORT HOURS",
            value: "Mon - Fri: 08:00 - 18:00",
            note: "24/7 Support for Priority Clients",
          },
        ],
        hoursHeading: "Regulatory Compliance Guaranteed",
        complianceText:
          "All inquiries are processed according to strict medical data privacy standards and ISO 13485 protocols.",
        locationMatrix: {
          label: "Dubai Headquarters",
          title: "Business Bay, Prism Tower",
          subtitle: "Level 24, Suite 2405, Dubai, UAE.",
          mapImage: "",
          mapEmbedUrl:
            "https://maps.google.com/maps?q=Prism+Tower,+Business+Bay,+Dubai,+United+Arab+Emirates&hl=en&z=15&output=embed",
          linkLabel: "GET DIRECTIONS →",
          linkHref: "https://maps.google.com/?q=Business+Bay+Prism+Tower+Dubai",
        },
      };
    default:
      return {};
  }
}

export function normalizeSlugForPath(value: string | undefined | null) {
  return String(value ?? "")
    .trim()
    .replace(/^\/+/, "")
    .replace(/\/+$/, "");
}

export function slugPathSegment(value: string | undefined | null) {
  return encodeURIComponent(normalizeSlugForPath(value));
}

export function idPathSegment(value: string | undefined | null) {
  return encodeURIComponent(String(value ?? "").trim());
}

export function normalizeSectionType(value: string) {
  const trimmed = String(value).trim();
  if (trimmed === "aboutIntro") return "aboutOverview";
  if (trimmed === "industrieshero") return "industriesHero";
  if (trimmed === "industriesgrid") return "industriesGrid";
  if (trimmed === "industriescta") return "industriesCta";
  if (trimmed === "servicesgrid") return "servicesGrid";
  if (trimmed === "servicesaccordion") return "servicesAccordion";
  if (trimmed === "servicescta") return "servicesCTA";
  if (trimmed === "serviceslicensing") return "servicesLicensing";
  if (trimmed === "projectshero") return "projectsHero";
  if (trimmed === "projectsgrid") return "projectsGrid";
  if (trimmed === "projectsintegrity") return "projectsIntegrity";
  if (trimmed === "projectspartners") return "projectsPartners";
  return trimmed;
}

export function toAllowedSectionType(value: string): SectionType | null {
  const normalized = normalizeSectionType(value);
  return SECTION_TYPES.includes(normalized as SectionType)
    ? (normalized as SectionType)
    : null;
}

