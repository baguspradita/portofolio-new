import { defaultContent } from "@/lib/default-content";
import { loadAdminContent } from "@/app/admin/_lib/load-admin";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import ProfileForm from "@/components/admin/ProfileForm";
import StatusBanner from "@/components/admin/StatusBanner";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Profile & Hero | Admin",
};

export default async function AdminProfilePage() {
  const { data: content, errorMessage } = await loadAdminContent();

  if (errorMessage || !content) {
    return (
      <div className="space-y-6">
        <AdminPageHeader
          sectionLabel="Profile & Hero"
          title="Profile Settings"
          description="Edit your identity, hero copy, availability badge, about prose, and contact endpoint."
        />
        <StatusBanner
          variant="error"
          message={errorMessage || "Unable to load profile settings."}
        />
      </div>
    );
  }

  const hasSavedProfile = Boolean(content.profile);
  const initialProfile = content.profile ?? defaultContent.profile;

  return (
    <div className="space-y-8">
      <AdminPageHeader
        sectionLabel="Profile & Hero"
        title="Profile Settings"
        description="Edit your identity, hero copy, availability status, about bio, and public contact details."
      />

      <ProfileForm
        initialProfile={initialProfile}
        hasSavedProfile={hasSavedProfile}
      />
    </div>
  );
}