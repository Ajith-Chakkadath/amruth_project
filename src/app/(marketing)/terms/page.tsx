import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro="These terms describe the basic conditions for using the Adam Clinic website."
      sections={[
        { heading: "Website use", body: "Use this website lawfully and provide accurate information when submitting a request." },
        { heading: "Medical information", body: "Website content is general information and does not replace professional medical advice or emergency care." },
        { heading: "Contact", body: "Questions about these terms can be sent to info@adamclinic.com." },
      ]}
    />
  );
}

