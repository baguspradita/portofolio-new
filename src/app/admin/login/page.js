import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
  createClient,
  getSupabaseConfig,
  isAdminEmail,
} from "@/lib/supabase/server";
import ThemeToggle from "@/components/ThemeToggle";
import LoginForm from "@/components/admin/LoginForm";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Sign In | Bagus Pradita",
};

export default async function AdminLoginPage() {
  const { isConfigured } = getSupabaseConfig();
  const hasAdminEmail = Boolean(process.env.ADMIN_EMAIL?.trim());
  const fullyConfigured = isConfigured && hasAdminEmail;

  let alreadyAuthenticatedAdmin = false;
  if (fullyConfigured) {
    try {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      alreadyAuthenticatedAdmin = Boolean(
        user?.email && Boolean(user?.email_confirmed_at) && isAdminEmail(user.email)
      );
    } catch {
      alreadyAuthenticatedAdmin = false;
    }
  }

  if (alreadyAuthenticatedAdmin) {
    redirect("/admin");
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-background text-foreground">
      <header className="border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex h-14 items-center justify-between gap-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to portfolio</span>
            </Link>
          </Button>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-md border border-border bg-card p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <p className="font-mono text-xs font-medium text-primary">
              Portfolio Admin
            </p>
            <h1 className="text-2xl font-bold tracking-tight">Sign in</h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Sign in with your administrator email and password to manage portfolio content.
            </p>
          </div>

          <LoginForm
            isConfigured={fullyConfigured}
            isSupabaseConfigured={isConfigured}
            isAdminEmailConfigured={hasAdminEmail}
          />
        </div>
      </main>

      <footer className="border-t border-border py-4">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-muted-foreground">
          Single-admin authentication via Supabase Auth.
        </div>
      </footer>
    </div>
  );
}