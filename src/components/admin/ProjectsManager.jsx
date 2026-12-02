"use client";

import { useActionState, useRef, useState } from "react";
import { ExternalLink, Pencil, Plus, X } from "lucide-react";
import {
  deleteProjectAction,
  upsertProjectAction,
} from "@/app/admin/actions";
import { GithubIcon } from "@/lib/icons";
import { getSafeHttpUrl } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import ConfirmDeleteButton from "@/components/admin/ConfirmDeleteButton";
import StatusBanner from "@/components/admin/StatusBanner";

function ProjectForm({
  initialProject,
  defaultSortOrder,
  titleInputRef,
  onSuccess,
  onError,
  onCancelEdit,
}) {
  const [isPublished, setIsPublished] = useState(
    initialProject ? Boolean(initialProject.is_published) : true
  );

  const [state, formAction, isPending] = useActionState(
    async (prevState, formData) => {
      const result = await upsertProjectAction(prevState, formData);
      if (result?.ok) {
        onSuccess(result);
      } else {
        onError(result);
      }
      return result;
    },
    null
  );

  const fieldErrors = state?.fieldErrors;
  const isEditing = Boolean(initialProject?.id);
  const initialTechStack = Array.isArray(initialProject?.tech_stack)
    ? initialProject.tech_stack.join(", ")
    : "";

  return (
    <form
      action={formAction}
      className="rounded-md border border-border bg-card p-5 space-y-4"
    >
      <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
        <h2 className="text-base font-semibold">
          {isEditing ? "Edit Project" : "Add Project"}
        </h2>
        {isEditing && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onCancelEdit}
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>Cancel</span>
          </Button>
        )}
      </div>

      {isEditing && <input type="hidden" name="id" value={initialProject.id} />}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="project-title">Project title</Label>
          <Input
            ref={titleInputRef}
            id="project-title"
            name="title"
            required
            maxLength={160}
            defaultValue={initialProject?.title ?? ""}
            placeholder="AetherNote"
          />
          {fieldErrors?.title?.[0] && (
            <p className="text-xs text-red-700 dark:text-red-400" role="alert">
              {fieldErrors.title[0]}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="project-type">Project type</Label>
          <Input
            id="project-type"
            name="project_type"
            required
            maxLength={60}
            defaultValue={initialProject?.project_type ?? ""}
            placeholder="Full-Stack"
          />
          {fieldErrors?.project_type?.[0] && (
            <p className="text-xs text-red-700 dark:text-red-400" role="alert">
              {fieldErrors.project_type[0]}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="project-role">Your role (optional)</Label>
          <Input
            id="project-role"
            name="role"
            maxLength={120}
            defaultValue={initialProject?.role ?? ""}
            placeholder="Solo Full-Stack Developer"
          />
          {fieldErrors?.role?.[0] && (
            <p className="text-xs text-red-700 dark:text-red-400" role="alert">
              {fieldErrors.role[0]}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="project-media-url">
            Screenshot / Video URL (optional)
          </Label>
          <Input
            id="project-media-url"
            name="media_url"
            maxLength={500}
            defaultValue={initialProject?.media_url ?? ""}
            placeholder="/projects/aethernote.png or https://..."
          />
          <p className="text-xs text-muted-foreground">
            Supports image (.png, .jpg, .webp) or video (.mp4, .webm) URLs or /public paths.
          </p>
          {fieldErrors?.media_url?.[0] && (
            <p className="text-xs text-red-700 dark:text-red-400" role="alert">
              {fieldErrors.media_url[0]}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="project-problem">Problem (optional)</Label>
          <Textarea
            id="project-problem"
            name="problem"
            rows={3}
            maxLength={600}
            defaultValue={initialProject?.problem ?? ""}
            placeholder="What concrete problem did this project solve?"
          />
          {fieldErrors?.problem?.[0] && (
            <p className="text-xs text-red-700 dark:text-red-400" role="alert">
              {fieldErrors.problem[0]}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="project-solution">Solution (optional)</Label>
          <Textarea
            id="project-solution"
            name="solution"
            rows={3}
            maxLength={600}
            defaultValue={initialProject?.solution ?? ""}
            placeholder="How did you architect and build the solution?"
          />
          {fieldErrors?.solution?.[0] && (
            <p className="text-xs text-red-700 dark:text-red-400" role="alert">
              {fieldErrors.solution[0]}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="project-description">Description</Label>
        <Textarea
          id="project-description"
          name="description"
          rows={4}
          required
          maxLength={1200}
          defaultValue={initialProject?.description ?? ""}
          placeholder="Concise technical summary of the project architecture and features."
        />
        {fieldErrors?.description?.[0] && (
          <p className="text-xs text-red-700 dark:text-red-400" role="alert">
            {fieldErrors.description[0]}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="project-tech-stack">Tech stack (comma-separated)</Label>
        <Input
          id="project-tech-stack"
          name="tech_stack"
          required
          defaultValue={initialTechStack}
          placeholder="React, Express, PostgreSQL, Tailwind CSS"
        />
        <p className="text-xs text-muted-foreground">
          Separate items with commas. Up to 6 tags render on each project card.
        </p>
        {fieldErrors?.tech_stack?.[0] && (
          <p className="text-xs text-red-700 dark:text-red-400" role="alert">
            {fieldErrors.tech_stack[0]}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="project-github-url">GitHub URL (optional)</Label>
          <Input
            id="project-github-url"
            name="github_url"
            type="url"
            maxLength={500}
            defaultValue={initialProject?.github_url ?? ""}
            placeholder="https://github.com/username/repo"
          />
          {fieldErrors?.github_url?.[0] && (
            <p className="text-xs text-red-700 dark:text-red-400" role="alert">
              {fieldErrors.github_url[0]}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="project-demo-url">Demo URL (optional)</Label>
          <Input
            id="project-demo-url"
            name="demo_url"
            type="url"
            maxLength={500}
            defaultValue={initialProject?.demo_url ?? ""}
            placeholder="https://example.vercel.app"
          />
          {fieldErrors?.demo_url?.[0] && (
            <p className="text-xs text-red-700 dark:text-red-400" role="alert">
              {fieldErrors.demo_url[0]}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="project-github-backend">
            Backend Repo URL (optional)
          </Label>
          <Input
            id="project-github-backend"
            name="github_backend_url"
            type="url"
            maxLength={500}
            defaultValue={initialProject?.github_backend_url ?? ""}
            placeholder="https://github.com/username/backend"
          />
          {fieldErrors?.github_backend_url?.[0] && (
            <p className="text-xs text-red-700 dark:text-red-400" role="alert">
              {fieldErrors.github_backend_url[0]}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="project-github-frontend">
            Frontend Repo URL (optional)
          </Label>
          <Input
            id="project-github-frontend"
            name="github_frontend_url"
            type="url"
            maxLength={500}
            defaultValue={initialProject?.github_frontend_url ?? ""}
            placeholder="https://github.com/username/frontend"
          />
          {fieldErrors?.github_frontend_url?.[0] && (
            <p className="text-xs text-red-700 dark:text-red-400" role="alert">
              {fieldErrors.github_frontend_url[0]}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 sm:items-end">
        <div className="space-y-2">
          <Label htmlFor="project-sort-order">Sort order</Label>
          <Input
            id="project-sort-order"
            name="sort_order"
            type="number"
            min={0}
            max={9999}
            defaultValue={initialProject?.sort_order ?? defaultSortOrder}
          />
          {fieldErrors?.sort_order?.[0] && (
            <p className="text-xs text-red-700 dark:text-red-400" role="alert">
              {fieldErrors.sort_order[0]}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <input
            type="hidden"
            name="is_published"
            value={isPublished ? "true" : "false"}
          />
          <label
            htmlFor="project-is-published"
            className="flex min-h-[44px] md:min-h-10 items-center gap-3 rounded-md border border-border bg-background px-3 py-2 text-sm font-medium text-foreground"
          >
            <input
              id="project-is-published"
              type="checkbox"
              checked={isPublished}
              onChange={(event) => setIsPublished(event.target.checked)}
              className="h-4 w-4 accent-primary rounded border-input focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            />
            <span>Published on portfolio</span>
          </label>
        </div>
      </div>

      <Button
        type="submit"
        className="w-full"
        disabled={isPending}
        aria-busy={isPending}
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        <span>
          {isPending
            ? "Saving..."
            : isEditing
              ? "Save Project"
              : "Add Project"}
        </span>
      </Button>
    </form>
  );
}

export default function ProjectsManager({ projects }) {
  const [editingProject, setEditingProject] = useState(null);
  const [banner, setBanner] = useState(null);
  const [resetCount, setResetCount] = useState(0);
  const titleInputRef = useRef(null);

  const formKey = editingProject
    ? `edit-project-${editingProject.id}`
    : `new-project-${resetCount}`;

  return (
    <div className="space-y-8">
      {banner?.message && (
        <StatusBanner
          variant={banner.ok ? "success" : "error"}
          message={banner.message}
        />
      )}

      <ProjectForm
        key={formKey}
        initialProject={editingProject}
        defaultSortOrder={projects.length + 1}
        titleInputRef={titleInputRef}
        onSuccess={(result) => {
          setEditingProject(null);
          setResetCount((prev) => prev + 1);
          setBanner(result);
        }}
        onError={(result) => setBanner(result)}
        onCancelEdit={() => {
          setEditingProject(null);
          setBanner(null);
        }}
      />

      <section aria-label="Projects list" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold">Stored Projects</h2>
          <span className="font-mono text-xs text-muted-foreground">
            {projects.length} {projects.length === 1 ? "project" : "projects"}
          </span>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-md border border-border bg-card p-6 space-y-3">
            <p className="text-sm font-medium text-foreground">
              No projects saved yet
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Add your first project above. Unpublished drafts stay hidden from the public portfolio until you mark them as published.
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={() => titleInputRef.current?.focus()}
            >
              Add first project
            </Button>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project, index) => {
              const techStack = Array.isArray(project.tech_stack)
                ? project.tech_stack
                : [];
              const githubUrl = getSafeHttpUrl(project.github_url);
              const backendUrl = getSafeHttpUrl(project.github_backend_url);
              const frontendUrl = getSafeHttpUrl(project.github_frontend_url);
              const demoUrl = getSafeHttpUrl(project.demo_url);
              const isBeingEdited = editingProject?.id === project.id;

              return (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-md border border-border bg-card p-5 space-y-4 min-w-0"
                >
                  <div className="space-y-3 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-mono text-xs">
                        <span className="font-semibold text-primary">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-muted-foreground">
                          {project.project_type}
                        </span>
                        <span className="text-muted-foreground">
                          #{project.sort_order}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {isBeingEdited && (
                          <span className="font-mono text-xs font-medium text-primary">
                            Editing
                          </span>
                        )}
                        <span
                          className={
                            project.is_published
                              ? "inline-flex items-center rounded-sm border border-emerald-300 bg-emerald-50 px-2 py-0.5 font-mono text-xs text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-200"
                              : "inline-flex items-center rounded-sm border border-border bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground"
                          }
                        >
                          {project.is_published ? "Published" : "Draft"}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-base font-semibold leading-snug text-foreground">
                        {project.title}
                      </h3>
                      {project.role && (
                        <p className="font-mono text-xs text-muted-foreground">
                          Role: {project.role}
                        </p>
                      )}
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {techStack.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {techStack.map((tech, techIdx) => (
                          <Badge
                            key={`${project.id}-${tech}-${techIdx}`}
                            variant="outline"
                            className="font-mono text-xs font-normal"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    )}

                    {(githubUrl || backendUrl || frontendUrl || demoUrl) && (
                      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground pt-1">
                        {githubUrl && (
                          <a
                            href={githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-sm"
                          >
                            <GithubIcon className="h-3.5 w-3.5" />
                            <span>Repo</span>
                          </a>
                        )}
                        {backendUrl && (
                          <a
                            href={backendUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-sm"
                          >
                            <GithubIcon className="h-3.5 w-3.5" />
                            <span>Backend</span>
                          </a>
                        )}
                        {frontendUrl && (
                          <a
                            href={frontendUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-sm"
                          >
                            <GithubIcon className="h-3.5 w-3.5" />
                            <span>Frontend</span>
                          </a>
                        )}
                        {demoUrl && (
                          <a
                            href={demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-sm"
                          >
                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>Demo</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border pt-3">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      aria-label={`Edit ${project.title}`}
                      onClick={() => {
                        setEditingProject(project);
                        setBanner(null);
                        requestAnimationFrame(() => {
                          titleInputRef.current?.focus();
                        });
                      }}
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </Button>

                    <ConfirmDeleteButton
                      itemId={project.id}
                      itemLabel={project.title}
                      action={deleteProjectAction}
                      onResult={(result) => {
                        if (result?.ok && editingProject?.id === project.id) {
                          setEditingProject(null);
                        }
                        setBanner(result);
                      }}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}