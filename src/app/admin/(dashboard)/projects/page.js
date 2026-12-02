import { loadAdminContent } from "@/app/admin/_lib/load-admin";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import ProjectsManager from "@/components/admin/ProjectsManager";
import StatusBanner from "@/components/admin/StatusBanner";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Projects | Admin",
};

export default async function AdminProjectsPage() {
  const { data: content, errorMessage } = await loadAdminContent();

  if (errorMessage || !content) {
    return (
      <div className="space-y-6">
        <AdminPageHeader
          sectionLabel="Projects"
          title="Projects"
          description="Create, edit, publish, or archive projects shown on your portfolio."
        />
        <StatusBanner
          variant="error"
          message={errorMessage || "Unable to load projects."}
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <AdminPageHeader
        sectionLabel="Projects"
        title="Projects"
        description="Manage project details, tech stacks, repository links, and published visibility."
      />

      <ProjectsManager projects={content.projects} />
    </div>
  );
}