import type { z } from "zod";
import type { homeSpecialistsDataSchema } from "@/schemas/sections";
import { adamClinicHomeSpecialistsDefaults } from "@/data/adam-clinic-home-sections";
import { doctorPortraitAlt } from "@/lib/image-alt";

type HomeSpecialistsContent = z.infer<typeof homeSpecialistsDataSchema>;

const DOCTOR_PLACEHOLDERS = [
  "/home/clinic-specialists/doctor-1.svg",
  "/home/clinic-specialists/doctor-2.svg",
  "/home/clinic-specialists/doctor-3.svg",
  "/home/clinic-specialists/doctor-4.svg",
];

const DOCTOR_IMAGE_ALIASES: Record<string, string> = {
  "/home/clinic-specialists/doctor-1.svg": "/home/doctor1.jpg",
  "/home/clinic-specialists/doctor-2.svg": "/home/doctor2.jpg",
  "/home/clinic-specialists/doctor-3.svg": "/home/doctor3.jpg",
  "/home/clinic-specialists/doctor-4.svg": "/home/doctor4.jpg",
};

const REFERENCE_DOCTOR_IMAGES = [
  "/home/doctor1.jpg",
  "/home/doctor2.jpg",
  "/home/doctor3.jpg",
  "/home/doctor4.jpg",
];

export default function HomeSpecialistsSection({
  content,
  anchorId,
}: {
  content: HomeSpecialistsContent;
  anchorId?: string;
}) {
  const eyebrow = content.eyebrow?.trim() || adamClinicHomeSpecialistsDefaults.eyebrow;
  const title = content.title?.trim() || adamClinicHomeSpecialistsDefaults.title;
  const viewAllLabel =
    content.viewAllLabel?.trim() || adamClinicHomeSpecialistsDefaults.viewAllLabel;
  const viewAllHref = content.viewAllHref?.trim() || adamClinicHomeSpecialistsDefaults.viewAllHref;
  const doctors =
    content.doctors && content.doctors.length > 0
      ? content.doctors
      : adamClinicHomeSpecialistsDefaults.doctors;

  return (
    <section className="adam-specialists" id={anchorId ?? undefined}>
      <div className="adam-specialists__shell">
        <header className="adam-specialists__header">
          <div className="adam-specialists__heading">
            <p className="adam-specialists__eyebrow">{eyebrow}</p>
            <h2 className="adam-specialists__title">{title}</h2>
          </div>
          <a className="adam-specialists__view-all" href={viewAllHref}>
            {viewAllLabel} <span aria-hidden="true">→</span>
          </a>
        </header>

        <div className="adam-specialists__grid">
          {doctors.map((doctor, index) => {
            const requestedImage = doctor.image?.trim() || "";
            const image =
              REFERENCE_DOCTOR_IMAGES[index] ||
              DOCTOR_IMAGE_ALIASES[requestedImage] ||
              requestedImage ||
              DOCTOR_PLACEHOLDERS[index % DOCTOR_PLACEHOLDERS.length];

            return (
              <article key={`${doctor.name}-${index}`} className="adam-specialists__card">
                <div className="adam-specialists__media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="adam-specialists__image"
                    src={image}
                    alt={doctorPortraitAlt(doctor.name, doctor.specialty)}
                    width={280}
                    height={320}
                    decoding="async"
                    loading="lazy"
                  />
                </div>
                <h3 className="adam-specialists__name">{doctor.name}</h3>
                <p className="adam-specialists__specialty">{doctor.specialty}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}


