/**
 * Static page content when Mongo has no row yet (before `pnpm seed`)
 * or when a slug is missing. Keeps the marketing site usable on first run.
 */
import type { PublicPageView } from "@/lib/content/pages";
import type { PageSection } from "@/types/section";
import {
  theaAboutHeroDefaults,
  theaAboutLeadershipDefaults,
  theaAboutMissionDefaults,
  theaAboutFooterDefaults,
  theaAboutInquiryDefaults,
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
  theaServicesProductCatalogDefaults,
  theaServicesRegulatoryDefaults,
  theaServicesSpecializedDefaults,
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
  theaPharmaceuticalMedicinesCatalogDefaults,
  theaProductsCatalogShowcaseDefaults,
  theaProductsFooterDefaults,
} from "@/data/thea-products-sections";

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

const homeHeroData = {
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

const homeFoundationData = {
  eyebrow: "",
  title: ["The Foundation of", "Clinical Supply"],
  description:
    "THEA Medical Store supports healthcare providers across the UAE with licensed medical distribution, clinical-grade products, and responsive procurement coordination.",
  highlights: [],
  image: "/home/thea-intro.png",
  href: "",
  expcount: 0,
  more:
    "Our approach is built on three core pillars: regulatory compliance, dependable sourcing, and clinical service continuity.",
};

const homeCapabilitiesData = {
  eyebrow: "CAPABILITIES",
  title: "Healthcare Supply",
  description:
    "Providing dependable medical supply, equipment, and support services for healthcare facilities.",
  pillars: [
    {
      icon: "medical",
      title: "Medical Distribution",
      description:
        "Supplying licensed pharmaceuticals, consumables, and healthcare products.",
    },
    {
      icon: "compass",
      title: "Equipment Support",
      description:
        "Coordinating medical equipment sourcing, rental, and service support.",
    },
    {
      icon: "gavel",
      title: "Regulatory Compliance",
      description:
        "Supporting procurement under UAE healthcare and quality requirements.",
    },
  ],
};

const aboutHeroData = { ...theaAboutHeroDefaults };
const aboutMissionData = { cards: theaAboutMissionDefaults.cards };
const aboutLeadershipData = { ...theaAboutLeadershipDefaults };
const aboutRegulatoryData = { ...theaAboutRegulatoryDefaults };
const aboutInquiryData = { ...theaAboutInquiryDefaults };
const aboutFooterData = { ...theaAboutFooterDefaults };

const servicesLicensingData = {
  eyebrow: "LICENSED MEDICAL SERVICES",
  title: ["Services &", "Licensing."],
  description:
    "Providing medical distribution and equipment services within a regulated UAE healthcare framework. Reliable. Authorized. Clinical.",
  reliabilityTitle: "Institutional Reliability.",
  reliabilityDescription:
    "Our operations are built around compliant sourcing, responsive support, and dependable delivery for healthcare providers.",
  cards: [
    {
      title: "Medical Supply",
      description:
        "Coordinating pharmaceutical, consumable, and surgical supply requirements for clinical facilities.",
      linkLabel: "SUPPLY DETAILS →",
      linkHref: "/contact",
      icon: "blocks",
    },
    {
      title: "Equipment Services",
      description:
        "Supporting procurement, rental, and lifecycle coordination for medical equipment.",
      linkLabel: "SERVICE FRAMEWORK →",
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
    {
      licenseNumber: "THEA-UAE-9932-A",
      authority: "Healthcare Provider Network",
      legalType: "Clinical Equipment Supply",
      location: "Dubai",
      status: "LICENSED",
    },
    {
      licenseNumber: "THEA-UAE-8812",
      authority: "Quality Assurance Program",
      legalType: "Healthcare Distribution Support",
      location: "International",
      status: "LICENSED",
    },
  ],
  complianceNotice:
    "THEA MEDICAL STORE OPERATES UNDER UAE HEALTHCARE COMPLIANCE REQUIREMENTS. SUPPLY AND EQUIPMENT SERVICES FOLLOW QUALITY AND DOCUMENTATION CONTROLS.",
};

const contactInquiryData = {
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
    mapImage: "/contact/uae-map.jpg",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Prism+Tower,+Business+Bay,+Dubai,+United+Arab+Emirates&hl=en&z=15&output=embed",
    linkLabel: "GET DIRECTIONS →",
    linkHref: "https://maps.google.com/?q=Business+Bay+Prism+Tower+Dubai",
  },
};

const projectsHeroData = {
  eyebrow: "HEALTHCARE PORTFOLIO",
  titleLines: ["Healthcare Supply", "Projects &", "Deployments"],
  description:
    "Selected healthcare supply and equipment coordination work serving providers across the UAE.",
};

const projectsGridData = {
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

const projectsIntegrityData = {
  heading: "Institutional Integrity by Design",
  description:
    "THEA Medical Store operates at the intersection of healthcare compliance and dependable supply, ensuring each partnership is built on clarity and service discipline.",
  items: [
    {
      icon: "verified",
      title: "Licensed and compliant",
      description:
        "Operating under strict UAE regulatory frameworks and governance standards.",
    },
    {
      icon: "location",
      title: "Strategic UAE location",
      description:
        "Serving healthcare providers from a strategic UAE base.",
    },
    {
      icon: "compass",
      title: "Focused expertise",
      description:
        "Focused experience in medical products, consumables, and equipment support.",
    },
    {
      icon: "eye",
      title: "Transparent operations",
      description:
        "Clear procurement coordination and documentation throughout each engagement.",
    },
  ],
};

const projectsPartnersData = {
  formTitle: "Connect with our Partners",
  submitLabel: "SEND INQUIRY",
  mapImage: "/projects/rak-map.jpg",
  hqLabel: "HQ LOCATION",
  hqTitle: "Dubai, UAE",
  hqAddress: "Business Bay, Dubai, United Arab Emirates",
  contactLabel: "DIRECT CONTACT",
  contactEmail: "info@theamedical.ae",
  placeholders: {
    name: "Full Name",
    email: "Work Email",
    subject: "Subject of Inquiry",
    message: "Brief Summary of Requirement",
  },
};

const legalNoticeData = {
  title: "Legal Information",
  description:
    "This page is available as a fallback while the CMS legal content is being prepared. Contact THEA Medical Store for current privacy or service terms.",
  action: { label: "Contact Us", href: "/contact" },
};

const FALLBACK_BY_SLUG: Record<string, PublicPageView> = {
  home: {
    slug: "home",
    title: "Home",
    status: "published",
    seoTitle: "THEA Medical Store",
    seoDescription:
      "THEA Medical Store delivers premium pharmaceutical products and cutting-edge medical equipment solutions for healthcare providers across the UAE.",
    effectiveSections: sections("home", [
      { type: "hero", order: 0, data: homeHeroData },
      { type: "homeAbout", order: 1, data: theaHomeAboutDefaults },
      { type: "homeServicesGrid", order: 2, data: theaHomeServicesDefaults },
      { type: "homeProductCategories", order: 3, data: theaHomeProductsDefaults },
      { type: "homeWhyChoose", order: 4, data: theaHomeWhyChooseDefaults },
      { type: "homeTrustedBy", order: 5, data: theaHomeTrustedByDefaults },
      { type: "homeQuickInquiry", order: 6, data: theaHomeQuickInquiryDefaults },
    ]),
    isPreview: false,
  },
  about: {
    slug: "about",
    title: "About Us",
    status: "published",
    seoTitle: "About Us | THEA Medical Store",
    seoDescription:
      "Learn about THEA Medical Store — our mission, leadership, regulatory compliance, and commitment to clinical-grade medical supply across the UAE.",
    effectiveSections: sections("about", [
      { type: "aboutHero", order: 0, data: aboutHeroData },
      { type: "aboutMission", order: 1, data: aboutMissionData },
      { type: "aboutRegulatory", order: 2, data: aboutRegulatoryData },
      { type: "aboutLeadership", order: 3, data: aboutLeadershipData },
      { type: "aboutInquiry", order: 4, data: aboutInquiryData },
      { type: "aboutFooter", order: 5, data: aboutFooterData },
    ]),
    isPreview: false,
  },
  services: {
    slug: "services",
    title: "Services",
    status: "published",
    seoTitle: "Services | THEA Medical Store",
    seoDescription:
      "Medical services and solutions — pharmaceutical distribution, equipment trading, rental, and specialized healthcare logistics across the UAE.",
    effectiveSections: sections("services", [
      { type: "servicesPageHero", order: 0, data: theaServicesPageHeroDefaults },
      { type: "servicesCapabilityCards", order: 1, data: theaServicesCapabilityCardsDefaults },
      { type: "servicesSpecialized", order: 2, data: theaServicesSpecializedDefaults },
      { type: "servicesProductCatalog", order: 3, data: theaServicesProductCatalogDefaults },
      { type: "servicesRegulatory", order: 4, data: theaServicesRegulatoryDefaults },
      { type: "servicesFooter", order: 5, data: theaServicesFooterDefaults },
    ]),
    isPreview: false,
  },
  products: {
    slug: "products",
    title: "Products",
    status: "published",
    seoTitle: "Products | THEA Medical Store",
    seoDescription:
      "Clinical-grade pharmaceutical products, medical equipment, surgical supplies, and consumables curated for healthcare providers.",
    effectiveSections: sections("products", [
      { type: "productsCatalogShowcase", order: 0, data: theaProductsCatalogShowcaseDefaults },
      { type: "productsFooter", order: 1, data: theaProductsFooterDefaults },
    ]),
    isPreview: false,
  },
  "product-detail": {
    slug: "product-detail",
    title: "Product Detail",
    status: "published",
    seoTitle: "Product Detail | THEA Medical Store",
    seoDescription:
      "Browse THEA Medical Store’s licensed pharmaceutical medicines catalog — essential generics, specialty treatments, and critical care formulations.",
    effectiveSections: sections("product-detail", [
      {
        type: "servicesProductCatalog",
        order: 0,
        data: theaPharmaceuticalMedicinesCatalogDefaults,
      },
      { type: "productsFooter", order: 1, data: theaProductsFooterDefaults },
    ]),
    isPreview: false,
  },
  contact: {
    slug: "contact",
    title: "Contact Us",
    status: "published",
    seoTitle: "Contact Us | THEA Medical Store",
    seoDescription:
      "Contact THEA Medical Store for procurement support, clinical inquiries, and medical supply solutions in Dubai and across the UAE.",
    effectiveSections: sections("contact", [
      { type: "contactInquiry", order: 0, data: contactInquiryData },
    ]),
    isPreview: false,
  },
  clients: {
    slug: "clients",
    title: "Clients",
    status: "published",
    seoTitle: "Clients | THEA Medical Store",
    seoDescription:
      "Strategic healthcare alliances and sector expertise — hospitals, clinics, laboratories, rehabilitation, and home healthcare across the UAE.",
    effectiveSections: sections("clients", [
      { type: "clientsPageHero", order: 0, data: theaClientsPageHeroDefaults },
      { type: "clientsSectors", order: 1, data: theaClientsSectorsDefaults },
      { type: "clientsCompliance", order: 2, data: theaClientsComplianceDefaults },
      { type: "clientsTrustedBy", order: 3, data: theaClientsTrustedByDefaults },
      { type: "clientsPartnerCta", order: 4, data: theaClientsPartnerCtaDefaults },
    ]),
    isPreview: false,
  },
  privacy: {
    slug: "privacy",
    title: "Privacy Policy",
    status: "published",
    seoTitle: "Privacy Policy | THEA Medical Store",
    seoDescription:
      "Privacy information for THEA Medical Store website inquiries and communications.",
    effectiveSections: sections("privacy", [{ type: "cta", order: 0, data: legalNoticeData }]),
    isPreview: false,
  },
  terms: {
    slug: "terms",
    title: "Terms of Service",
    status: "published",
    seoTitle: "Terms of Service | THEA Medical Store",
    seoDescription:
      "Service terms information for THEA Medical Store website visitors and customers.",
    effectiveSections: sections("terms", [{ type: "cta", order: 0, data: legalNoticeData }]),
    isPreview: false,
  },
};

export function getFallbackPageView(slug: string): PublicPageView | null {
  return FALLBACK_BY_SLUG[slug] ?? null;
}
