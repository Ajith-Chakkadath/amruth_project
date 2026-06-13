import { z } from "zod";
import { Resend } from "resend";
import { jsonData, jsonError } from "@/lib/api-response";
import { connectMongo } from "@/lib/mongoose";
import AppointmentLead from "@/models/AppointmentLead";
import ContactLead from "@/models/ContactLead";
import { env } from "@/env";

const bodySchema = z.object({
  firstName: z.string().min(1).max(120),
  lastName: z.string().min(1).max(120),
  email: z.string().email().max(320),
  phone: z.string().min(1).max(120),
  service: z.string().min(1).max(200),
  duration: z.string().max(120).optional().default(""),
  price: z.string().max(120).optional().default(""),
  appointmentDate: z.string().min(1).max(120),
  appointmentTime: z.string().min(1).max(120),
  reason: z.string().max(8000).optional().default(""),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("bad_request", "Invalid JSON", 400);
  }

  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("validation_error", "Invalid payload", 422, parsed.error.flatten());
  }

  const name = `${parsed.data.firstName} ${parsed.data.lastName}`.trim();

  await connectMongo();
  await AppointmentLead.create({
    ...parsed.data,
    name,
  });

  await ContactLead.create({
    name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    company: "Appointment booking",
    inquiryType: "Appointment",
    message: [
      `Service: ${parsed.data.service}${
        parsed.data.duration || parsed.data.price
          ? ` (${[parsed.data.duration, parsed.data.price].filter(Boolean).join(" - ")})`
          : ""
      }`,
      `Date: ${parsed.data.appointmentDate}`,
      `Time: ${parsed.data.appointmentTime}`,
      parsed.data.reason ? `Reason: ${parsed.data.reason}` : null,
    ]
      .filter(Boolean)
      .join("\n"),
  });

  if (env.RESEND_API_KEY && env.CONTACT_TO_EMAIL) {
    try {
      const resend = new Resend(env.RESEND_API_KEY);
      const from =
        process.env.CONTACT_FROM_EMAIL?.trim() || "OWTC Contact <onboarding@resend.dev>";
      await resend.emails.send({
        from,
        to: env.CONTACT_TO_EMAIL,
        subject: `Website appointment from ${name}`,
        html: `
          <p><strong>From:</strong> ${name} &lt;${parsed.data.email}&gt;</p>
          <p><strong>Phone:</strong> ${parsed.data.phone}</p>
          <p><strong>Service:</strong> ${parsed.data.service}</p>
          <p><strong>Date:</strong> ${parsed.data.appointmentDate}</p>
          <p><strong>Time:</strong> ${parsed.data.appointmentTime}</p>
          <p>${parsed.data.reason.replace(/</g, "&lt;") || "-"}</p>
        `,
      });
    } catch (e) {
      console.error("Resend error", e);
    }
  }

  return jsonData({ received: true });
}
