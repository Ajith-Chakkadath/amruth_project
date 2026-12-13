import MarketingImage from "@/components/sections/MarketingImage";
import type { z } from "zod";
import type { aboutLeadershipDataSchema } from "@/schemas/sections";
import { adamClinicAboutLeadershipDefaults } from "@/data/adam-clinic-about-sections";

type AboutLeadershipContent = z.infer<typeof aboutLeadershipDataSchema>;

const ACCENT_BACKGROUNDS: Record<string, string> = {
  teal: "#5b9a9e",
  slate: "#6b7c8f",
  blue: "#4a7ab8",
  steel: "#7a8fa3",
};

export default function AboutLeadershipSection({ content }: { content: AboutLeadershipContent }) {
  const title = content.title?.trim() || adamClinicAboutLeadershipDefaults.title;
  const description =
    content.description?.trim() || adamClinicAboutLeadershipDefaults.description;
  const viewAllLabel =
    content.viewAllLabel?.trim() || adamClinicAboutLeadershipDefaults.viewAllLabel;
  const viewAllHref = content.viewAllHref?.trim() || adamClinicAboutLeadershipDefaults.viewAllHref;
  const members =
    content.members && content.members.length > 0
      ? content.members
      : adamClinicAboutLeadershipDefaults.members;

  return (
    <section className="adam-about-team" aria-labelledby="adam-about-team-title">
      <div className="adam-about-team__shell">
        <header className="adam-about-team__header">
          <div className="adam-about-team__heading">
            <h2 id="adam-about-team-title" className="adam-about-team__title">
              {title}
            </h2>
            <p className="adam-about-team__description">{description}</p>
          </div>
          <a className="adam-about-team__view-all" href={viewAllHref}>
            {viewAllLabel} <span aria-hidden="true">→</span>
          </a>
        </header>

        <div className="adam-about-team__grid">
          {members.map((member, index) => {
            const accent = member.accent?.trim() || ["teal", "slate", "blue", "steel"][index % 4];
            const bg = ACCENT_BACKGROUNDS[accent] ?? ACCENT_BACKGROUNDS.teal;

            return (
              <article key={member.name} className="adam-about-team__card">
                <div
                  className="adam-about-team__media"
                  style={{ backgroundColor: member.image?.trim() ? undefined : bg }}
                >
                  {member.image?.trim() ? (
                    <MarketingImage
                      className="adam-about-team__image"
                      src={member.image}
                      alt={member.name}
                      width={280}
                      height={340}
                      decoding="async"
                      loading="lazy"
                    />
                  ) : (
                    <span className="adam-about-team__placeholder" aria-hidden="true" />
                  )}
                </div>
                <h3 className="adam-about-team__name">{member.name}</h3>
                <p className="adam-about-team__role">{member.role}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}


