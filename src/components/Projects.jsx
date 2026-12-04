import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { defaultContent } from "@/lib/default-content";
import { GithubIcon } from "@/lib/icons";
import { getSafeHttpUrl, getSafeMediaUrl, isVideoMediaUrl } from "@/lib/utils";
import { ExternalLink } from "lucide-react";

const MAX_VISIBLE_TECH = 6;

function resolveRepoLinks(project) {
  if (Array.isArray(project?.repos) && project.repos.length > 0) {
    return project.repos
      .map((repo) => {
        const safeUrl = getSafeHttpUrl(repo?.url);
        if (!safeUrl) return null;
        return {
          label: typeof repo?.label === "string" && repo.label.trim() ? repo.label.trim() : "Code",
          url: safeUrl,
        };
      })
      .filter(Boolean);
  }

  const backendUrl = getSafeHttpUrl(project?.github_backend_url);
  const frontendUrl = getSafeHttpUrl(project?.github_frontend_url);
  if (backendUrl || frontendUrl) {
    return [
      backendUrl ? { label: "Backend", url: backendUrl } : null,
      frontendUrl ? { label: "Frontend", url: frontendUrl } : null,
    ].filter(Boolean);
  }

  const singleUrl = getSafeHttpUrl(project?.github_url);
  return singleUrl ? [{ label: "Code", url: singleUrl }] : [];
}

export default function Projects({ projects = defaultContent.projects }) {
  const projectItems = Array.isArray(projects)
    ? projects
    : defaultContent.projects;

  return (
    <section id="projects" className="py-16 md:py-28">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="font-mono text-xs font-medium text-primary">
                Projects
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-2">
                Selected Projects
              </h2>
            </div>
            <p className="hidden sm:block font-mono text-xs text-muted-foreground">
              {projectItems.length}{" "}
              {projectItems.length === 1 ? "project" : "projects"}
            </p>
          </div>
        </ScrollReveal>

        {projectItems.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No published projects yet.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {projectItems.map((project, idx) => {
              const techStack = Array.isArray(project?.tech_stack)
                ? project.tech_stack
                : [];
              const repoLinks = resolveRepoLinks(project);
              const demoUrl = getSafeHttpUrl(project?.demo_url);
              const demoLabel =
                typeof project?.demo_label === "string" &&
                project.demo_label.trim()
                  ? project.demo_label.trim()
                  : "Demo";
              const mediaUrl = getSafeMediaUrl(project?.media_url);
              const isVideo = isVideoMediaUrl(mediaUrl);
              const role = typeof project?.role === "string" ? project.role.trim() : "";
              const problem =
                typeof project?.problem === "string" ? project.problem.trim() : "";
              const solution =
                typeof project?.solution === "string" ? project.solution.trim() : "";
              const hasProblemSolution = Boolean(problem || solution);
              const hasLinks = Boolean(repoLinks.length > 0 || demoUrl);

              return (
                <ScrollReveal
                  key={project?.id ?? `${project?.title ?? "project"}-${idx}`}
                  delay={idx * 0.05}
                >
                  <Card className="h-full flex flex-col border-border bg-card shadow-none transition-colors hover:border-primary/50 overflow-hidden">
                    {mediaUrl && (
                      <div className="aspect-video w-full border-b border-border bg-muted/40 overflow-hidden">
                        {isVideo ? (
                          <video
                            src={mediaUrl}
                            controls
                            preload="metadata"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={mediaUrl}
                            alt={`Preview of ${project?.title ?? "project"}`}
                            width={1280}
                            height={720}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>
                    )}
                    <CardHeader>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-primary mb-1">
                        <span className="font-semibold">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>
                          {project?.project_type}
                          {role ? ` · ${role}` : ""}
                        </span>
                      </div>
                      <CardTitle className="text-base leading-snug">
                        {project?.title}
                      </CardTitle>
                      {hasProblemSolution ? (
                        <dl className="space-y-2 pt-1 text-sm leading-relaxed">
                          {problem && (
                            <div>
                              <dt className="font-mono text-xs font-medium text-foreground">
                                Problem
                              </dt>
                              <dd className="text-muted-foreground mt-0.5">
                                {problem}
                              </dd>
                            </div>
                          )}
                          {solution && (
                            <div>
                              <dt className="font-mono text-xs font-medium text-foreground">
                                Solution
                              </dt>
                              <dd className="text-muted-foreground mt-0.5">
                                {solution}
                              </dd>
                            </div>
                          )}
                        </dl>
                      ) : (
                        <CardDescription className="leading-relaxed">
                          {project?.description}
                        </CardDescription>
                      )}
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-1.5">
                        {techStack.slice(0, MAX_VISIBLE_TECH).map((t, tIdx) => (
                          <Badge
                            key={`${t}-${tIdx}`}
                            variant="outline"
                            className="font-mono text-xs font-normal"
                          >
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                    {hasLinks && (
                      <CardFooter className="mt-auto gap-2 flex-wrap">
                        {repoLinks.map((repo) => (
                          <Button
                            key={`${repo.label}-${repo.url}`}
                            variant="ghost"
                            size="sm"
                            asChild
                          >
                            <a
                              href={repo.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <GithubIcon className="h-4 w-4" />
                              {repo.label}
                              <span className="sr-only">
                                {" "}
                                repository for {project?.title}
                              </span>
                            </a>
                          </Button>
                        ))}
                        {demoUrl && (
                          <Button variant="ghost" size="sm" asChild>
                            <a
                              href={demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink
                                className="h-4 w-4"
                                aria-hidden="true"
                              />
                              {demoLabel}
                              <span className="sr-only">
                                {" "}
                                for {project?.title}
                              </span>
                            </a>
                          </Button>
                        )}
                      </CardFooter>
                    )}
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}