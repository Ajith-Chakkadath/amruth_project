import { auth } from "@/auth";
import { redirect } from "next/navigation";
import NewsletterSubscribersClient from "@/components/admin/NewsletterSubscribersClient";

export default async function AdminNewsletterPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/admin/login");
  }

  return <NewsletterSubscribersClient />;
}
