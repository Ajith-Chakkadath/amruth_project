import type { SectionType } from "@/types/section";

function defaultSectionData(type: SectionType): Record<string, unknown> {
  switch (type) {
    case "hero":
      return {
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
    case "intro":
      return {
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
    case "globalStandards":
      return {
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
    case "services":
      return {
        eyebrow: "OUR CAPABILITIES",
        title: "CORE PILLARS",
        description:
          "Modular solutions designed to scale with the complexity of your operational demands.",
        backgroundImage: "",
        cards: [
          {
            icon: "security",
            title: "CYBER SECURITY",
            description:
              "Defensive architecture and threat intelligence systems built to withstand the most sophisticated breaches.",
          },
          {
            icon: "online",
            title: "DATA & CLOUD",
            description:
              "High-performance cloud migration and sovereign data warehousing for sensitive enterprise assets.",
          },
          {
            icon: "innovation",
            title: "SOFTWARE & DEV",
            description:
              "Custom enterprise software engineered with a security-first methodology and technical excellence.",
          },
          {
            icon: "corporate",
            title: "CONSULTING",
            description:
              "Strategic advisory and specialized workforce training to foster a culture of technological resilience.",
          },
        ],
      };
    case "whyChoose":
      return {
        title: "",
        subheading: "",
        items: [
          {
            icon: "ShieldCheck",
            title: "END-TO-END SECURITY",
            description:
              "We don't just 'treat' security; we build it into the DNA of every solution. From physical server security to encrypted application layers, your data remains impenetrable.",
            tags: ["ENCRYPTION", "ZERO TRUST", "SOVEREIGN CONTROL"],
          },
          {
            icon: "Sparkles",
            title: "FUTURE-READY TECH",
            description:
              "Anticipating the next decade of digital evolution. Our stacks are built for modularity, ensuring you can integrate AI, Blockchain, and Quantum protocols seamlessly.",
            tags: ["AI-DRIVEN", "EDGE READY", "SCALABLE MESH"],
          },
        ],
      };
    case "clientLogos":
      return {
        eyebrow: "TRUSTED BY INSTITUTIONAL LEADERS",
        logos: ["GLOBAL BANK", "TECH LOGISTICS", "DUBAI URBAN", "GOV SECTOR", "CORE ENERGY"],
      };
    case "cta":
      return {
        title: "SYSTEM DEPLOYMENT STARTS HERE",
        description: "Secure your digital future with the UAE's premier technical architectural firm.",
        action: { label: "BOOK CONSULTATION", href: "/contact" },
      };
    case "servicesHero":
      return {
        title: ["SYSTEM", "ARCHITECTURE"],
        description:
          "Enterprise-grade infrastructure, elite cybersecurity protocols, and bespoke software orchestration.",
      };
    case "servicesGrid":
      return {
        title: "SERVICES",
        description: "Explore our core service lines.",
        filters: ["ALL"],
        cards: [
          {
            category: "CYBERSECURITY",
            title: "CYBERSECURITY",
            description: "Threat protection, hardening, and security operations.",
            features: ["ZERO TRUST", "SOC OPS", "THREAT INTEL"],
            cta: "INQUIRE",
            icon: "security",
          },
        ],
      };
    case "servicesCTA":
      return {
        title: "SECURE YOUR STACK",
        description: "Get a tailored plan for your organization.",
        primaryAction: { label: "INQUIRE", href: "/contact" },
        secondaryAction: { label: "ABOUT US", href: "/about" },
      };
    case "projectsHero":
      return {
        eyebrow: "INSTITUTIONAL PORTFOLIO",
        titleLines: ["Strategic Digital", "Assets & NFT", "Infrastructure"],
        description:
          "Archiving the evolution of institutional-grade tokenization and distributed ledger deployments across the MENA region.",
      };
    case "projectsGrid":
      return {
        items: [
          {
            category: "Real Estate",
            title: "RAK Waterfront Series",
            image: "/projects/rak-waterfront.jpg",
          },
          {
            category: "Protocol",
            title: "Ledger Identity V.2",
            image: "/projects/ledger-identity.jpg",
          },
          {
            category: "Finance",
            title: "Sovereign Debt Tokens",
            image: "/projects/sovereign-debt.jpg",
          },
          {
            category: "Logistics",
            title: "Supply Chain Registry",
            image: "/projects/supply-chain.jpg",
          },
          {
            category: "Governance",
            title: "Citizen DAO Protocol",
            image: "/projects/citizen-dao.jpg",
          },
          {
            category: "Luxury",
            title: "Heritage Asset Vault",
            image: "/projects/heritage-vault.jpg",
          },
        ],
      };
    case "projectsIntegrity":
      return {
        heading: "Institutional Integrity by Design",
        description:
          "Cryptonexis operates at the intersection of regulatory compliance and technological frontier, ensuring each partnership is built on a foundation of absolute transparency.",
        items: [
          {
            icon: "badgeCheck",
            title: "Licensed and compliant",
            description: "Operating under strict UAE regulatory frameworks and governance standards.",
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
    case "projectsPartners":
      return {
        formTitle: "Connect with our Partners",
        submitLabel: "SEND INQUIRY",
        mapImage: "/projects/rak-map.jpg",
        hqLabel: "HQ LOCATION",
        hqTitle: "RAK Economic Zone",
        hqAddress: "Al Hamra Industrial Zone-FZ, Ras Al Khaimah, United Arab Emirates",
        contactLabel: "DIRECT CONTACT",
        contactEmail: "office@cryptonexis.com",
      };
    case "servicesLicensing":
      return {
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
        ],
        complianceNotice:
          "CRYPTONEXIS LIMITED OPERATES UNDER STRICT COMPLIANCE MANDATES AS REQUIRED BY UAE RAK ECONOMIC ZONE REGULATIONS. ALL ASSET MINTING PROTOCOLS ARE AUDITED QUARTERLY FOR STRUCTURAL INTEGRITY.",
      };
    case "aboutHero":
      return {
        eyebrow: "ESTABLISHED 2024",
        titleLines: ["Institutional", "Integrity", "By Design"],
        sideCopy:
          "A digital environment where quiet authority meets architectural precision. We build for the long term.",
        description:
          "Cryptonexis Limited is a Company Limited by Shares based in Ras Al Khaimah, UAE. The company is licensed by RAK Digital Assets Oasis to carry out NFT creation and NFT issuance.",
        image: "/home/hero-building.jpg",
      };
    case "aboutMission":
      return {
        label: "OUR MISSION",
        headlineLead: "Architecting the future of regulated digital assets through",
        headlineBold: "uncompromising technical rigor and institutional transparency.",
        description:
          "Cryptonexis Limited bridges the gap between traditional finance and decentralized innovation.",
        pillars: [
          { title: "CORE PHILOSOPHY", description: "Precision over hype." },
          { title: "TARGET HORIZON", description: "Securing generational wealth through advanced custody protocols." },
        ],
      };
    case "aboutLeadership":
      return {
        title: "EXECUTIVE LEADERSHIP",
        asideLabel: "THE GOVERNANCE BOARD",
        members: [
          {
            name: "MARCUS THORNE",
            role: "CHIEF EXECUTIVE OFFICER",
            bio: "Former Lead Architect at Swiss Global Assets.",
            image: "/about/leader-1.jpg",
          },
        ],
      };
    case "aboutRegulatory":
      return {
        badge: "LICENSING & REGULATORY COMPLIANCE",
        title: "REGULATED ENTITY STATUS",
        description: "Cryptonexis Limited operates under strict oversight within the UAE's digital economy.",
        stats: [
          { value: "RAK ICC", label: "JURISDICTION AUTHORITY" },
          { value: "UAE AML-CFT", label: "GLOBAL STANDARDS ADHERENCE" },
        ],
        cardTitle: "INSTITUTIONAL GUARDRAILS",
        cardItems: ["Periodic independent security and financial audits."],
      };
    case "aboutVisionMission":
      return {
        items: [
          {
            title: "VISION",
            description: "Build resilient infrastructure for a secure digital future.",
            accentColor: "#4ad9ff",
          },
          {
            title: "MISSION",
            description: "Deliver security-first engineering with measurable outcomes.",
            accentColor: "#41ef54",
          },
        ],
      };
    case "aboutFramework":
      return {
        title: "SECURITY FRAMEWORK",
        description: "A practical approach to governance, resilience, and delivery.",
        pillars: [{ letter: "A", title: "ASSESS", description: "Audit, map, and baseline risk." }],
      };
    case "aboutAdvantage":
      return {
        eyebrow: "WHY US",
        title: ["SECURITY", "BY DESIGN"],
        description: "We ship with operational discipline and measurable controls.",
        points: ["Risk-led planning", "Secure delivery pipelines", "Continuous monitoring"],
        image: "/home/headquarters.png",
      };
    case "aboutValues":
      return {
        title: "COMPLIANCE AND\nCERTIFICATIONS",
        description:
          "Cryptonexis Limited operates under strict oversight within the UAE's digital economy, aligned with regulatory and institutional security standards.",
        region: "DUBAI, UNITED ARAB EMIRATES",
        items: [
          { title: "DUBAI\nLICENSED", description: "Fully registered and regulated by Dubai authorities.", icon: "Award" },
          { title: "ISO\nCERTIFIED", description: "Aligned to ISO 27001 security management standards.", icon: "ShieldCheck" },
          { title: "NIST\nFRAMEWORK", description: "Mapped to NIST for enterprise-grade risk controls.", icon: "Shield" },
        ],
      };
    case "aboutCTA":
      return {
        title: ["BUILD ON", "CERTAINTY"],
        description:
          "Connect with our institutional relations team to discuss your digital asset strategy under our regulated framework.",
        primaryAction: { label: "CONTACT RELATIONS", href: "/contact" },
        secondaryAction: { label: "VIEW LICENSING", href: "/services" },
      };
    case "contactInquiry":
      return {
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
          mapImage: "/contact/uae-map.jpg",
          linkLabel: "OPEN REGIONAL GRID →",
          linkHref: "https://maps.google.com/?q=RAK+Economical+Zone",
        },
      };
    default:
      return {};
  }
}

export { defaultSectionData };
