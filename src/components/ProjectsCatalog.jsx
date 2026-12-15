"use client";

import { useMemo, useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { getPublishedProjects } from "@/lib/projects";

const ALL_FILTER_KEY = "all";
const CORE_FILTER_KEYS = ["Full-Stack", "REST API", "Laravel", "PHP", "Flutter", "Express"];

function matchesFilter(project, filterKey) {
  if (filterKey === ALL_FILTER_KEY) return true;
  if (project?.project_type === filterKey) return true;
  const stacks = Array.isArray(project?.tech_stack) ? project.tech_stack : [];
  return stacks.some((tech) =>
    String(tech).toLowerCase().includes(filterKey.toLowerCase())
  );
}

export default function ProjectsCatalog({
  projects = [],
  locale = DEFAULT_LOCALE,
  ui,
  cardUi,
  fallbackLabels,
  navLoadingLabel,
}) {
  const catalogUi = ui ?? {};
  const allFilterLabel = catalogUi.allFilterLabel ?? "All";
  const projectItems = useMemo(
    () => getPublishedProjects(projects),
    [projects]
  );
  const [activeFilter, setActiveFilter] = useState(ALL_FILTER_KEY);

  const filterOptions = useMemo(() => {
    const options = [
      {
        key: ALL_FILTER_KEY,
        label: allFilterLabel,
        count: projectItems.length,
      },
    ];
    for (const key of CORE_FILTER_KEYS) {
      const count = projectItems.filter((p) => matchesFilter(p, key)).length;
      if (count > 0 && count < projectItems.length) {
        options.push({ key, label: key, count });
      }
    }
    return options;
  }, [projectItems, allFilterLabel]);

  const filteredProjects = useMemo(
    () => projectItems.filter((project) => matchesFilter(project, activeFilter)),
    [projectItems, activeFilter]
  );

  return (
    <section className="pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-8">
          <p className="font-mono text-xs font-medium text-primary">
            {catalogUi.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            {catalogUi.heading}
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            {catalogUi.description}
          </p>
        </div>

        {filterOptions.length > 1 && (
          <div
            role="group"
            aria-label={catalogUi.filterAriaLabel}
            className="flex flex-wrap items-center gap-2 border-y border-border py-4 mb-10"
          >
            {filterOptions.map((option) => {
              const isActive = activeFilter === option.key;
              return (
                <Button
                  key={option.key}
                  type="button"
                  size="sm"
                  variant={isActive ? "default" : "outline"}
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(option.key)}
                  className="font-mono text-xs"
                >
                  <span>{option.label}</span>
                  <span
                    className={
                      isActive ? "opacity-80" : "text-muted-foreground"
                    }
                  >
                    ({option.count})
                  </span>
                </Button>
              );
            })}
          </div>
        )}

        {filteredProjects.length === 0 ? (
          <div className="rounded-lg border border-border bg-card p-8 text-center space-y-3">
            <p className="text-sm text-muted-foreground">
              {catalogUi.emptyMessage}
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setActiveFilter(ALL_FILTER_KEY)}
            >
              {catalogUi.resetFilterLabel}
            </Button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project?.id ?? `${project?.slug ?? "project"}-${idx}`}
                project={project}
                headingLevel="h2"
                locale={locale}
                ui={cardUi}
                fallbackLabels={fallbackLabels}
                navLoadingLabel={navLoadingLabel}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
