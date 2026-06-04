/** Default content for Adam Clinic services page sections. */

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
    {
      icon: "pediatrics",
      title: "Pediatrics",
      description:
        "Specialized healthcare for infants, children, and adolescents. Focused on developmental growth and wellness.",
      filterId: "pediatrics",
      image: "/home/hero-doctor.svg",
      buttonLabel: "Book Appointment",
      buttonHref: "/contact?apply=1",
    },
    {
      icon: "heart",
      title: "Cardiology",
      description:
        "Expert heart care including diagnostic testing, treatment of cardiac conditions, and preventative cardiology.",
      filterId: "cardiology",
      image: "/home/specialists/doctor-2.svg",
      buttonLabel: "Book Appointment",
      buttonHref: "/contact?apply=1",
    },
    {
      icon: "microscope",
      title: "Diagnostics",
      description:
        "On-site laboratory and imaging services providing fast, accurate results for timely clinical decisions.",
      filterId: "diagnostics",
      image: "/home/services/diagnostics.svg",
      buttonLabel: "Book Appointment",
      buttonHref: "/contact?apply=1",
    },
    {
      icon: "scalpel",
      title: "Surgical Care",
      description:
        "Advanced surgical procedures performed by highly skilled specialists in our state-of-the-art facility.",
      filterId: "generalMedicine",
      image: "/services/drug-store.jpg",
      buttonLabel: "Book Appointment",
      buttonHref: "/contact?apply=1",
    },
    {
      icon: "pharmacy",
      title: "Pharmacy",
      description:
        "Full-service in-house pharmacy providing prescription services, counseling, and health supplies.",
      filterId: "generalMedicine",
      image: "/services/equipment-trading.jpg",
      buttonLabel: "Book Appointment",
      buttonHref: "/contact?apply=1",
    },
    {
      icon: "rehab",
      title: "Rehabilitation",
      description:
        "Professional physical therapy and recovery programs to help you regain strength and mobility.",
      filterId: "emergency",
      image: "/home/services/specialized-treatments.svg",
      buttonLabel: "Book Appointment",
      buttonHref: "/contact?apply=1",
    },
    {
      icon: "mentalHealth",
      title: "Mental Health",
      description:
        "Compassionate mental wellness services including counseling, therapy, and psychiatric evaluation.",
      filterId: "generalMedicine",
      image: "/home/clinic-interior.svg",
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
