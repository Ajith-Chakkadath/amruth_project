/** Default content for Adam Clinic about page sections. */

export const adamClinicAboutHeroDefaults = {
  eyebrow: "EXCELLENCE IN HEALTHCARE",
  title: "Setting the Standard for Modern Medicine",
  description:
    "At Adam Clinic LLC, we believe that healthcare is more than just treatment—it's about building a foundation for a healthier life. Our state-of-the-art facility combines cutting-edge technology with compassionate, patient-centered care.",
  stats: [
    { value: "15+", label: "Years of Service" },
    { value: "25k+", label: "Happy Patients" },
    { value: "40+", label: "Medical Experts" },
  ],
  image: "/about/Modern-Clinic-Interior.jpg",
};

export const adamClinicAboutMissionDefaults = {
  sectionTitle: "Our Foundation",
  sectionDescription:
    "Our guiding principles define how we care for our patients and the community we serve every day.",
  cards: [
    {
      icon: "rocket",
      title: "Our Mission",
      description:
        "To deliver compassionate, high-quality healthcare services that enhance the quality of life for every individual in our community.",
    },
    {
      icon: "eye",
      title: "Our Vision",
      description:
        "To be the region's premier choice for healthcare, recognized for clinical excellence, innovative practices, and personalized care.",
    },
    {
      icon: "heart",
      title: "Core Values",
      description:
        "Integrity, patient-first advocacy, excellence in service, and a culture of continuous learning and improvement.",
    },
  ],
};

export const adamClinicAboutRegulatoryDefaults = {
  title: "Accreditations & Recognitions",
  accreditations: [
    { icon: "medal", label: "JCI ACCREDITED" },
    { icon: "starBadge", label: "PATIENT SAFETY 2023" },
    { icon: "isoBadge", label: "ISO 9001:2015" },
    { icon: "shieldCross", label: "WHO STANDARDS" },
  ],
};

export const adamClinicAboutLeadershipDefaults = {
  title: "Our Medical Team",
  description:
    "Meet the world-class physicians and specialists dedicated to your health and wellness.",
  viewAllLabel: "View All Doctors",
  viewAllHref: "/doctors",
  members: [
    {
      name: "Dr. Sarah Johnson",
      role: "Chief Medical Officer",
      bio: "",
      image: "/about/doctor1.jpg",
      accent: "teal",
    },
    {
      name: "Dr. Michael Chen",
      role: "Head of Cardiology",
      bio: "",
      image: "/about/doctor2.jpg",
      accent: "slate",
    },
    {
      name: "Dr. Emily Rodriguez",
      role: "Pediatric Specialist",
      bio: "",
      image: "/about/doctor3.jpg",
      accent: "blue",
    },
    {
      name: "Dr. James Wilson",
      role: "Orthopedic Surgeon",
      bio: "",
      image: "/about/doctor4.jpg",
      accent: "steel",
    },
  ],
};

export const adamClinicAboutCtaDefaults = {
  title: "Ready to prioritize your health?",
  description:
    "Join the thousands of patients who trust Adam Clinic LLC for their primary and specialized medical care needs.",
  primaryAction: { label: "Book Online Now", href: "/contact?apply=1" },
  secondaryAction: { label: "Contact Support", href: "/contact" },
};

export const adamClinicAboutInquiryDefaults = {
  title: "Professional Inquiry",
  description:
    "Submit your requirements and our clinical team will respond within 12 business hours.",
  submitLabel: "Submit Request",
  contactCardTitle: "Direct Contact",
  requestOptions: [
    "General Inquiry",
    "Book Appointment",
    "Medical Records",
    "Billing Support",
  ],
  contacts: [
    {
      icon: "phone" as const,
      label: "PHONE",
      value: "(555) 0123 4567",
    },
    {
      icon: "mail" as const,
      label: "EMAIL",
      value: "info@adamclinic.com",
    },
    {
      icon: "clock" as const,
      label: "HOURS",
      value: "Mon - Fri: 08:00 - 18:00",
      note: "24/7 emergency line available",
    },
  ],
  map: {
    title: "Adam Clinic",
    subtitle: "123 Health Ave, Medical City",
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

export const adamClinicAboutFooterDefaults = {
  brand: "Adam Clinic",
  description:
    "Leading provider of comprehensive healthcare services with a focus on innovation and excellence.",
  productsTitle: "Quick Links",
  productLinks: [
    { label: "Find a Doctor", href: "/doctors" },
    { label: "Our Services", href: "/services" },
    { label: "Book Appointment", href: "/contact" },
  ],
  inquiriesTitle: "Contact",
  phone: "(555) 0123 4567",
  email: "info@adamclinic.com",
  headquartersTitle: "Location",
  location: "123 Health Ave, Medical City",
  copyright: "© 2024 Adam Clinic LLC. All rights reserved.",
};


