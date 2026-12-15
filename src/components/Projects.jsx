import Link from "next/link";
import { PendingLinkContent } from "@/components/LinkPendingIndicator";
import ProjectCard from "@/components/ProjectCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { DEFAULT_LOCALE, localizePath } from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";
import { formatTemplate, getUiDictionary } from "@/lib/i18n/ui";
import { getPublishedProjects } from "@/lib/projects";
import { ArrowRight } from "lucide-react";

export default function Projects({
  projects,
  limit,
  locale = DEFAULT_LOCALE,
}) {
  const localizedProjects = getLocalizedContent(locale).projects;
  const uiDictionary = getUiDictionary(locale);
  const ui = uiDictionary.projects;
  const navLoadingLabel = uiDictionary.navbar.loadingPage;
  const allProjects = getPublishedProjects(projects ?? localizedProjects);
  const projectItems =
    typeof limit === "number" && limit > 0
      ? allProjects.slice(0, limit)
      : allProjects;

  return (
    <section id="projects" className="py-14 md:py-24 border-t border-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              {limit ? ui.featuredHeading : ui.selectedHeading}
            </h2>
            <Link
              href={localizePath("/projects", locale)}
              className="inline-flex items-center gap-1.5 min-h-[44px] md:min-h-9 font-mono text-xs font-medium text-primary hover:underline rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <PendingLinkContent
                mode="overlay"
                delayClass="delay-150"
                pendingLabel={navLoadingLabel}
              >
                <span>
                  {formatTemplate(ui.viewAllTemplate, {
                    count: allProjects.length,
                  })}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </PendingLinkContent>
            </Link>
          </div>
        </ScrollReveal>

        {projectItems.length === 0 ? (
          <p className="text-sm text-muted-foreground">{ui.emptyMessage}</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {projectItems.map((project, idx) => (
              <ScrollReveal
                key={project?.id ?? `${project?.title ?? "project"}-${idx}`}
                delay={idx * 0.05}
              >
                <ProjectCard
                  project={project}
                  headingLevel="h3"
                  locale={locale}
                  ui={uiDictionary.projectCard}
                  fallbackLabels={ui.fallbackLabels}
                  navLoadingLabel={navLoadingLabel}
                />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
