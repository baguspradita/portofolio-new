import { createServerClient } from "@supabase/ssr";
import { createClient as createSupabaseJsClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  return {
    url: url || "",
    anonKey: anonKey || "",
    isConfigured: Boolean(url && anonKey),
  };
}

export function isAdminEmail(email) {
  const configuredAdminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!configuredAdminEmail || typeof email !== "string") {
    return false;
  }

  return email.trim().toLowerCase() === configuredAdminEmail;
}

export async function createClient() {
  const { url, anonKey, isConfigured } = getSupabaseConfig();
  if (!isConfigured) {
    throw new Error(
      "Supabase environment variables (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY) are not configured."
    );
  }

  const cookieStore = await cookies();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Server Components cannot mutate cookies; src/proxy.js handles session cookie writes.
        }
      },
    },
  });
}

// Stateless client without cookies() so public landing page caching and revalidatePath("/") remain intact.
export function createPublicClient() {
  const { url, anonKey, isConfigured } = getSupabaseConfig();
  if (!isConfigured) {
    return null;
  }

  return createSupabaseJsClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export async function requireAdmin() {
  const { isConfigured } = getSupabaseConfig();
  if (!isConfigured || !process.env.ADMIN_EMAIL?.trim()) {
    throw new Error("Unauthorized");
  }

  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  const hasConfirmedEmail = Boolean(user?.email_confirmed_at);
  if (error || !user || !hasConfirmedEmail || !isAdminEmail(user.email)) {
    throw new Error("Unauthorized");
  }

  return { supabase, user };
}
