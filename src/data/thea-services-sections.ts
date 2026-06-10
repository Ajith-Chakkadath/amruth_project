/** Default content for Staynex services page sections. */

const SERVICES_HERO_IMAGE =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80";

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

/** @deprecated Legacy Adam Clinic defaults — kept for existing DB records */
export const theaServicesPageHeroDefaults = {
  badge: "Comprehensive Care",
  title: "Our Medical Services",
  description:
    "High-quality healthcare tailored to your unique needs. We combine advanced technology with compassionate care to ensure your well-being.",
};

export const theaServicesProductCatalogDefaults = {
  title: "",
  description: "",
  filters: [
    { id: "all", label: "All Services" },
    { id: "generalMedicine", label: "General Medicine" },
    { id: "pediatrics", label: "Pediatrics" },
    { id: "cardiology", label: "Cardiology" },
    { id: "diagnostics", label: "Diagnostics" },
    { id: "emergency", label: "Emergency" },
  ],
  products: [
    {
      icon: "stethoscope",
      title: "General Medicine",
      description:
        "Comprehensive primary care for adults and families, including annual physicals and chronic disease management.",
      filterId: "generalMedicine",
      image: "/home/services/general-consultation.svg",
      buttonLabel: "Book Appointment",
      buttonHref: "/contact?apply=1",
    },
  ],
};

export const theaServicesPageCtaDefaults = {
  title: "Can't find what you're looking for?",
  description:
    "Our team is here to help you find the right specialist or service. Contact our support line for personalized assistance.",
  primaryAction: { label: "Contact Support", href: "/contact" },
  secondaryAction: { label: "Call (555) 123-4567", href: "tel:+15551234567" },
};

/** @deprecated Legacy section defaults — kept for existing DB records */
export const theaServicesCapabilityCardsDefaults = {
  cards: [
    {
      icon: "pill",
      title: "Drug Store",
      description:
        "Pharmaceutical distribution excellence ensuring safe, temperature-controlled logistics for essential medicines across the region.",
      image: "/services/drug-store.jpg",
      features: ["GDP Compliant Logistics", "Cold Chain Management"],
    },
  ],
};

export const theaServicesSpecializedDefaults = {
  title: "Specialized Medical Solutions",
  items: [
    {
      accent: "teal" as const,
      title: "Surgical Articles Trading",
      description: "Precision-engineered surgical tools and disposables meeting international safety standards.",
    },
  ],
  tiles: [
    { variant: "stat" as const, icon: "microscope", value: "99.9%", label: "STERILITY ASSURANCE" },
    { variant: "image" as const, image: "/home/clinic-interior.svg" },
    { variant: "brand" as const, image: "/logo.svg", brandLine: "ADAM CLINIC", brandSub: "HEALTHCARE" },
    { variant: "product" as const, icon: "robotArm", title: "CarePro", label: "PATIENT SYSTEM" },
  ],
};

export const theaServicesRegulatoryDefaults = {
  title: "Regulatory Compliance",
  description: "Adam Clinic operates under strict health authority guidelines.",
  certifications: [{ title: "Licensed Facility", subtitle: "Fully accredited medical provider" }],
  tableTitle: "Equipment Standards",
  standards: [{ deviceCategory: "Monitoring", standard: "IEC 60601-1", status: "VERIFIED" }],
};

export const theaServicesFooterDefaults = {
  brand: "Adam Clinic",
  description: "Dedicated to advancing healthcare through quality care and expert clinical support.",
  solutionsTitle: "SERVICES",
  solutionLinks: [{ label: "Our Services", href: "/services" }],
  contactTitle: "CONTACT",
  phone: "(555) 123-4567",
  email: "info@adamclinic.com",
  location: "Your City",
  newsletterTitle: "NEWSLETTER",
  emailPlaceholder: "Email address",
  subscribeLabel: "Subscribe",
  copyright: "© 2026 Adam Clinic LLC. All rights reserved.",
};
