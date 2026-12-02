import { loadAdminContent } from "@/app/admin/_lib/load-admin";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import SocialLinksManager from "@/components/admin/SocialLinksManager";
import StatusBanner from "@/components/admin/StatusBanner";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Social Links | Admin",
};

export default async function AdminSocialsPage() {
  const { data: content, errorMessage } = await loadAdminContent();

  if (errorMessage || !content) {
    return (
      <div className="space-y-6">
        <AdminPageHeader
          sectionLabel="Social Links"
          title="Social Links"
          description="Manage the external profile links displayed in your Contact section."
        />
        <StatusBanner
          variant="error"
          message={errorMessage || "Unable to load social links."}
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <AdminPageHeader
        sectionLabel="Social Links"
        title="Social Links"
        description="Add, edit, reorder, or delete the external profile links shown under the contact form."
      />

      <SocialLinksManager socialLinks={content.socialLinks} />
    </div>
  );
}