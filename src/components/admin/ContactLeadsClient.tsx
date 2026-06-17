"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import LogoutButton from "@/components/admin/LogoutButton";

type ContactLeadItem = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  inquiryType: string;
  message: string;
  createdAt: string;
};

type LeadsResponse = {
  data?: {
    items: ContactLeadItem[];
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

export default function ContactLeadsClient() {
  const [query, setQuery] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [page, setPage] = useState(1);
  const [items, setItems] = useState<ContactLeadItem[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadLeads = useCallback(async () => {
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
      const res = await fetch(`/api/v1/admin/contact-leads?${params.toString()}`);
      const json = (await res.json()) as LeadsResponse;
      if (!res.ok) {
        setError(json.error?.message ?? "Failed to load inquiries");
        setItems([]);
        return;
      }
      setItems(json.data?.items ?? []);
      setTotal(json.data?.pagination.total ?? 0);
      setTotalPages(json.data?.pagination.totalPages ?? 1);
    } catch {
      setError("Network error while loading inquiries");
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [page, query]);

  useEffect(() => {
    void loadLeads();
  }, [loadLeads]);

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPage(1);
    setQuery(searchInput);
  }

  async function handleDelete(item: ContactLeadItem) {
    const confirmed = window.confirm(
      `Delete inquiry from ${item.name}? This cannot be undone.`,
    );
    if (!confirmed) return;

    setDeletingId(item.id);
    setError("");
    try {
      const res = await fetch(`/api/v1/admin/contact-leads/${item.id}`, {
        method: "DELETE",
      });
      const json = (await res.json()) as { error?: { message?: string } };
      if (!res.ok) {
        setError(json.error?.message ?? "Failed to delete inquiry");
        return;
      }
      if (expandedId === item.id) {
        setExpandedId(null);
      }
      await loadLeads();
    } catch {
      setError("Network error while deleting inquiry");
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
          <Link href="/admin/newsletter">Newsletter subscribers</Link>
          <Link href="/admin/pages/contact">Edit contact page</Link>
          <Link href="/">View site</Link>
          <LogoutButton />
        </div>
      </nav>

      <div className="admin-card admin-dashboard__card">
        <header className="admin-dashboard__header">
          <p className="admin-dashboard__eyebrow">INQUIRY INBOX</p>
          <h1 className="admin-dashboard__title">
            <span>CONTACT</span>
            <span>INQUIRIES</span>
          </h1>
          <p className="admin-muted admin-dashboard__subtitle">
            Submissions from the contact page inquiry form. Search by name, email, phone, or
            requirement type.
          </p>
        </header>

        <section className="admin-inquiries__toolbar">
          <form className="admin-inquiries__search" onSubmit={handleSearch}>
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search inquiries..."
              aria-label="Search inquiries"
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
            {loading ? "Loading…" : `${total} total ${total === 1 ? "inquiry" : "inquiries"}`}
          </p>
        </section>

        {error ? <p className="admin-inquiries__error">{error}</p> : null}

        <div className="admin-inquiries__table-wrap">
          <table className="admin-inquiries__table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Requirement</th>
                <th>Details</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {!loading && items.length === 0 ? (
                <tr>
                  <td colSpan={7} className="admin-inquiries__empty">
                    No inquiries found.
                  </td>
                </tr>
              ) : null}
              {items.map((item) => {
                const isExpanded = expandedId === item.id;
                return (
                  <tr key={item.id}>
                    <td data-label="Date">{formatDate(item.createdAt)}</td>
                    <td data-label="Name">{item.name}</td>
                    <td data-label="Email">
                      <a href={`mailto:${item.email}`}>{item.email}</a>
                    </td>
                    <td data-label="Phone">
                      {item.phone ? (
                        <a href={`tel:${item.phone.replace(/\s/g, "")}`}>{item.phone}</a>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td data-label="Requirement">{item.inquiryType || "—"}</td>
                    <td data-label="Details">
                      <button
                        type="button"
                        className="admin-inquiries__details-btn"
                        onClick={() => setExpandedId(isExpanded ? null : item.id)}
                      >
                        {isExpanded ? "Hide" : "View"}
                      </button>
                      {isExpanded ? (
                        <p className="admin-inquiries__message">{item.message}</p>
                      ) : null}
                    </td>
                    <td data-label="Actions">
                      <button
                        type="button"
                        className="admin-button-secondary admin-inquiries__delete-btn"
                        disabled={deletingId === item.id || loading}
                        onClick={() => void handleDelete(item)}
                      >
                        {deletingId === item.id ? "Deleting…" : "Delete"}
                      </button>
                    </td>
                  </tr>
                );
              })}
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
