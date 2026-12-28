import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/admin-guard";
import { getSiteContent, listEnquiries } from "@/lib/cms/repository";
import { OwnerControlPanel } from "@/components/admin/OwnerControlPanel";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Owner Control Panel | Webnova Aura Enterprises",
  description:
    "Authenticated Owner Control Panel for managing Webnova Aura Enterprises site content, services, portfolio concepts, enquiries, SEO metadata, and backups.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminDashboardPage() {
  const session = await getAdminSession();

  if (!session.authenticated) {
    redirect("/admin/login");
  }

  const [initialContent, initialEnquiries] = await Promise.all([
    getSiteContent(true),
    listEnquiries(),
  ]);

  return (
    <OwnerControlPanel
      initialContent={initialContent}
      initialEnquiries={initialEnquiries}
      sessionEmail={session.email || "owner@webnovaaura.demo"}
      storageMode={session.mode}
    />
  );
}
