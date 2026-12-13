import type { PageSection } from "@/types/section";
import HeroSection from "./home/HeroSection";
import IntroSection from "./home/IntroSection";
import ServicesSection from "./services/ServicesSection";
import ServicesGridSection from "./services/ServicesGridSection";
import ServicesAccordionSection from "./services/ServicesAccordionSection";
import WhyChooseSection from "./home/WhyChooseSection";
import ClientLogosSection from "./home/ClientLogosSection";
import CtaSection from "./home/CtaSection";
import HomeAboutSection from "./home/HomeAboutSection";
import HomeServicesGridSection from "./home/HomeServicesGridSection";
import HomeProductCategoriesSection from "./home/HomeProductCategoriesSection";
import HomeTrustedBySection from "./home/HomeTrustedBySection";
import HomeQuickInquirySection from "./home/HomeQuickInquirySection";
import HomeWhyChooseSection from "./home/HomeWhyChooseSection";
import HomeSpecialistsSection from "./home/HomeSpecialistsSection";
import HomeTestimonialsSection from "./home/HomeTestimonialsSection";
import GlobalStandardsSection from "./home/Globalstandardsection";
import ContactBlockSection from "./contact/ContactBlockSection";
import ContactHeroSection from "./contact/ContactHeroSection";
import AboutHeroSection from "./about/AboutHeroSection";
import AboutMissionSection from "./about/AboutMissionSection";
import AboutLeadershipSection from "./about/AboutLeadershipSection";
import AboutRegulatorySection from "./about/AboutRegulatorySection";
import AboutInquirySection from "./about/AboutInquirySection";
import AboutVisionMissionSection from "./about/AboutVisionMissionSection";
import AboutAdvantageSection from "./about/AboutAdvantageSection";
import AboutValuesSection from "./about/AboutValuesSection";
import ContactInquirySection from "./contact/ContactInquirySection";
import AboutOverviewSection from "./about/AboutOverviewSection";
import AboutFrameworkSection from "./about/AboutFrameworkSection";
import AboutCta from "./about/AboutCta";
import AboutFooterSection from "./about/AboutFooterSection";
import ServicesSectionCta from "./services/ServicesSectionCta";
import ServicesHeroSection from "./services/ServicesHeroSection";
import ServicesLicensingSection from "./services/ServicesLicensingSection";
import ServicesPageHeroSection from "./services/ServicesPageHeroSection";
import ServicesCapabilityCardsSection from "./services/ServicesCapabilityCardsSection";
import ServicesSpecializedSection from "./services/ServicesSpecializedSection";
import ServicesProductCatalogSection from "./services/ServicesProductCatalogSection";
import ServicesPageCtaSection from "./services/ServicesPageCtaSection";
import ServicesConsultingHeroSection from "./services/ServicesConsultingHeroSection";
import ServicesConsultingGridSection from "./services/ServicesConsultingGridSection";
import ServicesConsultingCtaSection from "./services/ServicesConsultingCtaSection";
import ServicesStatsSection from "./services/ServicesStatsSection";
import PropertiesDirectorySection from "./properties/PropertiesDirectorySection";
import InvestmentAdvisorySection from "./investment/InvestmentAdvisorySection";
import InvestmentMarketInsightsSection from "./investment/InvestmentMarketInsightsSection";
import InvestmentRoiOpportunitiesSection from "./investment/InvestmentRoiOpportunitiesSection";
import InvestmentStrategiesSection from "./investment/InvestmentStrategiesSection";
import ServicesRegulatorySection from "./services/ServicesRegulatorySection";
import ServicesFooterSection from "./services/ServicesFooterSection";
export default function SectionRenderer({
  pageSlug,
  section,
  featureFlags,
}: {
  pageSlug: string;
  section: PageSection;
  featureFlags?: Record<string, boolean>;
}) {
  const normalizedType =
    (section.type as string) === "industrieshero"
      ? "industriesHero"
      : (section.type as string) === "industriesgrid"
        ? "industriesGrid"
        : (section.type as string) === "industriescta"
          ? "industriesCta"
            : (section.type as string) === "servicesgrid"
              ? "servicesGrid"
              : (section.type as string) === "servicesaccordion"
                ? "servicesAccordion"
              : (section.type as string) === "servicescta"
                ? "servicesCTA"
                : (section.type as string) === "serviceslicensing"
                  ? "servicesLicensing"
                  : (section.type as string) === "projectshero"
                    ? "projectsHero"
                    : (section.type as string) === "projectsgrid"
                      ? "projectsGrid"
                      : (section.type as string) === "projectsintegrity"
                        ? "projectsIntegrity"
                        : (section.type as string) === "projectspartners"
                          ? "projectsPartners"
                          : (section.type as string) === "aboutoverview"
                  ? "aboutOverview"
            : section.type;

  if (normalizedType === "clientLogos" && featureFlags?.clientLogos === false) {
    return null;
  }

  switch (normalizedType) {
    case "hero":
      return (
        <HeroSection
          content={section.data as never}
          pageSlug={pageSlug}
          anchorId={pageSlug === "home" ? "home" : undefined}
        />
      );
    case "intro":
      return (
        <IntroSection
          content={section.data as never}
          anchorId={pageSlug === "home" ? "services" : undefined}
        />
      );
    case "services":
      return <ServicesSection content={section.data as never} />;

    case "globalStandards":
      return <GlobalStandardsSection content={section.data as never} />;
    case "homeAbout":
      return (
        <HomeAboutSection
          content={section.data as never}
          anchorId={pageSlug === "home" ? "about" : undefined}
        />
      );
    case "homeServicesGrid":
      return (
        <HomeServicesGridSection
          content={section.data as never}
          anchorId={pageSlug === "home" ? "services" : undefined}
        />
      );
    case "homeSpecialists":
      return (
        <HomeSpecialistsSection
          content={section.data as never}
          anchorId={pageSlug === "home" ? "featured-properties" : undefined}
        />
      );
    case "homeProductCategories":
      return (
        <HomeProductCategoriesSection
          content={section.data as never}
          anchorId={pageSlug === "home" ? "products" : undefined}
        />
      );
    case "homeTrustedBy":
      return (
        <HomeTrustedBySection
          content={section.data as never}
          anchorId={pageSlug === "home" ? "clients" : undefined}
        />
      );
    case "homeQuickInquiry":
      return (
        <HomeQuickInquirySection
          content={section.data as never}
          anchorId={pageSlug === "home" ? "contact" : undefined}
        />
      );
    case "homeWhyChoose":
      return <HomeWhyChooseSection content={section.data as never} />;
    case "homeTestimonials":
      return (
        <HomeTestimonialsSection
          content={section.data as never}
          anchorId={pageSlug === "home" ? "testimonials" : undefined}
        />
      );

    case "whyChoose":
      return <WhyChooseSection content={section.data as never} />;
    case "clientLogos":
      return <ClientLogosSection content={section.data as never} />;
    case "cta":
      if (pageSlug === "about") {
        return <AboutCta content={section.data as never} />;
      }
      return (
        <CtaSection
          content={section.data as never}
          anchorId={pageSlug === "contact" ? undefined : "contact"}
        />
      );
    case "contact":
      return <ContactBlockSection content={section.data as never} />;
    case "contactHero":
      return <ContactHeroSection content={section.data as never} />;
    case "contactInquiry":
      return <ContactInquirySection content={section.data as never} />;
    case "servicesHero":
      return <ServicesHeroSection content={section.data as never} />;
    case "servicesAccordion":
      return <ServicesAccordionSection content={section.data as never} />;
    case "servicesGrid":
      return <ServicesGridSection content={section.data as never} />;
    case "servicesCTA":
      return <ServicesSectionCta content={section.data as never}/>;
    case "servicesLicensing":
      return <ServicesLicensingSection content={section.data as never} />;
    case "servicesPageHero":
      return <ServicesPageHeroSection content={section.data as never} />;
    case "servicesCapabilityCards":
      return <ServicesCapabilityCardsSection content={section.data as never} />;
    case "servicesSpecialized":
      return <ServicesSpecializedSection content={section.data as never} />;
    case "servicesProductCatalog":
      return <ServicesProductCatalogSection content={section.data as never} />;
    case "servicesPageCta":
      return <ServicesPageCtaSection content={section.data as never} />;
    case "servicesConsultingHero":
      return <ServicesConsultingHeroSection content={section.data as never} />;
    case "servicesConsultingGrid":
      return <ServicesConsultingGridSection content={section.data as never} />;
    case "servicesConsultingCta":
      return <ServicesConsultingCtaSection content={section.data as never} />;
    case "servicesStats":
      return <ServicesStatsSection content={section.data as never} />;
    case "doctorsDirectory":
      return null;
    case "propertiesDirectory":
      return <PropertiesDirectorySection content={section.data as never} />;
    case "investment":
      return <InvestmentAdvisorySection content={section.data as never} />;
    case "investmentAdvisory":
      return <InvestmentAdvisorySection content={section.data as never} />;
    case "investmentMarketInsights":
      return <InvestmentMarketInsightsSection content={section.data as never} />;
    case "investmentRoiOpportunities":
      return <InvestmentRoiOpportunitiesSection content={section.data as never} />;
    case "investmentStrategies":
      return <InvestmentStrategiesSection content={section.data as never} />;
    case "appointmentBooking":
      return null;
    case "servicesRegulatory":
      return <ServicesRegulatorySection content={section.data as never} />;
    case "servicesFooter":
      return <ServicesFooterSection content={section.data as never} />;
    case "clientsPageHero":
    case "clientsSectors":
    case "clientsCompliance":
    case "clientsTrustedBy":
    case "clientsPartnerCta":
    case "productsCatalogShowcase":
    case "productsFooter":
      return null;
    case "aboutHero":
      return <AboutHeroSection content={section.data as never} />;
    case "aboutMission":
      return <AboutMissionSection content={section.data as never} />;
    case "aboutLeadership":
      return <AboutLeadershipSection content={section.data as never} />;
    case "aboutRegulatory":
      return <AboutRegulatorySection content={section.data as never} />;
    case "aboutInquiry":
      return <AboutInquirySection content={section.data as never} />;
    case "aboutFooter":
      return <AboutFooterSection content={section.data as never} />;
    case "aboutOverview":
      return <AboutOverviewSection content={section.data as never} />;
    case "aboutIntro":
      return <AboutOverviewSection content={section.data as never} />;
    case "aboutVisionMission":
      return <AboutVisionMissionSection content={section.data as never} />;
    case "aboutFramework":
      return <AboutFrameworkSection content={section.data as never} />;
    case "aboutAdvantage":
      return <AboutAdvantageSection content={section.data as never} />;
    case "aboutValues":
      return <AboutValuesSection content={section.data as never} />;
    case "aboutCTA":
      return <AboutCta content={section.data as never} />;
    case "projectsHero":
    case "projectsGrid":
    case "projectsIntegrity":
    case "projectsPartners":
      return null;
    default:
      return null;
  }
}
