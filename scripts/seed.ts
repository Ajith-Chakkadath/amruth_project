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
  defaultPageSeoBySlug,
  defaultSeoDefaults,
  defaultFaviconSrc,
} from "../src/data/site-defaults";
import {
  adamClinicAboutHeroDefaults,
  adamClinicAboutLeadershipDefaults,
  adamClinicAboutMissionDefaults,
  adamClinicAboutRegulatoryDefaults,
  adamClinicAboutCtaDefaults,
} from "../src/data/adam-clinic-about-sections";
import {
  adamClinicHomeServicesDefaults,
  adamClinicHomeSpecialistsDefaults,
  adamClinicHomeTestimonialsDefaults,
  adamClinicHomeWhyChooseDefaults,
} from "../src/data/adam-clinic-home-sections";
import {
  adamClinicServicesPageHeroDefaults,
  adamClinicServicesProductCatalogDefaults,
  adamClinicServicesPageCtaDefaults,
} from "../src/data/adam-clinic-services-sections";
import { adamClinicDoctorsDirectoryDefaults } from "../src/data/adam-clinic-doctors-sections";
import { adamClinicAppointmentBookingDefaults } from "../src/data/adam-clinic-appointments-sections";
import { adamClinicContactInquiryDefaults } from "../src/data/adam-clinic-contact-sections";
import { adamHomeHeroDefaults } from "../src/data/adam-home-page-sections";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("Missing MONGODB_URI");
  process.exit(1);
}

function section(type: string, order: number, data: Record<string, unknown>) {
  return { id: nanoid(), type, order, data };
}

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Doctors", href: "/doctors" },
  { label: "Appointments", href: "/appointments" },
  { label: "Contact Us", href: "/contact" },
];
const footerColumns = defaultFooterColumns;
const footerMeta = defaultFooterMeta;

const aboutHeroData = { ...adamClinicAboutHeroDefaults };
const aboutMissionData = {
  sectionTitle: adamClinicAboutMissionDefaults.sectionTitle,
  sectionDescription: adamClinicAboutMissionDefaults.sectionDescription,
  cards: adamClinicAboutMissionDefaults.cards,
};
const aboutRegulatoryData = { ...adamClinicAboutRegulatoryDefaults };
const aboutLeadershipData = { ...adamClinicAboutLeadershipDefaults };
const aboutCtaData = { ...adamClinicAboutCtaDefaults };
const contactInquiryData = { ...adamClinicContactInquiryDefaults };

const homeSections = [
  section("hero", 0, adamHomeHeroDefaults),
  section("homeServicesGrid", 1, adamClinicHomeServicesDefaults),
  section("homeWhyChoose", 2, adamClinicHomeWhyChooseDefaults),
  section("homeSpecialists", 3, adamClinicHomeSpecialistsDefaults),
  section("homeTestimonials", 4, adamClinicHomeTestimonialsDefaults),
];

const aboutSections = [
  section("aboutHero", 0, aboutHeroData),
  section("aboutMission", 1, aboutMissionData),
  section("aboutRegulatory", 2, aboutRegulatoryData),
  section("aboutLeadership", 3, aboutLeadershipData),
  section("aboutCTA", 4, aboutCtaData),
];

const servicesPageSections = [
  section("servicesPageHero", 0, adamClinicServicesPageHeroDefaults),
  section("servicesProductCatalog", 1, adamClinicServicesProductCatalogDefaults),
  section("servicesPageCta", 2, adamClinicServicesPageCtaDefaults),
];

const doctorsPageSections = [
  section("doctorsDirectory", 0, adamClinicDoctorsDirectoryDefaults),
];

const appointmentsPageSections = [
  section("appointmentBooking", 0, adamClinicAppointmentBookingDefaults),
];

const contactPageSections = [
  section("contactInquiry", 0, contactInquiryData),
];

async function main() {
  if (!uri) {
    throw new Error("Missing MONGODB_URI");
  }
  await mongoose.connect(uri);
  console.log("Connected to MongoDB");
  const destructiveReset =
    process.argv.includes("--reset") || process.env.CONFIRM_DESTRUCTIVE === "1";

  const adminPassword = process.env.ADMIN_PASSWORD?.trim();
  if (!adminPassword || adminPassword.length < 16) {
    throw new Error("ADMIN_PASSWORD must be set and contain at least 16 characters");
  }
  const adminEmail = "admin@adamclinic.com";
  const existingAdmin = await User.findOne({ email: adminEmail }).select("_id").lean();

  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await User.create({ email: adminEmail, passwordHash, role: "admin" });
    console.log("Created admin user: admin@adamclinic.com");
  } else if (destructiveReset) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await User.updateOne({ email: adminEmail }, { $set: { passwordHash, role: "admin" } });
    console.log("Reset admin password for admin@adamclinic.com");
  } else {
    console.log("Preserved existing admin password for admin@adamclinic.com");
  }

  const siteGlobalSeed = {
    key: "default",
    headerBrand: defaultHeaderBrand,
    navItems,
    footerColumns,
    footerMeta,
    featureFlags: { clientLogos: true },
    applyNowModal: defaultApplyNowModal,
    headerActions: defaultHeaderActions,
    seoDefaults: defaultSeoDefaults,
    faviconSrc: defaultFaviconSrc,
  };
  await SiteGlobal.findOneAndUpdate(
    { key: "default" },
    destructiveReset ? { $set: siteGlobalSeed } : { $setOnInsert: siteGlobalSeed },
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
      slug: "doctors",
      title: "Doctors",
      sections: doctorsPageSections,
      ...defaultPageSeoBySlug.doctors,
    },
    {
      slug: "appointments",
      title: "Appointments",
      sections: appointmentsPageSections,
      ...defaultPageSeoBySlug.appointments,
    },
    {
      slug: "contact",
      title: "Contact",
      sections: contactPageSections,
      ...defaultPageSeoBySlug.contact,
    },
  ];

  if (destructiveReset) {
    await Page.deleteMany({
      slug: {
        $nin: ["home", "about", "services", "doctors", "appointments", "contact"],
      },
    });
    console.log("Removed non-core pages from DB");
  } else {
    console.log("Preserved existing pages; use --reset or CONFIRM_DESTRUCTIVE=1 to overwrite");
  }

  for (const p of pages) {
    const published = structuredClone(p.sections);
    await Page.findOneAndUpdate(
      { slug: p.slug },
      destructiveReset
        ? {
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
          }
        : {
            $setOnInsert: {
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



