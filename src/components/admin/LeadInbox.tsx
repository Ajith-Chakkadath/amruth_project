"use client";

import { useEffect, useState } from "react";

type LeadType = "appointments" | "contact";

type Lead = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  service?: string;
  appointmentDate?: string;
  appointmentTime?: string;
  message?: string;
};

export default function LeadInbox({ type }: { type: LeadType }) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const endpoint =
    type === "appointments"
      ? "/api/v1/admin/appointment-leads"
      : "/api/v1/admin/contact-leads";

  useEffect(() => {
    fetch(endpoint)
      .then((response) => (response.ok ? response.json() : Promise.reject(response)))
      .then((payload) => setLeads(payload.data ?? []))
      .finally(() => setLoading(false));
  }, [endpoint]);

  async function removeLead(id: string) {
    if (!window.confirm("Delete this lead?")) return;
    const response = await fetch(endpoint + "/" + id, { method: "DELETE" });
    if (response.ok) setLeads((current) => current.filter((lead) => lead.id !== id));
  }

  return (
    <div className="admin-card">
      <h1>{type === "appointments" ? "Appointment leads" : "Contact leads"}</h1>
      {loading ? <p className="admin-muted">Loading leads…</p> : null}
      {!loading && leads.length === 0 ? <p className="admin-muted">No leads found.</p> : null}
      {leads.length > 0 ? (
        <div style={{ overflowX: "auto" }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th scope="col">Received</th>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Phone</th>
                <th scope="col">{type === "appointments" ? "Appointment" : "Message"}</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id}>
                  <td>{lead.createdAt ? new Date(lead.createdAt).toLocaleString() : "-"}</td>
                  <td>{lead.name}</td>
                  <td>{lead.email}</td>
                  <td>{lead.phone || "-"}</td>
                  <td>
                    {type === "appointments"
                      ? (lead.service ?? "-") + " · " + (lead.appointmentDate ?? "-") + " " + (lead.appointmentTime ?? "")
                      : lead.message ?? "-"}
                  </td>
                  <td>
                    <button type="button" onClick={() => removeLead(lead.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}

