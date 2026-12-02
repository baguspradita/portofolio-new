"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Compass,
  ExternalLink,
  FolderGit2,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  Share2,
  UserCog,
  X,
} from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import StatusBanner from "@/components/admin/StatusBanner";
import { signOutAction } from "@/app/admin/actions";
import { cn } from "@/lib/utils";

const NAV_GROUPS = [
  {
    label: "Overview",
    items: [
      {
        label: "Overview",
        href: "/admin",
        icon: LayoutDashboard,
        exact: true,
      },
    ],
  },
  {
    label: "Content",
    items: [
      { label: "Profile & Hero", href: "/admin/profile", icon: UserCog },
      { label: "Focus Areas", href: "/admin/focus", icon: Compass },
      { label: "Skills", href: "/admin/skills", icon: Layers },
      { label: "Projects", href: "/admin/projects", icon: FolderGit2 },
      { label: "Social Links", href: "/admin/socials", icon: Share2 },
    ],
  },
];

function isRouteActive(pathname, item) {
  if (item.exact) {
    return pathname === item.href;
  }
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function SidebarNav({
  pathname,
  adminEmail,
  onNavigate,
  signOutFormAction,
  isSigningOut,
  signOutError,
}) {
  return (
    <div className="flex flex-1 flex-col justify-between gap-6 overflow-y-auto p-4">
      <nav aria-label="Admin navigation" className="space-y-6">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="space-y-1.5">
            <p className="px-3 font-mono text-xs font-medium text-muted-foreground">
              {group.label}
            </p>
            <ul className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isRouteActive(pathname, item);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-[44px] md:min-h-9 items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring",
                        active
                          ? "bg-primary text-primary-foreground font-medium"
                          : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="space-y-3 border-t border-sidebar-border pt-4">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] md:min-h-9 items-center justify-between gap-2 rounded-md border border-sidebar-border bg-background px-3 py-2 text-sm text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring"
        >
          <span>View Live Site</span>
          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>

        <div className="flex min-h-[44px] md:min-h-9 items-center justify-between rounded-md px-3 py-1.5">
          <span className="text-sm text-sidebar-foreground">Theme</span>
          <ThemeToggle />
        </div>

        {adminEmail && (
          <p
            className="truncate px-3 font-mono text-xs text-muted-foreground"
            title={adminEmail}
          >
            {adminEmail}
          </p>
        )}

        <StatusBanner variant="error" message={signOutError} />

        <form action={signOutFormAction}>
          <Button
            type="submit"
            variant="outline"
            className="w-full justify-start"
            disabled={isSigningOut}
            aria-busy={isSigningOut}
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>{isSigningOut ? "Signing out..." : "Sign Out"}</span>
          </Button>
        </form>
      </div>
    </div>
  );
}

export default function AdminSidebar({
  brandHandle = "bagusprdta",
  adminEmail = "",
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [signOutError, setSignOutError] = useState("");
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);

  const [, signOutFormAction, isSigningOut] = useActionState(async () => {
    setSignOutError("");
    const result = await signOutAction();
    if (result?.ok) {
      setMobileOpen(false);
      router.push("/admin/login");
      router.refresh();
    } else {
      setSignOutError(result?.message || "Unable to sign out right now.");
    }
    return result;
  }, null);

  function closeDrawer() {
    setMobileOpen(false);
    requestAnimationFrame(() => {
      menuButtonRef.current?.focus();
    });
  }

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
        requestAnimationFrame(() => {
          menuButtonRef.current?.focus();
        });
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 flex min-h-14 items-center justify-between gap-3 border-b border-sidebar-border bg-sidebar-background px-4 md:hidden">
        <Link
          href="/admin"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-sm text-sm font-semibold text-sidebar-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring"
        >
          <span>{brandHandle}</span>
          <span className="font-mono text-xs font-normal text-muted-foreground">
            Admin
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Button
            ref={menuButtonRef}
            type="button"
            variant="outline"
            size="sm"
            aria-expanded={mobileOpen}
            aria-controls="admin-mobile-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Menu</span>
          </Button>
        </div>
      </header>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex md:hidden bg-background/80"
          role="presentation"
          onClick={closeDrawer}
        >
          <aside
            id="admin-mobile-drawer"
            aria-label="Admin mobile navigation"
            className="flex h-full w-72 max-w-[85vw] flex-col border-r border-sidebar-border bg-sidebar-background text-sidebar-foreground"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex min-h-14 items-center justify-between border-b border-sidebar-border px-4">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-sidebar-foreground">
                  {brandHandle}
                </p>
                <p className="font-mono text-xs text-muted-foreground">
                  Portfolio Admin
                </p>
              </div>
              <Button
                ref={closeButtonRef}
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Close menu"
                onClick={closeDrawer}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <SidebarNav
              pathname={pathname}
              adminEmail={adminEmail}
              onNavigate={() => setMobileOpen(false)}
              signOutFormAction={signOutFormAction}
              isSigningOut={isSigningOut}
              signOutError={signOutError}
            />
          </aside>
        </div>
      )}

      <aside
        aria-label="Admin sidebar"
        className="hidden md:flex md:w-64 md:shrink-0 md:flex-col md:border-r md:border-sidebar-border md:bg-sidebar-background md:text-sidebar-foreground md:sticky md:top-0 md:h-screen"
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-sidebar-border px-5">
          <Link
            href="/admin"
            className="min-w-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring"
          >
            <p className="truncate text-sm font-semibold text-sidebar-foreground">
              {brandHandle}
            </p>
            <p className="font-mono text-xs text-muted-foreground">
              Portfolio Admin
            </p>
          </Link>
        </div>

        <SidebarNav
          pathname={pathname}
          adminEmail={adminEmail}
          signOutFormAction={signOutFormAction}
          isSigningOut={isSigningOut}
          signOutError={signOutError}
        />
      </aside>
    </>
  );
}