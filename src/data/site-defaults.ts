import type { FooterColumn } from "@/components/layout/SiteFooter";

/** Shared defaults for seed + UI fallback when DB is empty. */
export const defaultNavItems = [
  { label: "Home", href: "/" },
  { label: "Properties", href: "/properties" },
  { label: "Services", href: "/services" },
  { label: "Investment", href: "/investment" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const defaultFooterColumns: FooterColumn[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Find a Property", href: "/properties" },
      { label: "List Your Asset", href: "/contact" },
      { label: "Market Insights", href: "/services" },
      { label: "Advisory Board", href: "/about" },
    ],
  },
  {
    title: "Our Services",
    links: [
      { label: "Asset Management", href: "/services" },
      { label: "Investment Portfolio", href: "/investment" },
      { label: "Tenant Sourcing", href: "/contact" },
      { label: "Legal Advisory", href: "/contact" },
    ],
  },
  {
    title: "Contact",
    contact: [
      { type: "location", value: "101 Marina Tower, Suite 400 Dubai, UAE" },
      { type: "phone", value: "+971 4 000 0000" },
    ],
  },
];

export const defaultHeaderBrand = "Staynex";

export const defaultHeaderActions = {
  contactLabel: "Contact",
  inquireLabel: "Get in Touch",
  inquireHref: "/contact",
};

export const defaultFooterMeta = {
  brand: "Staynex Real Estate",
  description:
    "Providing premium real estate consulting and management services to elite clientele globally.",
  social: [],
  copyright: "© 2024 Staynex Real Estate LLC. All rights reserved.",
  legalTitle: "Legal",
  ctaLabel: "",
  ctaHref: "/contact",
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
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
  defaultTitle: "Staynex Real Estate LLC",
  defaultDescription:
    "Experience the pinnacle of luxury living with Staynex Real Estate LLC. Curating the world's most prestigious addresses.",
};

/** Per-page SEO suggestions for admin Page edit and seed/fallback. */
export const defaultPageSeoBySlug: Record<
  string,
  { seoTitle: string; seoDescription: string }
> = {
  home: {
    seoTitle: "Staynex Real Estate LLC | Find Your Dream Property",
    seoDescription: defaultSeoDefaults.defaultDescription,
  },
  about: {
    seoTitle: "About Us | Staynex Real Estate LLC",
    seoDescription:
      "Learn about Staynex Real Estate LLC — our legacy, core principles, market expertise, and visionary leadership team.",
  },
  properties: {
    seoTitle: "Premium Listings | Staynex Real Estate LLC",
    seoDescription:
      "Browse curated high-end residences in the world's most sought-after locations. Filter by location, price, property type, and bedrooms.",
  },
  investment: {
    seoTitle: "Investment Advisory | Staynex Real Estate LLC",
    seoDescription:
      "Elite real estate capital deployment for high-net-worth individuals and institutional investors. Explore market insights, ROI opportunities, and investment strategies.",
  },
  services: {
    seoTitle: "Services | Staynex Real Estate LLC",
    seoDescription:
      "Tailored real estate solutions — property buying, selling, leasing, and investment advisory backed by local market intelligence and global best practices.",
  },
  contact: {
    seoTitle: "Contact Us | Staynex Real Estate LLC",
    seoDescription:
      "Contact Staynex Real Estate LLC. Reach our team by phone, email, or send an inquiry — we're here to help with property listings, viewings, and investment advisory.",
  },
};

