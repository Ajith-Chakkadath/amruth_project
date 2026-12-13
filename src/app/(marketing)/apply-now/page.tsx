import { redirect } from "next/navigation";

export default function ApplyNowPage() {
  redirect("/contact?apply=1");
}
