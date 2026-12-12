import { nanoid } from "nanoid";
import {
  defaultFooterColumns,
  defaultFooterMeta,
} from "../src/data/site-defaults";
import {
  CONTACT_REGIONAL_MAP_ALT,
  LEADERSHIP_IMAGE_ALTS,
  PROJECT_GRID_IMAGE_ALTS,
  RAK_MAP_IMAGE_ALT,
} from "../src/data/image-alt-defaults";

function section(type: string, order: number, data: Record<string, unknown>) {
  return { id: nanoid(), type, order, data };
}

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact us", href: "/contact" },
];
export const footerColumns = defaultFooterColumns;
export const footerMeta = defaultFooterMeta;

const heroData = {
  badge: "INSTITUTIONAL DIGITAL ASSETS",
  title: ["Licensed NFT Creator and Issuer"],
  lede: "Operating in the RAK Digital Assets Oasis, Ras Al Khaimah",
  description:
    "Cryptonexis Limited is a licensed entity focused on NFT creation and NFT issuance for artists, brands, businesses, and project owners.",
  primaryAction: { label: "VIEW SERVICES →", href: "/services" },
  secondaryAction: { label: "INQUIRE NOW", href: "/contact" },
  backgroundImage: "/home/hero-building.jpg",
  overlayLabel: "NETWORK PROTOCOL",
  overlayText: "Secure, audited infrastructure for high value asset issuance.",
};

const introData = {
  title: ["The Foundation of", "Digital Trust"],
  description:
    "Cryptonexis Limited stands at the forefront of the UAE's evolving digital economy. As a pioneer in the regulated issuance of non-fungible tokens, we provide institutional clients with the legal and technical scaffolding required for sophisticated asset management.",
  more:
    "Our approach is built on three core pillars: regulatory compliance, architectural integrity, and cryptographic security. We do not participate in speculative retail markets; we build utility-driven ecosystems for the modern enterprise.",
  stats: [
    { value: "UAE", label: "JURISDICTION" },
    { value: "RAK", label: "ECONOMIC ZONE" },
  ],
  cardLabel: "LICENSING AUTHORITY",
  cardDescription:
    "Cryptonexis Limited is registered and regulated within the RAK Economic Zone, adhering to strict financial transparency and digital asset frameworks.",
  cardLinkLabel: "REVIEW CERTIFICATION",
  cardHref: "/about",
  highlights: [],
  image: "",
  href: "/about",
  expcount: 0,
};

const globalStandardsData = {
  eyebrow: "CAPABILITIES",
  title: "Strategic Issuance",
  description:
    "Leveraging advanced smart contract engineering to deliver robust digital asset solutions for the global market.",
  pillars: [
    {
      icon: "tokenize",
      title: "Asset Tokenization",
      description:
        "Converting physical and intellectual property into compliant digital representations.",
    },
    {
      icon: "compass",
      title: "Contract Architecture",
      description:
        "Custom smart contract development with rigorous multi-stage security auditing.",
    },
    {
      icon: "gavel",
      title: "Regulatory Advisory",
      description:
        "Navigating complex international digital asset laws for seamless issuance.",
    },
  ],
};

const servicesLicensingData = {
  eyebrow: "INSTITUTIONAL DIGITAL ASSETS",
  title: ["Services &", "Licensing."],
  description:
    "Providing high-end architectural infrastructure for digital asset issuance within a regulated framework. Precise. Authorized. Institutional.",
  reliabilityTitle: "Institutional Reliability.",
  reliabilityDescription:
    "Our infrastructure is built on the premise of architectural precision. We eliminate volatility through rigorous compliance and verified blockchain stamps.",
  cards: [
    {
      title: "NFT Creation",
      description:
        "Architecting bespoke smart contract environments for large-scale digital asset minting. Ensuring structural integrity across multiple chain protocols.",
      linkLabel: "PROTOCOL DETAILS →",
      linkHref: "/contact",
      icon: "blocks",
    },
    {
      title: "NFT Issuance",
      description:
        "Managed deployment of verified digital stamps and high-volume asset issuance. Integrated provenance tracking for institutional-grade reliability.",
      linkLabel: "ISSUANCE FRAMEWORK →",
      linkHref: "/contact",
      icon: "shield-check",
    },
  ],
  licenses: [
    {
      licenseNumber: "RAK-CNX-2024-001",
      authority: "RAK Economic Zone",
      legalType: "Commercial Digital Assets",
      location: "UAE",
      status: "LICENSED",
    },
    {
      licenseNumber: "IF-UAE-9932-A",
      authority: "Freezone Authority",
      legalType: "Technology Infrastructure",
      location: "Dubai",
      status: "LICENSED",
    },
    {
      licenseNumber: "GB-SEC-LP-8812",
      authority: "Global Blockchain Council",
      legalType: "Security Protocol Member",
      location: "International",
      status: "LICENSED",
    },
  ],
  complianceNotice:
    "CRYPTONEXIS LIMITED OPERATES UNDER STRICT COMPLIANCE MANDATES AS REQUIRED BY UAE RAK ECONOMIC ZONE REGULATIONS. ALL ASSET MINTING PROTOCOLS ARE AUDITED QUARTERLY FOR STRUCTURAL INTEGRITY.",
};

const projectsHeroData = {
  eyebrow: "INSTITUTIONAL PORTFOLIO",
  titleLines: ["Strategic Digital", "Assets & NFT", "Infrastructure"],
  description:
    "Archiving the evolution of institutional-grade tokenization and distributed ledger deployments across the MENA region.",
};

const projectsGridData = {
  items: [
    {
      category: "Real Estate",
      title: "RAK Waterfront Series",
      image: "/projects/project1.jpg",
      imageAlt: PROJECT_GRID_IMAGE_ALTS["RAK Waterfront Series"],
    },
    {
      category: "Protocol",
      title: "Ledger Identity V.2",
      image: "/projects/project2.jpg",
      imageAlt: PROJECT_GRID_IMAGE_ALTS["Ledger Identity V.2"],
    },
    {
      category: "Finance",
      title: "Sovereign Debt Tokens",
      image: "/projects/project3.jpg",
      imageAlt: PROJECT_GRID_IMAGE_ALTS["Sovereign Debt Tokens"],
    },
    {
      category: "Logistics",
      title: "Supply Chain Registry",
      image: "/projects/project4.jpg",
      imageAlt: PROJECT_GRID_IMAGE_ALTS["Supply Chain Registry"],
    },
    {
      category: "Governance",
      title: "Citizen DAO Protocol",
      image: "/projects/project5.jpg",
      imageAlt: PROJECT_GRID_IMAGE_ALTS["Citizen DAO Protocol"],
    },
    {
      category: "Luxury",
      title: "Heritage Asset Vault",
      image: "/projects/project6.jpg",
      imageAlt: PROJECT_GRID_IMAGE_ALTS["Heritage Asset Vault"],
    },
  ],
};

const projectsIntegrityData = {
  heading: "Institutional Integrity by Design",
  description:
    "Cryptonexis operates at the intersection of regulatory compliance and technological frontier, ensuring each partnership is built on a foundation of absolute transparency.",
  items: [
    {
      icon: "badgeCheck",
      title: "Licensed and compliant",
      description:
        "Operating under strict UAE regulatory frameworks and governance standards.",
    },
    {
      icon: "mapPin",
      title: "Strategic UAE location",
      description:
        "Headquartered in the RAK Economic Zone, a global hub for digital asset innovation.",
    },
    {
      icon: "compassNav",
      title: "Focused expertise",
      description:
        "Deep specialization in NFT architecture and institutional blockchain deployments.",
    },
    {
      icon: "eyeOpen",
      title: "Transparent operations",
      description:
        "Real-time reporting and absolute clarity in all asset management protocols.",
    },
  ],
};

const aboutHeroData = {
  eyebrow: "ESTABLISHED 2024",
  titleLines: ["Institutional", "Integrity", "By Design"],
  sideCopy:
    "A digital environment where quiet authority meets architectural precision. We build for the long term.",
  description:
    "Cryptonexis Limited is a Company Limited by Shares based in Ras Al Khaimah, UAE. The company is licensed by RAK Digital Assets Oasis to carry out NFT creation and NFT issuance.",
  image: "/about/integrity.jpg",
};

const aboutMissionData = {
  label: "OUR MISSION",
  headlineLead: "Architecting the future of regulated digital assets through",
  headlineBold: "uncompromising technical rigor and institutional transparency.",
  description:
    "Cryptonexis Limited bridges the gap between traditional finance and decentralized innovation. We operate on the principle of the 'Architectural Ledger'—where every transaction and strategy is built upon a foundation of structural permanence and regulatory alignment.",
  pillars: [
    {
      title: "CORE PHILOSOPHY",
      description:
        "Precision over hype. We reject the volatility of trends in favor of the stability of mathematical proof and legal compliance.",
    },
    {
      title: "TARGET HORIZON",
      description:
        "Securing generational wealth through advanced custody protocols and algorithmic risk management for family offices.",
    },
  ],
};

const aboutLeadershipData = {
  title: "EXECUTIVE LEADERSHIP",
  asideLabel: "THE GOVERNANCE BOARD",
  members: [
    {
      name: "MARCUS THORNE",
      role: "CHIEF EXECUTIVE OFFICER",
      bio: "Former Lead Architect at Swiss Global Assets with two decades of experience in institutional fintech and regulatory frameworks.",
      image: "/about/marcus.jpg",
      imageAlt: LEADERSHIP_IMAGE_ALTS["MARCUS THORNE"],
    },
    {
      name: "ELENA VANCE",
      role: "CHIEF COMPLIANCE OFFICER",
      bio: "Expert in Middle Eastern and European digital asset regulations, formerly heading the policy division at RAK International.",
      image: "/about/elena.jpg",
      imageAlt: LEADERSHIP_IMAGE_ALTS["ELENA VANCE"],
    },
    {
      name: "JULIAN BECK",
      role: "CHIEF TECHNOLOGY OFFICER",
      bio: "Pioneer in cryptographic proof-of-reserve systems and former security lead for Tier-1 investment banking infrastructure.",
      image: "/about/julian.jpg",
      imageAlt: LEADERSHIP_IMAGE_ALTS["JULIAN BECK"],
    },
  ],
};

const aboutRegulatoryData = {
  badge: "LICENSING & REGULATORY COMPLIANCE",
  title: "REGULATED ENTITY STATUS",
  description:
    "Cryptonexis Limited operates under strict oversight within the UAE's burgeoning digital economy. We are a fully licensed entity governed by the RAK International Corporate Centre (RAK ICC) and aligned with the UAE's broader strategy for financial excellence.",
  stats: [
    { value: "RAK ICC", label: "JURISDICTION AUTHORITY" },
    { value: "UAE AML-CFT", label: "GLOBAL STANDARDS ADHERENCE" },
  ],
  cardTitle: "INSTITUTIONAL GUARDRAILS",
  cardItems: [
    "Periodic independent security and financial audits.",
    "Full transparency with Tier-1 banking partners.",
    "Rigorous KYB (Know Your Business) protocols for all institutional clients.",
  ],
};

const aboutCtaData = {
  title: ["BUILD ON", "CERTAINTY"],
  description:
    "Connect with our institutional relations team to discuss your digital asset strategy under our regulated framework.",
  primaryAction: { label: "CONTACT RELATIONS", href: "/contact" },
  secondaryAction: { label: "VIEW LICENSING", href: "/services" },
};
const contactInquiryData = {
  heroEyebrow: "CONTACT CHANNELS",
  heroTitle: "Connect with our Partners",
  heroSideCopy:
    "Facilitating digital asset mobility for institutional ecosystems with architectural precision and regulatory rigor.",
  submitLabel: "SUBMIT INQUIRY",
  formFields: {
    fullNameLabel: "NAME",
    fullNamePlaceholder: "Johnathan Doe",
    workEmailLabel: "INSTITUTIONAL EMAIL",
    workEmailPlaceholder: "j.doe@institution.com",
    interestLabel: "SUBJECT",
    interestPlaceholder: "Inquiry: Asset Management Protocol",
    messageLabel: "PROJECT SUMMARY",
    messagePlaceholder: "Briefly describe your institutional requirements...",
    successMessage:
      "Thank you — our institutional relations team will be in touch shortly.",
    errorMessage: "Something went wrong. Please try again.",
  },
  hqHeading: "Global Headquarters",
  hqContacts: [
    {
      icon: "location",
      value: "RAK Economic Zone, Building 4, Ras Al Khaimah, United Arab Emirates",
    },
    { icon: "mail", value: "partners@cryptonexis.com" },
    { icon: "phone", value: "+971 (0) 7 204 1111" },
  ],
  hoursHeading: "Institutional Hours",
  hoursRows: [
    { days: "MONDAY — FRIDAY", hours: "09:00 — 18:00 GST" },
    { days: "SATURDAY — SUNDAY", hours: "CLOSED" },
  ],
  locationMatrix: {
    label: "LOCATION MATRIX",
    title: "Ras Al Khaimah",
    subtitle: "RAKEZ ECONOMIC ZONE HUB",
    mapImage: "/contact/contact.jpg",
    mapImageAlt: CONTACT_REGIONAL_MAP_ALT,
    linkLabel: "OPEN REGIONAL GRID →",
    linkHref: "https://maps.google.com/?q=RAK+Economical+Zone",
  },
};

export const homeSections = [
  section("hero", 0, heroData),
  section("intro", 1, introData),
  section("globalStandards", 2, globalStandardsData),
];

export const aboutSections = [
  section("aboutHero", 0, aboutHeroData),
  section("aboutMission", 1, aboutMissionData),
  section("aboutLeadership", 2, aboutLeadershipData),
  section("aboutRegulatory", 3, aboutRegulatoryData),
  section("aboutCTA", 4, aboutCtaData),
];

export const servicesPageSections = [section("servicesLicensing", 0, servicesLicensingData)];

const projectsPartnersData = {
  formTitle: "Connect with our Partners",
  submitLabel: "SEND INQUIRY",
  mapImage: "/projects/map.jpg",
  mapImageAlt: RAK_MAP_IMAGE_ALT,
  hqLabel: "HQ LOCATION",
  hqTitle: "RAK Economic Zone",
  hqAddress: "Al Hamra Industrial Zone-FZ, Ras Al Khaimah, United Arab Emirates",
  contactLabel: "DIRECT CONTACT",
  contactEmail: "office@cryptonexis.com",
  placeholders: {
    name: "Full Name",
    email: "Institutional Email",
    subject: "Subject of Inquiry",
    message: "Brief Summary of Project/Inquiry",
  },
  successMessage:
    "Thank you — our institutional relations team will be in touch shortly.",
  errorMessage: "Something went wrong. Please try again.",
};

export const projectsPageSections = [
  section("projectsHero", 0, projectsHeroData),
  section("projectsGrid", 1, projectsGridData),
  section("projectsIntegrity", 2, projectsIntegrityData),
  section("projectsPartners", 3, projectsPartnersData),
];

export const contactPageSections = [
  section("contactInquiry", 0, contactInquiryData),
];
