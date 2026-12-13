import { auth } from "@/auth";
import { jsonData, jsonError } from "@/lib/api-response";
import { connectMongo } from "@/lib/mongoose";
import AppointmentLead from "@/models/AppointmentLead";


export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return jsonError("unauthorized", "Unauthorized", 401);

  await connectMongo();
  const leads = await AppointmentLead.find().sort({ createdAt: -1 }).limit(200).lean();
  return jsonData(
    leads.map((lead) => ({
      id: String(lead._id),
      createdAt: lead.createdAt?.toISOString() ?? "",
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      service: lead.service,
      appointmentDate: lead.appointmentDate,
      appointmentTime: lead.appointmentTime,
      reason: lead.reason ?? "",
    })),
  );
}
