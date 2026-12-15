import Link from "next/link";
import { PendingLinkContent } from "@/components/LinkPendingIndicator";
import ProjectImage from "@/components/ProjectImage";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NAVBAR_LABELS } from "@/lib/i18n/chrome-labels";
import { DEFAULT_LOCALE, localizePath, normalizeLocale } from "@/lib/i18n/config";
import { GithubIcon } from "@/lib/icons";
import { resolveDemoLink, resolveRepoLinks } from "@/lib/projects";
import { formatTemplate, getSafeMediaUrl, isVideoMediaUrl } from "@/lib/utils";
import { ExternalLink } from "lucide-react";

const MAX_VISIBLE_TECH = 6;

export default function ProjectCard({
  project,
  headingLevel = "h3",
  locale = DEFAULT_LOCALE,
  ui,
  fallbackLabels,
  navLoadingLabel,
}) {
  const activeLocale = normalizeLocale(locale);
  const cardUi = ui ?? {};
  const resolvedNavLoadingLabel =
    navLoadingLabel ??
    (NAVBAR_LABELS[activeLocale] ?? NAVBAR_LABELS[DEFAULT_LOCALE]).loadingPage;
  const HeadingTag = headingLevel === "h2" ? "h2" : "h3";
  const techStack = Array.isArray(project?.tech_stack)
    ? project.tech_stack
    : [];
  const repoLinks = resolveRepoLinks(project, fallbackLabels ?? activeLocale);
  const demoLink = resolveDemoLink(project, fallbackLabels ?? activeLocale);
  const mediaUrl = getSafeMediaUrl(project?.media_url);
  const isVideo = isVideoMediaUrl(mediaUrl);
  const slug = typeof project?.slug === "string" ? project.slug.trim() : "";
  const detailHref = slug
    ? localizePath(`/projects/${slug}`, activeLocale)
    : null;
  const projectType =
    typeof project?.project_type === "string"
      ? project.project_type.trim()
      : "";
  const role = typeof project?.role === "string" ? project.role.trim() : "";
  const metadataLabel = [projectType, role].filter(Boolean).join(" · ");
  const problem =
    typeof project?.problem === "string" ? project.problem.trim() : "";
  const solution =
    typeof project?.solution === "string" ? project.solution.trim() : "";
  const hasProblemSolution = Boolean(problem || solution);
  const hasLinks = Boolean(detailHref || repoLinks.length > 0 || demoLink);
  const projectTitle = project?.title ?? cardUi.previewFallbackTitle ?? "";

  return (
    <Card className="h-full flex flex-col border-border bg-card shadow-none transition-colors hover:border-primary/50 overflow-hidden min-w-0">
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
            <ProjectImage
              src={mediaUrl}
              alt={formatTemplate(cardUi.previewAltTemplate ?? "{title}", {
                title: projectTitle,
              })}
              width={1280}
              height={720}
              loading="lazy"
              className="h-full w-full object-cover"
              errorText={cardUi.imageError ?? ""}
            />
          )}
        </div>
      )}
      <CardHeader>
        {metadataLabel && (
          <p className="text-xs font-mono text-primary mb-1">{metadataLabel}</p>
        )}
        <HeadingTag className="text-base font-semibold leading-snug tracking-tight">
          {detailHref ? (
            <Link
              href={detailHref}
              className="inline-flex items-center min-h-[44px] md:min-h-0 hover:text-primary transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {project?.title}
            </Link>
          ) : (
            project?.title
          )}
        </HeadingTag>
        {hasProblemSolution ? (
          <dl className="space-y-2 pt-1 text-sm leading-relaxed">
            {problem && (
              <div>
                <dt className="font-mono text-xs font-medium text-foreground">
                  {cardUi.problemLabel ?? "Problem"}
                </dt>
                <dd className="text-muted-foreground mt-0.5">{problem}</dd>
              </div>
            )}
            {solution && (
              <div>
                <dt className="font-mono text-xs font-medium text-foreground">
                  {cardUi.solutionLabel ?? "Solution"}
                </dt>
                <dd className="text-muted-foreground mt-0.5">{solution}</dd>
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
        <CardFooter className="mt-auto gap-2 flex-wrap justify-between border-t border-border/60 pt-4">
          <div className="flex flex-wrap items-center gap-1">
            {repoLinks.map((repo) => (
              <Button
                key={`${repo.label}-${repo.url}`}
                variant="ghost"
                size="sm"
                asChild
              >
                <a href={repo.url} target="_blank" rel="noopener noreferrer">
                  <GithubIcon className="h-4 w-4" />
                  {repo.label}
                  <span className="sr-only">
                    {formatTemplate(cardUi.repoSrTemplate ?? "", {
                      title: projectTitle,
                    })}
                  </span>
                </a>
              </Button>
            ))}
            {demoLink && (
              <Button variant="ghost" size="sm" asChild>
                <a href={demoLink.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  {demoLink.label}
                  <span className="sr-only">
                    {formatTemplate(cardUi.forProjectSrTemplate ?? "", {
                      title: projectTitle,
                    })}
                  </span>
                </a>
              </Button>
            )}
          </div>
          {detailHref && (
            <Button
              variant="ghost"
              size="sm"
              className="text-primary hover:text-primary"
              asChild
            >
              <Link href={detailHref}>
                <PendingLinkContent
                  mode="overlay"
                  delayClass="delay-150"
                  pendingLabel={resolvedNavLoadingLabel}
                >
                  <span>{cardUi.detailsLabel ?? "Details"}</span>
                  <span className="sr-only">
                    {formatTemplate(cardUi.forProjectSrTemplate ?? "", {
                      title: projectTitle,
                    })}
                  </span>
                </PendingLinkContent>
              </Link>
            </Button>
          )}
        </CardFooter>
      )}
    </Card>
  );
}
