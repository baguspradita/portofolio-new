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
import { getSafeHttpUrl } from "@/lib/utils";
import { ExternalLink } from "lucide-react";

const MAX_VISIBLE_TECH = 6;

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
              const githubUrl = getSafeHttpUrl(project?.github_url);
              const githubBackendUrl = getSafeHttpUrl(
                project?.github_backend_url
              );
              const githubFrontendUrl = getSafeHttpUrl(
                project?.github_frontend_url
              );
              const demoUrl = getSafeHttpUrl(project?.demo_url);
              const hasSplitRepos = Boolean(
                githubBackendUrl || githubFrontendUrl
              );
              const hasLinks = Boolean(
                hasSplitRepos || githubUrl || demoUrl
              );

              return (
                <ScrollReveal
                  key={project?.id ?? `${project?.title ?? "project"}-${idx}`}
                  delay={idx * 0.05}
                >
                  <Card className="h-full flex flex-col border-border bg-card shadow-none transition-colors hover:border-primary/50">
                    <CardHeader>
                      <div className="flex items-center justify-between gap-2 text-xs font-mono text-primary mb-1">
                        <span className="font-semibold">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{project?.project_type}</span>
                      </div>
                      <CardTitle className="text-base leading-snug">
                        {project?.title}
                      </CardTitle>
                      <CardDescription className="leading-relaxed">
                        {project?.description}
                      </CardDescription>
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
                        {hasSplitRepos ? (
                          <>
                            {githubBackendUrl && (
                              <Button variant="ghost" size="sm" asChild>
                                <a
                                  href={githubBackendUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <GithubIcon className="h-4 w-4" />
                                  Backend
                                  <span className="sr-only">
                                    {" "}
                                    repository for {project?.title}
                                  </span>
                                </a>
                              </Button>
                            )}
                            {githubFrontendUrl && (
                              <Button variant="ghost" size="sm" asChild>
                                <a
                                  href={githubFrontendUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <GithubIcon className="h-4 w-4" />
                                  Frontend
                                  <span className="sr-only">
                                    {" "}
                                    repository for {project?.title}
                                  </span>
                                </a>
                              </Button>
                            )}
                          </>
                        ) : (
                          githubUrl && (
                            <Button variant="ghost" size="sm" asChild>
                              <a
                                href={githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <GithubIcon className="h-4 w-4" />
                                Code
                                <span className="sr-only">
                                  {" "}
                                  repository for {project?.title}
                                </span>
                              </a>
                            </Button>
                          )
                        )}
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
                              Demo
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