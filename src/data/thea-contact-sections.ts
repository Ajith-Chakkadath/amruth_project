/** Default content for Staynex contact page. */

export const theaContactInquiryDefaults = {
  heroTitle: "Connect With Excellence",
  heroDescription:
    "Whether you are looking for a luxury home or an investment opportunity, our team is ready to guide you.",
  heroBackgroundImage:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80",
  hqHeading: "Our Office",
  officeDescription:
    "Visit our flagship office in the heart of Beverly Hills. We welcome walk-ins and scheduled appointments for property viewing and consultations.",
  hqContacts: [
    {
      icon: "location",
      label: "Location",
      value: "123 Luxury Way, Suite 100, Beverly Hills, CA 90210",
      note: "",
    },
    {
      icon: "phone",
      label: "Phone",
      value: "+1 (555) 012-3456",
      note: "Mon-Fri: 9am - 6pm PST",
    },
    {
      icon: "mail",
      label: "Email",
      lines: ["concierge@staynex.com", "media@staynex.com"],
      value: "",
    },
  ],
  followUsHeading: "Follow Us",
  socialLinks: [
    { platform: "facebook", href: "https://facebook.com" },
    { platform: "twitter", href: "https://twitter.com" },
    { platform: "instagram", href: "https://instagram.com" },
  ],
  formTitle: "Inquiry Form",
  formDescription:
    "Fill in your details and our consultants will reach out within 24 hours.",
  submitLabel: "Send Inquiry",
  formFields: {
    fullNameLabel: "Full Name",
    fullNamePlaceholder: "John Doe",
    phoneLabel: "Phone Number",
    phonePlaceholder: "+1 (555) 000-0000",
    workEmailLabel: "Email Address",
    workEmailPlaceholder: "john@example.com",
    interestLabel: "Requirement Type",
    interestPlaceholder: "Select requirement type",
    messageLabel: "Details",
    messagePlaceholder: "Tell us more about what you are looking for...",
    successMessage: "Thank you. Our consultants will reach out within 24 hours.",
    errorMessage: "Something went wrong. Please try again.",
  },
  inquiryOptions: [
    "Residential Buying",
    "Residential Selling",
    "Investment Property",
    "Luxury Rental",
    "Property Management",
    "General Inquiry",
  ],
  locationMatrix: {
    label: "Staynex Headquarters",
    title: "123 Luxury Way, Beverly Hills, CA 90210",
    subtitle: "",
    mapImage: "",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d423286.27405770525!2d-118.6919204747166!3d34.02016130653294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d6d147ab%3A0xd6c7c379fd080ed5!2sBeverly%20Hills%2C%20CA!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus",
    linkLabel: "Open in Google Maps",
    linkHref:
      "https://www.google.com/maps/search/?api=1&query=123+Luxury+Way+Beverly+Hills+CA+90210",
  },
};
