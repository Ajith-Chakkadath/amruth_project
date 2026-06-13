import { auth } from "@/auth";
import { redirect } from "next/navigation";
import PageEditClient from "@/components/admin/PageEditClient";
import { connectMongo } from "@/lib/mongoose";
import AppointmentLead from "@/models/AppointmentLead";
import ContactLead from "@/models/ContactLead";

type Props = { params: Promise<{ slug: string }> };

export default async function AdminPageEditorPage({ params }: Props) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");
  const { slug } = await params;

  if (slug === "appointments" || slug === "contact") {
    await connectMongo();
  }

  const appointmentLeads =
    slug === "appointments"
      ? await AppointmentLead.find().sort({ createdAt: -1 }).limit(100).lean()
      : [];
  const contactLeads =
    slug === "contact"
      ? await ContactLead.find({ inquiryType: { $ne: "Appointment" } })
          .sort({ createdAt: -1 })
          .limit(100)
          .lean()
      : [];

  return (
    <PageEditClient
      slug={slug}
      appointmentLeads={appointmentLeads.map((lead) => ({
        id: String(lead._id),
        createdAt: lead.createdAt?.toISOString() ?? "",
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        service: lead.service,
        appointmentDate: lead.appointmentDate,
        appointmentTime: lead.appointmentTime,
        reason: lead.reason ?? "",
      }))}
      contactLeads={contactLeads.map((lead) => ({
        id: String(lead._id),
        createdAt: lead.createdAt?.toISOString() ?? "",
        name: lead.name,
        email: lead.email,
        phone: lead.phone ?? "",
        inquiryType: lead.inquiryType ?? "",
        message: lead.message,
      }))}
    />
  );
}
