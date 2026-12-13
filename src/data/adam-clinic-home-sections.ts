/** Default content for Adam Clinic home page sections. */

export const adamClinicHomeAboutDefaults = {
  title: "About Adam Clinic",
  description:
    "At Adam Clinic, we stand as a cornerstone of healthcare reliability. Our commitment goes beyond simple care; we provide a patient-centered ecosystem of medical services and compassionate support.",
  description2:
    "With a focus on precision and excellence, we serve our community with advanced technology and board-certified specialists.",
  image: "",
  missionTitle: "Our Mission",
  missionText: "Elevating patient care through uncompromising clinical integrity.",
  visionTitle: "Our Vision",
  visionText: "To be the most trusted name in community healthcare.",
};

export const adamClinicHomeServicesDefaults = {
  eyebrow: "OUR EXPERTISE",
  title: "Comprehensive Medical Services",
  description: "",
  items: [
    {
      title: "General Consultation",
      description:
        "Routine health screenings, illness treatment, and preventative care for all ages.",
      image: "/home/General Consultation.png",
      href: "/services",
      linkLabel: "View Details",
    },
    {
      title: "Diagnostics",
      description:
        "Equipped with the latest technology for precise and rapid laboratory testing and imaging.",
      image: "/home/diagonostics.jpg",
      href: "/services",
      linkLabel: "View Details",
    },
    {
      title: "Specialized Treatments",
      description:
        "From cardiology to neurology, our specialists provide expert care for complex conditions.",
      image: "/home/treatments.jpg",
      href: "/services",
      linkLabel: "View Details",
    },
  ],
};

export const adamClinicHomeSpecialistsDefaults = {
  eyebrow: "OUR TEAM",
  title: "Meet Our Specialists",
  viewAllLabel: "View All Doctors",
  viewAllHref: "/doctors",
  doctors: [
    {
      name: "Dr. James Wilson",
      specialty: "Cardiology Specialist",
      image: "/home/doctor1.jpg",
    },
    {
      name: "Dr. Emily Chen",
      specialty: "Pediatrician",
      image: "/home/doctor2.jpg",
    },
    {
      name: "Dr. Robert Fox",
      specialty: "Orthopedic Surgeon",
      image: "/home/doctor3.jpg",
    },
    {
      name: "Dr. Sarah Mitchell",
      specialty: "Neurology",
      image: "/home/doctor4.jpg",
    },
  ],
};

export const adamClinicHomeTrustedByDefaults = {
  title: "TRUSTED BY LEADING INSTITUTIONS",
  items: [
    { icon: "hospitals", label: "Hospitals" },
    { icon: "clinics", label: "Clinics" },
    { icon: "laboratories", label: "Laboratories" },
    { icon: "rehabCenters", label: "Rehab Centers" },
    { icon: "homeHealthcare", label: "Home Healthcare" },
  ],
};

export const adamClinicHomeQuickInquiryDefaults = {
  title: "Quick Inquiry",
  description:
    "Ready to book an appointment? Send us your requirements and our team will contact you within 24 hours.",
  contacts: [
    { icon: "phone" as const, value: "+971 XXX XXXX" },
    { icon: "mail" as const, value: "info@adamclinic.com" },
    { icon: "location" as const, value: "Dubai, United Arab Emirates" },
  ],
  submitLabel: "Send Message",
  serviceOptions: [
    "General Consultation",
    "Diagnostics",
    "Specialized Treatments",
    "Emergency Care",
  ],
  successMessage: "Thank you — our team will contact you within 24 hours.",
  errorMessage: "Something went wrong. Please try again.",
};

export const adamClinicHomeWhyChooseDefaults = {
  eyebrow: "WHY ADAM CLINIC",
  title: "Patient-Centered Care You Can Always Rely On",
  description:
    "We pride ourselves on providing exceptional healthcare services. Our mission is to improve the health and well-being of the communities we serve.",
  image: "/home/Clinic-Interior.jpg",
  items: [
    { icon: "certifiedExperts", title: "Certified Experts", description: "" },
    { icon: "availability", title: "24/7 Availability", description: "" },
    { icon: "modernTech", title: "Modern Tech", description: "" },
    { icon: "safeEnvironment", title: "Safe Environment", description: "" },
  ],
};

export const adamClinicHomeTestimonialsDefaults = {
  eyebrow: "TESTIMONIALS",
  title: "What Our Patients Say",
  items: [
    {
      quote:
        "The care I received at Adam Clinic was beyond my expectations. The staff is professional and the doctors really listen.",
      name: "John Davis",
      role: "Patient",
      rating: 5,
    },
    {
      quote:
        "The online booking is so easy. I found a specialist and had my appointment confirmed within 5 minutes. Highly recommend!",
      name: "Linda Miller",
      role: "Patient",
      rating: 5,
    },
    {
      quote:
        "The diagnostics lab is state-of-the-art. I got my results back the next morning. Efficient and very clean facility.",
      name: "Michael Knight",
      role: "Patient",
      rating: 5,
    },
  ],
};

export const adamClinicHomeProductsDefaults = {
  title: "Product Categories",
  categories: [
    {
      layout: "tall",
      title: "Pharmaceutical Medicines",
      description: "Comprehensive range of prescription and OTC medications.",
      image: "",
      theme: "pharma",
    },
    {
      layout: "wide",
      title: "Medical Equipment",
      description: "Diagnostic, monitoring, and therapeutic devices.",
      image: "",
      theme: "equipment",
    },
    {
      layout: "small",
      title: "Surgical Supplies",
      description: "",
      image: "",
      theme: "surgical",
    },
    {
      layout: "small",
      title: "Medical Consumables",
      description: "",
      image: "",
      theme: "consumables",
    },
  ],
};

