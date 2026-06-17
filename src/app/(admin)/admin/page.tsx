import Link from "next/link";
import { auth } from "@/auth";
import { connectMongo } from "@/lib/mongoose";
import ContactLead from "@/models/ContactLead";
import NewsletterSubscriber from "@/models/NewsletterSubscriber";
import Page from "@/models/Page";
import { redirect } from "next/navigation";
import LogoutButton from "@/components/admin/LogoutButton";

export default async function AdminDashboardPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/admin/login");
  }

  await connectMongo();
  const [pages, inquiryCount, newsletterCount] = await Promise.all([
    Page.find({}).sort({ slug: 1 }).lean(),
    ContactLead.countDocuments({}),
    NewsletterSubscriber.countDocuments({}),
  ]);

  const pinnedPages = [
    { slug: "home", title: "Home", href: "/admin/pages/home" },
    { slug: "properties", title: "Properties", href: "/admin/pages/properties" },
    { slug: "investment", title: "Investment", href: "/admin/pages/investment" },
    { slug: "about", title: "About", href: "/admin/pages/about" },
    { slug: "contact", title: "Contact", href: "/admin/pages/contact" },
  ] as const;

  const pageBySlug = new Map(pages.map((page) => [page.slug, page]));
  const otherPages = pages.filter(
    (page) => !pinnedPages.some((pinned) => pinned.slug === page.slug),
  );

  return (
    <div className="admin-shell admin-dashboard">
      <nav className="admin-nav admin-dashboard__nav">
        <strong className="admin-dashboard__brand">STAYNEX CONTROL</strong>
        <div className="admin-dashboard__nav-links">
          <Link href="/">View site</Link>
          <Link href="/admin/site-global">Site global settings</Link>
          <LogoutButton />
        </div>
      </nav>
      <div className="admin-card admin-dashboard__card">
        <header className="admin-dashboard__header">
          <p className="admin-dashboard__eyebrow">CONTENT CONTROL</p>
          <h1 className="admin-dashboard__title">
            <span>STAYNEX</span>
            <span>DASHBOARD</span>
          </h1>
          <p className="admin-muted admin-dashboard__subtitle">
            Signed in as <strong>{session.user.email}</strong>. Update sections, then publish live.
          </p>
        </header>

        <section className="admin-dashboard__stats" aria-label="Dashboard summary">
          <article className="admin-dashboard__stat">
            <p className="admin-dashboard__stat-label">Total pages</p>
            <p className="admin-dashboard__stat-value">{pages.length}</p>
          </article>
          <article className="admin-dashboard__stat">
            <p className="admin-dashboard__stat-label">Site config</p>
            <p className="admin-dashboard__stat-value">Global control</p>
          </article>
          <article className="admin-dashboard__stat">
            <p className="admin-dashboard__stat-label">Contact inquiries</p>
            <p className="admin-dashboard__stat-value">{inquiryCount}</p>
          </article>
          <article className="admin-dashboard__stat">
            <p className="admin-dashboard__stat-label">Newsletter subscribers</p>
            <p className="admin-dashboard__stat-value">{newsletterCount}</p>
          </article>
        </section>

        <section className="admin-dashboard__section">
          <div className="admin-dashboard__section-head">
            <h2>Newsletter subscribers</h2>
            <p className="admin-muted">
              View email sign-ups from the About page newsletter form.
            </p>
          </div>
          <div className="admin-dashboard__quick-links">
            <Link href="/admin/newsletter" className="admin-button-secondary">
              View subscriber list
            </Link>
            <Link href="/admin/pages/about" className="admin-button-secondary">
              Edit about page
            </Link>
          </div>
        </section>

        <section className="admin-dashboard__section">
          <div className="admin-dashboard__section-head">
            <h2>Contact inquiries</h2>
            <p className="admin-muted">
              View and search submissions from the contact page inquiry form.
            </p>
          </div>
          <div className="admin-dashboard__quick-links">
            <Link href="/admin/inquiries" className="admin-button-secondary">
              View inquiry inbox
            </Link>
            <Link href="/admin/pages/contact" className="admin-button-secondary">
              Edit contact page
            </Link>
          </div>
        </section>

        <section className="admin-dashboard__section">
          <div className="admin-dashboard__section-head">
            <h2>Site global settings</h2>
            <p className="admin-muted">
              Header brand, navigation, Get in Touch button, footer, and site-wide SEO. Changes here
              apply to every page.
            </p>
          </div>
          <div className="admin-dashboard__quick-links">
            <Link href="/admin/site-global#staynex-header" className="admin-button-secondary">
              Edit header settings
            </Link>
            <Link href="/admin/site-global#staynex-footer" className="admin-button-secondary">
              Edit footer
            </Link>
          </div>
        </section>

        <section className="admin-dashboard__section">
          <div className="admin-dashboard__section-head">
            <h2>Pages</h2>
            <p className="admin-muted">
              Edit content for one page only — each link opens that page&apos;s sections and does
              not change other pages or the global header/footer.
            </p>
          </div>

          <div className="admin-dashboard__grid">
            {pinnedPages.map((pinned) => {
              const page = pageBySlug.get(pinned.slug);
              return (
                <Link
                  key={`${pinned.slug}-pinned`}
                  href={pinned.href}
                  className="admin-dashboard__page-card"
                >
                  <span className="admin-dashboard__page-title">
                    {page?.title ?? pinned.title}
                  </span>
                  <span className="admin-dashboard__page-meta">/{pinned.slug}</span>
                  <span className="admin-dashboard__page-link">Edit page</span>
                </Link>
              );
            })}
            {otherPages.map((page) => (
              <Link
                key={`${page.slug}-card`}
                href={`/admin/pages/${page.slug}`}
                className="admin-dashboard__page-card"
              >
                <span className="admin-dashboard__page-title">{page.title}</span>
                <span className="admin-dashboard__page-meta">/{page.slug}</span>
                <span className="admin-dashboard__page-link">Edit page</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
