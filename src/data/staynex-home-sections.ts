/** Default content for Staynex home page sections. */

export const theaHomeAboutDefaults = {
  title: "About Staynex Real Estate",
  description:
    "At Staynex Real Estate, we stand as a trusted advisor for premium property decisions. Our commitment goes beyond simple listings; we provide a client-centered ecosystem of market insight and transaction support.",
  description2:
    "With a focus on precision and excellence, we serve clients with curated opportunities and experienced real estate specialists.",
  image: "",
  missionTitle: "Our Mission",
  missionText: "Elevating property advisory through uncompromising integrity.",
  visionTitle: "Our Vision",
  visionText: "To be the most trusted name in premium real estate advisory.",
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
  description: "A curated selection of our most prestigious listings worldwide.",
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
      image: "/home/home-prop1.jpg",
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
      image: "/home/home-prop2.jpg",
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
      image: "/home/home-prop3.jpg",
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
      image: "/home/home-prop4.jpg",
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
    { icon: "hospitals", label: "Developers" },
    { icon: "clinics", label: "Property Owners" },
    { icon: "laboratories", label: "Investors" },
    { icon: "rehabCenters", label: "Family Offices" },
    { icon: "homeHealthcare", label: "Relocation Clients" },
  ],
};

export const theaHomeQuickInquiryDefaults = {
  title: "Quick Inquiry",
  description:
    "Ready to discuss a property requirement? Send us your details and our team will contact you within 24 hours.",
  contacts: [
    { icon: "phone" as const, value: "+971 XXX XXXX" },
    { icon: "mail" as const, value: "info@staynex.com" },
    { icon: "location" as const, value: "Dubai, United Arab Emirates" },
  ],
  submitLabel: "Send Message",
  serviceOptions: [
    "Buying",
    "Selling",
    "Leasing",
    "Investment Advisory",
  ],
  successMessage: "Thank you — our team will contact you within 24 hours.",
  errorMessage: "Something went wrong. Please try again.",
};

export const theaHomeWhyChooseDefaults = {
  eyebrow: "Why Choose Staynex",
  title: "Why Choose Staynex",
  description:
    "We don't just sell properties; we facilitate transitions into elite lifestyles. Our commitment to excellence and discretion is unparalleled.",
  image: "/home/home-why.jpg",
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
      image: "/about/leader-1.jpg",
      rating: 5,
    },
    {
      quote:
        "The advisory quality and transaction speed are exceptional. Every step was clear, private, and professionally handled.",
      name: "Camila Harth",
      role: "Private Investor",
      image: "/about/leader-1.jpg",
      rating: 5,
    },
    {
      quote:
        "From first briefing to final paperwork, Staynex delivered exactly the portfolio profile I wanted.",
      name: "Omar Devereux",
      role: "Family Office Director",
      image: "/about/leader-2.jpg",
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
      title: "Luxury Residences",
      description: "Curated villas, penthouses, and private residences.",
      image: "",
      theme: "pharma",
    },
    {
      layout: "wide",
      title: "Investment Properties",
      description: "Yield-focused residential and commercial opportunities.",
      image: "",
      theme: "equipment",
    },
    {
      layout: "small",
      title: "Leasing Options",
      description: "",
      image: "",
      theme: "surgical",
    },
    {
      layout: "small",
      title: "Advisory Services",
      description: "",
      image: "",
      theme: "consumables",
    },
  ],
};
