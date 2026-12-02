import { redirect } from "next/navigation";
import { getAdminAllContent, getAdminOverview } from "@/lib/supabase/queries";

async function runAdminQuery(loader) {
  let unauthorized = false;

  try {
    const data = await loader();
    return { data, errorMessage: "" };
  } catch (error) {
    if (error?.message === "Unauthorized") {
      unauthorized = true;
    } else {
      return {
        data: null,
        errorMessage:
          "Unable to load data from Supabase. Verify your database schema and connection, then refresh this page.",
      };
    }
  }

  if (unauthorized) {
    redirect("/admin/login");
  }
}

export function loadAdminOverview() {
  return runAdminQuery(getAdminOverview);
}

export function loadAdminContent() {
  return runAdminQuery(getAdminAllContent);
}