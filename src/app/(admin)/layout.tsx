import AdminProviders from "@/components/admin/AdminProviders";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function AdminGroupLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/admin/login");
  }
  return <AdminProviders session={session}>{children}</AdminProviders>;
}
