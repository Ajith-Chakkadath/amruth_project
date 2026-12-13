import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = { title: "Cookie Policy" };

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      intro="Adam Clinic uses limited cookies and similar technologies to operate and improve this website."
      sections={[
        { heading: "Essential cookies", body: "Some cookies are required for security, authentication, and basic site functionality." },
        { heading: "Analytics and preferences", body: "Where enabled, optional technologies help us understand website use and remember preferences." },
        { heading: "Contact", body: "For questions about cookies, contact info@adamclinic.com." },
      ]}
    />
  );
}

