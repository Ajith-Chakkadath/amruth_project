/** Default content for Staynex investment page sections. */

export const theaInvestmentAdvisoryDefaults = {
  eyebrow: "INVESTMENT ADVISORY",
  title: "Elite Real Estate Capital Deployment",
  description:
    "Bespoke portfolio management for high-net-worth individuals and institutional investors. We identify undervalued assets and drive sustainable alpha in global markets.",
  ctaLabel: "Book Investment Consultation",
  ctaHref: "/contact",
  image:
    "/properties/prop5.jpg",
  stats: [
    {
      label: "ASSETS UNDER MANAGEMENT",
      value: "$1.24B+",
      trend: "+12.4% YoY",
      trendIcon: "up" as const,
    },
    {
      label: "AVERAGE PORTFOLIO ROI",
      value: "14.85%",
      trend: "+2.1% Alpha",
      trendIcon: "up" as const,
    },
    {
      label: "GLOBAL MARKET REACH",
      value: "22 Cities",
      trend: "Tier 1 Hubs",
      trendIcon: "globe" as const,
    },
  ],
};

export const theaInvestmentMarketInsightsDefaults = {
  title: "Market Insights",
  description: "Quarterly analysis of prime real estate appreciation trends.",
  cards: [
    {
      title: "Prime Property Appreciation",
      badge: "Strong Buy",
      badgeVariant: "positive" as const,
      mainValue: "+18%",
      chartType: "line" as const,
      points: [
        { label: "2020", value: 42 },
        { label: "2021", value: 55 },
        { label: "2022", value: 48 },
        { label: "2023", value: 72 },
        { label: "2024 (PROJ)", value: 88 },
      ],
    },
    {
      title: "Quarterly Market Volume",
      badge: "Active Growth",
      badgeVariant: "neutral" as const,
      mainValue: "$450M",
      chartType: "bar" as const,
      points: [
        { label: "Q1", value: 72 },
        { label: "Q2", value: 85 },
        { label: "Q3", value: 78 },
        { label: "Q4", value: 92 },
      ],
    },
  ],
};

export const theaInvestmentRoiOpportunitiesDefaults = {
  title: "ROI Opportunities",
  description: "Targeted high-yield sectors for the current fiscal cycle.",
  items: [
    {
      category: "COMMERCIAL",
      title: "Premium Office",
      yieldLabel: "Est. Yield: 7.2% - 9.5%",
      image:
        "/about/High rise city buildings.png",
      href: "/contact",
    },
    {
      category: "RESIDENTIAL",
      title: "Multi-Family Hubs",
      yieldLabel: "Est. Yield: 5.8% - 8.5%",
      image:
        "/properties/prop2.jpg",
      href: "/contact",
    },
    {
      category: "LOGISTICS",
      title: "Last-Mile Centers",
      yieldLabel: "Est. Yield: 8.5% - 11.2%",
      image:
        "/properties/prop3.jpg",
      href: "/contact",
    },
    {
      category: "HOSPITALITY",
      title: "Resort Portfolios",
      yieldLabel: "Est. Yield: 10% - 13.5%",
      image:
        "/properties/prop4.jpg",
      href: "/contact",
    },
  ],
};

export const theaInvestmentStrategiesDefaults = {
  title: "Investment Strategies",
  items: [
    {
      icon: "shield" as const,
      title: "Capital Preservation",
      description:
        "Focus on low-risk, prime assets in core metropolitan areas to ensure long-term wealth stability and steady cash flow.",
    },
    {
      icon: "growth" as const,
      title: "Growth & Value-Add",
      description:
        "Identifying under-managed properties where strategic renovation or operational optimization can unlock massive equity.",
    },
    {
      icon: "rocket" as const,
      title: "Opportunistic Equity",
      description:
        "Leveraging market inefficiencies and distressed assets for high-risk, high-reward capital appreciation cycles.",
    },
  ],
  ctaAvatars: [
    "/about/leader-1.jpg",
    "/about/leader-1.jpg",
    "/about/leader-2.jpg",
  ],
  ctaText: "Join 500+ institutional investors securing their future.",
  ctaButtonLabel: "Book Investment Consultation",
  ctaButtonHref: "/contact",
};
