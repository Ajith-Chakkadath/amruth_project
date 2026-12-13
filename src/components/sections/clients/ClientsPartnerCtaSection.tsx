import Link from "next/link";
import type { z } from "zod";
import type { clientsPartnerCtaDataSchema } from "@/schemas/sections";
import { adamClinicClientsPartnerCtaDefaults } from "@/data/adam-clinic-clients-sections";

type Content = z.infer<typeof clientsPartnerCtaDataSchema>;

function CtaButton({
  label,
  href,
  variant,
}: {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}) {
  const className =
    variant === "primary"
      ? "adam-clinic-clients-cta__btn adam-clinic-clients-cta__btn--primary"
      : "adam-clinic-clients-cta__btn adam-clinic-clients-cta__btn--secondary";
  const isExternal = href.startsWith("http");

  if (isExternal) {
    return (
      <a className={className} href={href} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    );
  }

  return (
    <Link className={className} href={href}>
      {label}
    </Link>
  );
}

export default function ClientsPartnerCtaSection({ content }: { content: Content }) {
  const title = content.title?.trim() || adamClinicClientsPartnerCtaDefaults.title;
  const description =
    content.description?.trim() || adamClinicClientsPartnerCtaDefaults.description;
  const primary = content.primaryAction ?? adamClinicClientsPartnerCtaDefaults.primaryAction;
  const secondary = content.secondaryAction ?? adamClinicClientsPartnerCtaDefaults.secondaryAction;

  return (
    <section className="adam-clinic-clients-cta" aria-labelledby="adam-clinic-clients-cta-title">
      <div className="adam-clinic-clients-cta__shell">
        <div className="adam-clinic-clients-cta__card">
          <h2 id="adam-clinic-clients-cta-title" className="adam-clinic-clients-cta__title">
            {title}
          </h2>
          <p className="adam-clinic-clients-cta__description">{description}</p>
          <div className="adam-clinic-clients-cta__actions">
            <CtaButton
              label={primary.label}
              href={primary.href}
              variant="primary"
            />
            <CtaButton
              label={secondary.label}
              href={secondary.href}
              variant="secondary"
            />
          </div>
        </div>
      </div>
    </section>
  );
}






