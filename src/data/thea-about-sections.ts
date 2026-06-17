/** Default content for Staynex Real Estate about page sections. */

export const theaAboutHeroDefaults = {
  title: "Elevating Luxury Real Estate",
  description:
    "Staynex Real Estate LLC: Where sophisticated architecture meets unparalleled global market expertise.",
  backgroundImage:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=80",
  primaryAction: { label: "View Portfolio", href: "/properties" },
  secondaryAction: { label: "Our Team", href: "/about#team" },
};

export const staynexAboutOverviewDefaults = {
  eyebrow: "EST. 2012",
  title: "A Legacy of Excellence in High-End Property",
  description:
    "Founded on the principles of integrity and excellence, Staynex Real Estate LLC has become a beacon of luxury property management and sales. We curate the world's most prestigious addresses for a discerning clientele who demand nothing but the absolute best.",
  subDescription: "",
  stats: [
    { value: "$4.2B+", label: "Transaction Volume" },
    { value: "120+", label: "Global Partners" },
  ],
  images: [
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
    "",
  ],
};

export const theaAboutMissionDefaults = {
  sectionTitle: "Core Principles",
  sectionDescription:
    "Our guiding values define every interaction and drive our commitment to professional excellence.",
  cards: [
    {
      icon: "target",
      title: "Our Mission",
      description:
        "To provide a seamless, high-end real estate experience through bespoke service and deep industry knowledge. We aim to empower our clients with data-driven insights while maintaining the highest level of personal touch.",
    },
    {
      icon: "eye",
      title: "Our Vision",
      description:
        "To redefine the global luxury real estate landscape by setting new standards in professional excellence. We envision a future where property acquisition is as much an art form as the architecture itself.",
    },
  ],
};

export const staynexAboutAdvantageDefaults = {
  eyebrow: "",
  title: "Unmatched Market Expertise",
  description: "",
  points: [
    {
      title: "Global Portfolios",
      description:
        "Access to off-market listings in major luxury hubs including London, Dubai, and New York.",
    },
    {
      title: "Investment Advisory",
      description:
        "Sophisticated financial modeling to maximize returns on residential and commercial assets.",
    },
    {
      title: "Concierge Management",
      description:
        "Full-service lifestyle management for property owners, ensuring peace of mind.",
    },
  ],
  image:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
  secondaryImage:
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
};

export const theaAboutLeadershipDefaults = {
  title: "Meet Our Visionaries",
  description: "The industry's leading professionals dedicated to your success.",
  viewAllLabel: "",
  viewAllHref: "",
  members: [
    {
      name: "Alexander Sterling",
      role: "Founder & CEO",
      bio: "",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80&sat=-100",
      accent: "slate",
    },
    {
      name: "Elena Rodriguez",
      role: "Director of Global Sales",
      bio: "",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80&sat=-100",
      accent: "slate",
    },
    {
      name: "James Worthington",
      role: "Senior Market Analyst",
      bio: "",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80&sat=-100",
      accent: "slate",
    },
    {
      name: "Sophia Chen",
      role: "Luxury Lifestyle Consultant",
      bio: "",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80&sat=-100",
      accent: "slate",
    },
  ],
};

export const theaAboutCtaDefaults = {
  title: "Ready to find your masterpiece?",
  description:
    "Join our exclusive mailing list for early access to premium listings and market reports.",
  emailPlaceholder: "Your professional email",
  subscribeLabel: "Subscribe",
  successMessage: "Thank you for subscribing. You will receive our latest updates soon.",
};

/** @deprecated Legacy — kept for type compatibility */
export const theaAboutRegulatoryDefaults = {
  title: "Accreditations & Recognitions",
  accreditations: [
    { icon: "medal", label: "JCI ACCREDITED" },
    { icon: "starBadge", label: "PATIENT SAFETY 2023" },
  ],
};

export const theaAboutInquiryDefaults = {
  title: "Professional Inquiry",
  description: "Submit your requirements and our team will respond promptly.",
  submitLabel: "Submit Request",
  contactCardTitle: "Direct Contact",
  requestOptions: ["General Inquiry", "Property Viewing", "Investment Advisory"],
  contacts: [
    { icon: "phone" as const, label: "PHONE", value: "+971 4 000 0000" },
    { icon: "mail" as const, label: "EMAIL", value: "info@staynex.com" },
    {
      icon: "clock" as const,
      label: "HOURS",
      value: "Mon - Fri: 09:00 - 18:00",
      note: "By appointment on weekends",
    },
  ],
  map: {
    title: "Staynex Real Estate",
    subtitle: "101 Marina Tower, Suite 400 Dubai, UAE",
    mapImage: "",
    linkHref: "https://maps.google.com/",
  },
  formFields: {
    fullNameLabel: "FULL NAME",
    fullNamePlaceholder: "e.g. John Doe",
    emailLabel: "EMAIL ADDRESS",
    emailPlaceholder: "you@email.com",
    facilityLabel: "SUBJECT",
    facilityPlaceholder: "How can we help?",
    departmentLabel: "DEPARTMENT",
    departmentPlaceholder: "Optional",
    requestTypeLabel: "REQUEST TYPE",
    messageLabel: "MESSAGE",
    messagePlaceholder: "Tell us about your needs...",
    successMessage: "Thank you — our team will respond shortly.",
    errorMessage: "Something went wrong. Please try again.",
  },
};

export const theaAboutFooterDefaults = {
  brand: "Staynex Real Estate",
  description: "Providing premium real estate consulting and management services globally.",
  productsTitle: "Quick Links",
  productLinks: [
    { label: "Find a Property", href: "/properties" },
    { label: "Our Services", href: "/services" },
  ],
  inquiriesTitle: "Contact",
  phone: "+971 4 000 0000",
  email: "info@staynex.com",
  headquartersTitle: "Location",
  location: "101 Marina Tower, Suite 400 Dubai, UAE",
  copyright: "© 2024 Staynex Real Estate LLC. All rights reserved.",
};
