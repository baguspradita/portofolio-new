import { redirect } from "next/navigation";
import { defaultContent } from "@/lib/default-content";
import { requireAdmin } from "@/lib/supabase/server";
import AdminSidebar from "@/components/admin/AdminSidebar";

export const dynamic = "force-dynamic";

export default async function AdminDashboardLayout({ children }) {
  let adminEmail = "";
  let brandHandle = defaultContent.profile.brand_handle;
  let authorized = false;

  try {
    const { supabase, user } = await requireAdmin();
    authorized = true;
    adminEmail = user?.email ?? "";

    const { data: profile } = await supabase
      .from("site_profile")
      .select("brand_handle")
      .eq("id", 1)
      .maybeSingle();

    if (profile?.brand_handle) {
      brandHandle = profile.brand_handle;
    }
  } catch (error) {
    if (error?.message !== "Unauthorized") {
      console.error(
        "[AdminDashboardLayout] Unexpected authentication failure:",
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }

  if (!authorized) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row">
      <AdminSidebar brandHandle={brandHandle} adminEmail={adminEmail} />
      <main
        id="admin-main"
        className="flex-1 min-w-0 px-4 py-6 sm:px-6 lg:px-10 lg:py-8"
      >
        <div className="max-w-5xl mx-auto space-y-8">{children}</div>
      </main>
    </div>
  );
}