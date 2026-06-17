/** Default content for Adam Clinic home page sections. */

export const theaHomeAboutDefaults = {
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

export const theaHomeServicesDefaults = {
  eyebrow: "How can we help you?",
  title: "How can we help you?",
  description: "",
  items: [
    {
      icon: "buy" as const,
      title: "Buy",
      description:
        "Discover exclusive listings tailored to your lifestyle and preference.",
      image: "",
      href: "/properties",
      linkLabel: "Learn More",
    },
    {
      icon: "sell" as const,
      title: "Sell",
      description:
        "List your property with our premium network and get the best value.",
      image: "",
      href: "/contact",
      linkLabel: "Learn More",
    },
    {
      icon: "rent" as const,
      title: "Rent",
      description:
        "Find your next luxury rental experience with high-end concierge services.",
      image: "",
      href: "/contact",
      linkLabel: "Learn More",
    },
    {
      icon: "invest" as const,
      title: "Invest",
      description:
        "Access off-market opportunities and institutional-grade real estate investments.",
      image: "",
      href: "/investment",
      linkLabel: "Learn More",
    },
  ],
};

export const theaHomeSpecialistsDefaults = {
  eyebrow: "Featured Properties",
  title: "Featured Properties",
  description: "Curated selection of our most prestigious listings worldwide.",
  viewAllLabel: "View All Properties",
  viewAllHref: "/properties",
  locationIcon: "mapPin",
  bedsIcon: "bed",
  bathsIcon: "bath",
  areaIcon: "ruler",
  doctors: [
    {
      name: "Oceanfront Majesty",
      specialty: "Malibu, California",
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      price: "$4,250,000",
      badge: "For Sale",
      badgeVariant: "sale" as const,
      beds: 5,
      baths: 6,
      sqft: 4500,
    },
    {
      name: "The Skyline Penthouse",
      specialty: "Dubai Marina, UAE",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      price: "$12,000,000",
      badge: "Featured",
      badgeVariant: "featured" as const,
      beds: 4,
      baths: 4,
      sqft: 6200,
    },
    {
      name: "Villa de L'Amour",
      specialty: "Saint-Tropez, France",
      image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
      price: "$7,800,000",
      badge: "New Listing",
      badgeVariant: "new" as const,
      beds: 7,
      baths: 8,
      sqft: 9800,
    },
    {
      name: "Contemporary Zen Retreat",
      specialty: "Aspen, Colorado",
      image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80",
      price: "$5,150,000",
      badge: "For Sale",
      badgeVariant: "sale" as const,
      beds: 5,
      baths: 5,
      sqft: 5200,
    },
  ],
};

export const theaHomeTrustedByDefaults = {
  title: "TRUSTED BY LEADING INSTITUTIONS",
  items: [
    { icon: "hospitals", label: "Hospitals" },
    { icon: "clinics", label: "Clinics" },
    { icon: "laboratories", label: "Laboratories" },
    { icon: "rehabCenters", label: "Rehab Centers" },
    { icon: "homeHealthcare", label: "Home Healthcare" },
  ],
};

export const theaHomeQuickInquiryDefaults = {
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

export const theaHomeWhyChooseDefaults = {
  eyebrow: "Why Choose Staynex",
  title: "Why Choose Staynex",
  description:
    "We don't just sell properties; we facilitate transitions into elite lifestyles. Our commitment to excellence and discretion is unparalleled.",
  image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1400&q=80",
  statValue: "15+",
  statLabel: "Years of Luxury Real Estate Excellence",
  items: [
    {
      icon: "expertVerification",
      title: "Expert Verification",
      description: "Every listing is meticulously vetted for quality and legal compliance.",
    },
    {
      icon: "globalReach",
      title: "Global Reach",
      description: "Network of premium buyers and sellers across 45 countries.",
    },
    {
      icon: "exclusiveAccess",
      title: "Exclusive Access",
      description: "Priority access to off-market and pocket listings before they hit the market.",
    },
    {
      icon: "conciergeService",
      title: "Concierge Service",
      description: "Dedicated relocation and lifestyle management for all our clients.",
    },
  ],
};

export const theaHomeTestimonialsDefaults = {
  eyebrow: "TESTIMONIALS",
  title: "Client Experiences",
  items: [
    {
      quote:
        "Staynex Real Estate redefined what I thought was possible in a property search. Their team found an off-market penthouse in London that perfectly matched my requirements within 48 hours. The service was impeccable.",
      name: "Julian Alexander",
      role: "CEO, Zenith Global Group",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      rating: 5,
    },
    {
      quote:
        "The advisory quality and transaction speed are exceptional. Every step was clear, private, and professionally handled.",
      name: "Camila Harth",
      role: "Private Investor",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      rating: 5,
    },
    {
      quote:
        "From first briefing to final paperwork, Staynex delivered exactly the portfolio profile I wanted.",
      name: "Omar Devereux",
      role: "Family Office Director",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
      rating: 5,
    },
  ],
};

export const staynexHomeCtaDefaults = {
  title: "Ready to Secure Your Piece of Paradise?",
  description:
    "Whether you're looking to acquire, divest, or invest, our global experts are ready to guide you through every step of the journey.",
  action: { label: "Schedule a Consultation", href: "/contact" },
  secondaryAction: { label: "Browse Properties", href: "/properties" },
};

export const theaHomeProductsDefaults = {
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
