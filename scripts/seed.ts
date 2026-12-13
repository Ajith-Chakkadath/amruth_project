/**
 * Seed MongoDB with SiteGlobal, Pages, and an admin user.
 * Run: pnpm seed
 * Requires MONGODB_URI in .env or .env.local
 */
import dotenv from "dotenv";

dotenv.config({ path: ".env" });
dotenv.config({ path: ".env.local", override: true });
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { nanoid } from "nanoid";

import User from "../src/models/User";
import SiteGlobal from "../src/models/SiteGlobal";
import Page from "../src/models/Page";
import {
  defaultApplyNowModal,
  defaultFooterColumns,
  defaultFooterMeta,
  defaultHeaderActions,
  defaultHeaderBrand,
  defaultNavItems,
  defaultPageSeoBySlug,
  defaultSeoDefaults,
} from "../src/data/site-defaults";
import {
  staynexAboutAdvantageDefaults,
  staynexAboutOverviewDefaults,
  theaAboutHeroDefaults,
  theaAboutLeadershipDefaults,
  theaAboutMissionDefaults,
  theaAboutCtaDefaults,
} from "../src/data/staynex-about-sections";
import {
  theaHomeServicesDefaults,
  theaHomeSpecialistsDefaults,
  staynexHomeCtaDefaults,
  theaHomeTestimonialsDefaults,
  theaHomeWhyChooseDefaults,
} from "../src/data/staynex-home-sections";
import {
  theaServicesConsultingHeroDefaults,
  theaServicesConsultingGridDefaults,
  theaServicesConsultingCtaDefaults,
  theaServicesStatsDefaults,
} from "../src/data/staynex-services-sections";
import { theaPropertiesDirectoryDefaults } from "../src/data/staynex-properties-sections";
import { theaContactInquiryDefaults } from "../src/data/staynex-contact-sections";
import {
  theaInvestmentAdvisoryDefaults,
  theaInvestmentMarketInsightsDefaults,
  theaInvestmentRoiOpportunitiesDefaults,
  theaInvestmentStrategiesDefaults,
} from "../src/data/staynex-investment-sections";
import { adamHomeHeroDefaults } from "../src/data/adam-home-page-sections";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("Missing MONGODB_URI");
  process.exit(1);
}

function section(type: string, order: number, data: Record<string, unknown>) {
  return { id: nanoid(), type, order, data };
}

const navItems = defaultNavItems;
const footerColumns = defaultFooterColumns;
const footerMeta = defaultFooterMeta;

const aboutHeroData = { ...theaAboutHeroDefaults };
const aboutOverviewData = { ...staynexAboutOverviewDefaults };
const aboutMissionData = { ...theaAboutMissionDefaults };
const aboutAdvantageData = { ...staynexAboutAdvantageDefaults };
const aboutLeadershipData = { ...theaAboutLeadershipDefaults };
const aboutCtaData = { ...theaAboutCtaDefaults };
const contactInquiryData = { ...theaContactInquiryDefaults };

const homeSections = [
  section("hero", 0, adamHomeHeroDefaults),
  section("homeServicesGrid", 1, theaHomeServicesDefaults),
  section("homeSpecialists", 2, theaHomeSpecialistsDefaults),
  section("homeWhyChoose", 3, theaHomeWhyChooseDefaults),
  section("homeTestimonials", 4, theaHomeTestimonialsDefaults),
  section("cta", 5, staynexHomeCtaDefaults),
];

const aboutSections = [
  section("aboutHero", 0, aboutHeroData),
  section("aboutOverview", 1, aboutOverviewData),
  section("aboutMission", 2, aboutMissionData),
  section("aboutAdvantage", 3, aboutAdvantageData),
  section("aboutLeadership", 4, aboutLeadershipData),
  section("aboutCTA", 5, aboutCtaData),
];

const servicesPageSections = [
  section("servicesConsultingHero", 0, theaServicesConsultingHeroDefaults),
  section("servicesConsultingGrid", 1, theaServicesConsultingGridDefaults),
  section("servicesConsultingCta", 2, theaServicesConsultingCtaDefaults),
  section("servicesStats", 3, theaServicesStatsDefaults),
];

const propertiesPageSections = [
  section("propertiesDirectory", 0, theaPropertiesDirectoryDefaults),
];


const contactPageSections = [
  section("contactInquiry", 0, contactInquiryData),
];

const investmentPageSections = [
  section("investmentAdvisory", 0, theaInvestmentAdvisoryDefaults),
  section("investmentMarketInsights", 1, theaInvestmentMarketInsightsDefaults),
  section("investmentRoiOpportunities", 2, theaInvestmentRoiOpportunitiesDefaults),
  section("investmentStrategies", 3, theaInvestmentStrategiesDefaults),
];

async function main() {
  if (!uri) {
    throw new Error("Missing MONGODB_URI");
  }
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (
    !adminPassword ||
    adminPassword.length < 16 ||
    !/[a-z]/.test(adminPassword) ||
    !/[A-Z]/.test(adminPassword) ||
    !/[0-9]/.test(adminPassword) ||
    !/[^A-Za-z0-9]/.test(adminPassword)
  ) {
    throw new Error(
      "ADMIN_PASSWORD must be at least 16 characters and include upper-case, lower-case, numeric, and special characters",
    );
  }

  await mongoose.connect(uri);
  console.log("Connected to MongoDB");

  const passwordHash = await bcrypt.hash(adminPassword, 12);
  await User.findOneAndUpdate(
    { email: "admin@staynex.com" },
    { $set: { email: "admin@staynex.com", passwordHash } },
    { upsert: true },
  );
  console.log("Admin user seeded.");

  await SiteGlobal.findOneAndUpdate(
    { key: "default" },
    {
      $set: {
        key: "default",
        headerBrand: defaultHeaderBrand,
        navItems,
        footerColumns,
        footerMeta,
        featureFlags: { clientLogos: true },
        applyNowModal: defaultApplyNowModal,
        headerActions: defaultHeaderActions,
        seoDefaults: defaultSeoDefaults,
      },
    },
    { upsert: true },
  );
  console.log("SiteGlobal seeded");

const pages = [
    {
      slug: "home",
      title: "Home",
      sections: homeSections,
      ...defaultPageSeoBySlug.home,
    },
    {
      slug: "about",
      title: "About Us",
      sections: aboutSections,
      ...defaultPageSeoBySlug.about,
    },
    {
      slug: "services",
      title: "Services",
      sections: servicesPageSections,
      ...defaultPageSeoBySlug.services,
    },
    {
      slug: "properties",
      title: "Properties",
      sections: propertiesPageSections,
      ...defaultPageSeoBySlug.properties,
    },
    {
      slug: "contact",
      title: "Contact",
      sections: contactPageSections,
      ...defaultPageSeoBySlug.contact,
    },
    {
      slug: "investment",
      title: "Investment",
      sections: investmentPageSections,
      ...defaultPageSeoBySlug.investment,
    },
  ];

  await Page.deleteMany({
    slug: {
      $nin: [
        "home",
        "about",
        "services",
        "properties",
        "investment",
        "contact",
      ],
    },
  });
  console.log("Removed non-core pages from DB");

  for (const p of pages) {
    const published = structuredClone(p.sections);
    await Page.findOneAndUpdate(
      { slug: p.slug },
      {
        $set: {
          slug: p.slug,
          title: p.title,
          status: "published",
          sections: p.sections,
          publishedSections: published,
          publishedAt: new Date(),
          seoTitle: p.seoTitle,
          seoDescription: p.seoDescription,
        },
      },
      { upsert: true },
    );
    console.log("Page seeded:", p.slug);
  }

  await mongoose.disconnect();
  console.log("Done.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

