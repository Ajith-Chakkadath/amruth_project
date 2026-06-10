import { auth } from "@/auth";
import { redirect } from "next/navigation";
import ContactLeadsClient from "@/components/admin/ContactLeadsClient";

export default async function AdminInquiriesPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/admin/login");
  }

  return <ContactLeadsClient />;
}
