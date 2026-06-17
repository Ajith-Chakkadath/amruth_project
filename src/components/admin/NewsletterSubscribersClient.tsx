"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import LogoutButton from "@/components/admin/LogoutButton";

type NewsletterSubscriberItem = {
  id: string;
  email: string;
  source: string;
  createdAt: string;
};

type SubscribersResponse = {
  data?: {
    items: NewsletterSubscriberItem[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
  error?: { message?: string };
};

function formatDate(value: string) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value));
  } catch {
    return value;
  }
}

export default function NewsletterSubscribersClient() {
  const [query, setQuery] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [page, setPage] = useState(1);
  const [items, setItems] = useState<NewsletterSubscriberItem[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadSubscribers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "25",
      });
      if (query.trim()) {
        params.set("q", query.trim());
      }
      const res = await fetch(`/api/v1/admin/newsletter-subscribers?${params.toString()}`);
      const json = (await res.json()) as SubscribersResponse;
      if (!res.ok) {
        setError(json.error?.message ?? "Failed to load subscribers");
        setItems([]);
        return;
      }
      setItems(json.data?.items ?? []);
      setTotal(json.data?.pagination.total ?? 0);
      setTotalPages(json.data?.pagination.totalPages ?? 1);
    } catch {
      setError("Network error while loading subscribers");
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [page, query]);

  useEffect(() => {
    void loadSubscribers();
  }, [loadSubscribers]);

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPage(1);
    setQuery(searchInput);
  }

  async function handleDelete(item: NewsletterSubscriberItem) {
    const confirmed = window.confirm(`Remove ${item.email} from the newsletter list?`);
    if (!confirmed) return;

    setDeletingId(item.id);
    setError("");
    try {
      const res = await fetch(`/api/v1/admin/newsletter-subscribers/${item.id}`, {
        method: "DELETE",
      });
      const json = (await res.json()) as { error?: { message?: string } };
      if (!res.ok) {
        setError(json.error?.message ?? "Failed to delete subscriber");
        return;
      }
      await loadSubscribers();
    } catch {
      setError("Network error while deleting subscriber");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="admin-shell admin-dashboard admin-inquiries">
      <nav className="admin-nav admin-dashboard__nav">
        <strong className="admin-dashboard__brand">STAYNEX CONTROL</strong>
        <div className="admin-dashboard__nav-links">
          <Link href="/admin">Dashboard</Link>
          <Link href="/admin/pages/about">Edit about page</Link>
          <Link href="/">View site</Link>
          <LogoutButton />
        </div>
      </nav>

      <div className="admin-card admin-dashboard__card">
        <header className="admin-dashboard__header">
          <p className="admin-dashboard__eyebrow">NEWSLETTER</p>
          <h1 className="admin-dashboard__title">
            <span>NEWSLETTER</span>
            <span>SUBSCRIBERS</span>
          </h1>
          <p className="admin-muted admin-dashboard__subtitle">
            Email sign-ups from the About page newsletter form.
          </p>
        </header>

        <section className="admin-inquiries__toolbar">
          <form className="admin-inquiries__search" onSubmit={handleSearch}>
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search by email..."
              aria-label="Search subscribers"
            />
            <button type="submit" className="admin-button-secondary">
              Search
            </button>
            {query ? (
              <button
                type="button"
                className="admin-button-secondary"
                onClick={() => {
                  setSearchInput("");
                  setQuery("");
                  setPage(1);
                }}
              >
                Clear
              </button>
            ) : null}
          </form>
          <p className="admin-muted admin-inquiries__count">
            {loading
              ? "Loading…"
              : `${total} total ${total === 1 ? "subscriber" : "subscribers"}`}
          </p>
        </section>

        {error ? <p className="admin-inquiries__error">{error}</p> : null}

        <div className="admin-inquiries__table-wrap">
          <table className="admin-inquiries__table">
            <thead>
              <tr>
                <th>Subscription date</th>
                <th>Email address</th>
                <th>Source</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {!loading && items.length === 0 ? (
                <tr>
                  <td colSpan={4} className="admin-inquiries__empty">
                    No subscribers found.
                  </td>
                </tr>
              ) : null}
              {items.map((item) => (
                <tr key={item.id}>
                  <td data-label="Subscription date">{formatDate(item.createdAt)}</td>
                  <td data-label="Email address">
                    <a href={`mailto:${item.email}`}>{item.email}</a>
                  </td>
                  <td data-label="Source">{item.source || "about"}</td>
                  <td data-label="Actions">
                    <button
                      type="button"
                      className="admin-button-secondary admin-inquiries__delete-btn"
                      disabled={deletingId === item.id || loading}
                      onClick={() => void handleDelete(item)}
                    >
                      {deletingId === item.id ? "Removing…" : "Remove"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {totalPages > 1 ? (
          <div className="admin-inquiries__pagination">
            <button
              type="button"
              className="admin-button-secondary"
              disabled={page <= 1 || loading}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
            >
              Previous
            </button>
            <span className="admin-muted">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              className="admin-button-secondary"
              disabled={page >= totalPages || loading}
              onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
            >
              Next
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
