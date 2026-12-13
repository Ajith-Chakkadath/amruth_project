/**
 * Static page content when Mongo has no row yet (before `pnpm seed`)
 * or when a slug is missing. Keeps the marketing site usable on first run.
 */
import type { PublicPageView } from "@/lib/content/pages";
import type { PageSection } from "@/types/section";
import {
  adamClinicAboutHeroDefaults,
  adamClinicAboutLeadershipDefaults,
  adamClinicAboutMissionDefaults,
  adamClinicAboutFooterDefaults,
  adamClinicAboutInquiryDefaults,
  adamClinicAboutRegulatoryDefaults,
  adamClinicAboutCtaDefaults,
} from "@/data/adam-clinic-about-sections";
import {
  adamClinicHomeServicesDefaults,
  adamClinicHomeSpecialistsDefaults,
  adamClinicHomeTestimonialsDefaults,
  adamClinicHomeWhyChooseDefaults,
} from "@/data/adam-clinic-home-sections";
import {
  adamClinicServicesPageHeroDefaults,
  adamClinicServicesProductCatalogDefaults,
  adamClinicServicesPageCtaDefaults,
} from "@/data/adam-clinic-services-sections";
import { adamClinicDoctorsDirectoryDefaults } from "@/data/adam-clinic-doctors-sections";
import { adamClinicAppointmentBookingDefaults } from "@/data/adam-clinic-appointments-sections";
import { adamHomeHeroDefaults } from "@/data/adam-home-page-sections";
import { adamClinicContactInquiryDefaults } from "@/data/adam-clinic-contact-sections";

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
    "Adam Clinic delivers trusted medical care with modern facilities, experienced clinicians, and a patient-first approach.",
  highlights: [],
  image: "",
  href: "",
  expcount: 0,
  more:
    "Our approach is built on clinical quality, compassionate service, and clear communication. We support patients with reliable care and practical guidance at every stage.",
};

const homeCapabilitiesData = {
  eyebrow: "OUR SERVICES",
  title: "Care Designed Around You",
  description:
    "Experienced clinicians and modern facilities support accessible, patient-centered healthcare.",
  pillars: [
    {
      icon: "stethoscope",
      title: "Primary Care",
      description:
        "Comprehensive care for routine health needs, prevention, and ongoing wellness.",
    },
    {
      icon: "microscope",
      title: "Specialist Consultations",
      description:
        "Connect with experienced specialists for focused assessment and treatment planning.",
    },
    {
      icon: "shield-check",
      title: "Diagnostics",
      description:
        "Clear, coordinated diagnostic support to help guide informed care decisions.",
    },
  ],
};

const aboutHeroData = { ...adamClinicAboutHeroDefaults };
const aboutMissionData = { cards: adamClinicAboutMissionDefaults.cards };
const aboutLeadershipData = { ...adamClinicAboutLeadershipDefaults };
const aboutRegulatoryData = { ...adamClinicAboutRegulatoryDefaults };
const aboutInquiryData = { ...adamClinicAboutInquiryDefaults };
const aboutFooterData = { ...adamClinicAboutFooterDefaults };

const servicesLicensingData = {
  eyebrow: "HEALTHCARE SERVICES",
  title: ["Services &", "Specialties."],
  description:
    "Comprehensive healthcare delivered with clinical expertise, modern facilities, and a patient-first approach.",
  reliabilityTitle: "Trusted Care.",
  reliabilityDescription:
    "Our team combines clinical precision with compassionate support so patients can make confident decisions about their health.",
  cards: [
    {
      title: "Specialist consultations",
      description:
        "Personalized consultations for prevention, diagnosis, treatment, and ongoing wellness.",
      linkLabel: "LEARN MORE →",
      linkHref: "/contact",
      icon: "blocks",
    },
    {
      title: "Diagnostic services",
      description:
        "Coordinated diagnostic services with clear results and practical next steps.",
      linkLabel: "LEARN MORE →",
      linkHref: "/contact",
      icon: "shield-check",
    },
  ],
  licenses: [
    {
      licenseNumber: "ADAM-CLINIC-001",
      authority: "Adam Clinic",
      legalType: "Healthcare Provider",
      location: "Clinic",
      status: "LICENSED",
    },
    {
      licenseNumber: "ADAM-CLINIC-002",
      authority: "Adam Clinic",
      legalType: "Patient Care",
      location: "Clinic",
      status: "LICENSED",
    },
    {
      licenseNumber: "ADAM-CLINIC-003",
      authority: "Adam Clinic",
      legalType: "Clinical Standards",
      location: "Clinic",
      status: "LICENSED",
    },
  ],
  complianceNotice:
    "ADAM CLINIC FOLLOWS STRICT HEALTHCARE STANDARDS. OUR CARE PROCESSES ARE REVIEWED REGULARLY FOR PATIENT SAFETY AND QUALITY.",
};

const contactInquiryData = { ...adamClinicContactInquiryDefaults };

const FALLBACK_BY_SLUG: Record<string, PublicPageView> = {
  home: {
    slug: "home",
    title: "Home",
    status: "published",
    seoTitle: "Your Health, Our Priority",
    seoDescription:
      "Experience world-class healthcare with a personal touch at Adam Clinic LLC — advanced technology and compassionate care for your well-being.",
    effectiveSections: sections("home", [
      { type: "hero", order: 0, data: homeHeroData },
      { type: "homeServicesGrid", order: 1, data: adamClinicHomeServicesDefaults },
      { type: "homeWhyChoose", order: 2, data: adamClinicHomeWhyChooseDefaults },
      { type: "homeSpecialists", order: 3, data: adamClinicHomeSpecialistsDefaults },
      { type: "homeTestimonials", order: 4, data: adamClinicHomeTestimonialsDefaults },
    ]),
    isPreview: false,
  },
  about: {
    slug: "about",
    title: "About Us",
    status: "published",
    seoTitle: "About Us",
    seoDescription:
      "Learn about Adam Clinic LLC — our mission, medical team, accreditations, and commitment to patient-centered healthcare.",
    effectiveSections: sections("about", [
      { type: "aboutHero", order: 0, data: aboutHeroData },
      { type: "aboutMission", order: 1, data: aboutMissionData },
      { type: "aboutRegulatory", order: 2, data: aboutRegulatoryData },
      { type: "aboutLeadership", order: 3, data: aboutLeadershipData },
      { type: "aboutCTA", order: 4, data: adamClinicAboutCtaDefaults },
    ]),
    isPreview: false,
  },
  services: {
    slug: "services",
    title: "Services",
    status: "published",
    seoTitle: "Services",
    seoDescription:
      "Explore medical services at Adam Clinic LLC — primary care, pediatrics, cardiology, diagnostics, and more. Book an appointment today.",
    effectiveSections: sections("services", [
      { type: "servicesPageHero", order: 0, data: adamClinicServicesPageHeroDefaults },
      { type: "servicesProductCatalog", order: 1, data: adamClinicServicesProductCatalogDefaults },
      { type: "servicesPageCta", order: 2, data: adamClinicServicesPageCtaDefaults },
    ]),
    isPreview: false,
  },
  doctors: {
    slug: "doctors",
    title: "Doctors",
    status: "published",
    seoTitle: "Our Doctors",
    seoDescription:
      "Find and connect with Adam Clinic LLC specialists. Search by name or specialty and view doctor profiles.",
    effectiveSections: sections("doctors", [
      { type: "doctorsDirectory", order: 0, data: adamClinicDoctorsDirectoryDefaults },
    ]),
    isPreview: false,
  },
  appointments: {
    slug: "appointments",
    title: "Appointments",
    status: "published",
    seoTitle: "Book Appointment",
    seoDescription:
      "Book your appointment at Adam Clinic LLC. Select a service, choose a date and time, and confirm your consultation.",
    effectiveSections: sections("appointments", [
      { type: "appointmentBooking", order: 0, data: adamClinicAppointmentBookingDefaults },
    ]),
    isPreview: false,
  },
  contact: {
    slug: "contact",
    title: "Contact Us",
    status: "published",
    seoTitle: "Contact Us",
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
