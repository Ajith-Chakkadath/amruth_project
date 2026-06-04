import type { FooterColumn } from "@/components/layout/SiteFooter";

/** Shared defaults for seed + UI fallback when DB is empty. */
export const defaultNavItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Doctors", href: "/doctors" },
  { label: "Appointments", href: "/appointments" },
  { label: "Contact Us", href: "/contact" },
];

export const defaultFooterColumns: FooterColumn[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Find a Doctor", href: "/doctors" },
      { label: "Our Services", href: "/services" },
      { label: "Book Appointment", href: "/appointments" },
      { label: "Patient Portal", href: "/contact" },
    ],
  },
  {
    title: "Contact Us",
    contact: [
      { type: "location", value: "123 Health Ave, Medical City" },
      { type: "phone", value: "(555) 0123 4567" },
      { type: "mail", value: "info@adamclinic.com" },
    ],
  },
];

export const defaultHeaderBrand = "Adam Clinic";

export const defaultHeaderActions = {
  contactLabel: "Contact Us",
  inquireLabel: "Book Now",
  inquireHref: "/contact?apply=1",
};

export const defaultFooterMeta = {
  brand: "Adam Clinic",
  description:
    "Leading provider of comprehensive healthcare services with a focus on innovation and excellence.",
  social: [],
  copyright: "© 2024 Adam Clinic LLC. All rights reserved.",
  legalTitle: "Legal",
  ctaLabel: "",
  ctaHref: "/contact",
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
};

export const defaultApplyNowModal = {
  panelTitle: "Unlock Your Potential",
  panelDescription:
    "Join a global community of innovators and business leaders in Dubai's premier business hub.",
  panelHighlights: ["Elite Faculty", "Global Network", "Startup Incubator"],
  formTitle: "Request Information",
  formDescription: "Fill in the details below to receive a personalized program consultation.",
  fullNameLabel: "FULL NAME",
  fullNamePlaceholder: "Enter your full name",
  phoneLabel: "PHONE NUMBER",
  phonePlaceholder: "+971      50 123 4567",
  emailLabel: "WORK EMAIL",
  emailPlaceholder: "email@company.com",
  cityLabel: "SELECT CITY",
  cityPlaceholder: "Choose City",
  cityOptions: ["Dubai", "Abu Dhabi", "Sharjah"],
  experienceLabel: "EXPERIENCE",
  experiencePlaceholder: "Years of Experience",
  experienceOptions: ["0-2 Years", "3-5 Years", "6-10 Years", "10+ Years"],
  messageLabel: "MESSAGE (OPTIONAL)",
  messagePlaceholder: "Tell us about your career goals...",
  customFields: [] as Array<{
    label: string;
    placeholder: string;
    inputType: "text" | "email" | "number";
  }>,
  termsText: "I agree to the Terms of Service and Privacy Policy.",
  marketingConsentText: "I consent to receive promotional offers and communication via email and SMS.",
  submitLabel: "ENROLL NOW",
};

/** Site-wide SEO fallbacks (admin Site Global + metadata). */
export const defaultSeoDefaults = {
  defaultTitle: "Adam Clinic LLC",
  defaultDescription:
    "Experience world-class healthcare with a personal touch. Adam Clinic LLC provides advanced technology and compassionate care for your well-being.",
};

/** Per-page SEO suggestions for admin Page edit and seed/fallback. */
export const defaultPageSeoBySlug: Record<
  string,
  { seoTitle: string; seoDescription: string }
> = {
  home: {
    seoTitle: "Adam Clinic LLC | Your Health, Our Priority",
    seoDescription: defaultSeoDefaults.defaultDescription,
  },
  about: {
    seoTitle: "About Us | Adam Clinic LLC",
    seoDescription:
      "Learn about Adam Clinic LLC — our mission, medical team, accreditations, and commitment to patient-centered healthcare.",
  },
  services: {
    seoTitle: "Services | Adam Clinic LLC",
    seoDescription:
      "Explore medical services at Adam Clinic LLC — primary care, pediatrics, cardiology, diagnostics, and more. Book an appointment today.",
  },
  doctors: {
    seoTitle: "Our Doctors | Adam Clinic LLC",
    seoDescription:
      "Find and connect with Adam Clinic LLC specialists. Search by name or specialty and view doctor profiles.",
  },
  appointments: {
    seoTitle: "Book Appointment | Adam Clinic LLC",
    seoDescription:
      "Book your appointment at Adam Clinic LLC. Select a service, choose a date and time, and confirm your consultation.",
  },
  contact: {
    seoTitle: "Contact Us | Adam Clinic LLC",
    seoDescription:
      "Contact Adam Clinic LLC specialists. Get in touch by phone, email, or send us a message — we're here to help with appointments and patient support.",
  },
};

