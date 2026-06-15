import type { z } from "zod";
import type { homeSpecialistsDataSchema } from "@/schemas/sections";
import { theaHomeSpecialistsDefaults } from "@/data/thea-home-sections";
import { doctorPortraitAlt } from "@/lib/image-alt";

type HomeSpecialistsContent = z.infer<typeof homeSpecialistsDataSchema>;

const DOCTOR_PLACEHOLDERS = [
  "/home/specialists/doctor-1.svg",
  "/home/specialists/doctor-2.svg",
  "/home/specialists/doctor-3.svg",
  "/home/specialists/doctor-4.svg",
];

export default function HomeSpecialistsSection({
  content,
  anchorId,
}: {
  content: HomeSpecialistsContent;
  anchorId?: string;
}) {
  const eyebrow = content.eyebrow?.trim() || theaHomeSpecialistsDefaults.eyebrow;
  const title = content.title?.trim() || theaHomeSpecialistsDefaults.title;
  const viewAllLabel =
    content.viewAllLabel?.trim() || theaHomeSpecialistsDefaults.viewAllLabel;
  const viewAllHref = content.viewAllHref?.trim() || theaHomeSpecialistsDefaults.viewAllHref;
  const doctors =
    content.doctors && content.doctors.length > 0
      ? content.doctors
      : theaHomeSpecialistsDefaults.doctors;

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
            const image =
              doctor.image?.trim() ||
              DOCTOR_PLACEHOLDERS[index % DOCTOR_PLACEHOLDERS.length];

            return (
              <article key={`${doctor.name}-${index}`} className="adam-specialists__card">
                <div className="adam-specialists__media">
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
