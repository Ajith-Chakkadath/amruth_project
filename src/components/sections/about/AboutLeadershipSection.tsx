import Image from "next/image";
import type { z } from "zod";
import type { aboutLeadershipDataSchema } from "@/schemas/sections";
import { theaAboutLeadershipDefaults } from "@/data/staynex-about-sections";

type AboutLeadershipContent = z.infer<typeof aboutLeadershipDataSchema>;

export default function AboutLeadershipSection({ content }: { content: AboutLeadershipContent }) {
  const title = content.title?.trim() || theaAboutLeadershipDefaults.title;
  const description =
    content.description?.trim() || theaAboutLeadershipDefaults.description;
  const viewAllLabel = content.viewAllLabel?.trim();
  const viewAllHref = content.viewAllHref?.trim();
  const members =
    content.members && content.members.length > 0
      ? content.members
      : theaAboutLeadershipDefaults.members;

  return (
    <section className="staynex-about-team" id="team" aria-labelledby="staynex-about-team-title">
      <div className="staynex-about-team__shell">
        <header className="staynex-about-team__header">
          <h2 id="staynex-about-team-title" className="staynex-about-team__title">
            {title}
          </h2>
          {description ? <p className="staynex-about-team__description">{description}</p> : null}
        </header>

        <div className="staynex-about-team__grid">
          {members.map((member) => (
            <article key={member.name} className="staynex-about-team__card">
              <div className="staynex-about-team__media">
                {member.image?.trim() ? (
                  <Image
                    className="staynex-about-team__image"
                    src={member.image}
                    alt={`${member.name}, ${member.role}`}
                    width={280}
                    height={340}
                    decoding="async"
                    loading="lazy"
                  />
                ) : (
                  <span className="staynex-about-team__placeholder" aria-hidden="true" />
                )}
              </div>
              <h3 className="staynex-about-team__name">{member.name}</h3>
              <p className="staynex-about-team__role">{member.role}</p>
            </article>
          ))}
        </div>

        {viewAllLabel && viewAllHref ? (
          <div className="staynex-about-team__footer">
            <a className="staynex-about-team__view-all" href={viewAllHref}>
              {viewAllLabel} <span aria-hidden="true">→</span>
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
