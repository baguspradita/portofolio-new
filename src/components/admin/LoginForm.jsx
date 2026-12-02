"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import StatusBanner from "@/components/admin/StatusBanner";

export default function LoginForm({
  isConfigured,
  isSupabaseConfigured,
  isAdminEmailConfigured,
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage("");

    if (!isConfigured) {
      setErrorMessage(
        "Supabase authentication is not configured in .env.local yet."
      );
      return;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMessage("Enter both your email and password.");
      return;
    }

    setIsLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (error) {
        const lowerMessage = error.message?.toLowerCase() || "";
        if (lowerMessage.includes("invalid login")) {
          setErrorMessage("Invalid email or password.");
        } else {
          setErrorMessage(
            "Unable to sign in. Verify your credentials and Supabase auth settings."
          );
        }
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setErrorMessage(
        "Unable to sign in right now. Check your Supabase environment settings."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-5">
      {!isConfigured && (
        <StatusBanner variant="info">
          <p className="font-medium">Environment setup required</p>
          <p className="text-xs leading-relaxed">
            Create <code className="font-mono">.env.local</code> at the project root before signing in:
          </p>
          <ul className="list-disc pl-4 text-xs space-y-0.5 font-mono">
            {!isSupabaseConfigured && (
              <>
                <li>NEXT_PUBLIC_SUPABASE_URL</li>
                <li>NEXT_PUBLIC_SUPABASE_ANON_KEY</li>
              </>
            )}
            {!isAdminEmailConfigured && <li>ADMIN_EMAIL</li>}
          </ul>
        </StatusBanner>
      )}

      <StatusBanner variant="error" message={errorMessage} />

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="login-email">Admin email</Label>
          <Input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            disabled={!isConfigured || isLoading}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="admin@example.com"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="login-password">Password</Label>
          <Input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            disabled={!isConfigured || isLoading}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
          />
        </div>

        <Button
          type="submit"
          className="w-full"
          disabled={!isConfigured || isLoading}
          aria-busy={isLoading}
        >
          <Lock className="h-4 w-4" aria-hidden="true" />
          <span>{isLoading ? "Signing in..." : "Sign In"}</span>
        </Button>
      </form>
    </div>
  );
}