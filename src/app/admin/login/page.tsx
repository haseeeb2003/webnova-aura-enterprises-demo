import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/admin-guard";
import { AdminLoginClient } from "@/components/admin/AdminLoginClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Owner Sign In | Webnova Aura Enterprises",
  description:
    "Authenticated owner sign-in for the Webnova Aura Enterprises Control Panel.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();

  if (session.authenticated) {
    redirect("/admin");
  }

  return <AdminLoginClient mode={session.mode} />;
}
