import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { defaultContent } from "@/lib/default-content";
import { GithubIcon } from "@/lib/icons";
import {
  getProjectBySlug,
  getPublishedProjects,
  resolveDemoLink,
  resolveRepoLinks,
} from "@/lib/projects";
import { getSafeMediaUrl, isVideoMediaUrl } from "@/lib/utils";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedProjects(defaultContent.projects)
    .filter((project) => typeof project?.slug === "string" && project.slug)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug, defaultContent.projects);

  if (!project) {
    return {
      title: "Project Not Found | Bagus Pradita",
    };
  }

  return {
    title: `${project.title} | Bagus Pradita`,
    description: project.description,
    openGraph: {
      title: `${project.title} | Muhamad Bagus Pradita Kalifatullah`,
      description: project.description,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const projects = getPublishedProjects(defaultContent.projects);
  const currentIndex = projects.findIndex(
    (item) => typeof item?.slug === "string" && item.slug.toLowerCase() === slug?.toLowerCase()
  );
  const project = currentIndex >= 0 ? projects[currentIndex] : null;

  if (!project) {
    notFound();
  }

  const repoLinks = resolveRepoLinks(project);
  const demoLink = resolveDemoLink(project);
  const mediaUrl = getSafeMediaUrl(project?.media_url);
  const isVideo = isVideoMediaUrl(mediaUrl);
  const highlights = Array.isArray(project?.highlights)
    ? project.highlights
    : [];
  const techStack = Array.isArray(project?.tech_stack)
    ? project.tech_stack
    : [];

  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <>
      <Navbar profile={defaultContent.profile} />
      <main id="main-content" className="pt-28 pb-16 md:pt-36 md:pb-24">
        <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 min-h-[44px] md:min-h-9 text-sm font-medium text-muted-foreground hover:text-primary transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to all projects</span>
            </Link>
          </div>

          <header className="space-y-5 pb-8 border-b border-border">
            <p className="font-mono text-xs font-medium text-primary">
              {project.project_type}
              {project.role ? ` · ${project.role}` : ""}
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              {project.title}
            </h1>
            <p className="max-w-3xl text-base sm:text-lg text-muted-foreground leading-relaxed">
              {project.description}
            </p>

            {(repoLinks.length > 0 || demoLink) && (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {demoLink && (
                  <Button asChild>
                    <a
                      href={demoLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>{demoLink.label}</span>
                    </a>
                  </Button>
                )}
                {repoLinks.map((repo) => (
                  <Button
                    key={`${repo.label}-${repo.url}`}
                    variant="outline"
                    asChild
                  >
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <GithubIcon className="h-4 w-4" />
                      <span>{repo.label} Repository</span>
                    </a>
                  </Button>
                ))}
              </div>
            )}
          </header>

          {mediaUrl && (
            <div className="my-10 aspect-video w-full overflow-hidden rounded-lg border border-border bg-muted/40">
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
                  alt={`Screenshot of ${project.title}`}
                  width={1280}
                  height={720}
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          )}

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 pt-4">
            <div className="lg:col-span-8 space-y-8 min-w-0">
              {project.problem && (
                <section className="space-y-2">
                  <h2 className="text-xl font-semibold tracking-tight">
                    Problem
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.problem}
                  </p>
                </section>
              )}

              {project.solution && (
                <section className="space-y-2">
                  <h2 className="text-xl font-semibold tracking-tight">
                    Solution
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.solution}
                  </p>
                </section>
              )}

              {highlights.length > 0 && (
                <section className="space-y-3">
                  <h2 className="text-xl font-semibold tracking-tight">
                    Key Implementation Highlights
                  </h2>
                  <ul className="divide-y divide-border border-y border-border">
                    {highlights.map((item, idx) => (
                      <li
                        key={`${idx}-${item}`}
                        className="py-3 text-sm sm:text-base text-muted-foreground leading-relaxed flex items-start gap-3"
                      >
                        <span className="font-mono text-xs text-primary pt-1 shrink-0">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <aside className="lg:col-span-4 min-w-0">
              <dl className="border-t lg:border-t-0 lg:border-l border-border pt-6 lg:pt-0 lg:pl-6 space-y-6">
                <div>
                  <dt className="font-mono text-xs text-muted-foreground">
                    Role
                  </dt>
                  <dd className="text-sm font-medium text-foreground mt-1">
                    {project.role || "Developer"}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs text-muted-foreground">
                    Category
                  </dt>
                  <dd className="text-sm font-medium text-foreground mt-1">
                    {project.project_type}
                  </dd>
                </div>
                {techStack.length > 0 && (
                  <div>
                    <dt className="font-mono text-xs text-muted-foreground mb-2">
                      Tech Stack
                    </dt>
                    <dd className="flex flex-wrap gap-1.5">
                      {techStack.map((tech, idx) => (
                        <Badge
                          key={`${tech}-${idx}`}
                          variant="outline"
                          className="font-mono text-xs font-normal"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
            </aside>
          </div>

          {(prevProject || nextProject) && (
            <nav
              aria-label="Other projects"
              className="mt-16 pt-8 border-t border-border grid sm:grid-cols-2 gap-4"
            >
              {prevProject ? (
                <Link
                  href={`/projects/${prevProject.slug}`}
                  className="group flex flex-col gap-1 rounded-md border border-border bg-card p-4 min-h-[44px] transition-colors hover:border-primary/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Previous project
                  </span>
                  <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {prevProject.title}
                  </span>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}

              {nextProject && (
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="group flex flex-col items-end text-right gap-1 rounded-md border border-border bg-card p-4 min-h-[44px] transition-colors hover:border-primary/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                    Next project
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {nextProject.title}
                  </span>
                </Link>
              )}
            </nav>
          )}
        </article>
      </main>
      <Footer profile={defaultContent.profile} />
    </>
  );
}
