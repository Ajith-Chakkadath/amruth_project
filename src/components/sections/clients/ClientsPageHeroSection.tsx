import type { z } from "zod";
import type { clientsPageHeroDataSchema } from "@/schemas/sections";
import { adamClinicClientsPageHeroDefaults } from "@/data/adam-clinic-clients-sections";

type Content = z.infer<typeof clientsPageHeroDataSchema>;

function CertCheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      width="20"
      height="20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="9" fill="currentColor" />
      <path
        d="M6.5 10.2 8.6 12.3 13.5 7.4"
        stroke="#fff"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ClientsPageHeroSection({ content }: { content: Content }) {
  const badge = content.badge?.trim() || adamClinicClientsPageHeroDefaults.badge;
  const titleLead = content.titleLead?.trim() || adamClinicClientsPageHeroDefaults.titleLead;
  const titleHighlight =
    content.titleHighlight?.trim() || adamClinicClientsPageHeroDefaults.titleHighlight;
  const titleAfter = content.titleAfter?.trim() || adamClinicClientsPageHeroDefaults.titleAfter;
  const description = content.description?.trim() || adamClinicClientsPageHeroDefaults.description;
  const backgroundImage =
    content.backgroundImage?.trim() || adamClinicClientsPageHeroDefaults.backgroundImage;
  const certifications =
    content.certifications?.length > 0
      ? content.certifications
      : adamClinicClientsPageHeroDefaults.certifications;

  const bgStyle = backgroundImage
    ? { backgroundImage: `url(${backgroundImage})` }
    : undefined;

  return (
    <section className="adam-clinic-clients-hero" style={bgStyle}>
      <div className="adam-clinic-clients-hero__overlay" aria-hidden="true" />
      <div className="adam-clinic-clients-hero__shell">
        <div className="adam-clinic-clients-hero__copy">
          <p className="adam-clinic-clients-hero__badge">{badge}</p>
          <h1 className="adam-clinic-clients-hero__title">
            <span className="adam-clinic-clients-hero__title-line">{titleLead}</span>
            <span className="adam-clinic-clients-hero__title-line adam-clinic-clients-hero__title-line--accent">
              {titleHighlight}
            </span>
            <span className="adam-clinic-clients-hero__title-line">{titleAfter}</span>
          </h1>
          <p className="adam-clinic-clients-hero__description">{description}</p>
          <div className="adam-clinic-clients-hero__certs">
            {certifications.map((cert) => (
              <div key={cert.label} className="adam-clinic-clients-hero__cert">
                <CertCheckIcon className="adam-clinic-clients-hero__cert-icon" />
                <span>{cert.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}






