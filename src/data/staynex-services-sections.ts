/** Default content for Staynex services page sections. */

const SERVICES_HERO_IMAGE =
  "/about/High rise city buildings.png";

export const theaServicesConsultingHeroDefaults = {
  badge: "OUR EXPERTISE",
  title: "Tailored Real Estate Solutions",
  description:
    "From first-time acquisitions to complex institutional portfolios, Staynex Real Estate LLC provides the strategic insight required to navigate today's dynamic property market.",
  backgroundImage: SERVICES_HERO_IMAGE,
  primaryAction: { label: "View Our Portfolios", href: "/properties" },
  secondaryAction: { label: "Our Process", href: "/about" },
};

export const theaServicesConsultingGridDefaults = {
  title: "Professional Consulting Services",
  description:
    "We combine local market intelligence with global best practices to deliver exceptional results for our clients.",
  cards: [
    {
      icon: "buy" as const,
      title: "Property Buying",
      description:
        "Navigating the buying process requires more than just searching listings. We provide exclusive access to off-market properties and expert valuation analysis.",
      features: [
        "Comprehensive market search",
        "Professional negotiation & closing",
        "Legal & documentation support",
      ],
    },
    {
      icon: "sell" as const,
      title: "Property Selling",
      description:
        "Maximize your return on investment through strategic positioning and multi-channel marketing designed to attract qualified global buyers.",
      features: [
        "High-end architectural photography",
        "Strategic pricing and valuation",
        "Global marketing exposure",
      ],
    },
    {
      icon: "lease" as const,
      title: "Leasing Services",
      description:
        "End-to-end leasing management for both commercial and residential properties. We bridge the gap between premium tenants and property owners.",
      features: [
        "Rigorous tenant screening",
        "Lease agreement optimization",
        "Rent collection & management",
      ],
    },
    {
      icon: "invest" as const,
      title: "Investment Advisory",
      description:
        "Data-driven insights to build and scale your real estate portfolio. We focus on yield optimization and long-term capital appreciation strategies.",
      features: [
        "Portfolio diversification strategies",
        "Market trend & risk analysis",
        "Exit strategy planning",
      ],
    },
  ],
};

export const theaServicesConsultingCtaDefaults = {
  title: "Ready to discuss your property goals?",
  description:
    "Schedule a confidential consultation with our lead consultants today and take the first step towards your next successful transaction.",
  primaryAction: { label: "Book Consultation", href: "/contact" },
  secondaryAction: { label: "Contact Us", href: "/contact" },
};

export const theaServicesStatsDefaults = {
  stats: [
    { value: "$2.4B+", label: "TRANSACTION VALUE" },
    { value: "150+", label: "GLOBAL PARTNERS" },
    { value: "15+", label: "YEARS EXCELLENCE" },
  ],
};

/** @deprecated Legacy services defaults — kept for existing DB records */
export const theaServicesPageHeroDefaults = {
  badge: "Comprehensive Advisory",
  title: "Our Real Estate Services",
  description:
    "Premium real estate services tailored to your goals. We combine market intelligence with attentive advisory to support every property decision.",
};

export const theaServicesProductCatalogDefaults = {
  title: "",
  description: "",
  filters: [
    { id: "all", label: "All Services" },
    { id: "buying", label: "Buying" },
    { id: "selling", label: "Selling" },
    { id: "leasing", label: "Leasing" },
    { id: "investment", label: "Investment" },
    { id: "advisory", label: "Advisory" },
  ],
  products: [
    {
      icon: "stethoscope",
      title: "Property Buying",
      description:
        "Curated property search and purchase support for buyers seeking premium real estate.",
      filterId: "buying",
      image: "/home/headquarters.png",
      buttonLabel: "Book Consultation",
      buttonHref: "/contact?apply=1",
    },
  ],
};

export const theaServicesPageCtaDefaults = {
  title: "Can't find what you're looking for?",
  description:
    "Our team is here to help you find the right property or advisory service. Contact us for personalized assistance.",
  primaryAction: { label: "Contact Support", href: "/contact" },
  secondaryAction: { label: "Call (555) 123-4567", href: "tel:+15551234567" },
};

/** @deprecated Legacy section defaults — kept for existing DB records */
export const theaServicesCapabilityCardsDefaults = {
  cards: [
    {
      icon: "pill",
      title: "Property Advisory",
      description:
        "Premium advisory support for buyers, sellers, landlords, and investors across key property markets.",
      image: "/about/High rise city buildings.png",
      features: ["Market Review", "Transaction Support"],
    },
  ],
};

export const theaServicesSpecializedDefaults = {
  title: "Specialized Real Estate Solutions",
  items: [
    {
      accent: "teal" as const,
      title: "Premium Property Advisory",
      description: "Precision-led guidance for acquisition, leasing, and investment decisions.",
    },
  ],
  tiles: [
    { variant: "stat" as const, icon: "microscope", value: "99.9%", label: "CLIENT SATISFACTION" },
    { variant: "image" as const, image: "/home/headquarters.png" },
    { variant: "brand" as const, image: "/logo.svg", brandLine: "STAYNEX", brandSub: "REAL ESTATE" },
    { variant: "product" as const, icon: "robotArm", title: "Staynex Advisory", label: "PROPERTY SERVICE" },
  ],
};

export const theaServicesRegulatoryDefaults = {
  title: "Professional Compliance",
  description: "Staynex Real Estate operates with disciplined transaction and documentation standards.",
  certifications: [{ title: "Licensed Advisory", subtitle: "Professional real estate support" }],
  tableTitle: "Service Standards",
  standards: [{ deviceCategory: "Advisory", standard: "Client-first review", status: "VERIFIED" }],
};

export const theaServicesFooterDefaults = {
  brand: "Staynex Real Estate",
  description: "Dedicated to premium real estate advisory through market expertise and client-focused support.",
  solutionsTitle: "SERVICES",
  solutionLinks: [{ label: "Our Services", href: "/services" }],
  contactTitle: "CONTACT",
  phone: "(555) 123-4567",
  email: "info@staynex.com",
  location: "Your City",
  newsletterTitle: "NEWSLETTER",
  emailPlaceholder: "Email address",
  subscribeLabel: "Subscribe",
  copyright: "© 2026 Staynex Real Estate LLC. All rights reserved.",
};
