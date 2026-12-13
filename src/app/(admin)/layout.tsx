import AdminProviders from "@/components/admin/AdminProviders";
import { auth } from "@/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function AdminGroupLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  const requestHeaders = await headers();
  const pathname =
    requestHeaders.get("x-invoke-path") ??
    requestHeaders.get("x-matched-path") ??
    requestHeaders.get("next-url") ??
    "";
  if (!session?.user && pathname !== "/admin/login") {
    redirect("/admin/login");
  }
  return <AdminProviders session={session}>{children}</AdminProviders>;
}
