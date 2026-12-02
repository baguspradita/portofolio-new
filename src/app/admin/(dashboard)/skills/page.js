import { loadAdminContent } from "@/app/admin/_lib/load-admin";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import SkillsManager from "@/components/admin/SkillsManager";
import StatusBanner from "@/components/admin/StatusBanner";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Skills | Admin",
};

export default async function AdminSkillsPage() {
  const { data: content, errorMessage } = await loadAdminContent();

  if (errorMessage || !content) {
    return (
      <div className="space-y-6">
        <AdminPageHeader
          sectionLabel="Skills"
          title="Technologies & Tools"
          description="Organize your technical skill categories and skill tags."
        />
        <StatusBanner
          variant="error"
          message={errorMessage || "Unable to load skills."}
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <AdminPageHeader
        sectionLabel="Skills"
        title="Technologies & Tools"
        description="Create skill categories and add or remove individual skill tags within each category."
      />

      <SkillsManager categories={content.skillCategories} />
    </div>
  );
}