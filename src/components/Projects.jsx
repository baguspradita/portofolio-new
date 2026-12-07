import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { defaultContent } from "@/lib/default-content";
import { getPublishedProjects } from "@/lib/projects";
import { ArrowRight } from "lucide-react";

export default function Projects({
  projects = defaultContent.projects,
  limit,
}) {
  const allProjects = getPublishedProjects(projects);
  const projectItems =
    typeof limit === "number" && limit > 0
      ? allProjects.slice(0, limit)
      : allProjects;

  return (
    <section id="projects" className="py-16 md:py-28 border-t border-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              {limit ? "Featured Projects" : "Selected Projects"}
            </h2>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 min-h-[44px] md:min-h-9 font-mono text-xs font-medium text-primary hover:underline rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span>View all ({allProjects.length})</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>

        {projectItems.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No published projects yet.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {projectItems.map((project, idx) => (
              <ScrollReveal
                key={project?.id ?? `${project?.title ?? "project"}-${idx}`}
                delay={idx * 0.05}
              >
                <ProjectCard project={project} headingLevel="h3" />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
