import Link from "next/link";

export default function NotFound() {
  return (
    <main className="admin-shell">
      <div className="admin-card">
        <h1>Page not found</h1>
        <p className="admin-muted">The page you requested could not be found.</p>
        <Link className="admin-button-secondary" href="/">Return to home</Link>
      </div>
    </main>
  );
}
