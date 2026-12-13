import Link from "next/link";
import { auth } from "@/auth";
import { connectMongo } from "@/lib/mongoose";
import Page from "@/models/Page";
import { redirect } from "next/navigation";
import LogoutButton from "@/components/admin/LogoutButton";

export default async function AdminDashboardPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/admin/login");
  }

  await connectMongo();
  const pages = await Page.find({}).sort({ slug: 1 }).lean();

  const pinnedPages = [
    { slug: "home", title: "Home", href: "/admin/pages/home" },
    { slug: "contact", title: "Contact", href: "/admin/pages/contact" },
    { slug: "doctors", title: "Doctors", href: "/admin/pages/doctors" },
    { slug: "appointments", title: "Appointments", href: "/admin/pages/appointments" },
  ] as const;

  const pageBySlug = new Map(pages.map((page) => [page.slug, page]));
  const otherPages = pages.filter(
    (page) => !pinnedPages.some((pinned) => pinned.slug === page.slug),
  );

  return (
    <div className="admin-shell admin-dashboard">
      <nav className="admin-nav admin-dashboard__nav">
        <strong className="admin-dashboard__brand">ADAM CONTROL</strong>
        <div className="admin-dashboard__nav-links">
          <Link href="/">View site</Link>
          <Link href="/admin/site-global">Site global settings</Link>
          <Link href="/admin/appointment-leads">Appointment leads</Link>
          <Link href="/admin/contact-leads">Contact leads</Link>
          <LogoutButton />
        </div>
      </nav>
      <div className="admin-card admin-dashboard__card">
        <header className="admin-dashboard__header">
          <p className="admin-dashboard__eyebrow">CLINIC ADMIN</p>
          <h1 className="admin-dashboard__title">
            <span>ADAM CLINIC</span>
            <span>CONTENT ADMIN</span>
          </h1>
          <p className="admin-muted admin-dashboard__subtitle">
            Signed in as <strong>{session.user.email}</strong>. Configure content, then publish.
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
            <p className="admin-dashboard__stat-label">Reminder</p>
            <p className="admin-dashboard__stat-value">Sync after edits</p>
          </article>
        </section>

        <section className="admin-dashboard__section">
          <div className="admin-dashboard__section-head">
            <h2>Site global settings</h2>
            <p className="admin-muted">
              Header brand, navigation, Book Now button, footer, favicon, and site-wide SEO.
              Changes here apply to every page.
            </p>
          </div>
          <div className="admin-dashboard__quick-links">
            <Link href="/admin/site-global" className="admin-button-secondary">
              Edit site global settings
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
