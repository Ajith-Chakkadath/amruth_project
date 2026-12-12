import { auth } from "@/auth";

export type AdminRole = "admin" | "editor";

export async function getAdminSession() {
  const session = await auth();
  if (!session?.user?.id) return null;
  return {
    ...session,
    user: {
      ...session.user,
      role: (session.user.role === "editor" ? "editor" : "admin") as AdminRole,
    },
  };
}

export function hasRole(role: AdminRole, required: AdminRole): boolean {
  return required === "editor" || role === "admin";
}
