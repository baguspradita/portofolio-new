import { loadAdminContent } from "@/app/admin/_lib/load-admin";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import FocusAreasManager from "@/components/admin/FocusAreasManager";
import StatusBanner from "@/components/admin/StatusBanner";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Focus Areas | Admin",
};

export default async function AdminFocusPage() {
  const { data: content, errorMessage } = await loadAdminContent();

  if (errorMessage || !content) {
    return (
      <div className="space-y-6">
        <AdminPageHeader
          sectionLabel="Focus Areas"
          title="Focus Areas"
          description="Manage the engineering focus items displayed beside your About bio."
        />
        <StatusBanner
          variant="error"
          message={errorMessage || "Unable to load focus areas."}
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <AdminPageHeader
        sectionLabel="Focus Areas"
        title="Focus Areas"
        description="Add, reorder, edit, or delete the focus items shown in the About section."
      />

      <FocusAreasManager items={content.focusAreas} />
    </div>
  );
}