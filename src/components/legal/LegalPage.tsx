type LegalPageProps = {
  title: string;
  intro: string;
  sections: Array<{ heading: string; body: string }>;
};

export default function LegalPage({ title, intro, sections }: LegalPageProps) {
  return (
    <article className="adam-clinic-site__legal" aria-labelledby="legal-page-title">
      <header>
        <h1 id="legal-page-title">{title}</h1>
        <p>{intro}</p>
      </header>
      {sections.map((section) => (
        <section key={section.heading} aria-labelledby={`legal-${section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
          <h2 id={`legal-${section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>{section.heading}</h2>
          <p>{section.body}</p>
        </section>
      ))}
    </article>
  );
}

