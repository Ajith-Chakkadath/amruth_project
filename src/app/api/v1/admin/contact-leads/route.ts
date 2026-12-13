import { auth } from "@/auth";
import { jsonData, jsonError } from "@/lib/api-response";
import { connectMongo } from "@/lib/mongoose";
import ContactLead from "@/models/ContactLead";

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function GET(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return jsonError("unauthorized", "Sign in required", 401);
  }

  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() ?? "";
  const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);
  const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") ?? "25") || 25));
  const skip = (page - 1) * limit;

  await connectMongo();

  const filter =
    q.length > 0
      ? {
          $or: [
            { name: { $regex: escapeRegex(q), $options: "i" } },
            { email: { $regex: escapeRegex(q), $options: "i" } },
            { phone: { $regex: escapeRegex(q), $options: "i" } },
            { inquiryType: { $regex: escapeRegex(q), $options: "i" } },
            { message: { $regex: escapeRegex(q), $options: "i" } },
          ],
        }
      : {};

  const [items, total] = await Promise.all([
    ContactLead.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    ContactLead.countDocuments(filter),
  ]);

  return jsonData({
    items: items.map((item) => ({
      id: String(item._id),
      name: item.name,
      email: item.email,
      phone: item.phone ?? "",
      company: item.company ?? "",
      inquiryType: item.inquiryType ?? "",
      message: item.message,
      createdAt: item.createdAt,
    })),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  });
}
