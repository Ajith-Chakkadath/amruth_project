import type { z } from "zod";
import type { servicesRegulatoryDataSchema } from "@/schemas/sections";
import { adamClinicServicesRegulatoryDefaults } from "@/data/adam-clinic-services-sections";

type Content = z.infer<typeof servicesRegulatoryDataSchema>;

function CertIcon({ className }: { className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="m8 12 2.5 2.5L16 9"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function ServicesRegulatorySection({ content }: { content: Content }) {
  const title = content.title?.trim() || adamClinicServicesRegulatoryDefaults.title;
  const description =
    content.description?.trim() || adamClinicServicesRegulatoryDefaults.description;
  const certifications =
    content.certifications?.length > 0
      ? content.certifications
      : adamClinicServicesRegulatoryDefaults.certifications;
  const tableTitle =
    content.tableTitle?.trim() || adamClinicServicesRegulatoryDefaults.tableTitle;
  const standards =
    content.standards?.length > 0
      ? content.standards
      : adamClinicServicesRegulatoryDefaults.standards;

  return (
    <section className="adam-clinic-services-regulatory">
      <div className="adam-clinic-services-regulatory__shell">
        <div className="adam-clinic-services-regulatory__inner">
          <div className="adam-clinic-services-regulatory__left">
            <h2 className="adam-clinic-services-regulatory__title">{title}</h2>
            <p className="adam-clinic-services-regulatory__description">{description}</p>
            <ul className="adam-clinic-services-regulatory__certs">
              {certifications.map((cert) => (
                <li key={cert.title} className="adam-clinic-services-regulatory__cert">
                  <CertIcon className="adam-clinic-services-regulatory__cert-icon" />
                  <div className="adam-clinic-services-regulatory__cert-body">
                    <h3 className="adam-clinic-services-regulatory__cert-title">{cert.title}</h3>
                    <p className="adam-clinic-services-regulatory__cert-sub">{cert.subtitle}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="adam-clinic-services-regulatory__table-card">
            <h3 className="adam-clinic-services-regulatory__table-title">{tableTitle}</h3>
            <div className="adam-clinic-services-regulatory__table-wrap">
              <table className="adam-clinic-services-regulatory__table">
                <thead>
                  <tr>
                    <th scope="col">Device category</th>
                    <th scope="col">Standard</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {standards.map((row) => (
                    <tr key={`${row.deviceCategory}-${row.standard}`}>
                      <td>{row.deviceCategory}</td>
                      <td>{row.standard}</td>
                      <td>
                        <span className="adam-clinic-services-regulatory__badge">{row.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}






