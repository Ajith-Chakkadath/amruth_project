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
  theaAboutCtaDefaults,
} from "@/data/thea-about-sections";
import {
  theaHomeServicesDefaults,
  theaHomeSpecialistsDefaults,
  theaHomeTestimonialsDefaults,
  theaHomeWhyChooseDefaults,
} from "@/data/thea-home-sections";
import {
  theaServicesPageHeroDefaults,
  theaServicesProductCatalogDefaults,
  theaServicesPageCtaDefaults,
} from "@/data/thea-services-sections";
import { theaDoctorsDirectoryDefaults } from "@/data/thea-doctors-sections";
import { theaAppointmentBookingDefaults } from "@/data/thea-appointments-sections";
import { adamHomeHeroDefaults } from "@/data/adam-home-page-sections";
import { theaContactInquiryDefaults } from "@/data/thea-contact-sections";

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
const aboutMissionData = { cards: theaAboutMissionDefaults.cards };
const aboutLeadershipData = { ...theaAboutLeadershipDefaults };
const aboutRegulatoryData = { ...theaAboutRegulatoryDefaults };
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
    seoTitle: "Adam Clinic LLC | Your Health, Our Priority",
    seoDescription:
      "Experience world-class healthcare with a personal touch at Adam Clinic LLC — advanced technology and compassionate care for your well-being.",
    effectiveSections: sections("home", [
      { type: "hero", order: 0, data: homeHeroData },
      { type: "homeServicesGrid", order: 1, data: theaHomeServicesDefaults },
      { type: "homeWhyChoose", order: 2, data: theaHomeWhyChooseDefaults },
      { type: "homeSpecialists", order: 3, data: theaHomeSpecialistsDefaults },
      { type: "homeTestimonials", order: 4, data: theaHomeTestimonialsDefaults },
    ]),
    isPreview: false,
  },
  about: {
    slug: "about",
    title: "About Us",
    status: "published",
    seoTitle: "About Us | Adam Clinic LLC",
    seoDescription:
      "Learn about Adam Clinic LLC — our mission, medical team, accreditations, and commitment to patient-centered healthcare.",
    effectiveSections: sections("about", [
      { type: "aboutHero", order: 0, data: aboutHeroData },
      { type: "aboutMission", order: 1, data: aboutMissionData },
      { type: "aboutRegulatory", order: 2, data: aboutRegulatoryData },
      { type: "aboutLeadership", order: 3, data: aboutLeadershipData },
      { type: "aboutCTA", order: 4, data: theaAboutCtaDefaults },
    ]),
    isPreview: false,
  },
  services: {
    slug: "services",
    title: "Services",
    status: "published",
    seoTitle: "Services | Adam Clinic LLC",
    seoDescription:
      "Explore medical services at Adam Clinic LLC — primary care, pediatrics, cardiology, diagnostics, and more. Book an appointment today.",
    effectiveSections: sections("services", [
      { type: "servicesPageHero", order: 0, data: theaServicesPageHeroDefaults },
      { type: "servicesProductCatalog", order: 1, data: theaServicesProductCatalogDefaults },
      { type: "servicesPageCta", order: 2, data: theaServicesPageCtaDefaults },
    ]),
    isPreview: false,
  },
  doctors: {
    slug: "doctors",
    title: "Doctors",
    status: "published",
    seoTitle: "Our Doctors | Adam Clinic LLC",
    seoDescription:
      "Find and connect with Adam Clinic LLC specialists. Search by name or specialty and view doctor profiles.",
    effectiveSections: sections("doctors", [
      { type: "doctorsDirectory", order: 0, data: theaDoctorsDirectoryDefaults },
    ]),
    isPreview: false,
  },
  appointments: {
    slug: "appointments",
    title: "Appointments",
    status: "published",
    seoTitle: "Book Appointment | Adam Clinic LLC",
    seoDescription:
      "Book your appointment at Adam Clinic LLC. Select a service, choose a date and time, and confirm your consultation.",
    effectiveSections: sections("appointments", [
      { type: "appointmentBooking", order: 0, data: theaAppointmentBookingDefaults },
    ]),
    isPreview: false,
  },
  contact: {
    slug: "contact",
    title: "Contact Us",
    status: "published",
    seoTitle: "Contact Us | Adam Clinic LLC",
    seoDescription:
      "Contact Adam Clinic LLC specialists. Get in touch by phone, email, or send us a message — we're here to help with appointments and patient support.",
    effectiveSections: sections("contact", [
      { type: "contactInquiry", order: 0, data: contactInquiryData },
    ]),
    isPreview: false,
  },
};

export function getFallbackPageView(slug: string): PublicPageView | null {
  return FALLBACK_BY_SLUG[slug] ?? null;
}

