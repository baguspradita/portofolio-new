"use client";

import { useMemo, useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { defaultContent } from "@/lib/default-content";
import { getPublishedProjects } from "@/lib/projects";

const CORE_FILTER_KEYS = ["Full-Stack", "REST API", "Laravel", "PHP", "Flutter", "Express"];

function matchesFilter(project, filterKey) {
  if (filterKey === "All") return true;
  if (project?.project_type === filterKey) return true;
  const stacks = Array.isArray(project?.tech_stack) ? project.tech_stack : [];
  return stacks.some((tech) =>
    String(tech).toLowerCase().includes(filterKey.toLowerCase())
  );
}

export default function ProjectsCatalog({
  projects = defaultContent.projects,
}) {
  const projectItems = useMemo(() => getPublishedProjects(projects), [projects]);
  const [activeFilter, setActiveFilter] = useState("All");

  const filterOptions = useMemo(() => {
    const options = [{ label: "All", count: projectItems.length }];
    for (const key of CORE_FILTER_KEYS) {
      const count = projectItems.filter((p) => matchesFilter(p, key)).length;
      if (count > 0 && count < projectItems.length) {
        options.push({ label: key, count });
      }
    }
    return options;
  }, [projectItems]);

  const filteredProjects = useMemo(
    () => projectItems.filter((project) => matchesFilter(project, activeFilter)),
    [projectItems, activeFilter]
  );

  return (
    <section className="pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-8">
          <p className="font-mono text-xs font-medium text-primary">Projects</p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Selected Work &amp; Case Studies
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            Web systems, REST APIs, and full-stack applications covering
            problem scope, architecture, and implementation details.
          </p>
        </div>

        {filterOptions.length > 1 && (
          <div
            role="group"
            aria-label="Filter projects by type or technology"
            className="flex flex-wrap items-center gap-2 border-y border-border py-4 mb-10"
          >
            {filterOptions.map((option) => {
              const isActive = activeFilter === option.label;
              return (
                <Button
                  key={option.label}
                  type="button"
                  size="sm"
                  variant={isActive ? "default" : "outline"}
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(option.label)}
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
              No projects match the selected filter.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setActiveFilter("All")}
            >
              Show all projects
            </Button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project?.id ?? `${project?.slug ?? "project"}-${idx}`}
                project={project}
                headingLevel="h2"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
