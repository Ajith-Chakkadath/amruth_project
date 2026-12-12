/**
 * Seed MongoDB with SiteGlobal, pages, and an admin user.
 * Run: pnpm seed
 * Requires MONGODB_URI, ADMIN_EMAIL, and ADMIN_PASSWORD in .env or .env.local.
 */
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

import User from "../src/models/User";
import SiteGlobal from "../src/models/SiteGlobal";
import Page from "../src/models/Page";
import {
  aboutSections,
  contactPageSections,
  footerColumns,
  footerMeta,
  homeSections,
  navItems,
  projectsPageSections,
  servicesPageSections,
} from "./seed-data";
import { defaultApplyNowModal } from "../src/data/site-defaults";

dotenv.config({ path: ".env" });
dotenv.config({ path: ".env.local", override: true });

const resetSeed =
  process.env.SEED_RESET === "1" || process.argv.includes("--reset") || process.argv.includes("--force");

const pages = [
  {
    slug: "home",
    title: "Home",
    sections: homeSections,
    seoTitle: "CRYPTONEXIS LIMITED | Licensed NFT Creator and Issuer",
    seoDescription:
      "Cryptonexis Limited — RAK Economic Zone licensed NFT creation and issuance for institutional digital assets in the UAE.",
  },
  {
    slug: "about",
    title: "About Us",
    sections: aboutSections,
    seoTitle: "About Us",
    seoDescription:
      "Learn about Cryptonexis Limited — institutional integrity, executive leadership, and regulated digital asset issuance in the UAE.",
  },
  {
    slug: "services",
    title: "Services",
    sections: servicesPageSections,
    seoTitle: "Services",
    seoDescription:
      "Institutional NFT creation and issuance services, licensing authority, and regulated digital asset infrastructure from Cryptonexis Limited.",
  },
  {
    slug: "projects",
    title: "Projects",
    sections: projectsPageSections,
    seoTitle: "Projects",
    seoDescription:
      "Institutional digital asset and NFT infrastructure portfolio — tokenization and distributed ledger deployments across the MENA region.",
  },
  {
    slug: "contact",
    title: "Contact",
    sections: contactPageSections,
    seoTitle: "Contact",
    seoDescription:
      "Contact Cryptonexis Limited for institutional digital asset inquiries, RAK Economic Zone headquarters, and partnership channels.",
  },
];

async function main() {
  const uri = process.env.MONGODB_URI?.trim();
  const adminEmail = process.env.ADMIN_EMAIL?.trim();
  const adminPassword = process.env.ADMIN_PASSWORD?.trim();

  if (!uri) throw new Error("Missing MONGODB_URI");
  if (!adminEmail) throw new Error("Missing ADMIN_EMAIL");
  if (!adminPassword) throw new Error("Missing ADMIN_PASSWORD");

  await mongoose.connect(uri);
  console.log("Connected to MongoDB");
  console.log(resetSeed ? "Seed mode: reset" : "Seed mode: bootstrap (existing data is preserved)");

  const existingAdmin = await User.exists({ email: adminEmail });
  if (!existingAdmin) {
    await User.create({
      email: adminEmail,
      passwordHash: await bcrypt.hash(adminPassword, 12),
    });
    console.log(`Admin user created: ${adminEmail}`);
  } else {
    console.log(`Admin user already exists: ${adminEmail}`);
  }

  const siteGlobalPayload = {
    key: "default",
    headerBrand: "CRYPTONEXIS LIMITED",
    navItems,
    footerColumns,
    footerMeta: {
      ...footerMeta,
      ctaLabel: "REQUEST CREDENTIALS",
      ctaHref: "/contact",
    },
    logoSrc: "/home/logo.png",
    featureFlags: { clientLogos: true },
    applyNowModal: defaultApplyNowModal,
    seoDefaults: {
      defaultTitle: "CRYPTONEXIS LIMITED",
      defaultDescription:
        "Cryptonexis Limited — RAK Economic Zone licensed NFT creator and issuer for institutional digital asset creation, issuance, and compliance-first advisory.",
    },
  };

  await SiteGlobal.findOneAndUpdate(
    { key: "default" },
    resetSeed ? { $set: siteGlobalPayload } : { $setOnInsert: siteGlobalPayload },
    { upsert: true },
  );
  console.log("SiteGlobal seeded");

  if (resetSeed) {
    await Page.deleteMany({ slug: { $nin: pages.map((page) => page.slug) } });
    console.log("Removed non-core pages from DB");
  }

  for (const page of pages) {
    const publishedSections = structuredClone(page.sections);
    const pagePayload = {
      slug: page.slug,
      title: page.title,
      status: "published",
      sections: page.sections,
      publishedSections,
      publishedAt: new Date(),
      seoTitle: page.seoTitle,
      seoDescription: page.seoDescription,
    };
    await Page.findOneAndUpdate(
      { slug: page.slug },
      resetSeed ? { $set: pagePayload } : { $setOnInsert: pagePayload },
      { upsert: true },
    );
    console.log(resetSeed ? "Page reset:" : "Page ensured:", page.slug);
  }

  console.log("Done.");
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : "Seed failed");
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
