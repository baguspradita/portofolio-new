import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { loadAdminOverview } from "@/app/admin/_lib/load-admin";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import StatusBanner from "@/components/admin/StatusBanner";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Overview | Admin",
};

function formatUpdatedAt(value) {
  if (!value) {
    return "Not saved to database yet";
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return "Not available";
  }

  return parsed.toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default async function AdminOverviewPage() {
  const { data: overview, errorMessage } = await loadAdminOverview();

  if (errorMessage || !overview) {
    return (
      <div className="space-y-6">
        <AdminPageHeader
          sectionLabel="Overview"
          title="Content Status"
          description="Live status of your portfolio tables and direct links to each editor."
        />
        <StatusBanner
          variant="error"
          message={errorMessage || "Unable to load portfolio overview."}
        />
      </div>
    );
  }

  const sections = [
    {
      index: "01",
      name: "Profile & Hero",
      detail: overview.hasProfile
        ? `Brand handle: ${overview.brandHandle}`
        : "No database row saved yet (public site uses fallback defaults)",
      href: "/admin/profile",
      cta: "Edit profile",
    },
    {
      index: "02",
      name: "Focus Areas",
      detail: `${overview.focusAreasCount} ${
        overview.focusAreasCount === 1 ? "focus area" : "focus areas"
      }`,
      href: "/admin/focus",
      cta: "Manage focus areas",
    },
    {
      index: "03",
      name: "Skills",
      detail: `${overview.skillCategoriesCount} ${
        overview.skillCategoriesCount === 1 ? "category" : "categories"
      }, ${overview.skillsCount} ${overview.skillsCount === 1 ? "skill" : "skills"}`,
      href: "/admin/skills",
      cta: "Manage skills",
    },
    {
      index: "04",
      name: "Projects",
      detail: `${overview.projectsPublishedCount} published, ${overview.projectsDraftCount} draft (${overview.projectsTotalCount} total)`,
      href: "/admin/projects",
      cta: "Manage projects",
    },
    {
      index: "05",
      name: "Social Links",
      detail: `${overview.socialLinksCount} ${
        overview.socialLinksCount === 1 ? "social link" : "social links"
      }`,
      href: "/admin/socials",
      cta: "Manage social links",
    },
  ];

  return (
    <div className="space-y-8">
      <AdminPageHeader
        sectionLabel="Overview"
        title="Content Status"
        description="Live summary of stored portfolio content and direct links to each editor."
        actions={
          <Button variant="outline" asChild>
            <a href="/" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>View Live Site</span>
            </a>
          </Button>
        }
      />

      {!overview.hasProfile && (
        <StatusBanner
          variant="info"
          message="Your site_profile table has no saved row yet. Open Profile & Hero and save once to persist your profile in Supabase."
        />
      )}

      <section
        aria-label="Current availability status"
        className="rounded-md border border-border bg-card p-6"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2 min-w-0">
            <p className="font-mono text-xs text-muted-foreground">
              Public Availability Status
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`h-2.5 w-2.5 rounded-full shrink-0 ${
                  overview.isAvailable
                    ? "bg-emerald-600 dark:bg-emerald-400"
                    : "bg-muted-foreground"
                }`}
                aria-hidden="true"
              />
              <p className="text-lg font-semibold text-foreground">
                {overview.hasProfile
                  ? overview.availabilityText
                  : "Not saved to database yet"}
              </p>
              {overview.hasProfile && (
                <span className="rounded-sm border border-border bg-muted/50 px-2 py-0.5 font-mono text-xs text-foreground">
                  {overview.isAvailable ? "Available" : "Unavailable"}
                </span>
              )}
            </div>
            <p className="text-xs font-mono text-muted-foreground">
              Profile updated: {formatUpdatedAt(overview.updatedAt)}
            </p>
          </div>

          <Button asChild className="shrink-0">
            <Link href="/admin/profile">Edit Profile &amp; Hero</Link>
          </Button>
        </div>
      </section>

      <section aria-label="Content editors" className="space-y-3">
        <h2 className="text-base font-semibold">Content Sections</h2>

        <ul className="divide-y divide-border border-y border-border">
          {sections.map((section) => (
            <li
              key={section.href}
              className="py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-4 min-w-0">
                <span className="font-mono text-xs font-semibold text-primary pt-0.5 shrink-0">
                  {section.index}
                </span>
                <div className="min-w-0 space-y-0.5">
                  <h3 className="text-sm font-semibold text-foreground">
                    {section.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {section.detail}
                  </p>
                </div>
              </div>

              <Button variant="outline" size="sm" asChild className="shrink-0 self-start sm:self-auto">
                <Link href={section.href}>
                  <span>{section.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}