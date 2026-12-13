"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

const lazyForm = (loader: () => Promise<{ default: ComponentType<any> }>) =>
  dynamic(loader, { ssr: false });

export const IntroSectionForm = lazyForm(() => import("./SectionFormsHomeCore").then((m) => ({ default: m.IntroSectionForm })));
export const ServicesSectionForm = lazyForm(() => import("./SectionFormsHomeCore").then((m) => ({ default: m.ServicesSectionForm })));
export const ServicesAccordionSectionForm = lazyForm(() => import("./SectionFormsHomeCore").then((m) => ({ default: m.ServicesAccordionSectionForm })));
export const ServicesGridSectionForm = lazyForm(() => import("./SectionFormsHomeCore").then((m) => ({ default: m.ServicesGridSectionForm })));
export const WhyChooseSectionForm = lazyForm(() => import("./SectionFormsHomeCore").then((m) => ({ default: m.WhyChooseSectionForm })));
export const InvestmentSectionForm = lazyForm(() => import("./SectionFormsHomeCore").then((m) => ({ default: m.InvestmentSectionForm })));
export const ClientLogosSectionForm = lazyForm(() => import("./SectionFormsHomeCore").then((m) => ({ default: m.ClientLogosSectionForm })));
export const CtaSectionForm = lazyForm(() => import("./SectionFormsHomeCore").then((m) => ({ default: m.CtaSectionForm })));

export const AboutCtaSectionForm = lazyForm(() => import("./SectionFormsHomeExtended").then((m) => ({ default: m.AboutCtaSectionForm })));
export const ContactSectionForm = lazyForm(() => import("./SectionFormsHomeExtended").then((m) => ({ default: m.ContactSectionForm })));
export const ContactHeroSectionForm = lazyForm(() => import("./SectionFormsHomeExtended").then((m) => ({ default: m.ContactHeroSectionForm })));
export const HomeIncubationHighlightSectionForm = lazyForm(() => import("./SectionFormsHomeExtended").then((m) => ({ default: m.HomeIncubationHighlightSectionForm })));
export const IncubationSectionForm = lazyForm(() => import("./SectionFormsHomeExtended").then((m) => ({ default: m.IncubationSectionForm })));

export const GlobalStandardsSectionForm = lazyForm(() => import("./SectionFormsOperational").then((m) => ({ default: m.GlobalStandardsSectionForm })));
export const ServicesHeroSectionForm = lazyForm(() => import("./SectionFormsOperational").then((m) => ({ default: m.ServicesHeroSectionForm })));
export const IndustriesHeroSectionForm = lazyForm(() => import("./SectionFormsOperational").then((m) => ({ default: m.IndustriesHeroSectionForm })));
export const IndustriesGridSectionForm = lazyForm(() => import("./SectionFormsOperational").then((m) => ({ default: m.IndustriesGridSectionForm })));
export const ServicesCtaSectionForm = lazyForm(() => import("./SectionFormsOperational").then((m) => ({ default: m.ServicesCtaSectionForm })));
export const IndustriesCtaSectionForm = lazyForm(() => import("./SectionFormsOperational").then((m) => ({ default: m.IndustriesCtaSectionForm })));
export const ContactInquirySectionForm = lazyForm(() => import("./SectionFormsOperational").then((m) => ({ default: m.ContactInquirySectionForm })));

export const AboutHeroSectionForm = lazyForm(() => import("./SectionFormsAboutCore").then((m) => ({ default: m.AboutHeroSectionForm })));
export const CoursesCatalogSectionForm = lazyForm(() => import("./SectionFormsAboutCore").then((m) => ({ default: m.CoursesCatalogSectionForm })));
export const AboutIntroSectionForm = lazyForm(() => import("./SectionFormsAboutCore").then((m) => ({ default: m.AboutIntroSectionForm })));
export const AboutVisionMissionSectionForm = lazyForm(() => import("./SectionFormsAboutCore").then((m) => ({ default: m.AboutVisionMissionSectionForm })));
export const AboutFrameworkSectionForm = lazyForm(() => import("./SectionFormsAboutCore").then((m) => ({ default: m.AboutFrameworkSectionForm })));
export const AboutAdvantageSectionForm = lazyForm(() => import("./SectionFormsAboutCore").then((m) => ({ default: m.AboutAdvantageSectionForm })));
export const AboutValuesSectionForm = lazyForm(() => import("./SectionFormsAboutCore").then((m) => ({ default: m.AboutValuesSectionForm })));

export const ResearchHubSectionForm = lazyForm(() => import("./SectionFormsAboutExtended").then((m) => ({ default: m.ResearchHubSectionForm })));
export const ServicesLicensingSectionForm = lazyForm(() => import("./SectionFormsAboutExtended").then((m) => ({ default: m.ServicesLicensingSectionForm })));
export const AboutMissionSectionForm = lazyForm(() => import("./SectionFormsAboutExtended").then((m) => ({ default: m.AboutMissionSectionForm })));
export const AboutLeadershipSectionForm = lazyForm(() => import("./SectionFormsAboutExtended").then((m) => ({ default: m.AboutLeadershipSectionForm })));
export const AboutRegulatorySectionForm = lazyForm(() => import("./SectionFormsAboutExtended").then((m) => ({ default: m.AboutRegulatorySectionForm })));

export const ProjectsHeroSectionForm = lazyForm(() => import("./SectionFormsProjects").then((m) => ({ default: m.ProjectsHeroSectionForm })));
export const ProjectsGridSectionForm = lazyForm(() => import("./SectionFormsProjects").then((m) => ({ default: m.ProjectsGridSectionForm })));
export const ProjectsIntegritySectionForm = lazyForm(() => import("./SectionFormsProjects").then((m) => ({ default: m.ProjectsIntegritySectionForm })));
export const ProjectsPartnersSectionForm = lazyForm(() => import("./SectionFormsProjects").then((m) => ({ default: m.ProjectsPartnersSectionForm })));
