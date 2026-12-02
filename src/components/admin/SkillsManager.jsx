"use client";

import { useActionState, useRef, useState } from "react";
import { Pencil, Plus, X } from "lucide-react";
import {
  addSkillAction,
  deleteSkillAction,
  deleteSkillCategoryAction,
  upsertSkillCategoryAction,
} from "@/app/admin/actions";
import { SKILL_CATEGORY_ICON_KEYS } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AdminSelect } from "@/components/admin/AdminSelect";
import ConfirmDeleteButton from "@/components/admin/ConfirmDeleteButton";
import IconGlyph from "@/components/admin/IconGlyph";
import StatusBanner from "@/components/admin/StatusBanner";

const CATEGORY_ICON_LABELS = {
  server: "Server",
  monitor: "Monitor",
  wrench: "Wrench",
  code: "Code",
  database: "Database",
  terminal: "Terminal",
  layers: "Layers",
  cpu: "CPU",
};

function SkillCategoryForm({
  initialCategory,
  defaultSortOrder,
  titleInputRef,
  onSuccess,
  onError,
  onCancelEdit,
}) {
  const [selectedIcon, setSelectedIcon] = useState(
    initialCategory?.icon_key || SKILL_CATEGORY_ICON_KEYS[0]
  );

  const [state, formAction, isPending] = useActionState(
    async (prevState, formData) => {
      const result = await upsertSkillCategoryAction(prevState, formData);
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
  const isEditing = Boolean(initialCategory?.id);

  return (
    <form
      action={formAction}
      className="rounded-md border border-border bg-card p-5 space-y-4"
    >
      <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
        <h2 className="text-base font-semibold">
          {isEditing ? "Edit Skill Category" : "Add Skill Category"}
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

      {isEditing && (
        <input type="hidden" name="id" value={initialCategory.id} />
      )}

      <div className="space-y-2">
        <Label htmlFor="category-title">Category title</Label>
        <Input
          ref={titleInputRef}
          id="category-title"
          name="title"
          required
          maxLength={80}
          defaultValue={initialCategory?.title ?? ""}
          placeholder="Backend"
        />
        {fieldErrors?.title?.[0] && (
          <p className="text-xs text-red-700 dark:text-red-400" role="alert">
            {fieldErrors.title[0]}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="category-icon">Icon</Label>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-11 w-11 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-md border border-border bg-muted/40 text-primary">
              <IconGlyph iconKey={selectedIcon} className="h-4 w-4" />
            </span>
            <AdminSelect
              id="category-icon"
              name="icon_key"
              value={selectedIcon}
              onChange={(event) => setSelectedIcon(event.target.value)}
            >
              {SKILL_CATEGORY_ICON_KEYS.map((key) => (
                <option key={key} value={key}>
                  {CATEGORY_ICON_LABELS[key] || key}
                </option>
              ))}
            </AdminSelect>
          </div>
          {fieldErrors?.icon_key?.[0] && (
            <p className="text-xs text-red-700 dark:text-red-400" role="alert">
              {fieldErrors.icon_key[0]}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="category-sort-order">Sort order</Label>
          <Input
            id="category-sort-order"
            name="sort_order"
            type="number"
            min={0}
            max={9999}
            defaultValue={initialCategory?.sort_order ?? defaultSortOrder}
          />
          {fieldErrors?.sort_order?.[0] && (
            <p className="text-xs text-red-700 dark:text-red-400" role="alert">
              {fieldErrors.sort_order[0]}
            </p>
          )}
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
              ? "Save Category"
              : "Add Category"}
        </span>
      </Button>
    </form>
  );
}

function AddSkillForm({ categoryId, nextSortOrder, onBanner }) {
  const [resetCount, setResetCount] = useState(0);
  const [state, formAction, isPending] = useActionState(
    async (prevState, formData) => {
      const result = await addSkillAction(prevState, formData);
      if (result?.ok) {
        setResetCount((prev) => prev + 1);
      }
      onBanner(result);
      return result;
    },
    null
  );

  const nameId = `skill-name-${categoryId}`;
  const sortId = `skill-sort-${categoryId}`;

  return (
    <form
      key={`add-skill-${categoryId}-${resetCount}`}
      action={formAction}
      className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-end"
    >
      <input type="hidden" name="category_id" value={categoryId} />

      <div className="flex-1 min-w-0 space-y-1.5">
        <Label htmlFor={nameId}>New skill name</Label>
        <Input
          id={nameId}
          name="name"
          required
          maxLength={60}
          placeholder="Add a skill (e.g. TypeScript)"
        />
        {state?.fieldErrors?.name?.[0] && (
          <p className="text-xs text-red-700 dark:text-red-400" role="alert">
            {state.fieldErrors.name[0]}
          </p>
        )}
      </div>

      <div className="w-full sm:w-28 space-y-1.5">
        <Label htmlFor={sortId}>Sort order</Label>
        <Input
          id={sortId}
          name="sort_order"
          type="number"
          min={0}
          max={9999}
          defaultValue={nextSortOrder}
        />
      </div>

      <Button
        type="submit"
        variant="secondary"
        disabled={isPending}
        aria-busy={isPending}
        className="w-full sm:w-auto shrink-0"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        <span>{isPending ? "Adding..." : "Add Skill"}</span>
      </Button>
    </form>
  );
}

function CategoryPanel({
  category,
  isEditing,
  onEdit,
  onDeletedCategory,
  onBanner,
}) {
  const skills = Array.isArray(category.skills) ? category.skills : [];

  return (
    <article className="rounded-md border border-border bg-card p-5 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <IconGlyph
            iconKey={category.icon_key}
            className="h-4 w-4 text-primary shrink-0"
          />
          <h3 className="text-base font-semibold truncate">{category.title}</h3>
          <span className="font-mono text-xs text-muted-foreground">
            #{category.sort_order}
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            ({skills.length})
          </span>
          {isEditing && (
            <span className="font-mono text-xs font-medium text-primary">
              Editing
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-label={`Edit category ${category.title}`}
            onClick={onEdit}
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit</span>
          </Button>
          <ConfirmDeleteButton
            itemId={category.id}
            itemLabel={category.title}
            warningText="Deleting this category also removes all skills inside it."
            action={deleteSkillCategoryAction}
            onResult={(result) => {
              if (result?.ok) {
                onDeletedCategory(category.id);
              }
              onBanner(result);
            }}
          />
        </div>
      </div>

      {skills.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No skills in this category yet. Use the field below to add the first skill.
        </p>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li
              key={skill.id}
              className="inline-flex items-center gap-1 rounded-md border border-border bg-secondary/70 pl-2.5 pr-1 py-0.5 text-xs font-mono text-secondary-foreground"
            >
              <span>{skill.name}</span>
              <ConfirmDeleteButton
                compact
                itemId={skill.id}
                itemLabel={`${skill.name} from ${category.title}`}
                action={deleteSkillAction}
                onResult={onBanner}
              />
            </li>
          ))}
        </ul>
      )}

      <AddSkillForm
        categoryId={category.id}
        nextSortOrder={skills.length + 1}
        onBanner={onBanner}
      />
    </article>
  );
}

export default function SkillsManager({ categories }) {
  const [editingCategory, setEditingCategory] = useState(null);
  const [banner, setBanner] = useState(null);
  const [resetCount, setResetCount] = useState(0);
  const categoryTitleRef = useRef(null);

  const formKey = editingCategory
    ? `edit-category-${editingCategory.id}`
    : `new-category-${resetCount}`;

  return (
    <div className="space-y-6">
      {banner?.message && (
        <StatusBanner
          variant={banner.ok ? "success" : "error"}
          message={banner.message}
        />
      )}

      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-4">
          <SkillCategoryForm
            key={formKey}
            initialCategory={editingCategory}
            defaultSortOrder={categories.length + 1}
            titleInputRef={categoryTitleRef}
            onSuccess={(result) => {
              setEditingCategory(null);
              setResetCount((prev) => prev + 1);
              setBanner(result);
            }}
            onError={(result) => setBanner(result)}
            onCancelEdit={() => {
              setEditingCategory(null);
              setBanner(null);
            }}
          />
        </div>

        <section
          aria-label="Skill categories list"
          className="lg:col-span-8 min-w-0 space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold">Categories &amp; Skills</h2>
            <span className="font-mono text-xs text-muted-foreground">
              {categories.length}{" "}
              {categories.length === 1 ? "category" : "categories"}
            </span>
          </div>

          {categories.length === 0 ? (
            <div className="rounded-md border border-border bg-card p-6 space-y-3">
              <p className="text-sm font-medium text-foreground">
                No skill categories yet
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Create a category first (for example Backend, Frontend, or Tools), then add skill tags inside it.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => categoryTitleRef.current?.focus()}
              >
                Create first category
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {categories.map((category) => (
                <CategoryPanel
                  key={category.id}
                  category={category}
                  isEditing={editingCategory?.id === category.id}
                  onEdit={() => {
                    setEditingCategory(category);
                    setBanner(null);
                    requestAnimationFrame(() => {
                      categoryTitleRef.current?.focus();
                    });
                  }}
                  onDeletedCategory={(deletedId) => {
                    if (editingCategory?.id === deletedId) {
                      setEditingCategory(null);
                    }
                  }}
                  onBanner={setBanner}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}