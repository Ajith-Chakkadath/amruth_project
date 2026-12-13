import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="Adam Clinic respects your privacy and handles personal information responsibly."
      sections={[
        { heading: "Information we collect", body: "We collect information you provide when requesting an appointment or contacting the clinic, together with limited technical information needed to operate the website." },
        { heading: "How we use information", body: "We use submitted information to respond to requests, provide services, maintain records, and protect the website." },
        { heading: "Contact", body: "For privacy questions, contact info@adamclinic.com." },
      ]}
    />
  );
}

