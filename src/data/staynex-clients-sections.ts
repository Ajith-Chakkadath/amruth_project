/** Default content for Staynex clients page sections. */

export const theaClientsPageHeroDefaults = {
  badge: "STRATEGIC ALLIANCES",
  titleLead: "Real Estate",
  titleHighlight: "Advisory",
  titleAfter: "Partners",
  description:
    "Staynex Real Estate LLC serves as the trusted link between premium property opportunities and discerning real estate clients.",
  backgroundImage: "",
  certifications: [
    { label: "UAE Market Focus" },
    { label: "Client-First Advisory" },
  ],
};

export const theaClientsSectorsDefaults = {
  title: "Sectors We Empower",
  titleAccent: "Sectors",
  cards: [
    {
      layout: "featured" as const,
      variant: "light" as const,
      icon: "hospital",
      title: "Developers & Owners",
      description:
        "Supporting owners and developers with premium listing strategy, qualified buyer reach, and transaction coordination.",
      bullets: [
        "Prime residential assets",
        "Luxury development launches",
        "Qualified buyer introductions",
      ],
      image: "",
    },
    {
      layout: "standard" as const,
      variant: "light" as const,
      icon: "briefcase",
      title: "Private Buyers",
      description:
        "Customized advisory solutions for private buyers, property owners, and portfolio investors.",
      bullets: [] as string[],
      image: "",
    },
    {
      layout: "standard" as const,
      variant: "dark" as const,
      icon: "microscope",
      title: "Portfolio Investors",
      description:
        "Market intelligence and opportunity review for investors seeking resilient property exposure.",
      bullets: [] as string[],
      image: "",
    },
    {
      layout: "standard" as const,
      variant: "light" as const,
      icon: "dumbbell",
      title: "Landlords",
      description:
        "Leasing guidance, tenant qualification, and ongoing support for premium rental assets.",
      bullets: [] as string[],
      image: "",
    },
    {
      layout: "standard" as const,
      variant: "light" as const,
      icon: "homeCare",
      title: "Relocation Clients",
      description:
        "Professional-grade property guidance tailored for families, relocation clients, and investors.",
      bullets: [] as string[],
      image: "",
      showFamilyDecor: true,
    },
  ],
};

export const theaClientsComplianceDefaults = {
  title: "Trusted, Transparent, & Advisory-Led",
  description:
    "At Staynex Real Estate, professionalism is not just a standard; it is our core identity. We operate with transparent communication and careful transaction oversight.",
  approvalBadges: [
    { label: "MARKET REVIEW" },
    { label: "CLIENT-FIRST" },
  ],
  certifications: [
    { icon: "gavel", label: "UAE PROPERTY" },
    { icon: "shieldMedical", label: "CLIENT TRUST" },
    { icon: "award", label: "ADVISORY STANDARD" },
  ],
};

export const theaClientsTrustedByDefaults = {
  title: "TRUSTED BY ELITE INSTITUTIONS",
  logos: [
    { src: "", alt: "Partner institution 1" },
    { src: "", alt: "Partner institution 2" },
    { src: "", alt: "Partner institution 3" },
    { src: "", alt: "Partner institution 4" },
    { src: "", alt: "Partner institution 5" },
    { src: "", alt: "Partner institution 6" },
    { src: "", alt: "Partner institution 7" },
  ],
};

export const theaClientsPartnerCtaDefaults = {
  title: "Partner with Excellence",
  description:
    "Ready to elevate your property strategy? Connect with our real estate specialists for tailored advisory that supports confident decisions.",
  primaryAction: { label: "Become a Partner", href: "/contact" },
  secondaryAction: { label: "Request Credentials", href: "/contact" },
};
