/** Default content for Adam Clinic client-facing page sections. */

export const adamClinicClientsPageHeroDefaults = {
  badge: "STRATEGIC ALLIANCES",
  titleLead: "Healthcare",
  titleHighlight: "Ecosystem",
  titleAfter: "Partners",
  description:
    "Adam Clinic connects patients with trusted clinicians, modern diagnostics, and coordinated care.",
  backgroundImage: "",
  certifications: [
    { label: "MOHAP Licensed" },
    { label: "ISO 9001:2015" },
  ],
};

export const adamClinicClientsSectorsDefaults = {
  title: "Sectors We Empower",
  titleAccent: "Sectors",
  cards: [
    {
      layout: "featured" as const,
      variant: "light" as const,
      icon: "hospital",
      title: "Hospitals & Medical Centers",
      description:
        "Supporting large-scale acute care facilities with high-volume surgical supplies, diagnostic equipment, and life-support systems.",
      bullets: [
        "Tier 1 General Hospitals",
        "Specialized Surgical Units",
        "Emergency & Trauma Care",
      ],
      image: "",
    },
    {
      layout: "standard" as const,
      variant: "light" as const,
      icon: "briefcase",
      title: "Outpatient Clinics",
      description:
        "Customized inventory solutions for multi-specialty clinics and private practices, ensuring seamless day-to-day operations.",
      bullets: [] as string[],
      image: "",
    },
    {
      layout: "standard" as const,
      variant: "dark" as const,
      icon: "microscope",
      title: "Diagnostic Laboratories",
      description:
        "Precision reagents, advanced testing kits, and laboratory automation hardware for pathology and research centers.",
      bullets: [] as string[],
      image: "",
    },
    {
      layout: "standard" as const,
      variant: "light" as const,
      icon: "dumbbell",
      title: "Rehabilitation Centers",
      description:
        "Mobility aids, physiotherapy equipment, and specialized recovery tools for long-term care facilities.",
      bullets: [] as string[],
      image: "",
    },
    {
      layout: "standard" as const,
      variant: "light" as const,
      icon: "homeCare",
      title: "Home Healthcare",
      description:
        "Professional-grade medical equipment adapted for home use, empowering patients and caregivers.",
      bullets: [] as string[],
      image: "",
      showFamilyDecor: true,
    },
  ],
};

export const adamClinicClientsComplianceDefaults = {
  title: "Licensed, Compliant, & Regulated",
  description:
    "At Adam Clinic, safety and quality guide every patient interaction and clinical decision.",
  approvalBadges: [
    { label: "MOHAP APPROVED" },
    { label: "DHA CERTIFIED" },
  ],
  certifications: [
    { icon: "gavel", label: "MOHAP UAE" },
    { icon: "shieldMedical", label: "DHA DUBAI" },
    { icon: "award", label: "ISO 13485" },
  ],
};

export const adamClinicClientsTrustedByDefaults = {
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

export const adamClinicClientsPartnerCtaDefaults = {
  title: "Partner with Excellence",
  description:
    "Ready to elevate your medical facility's standards? Connect with our distribution specialists for a tailored procurement strategy that ensures compliance and quality.",
  primaryAction: { label: "Become a Partner", href: "/contact" },
  secondaryAction: { label: "Request Credentials", href: "/contact" },
};


