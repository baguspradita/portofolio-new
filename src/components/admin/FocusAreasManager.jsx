"use client";

import { useActionState, useRef, useState } from "react";
import { Pencil, Plus, X } from "lucide-react";
import {
  deleteFocusAreaAction,
  upsertFocusAreaAction,
} from "@/app/admin/actions";
import { FOCUS_ICON_KEYS } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AdminSelect } from "@/components/admin/AdminSelect";
import ConfirmDeleteButton from "@/components/admin/ConfirmDeleteButton";
import IconGlyph from "@/components/admin/IconGlyph";
import StatusBanner from "@/components/admin/StatusBanner";

const ICON_LABELS = {
  server: "Server",
  monitor: "Monitor",
  "graduation-cap": "Graduation cap",
  lightbulb: "Lightbulb",
  code: "Code",
  database: "Database",
};

function FocusAreaForm({
  initialItem,
  defaultSortOrder,
  titleInputRef,
  onSuccess,
  onError,
  onCancelEdit,
}) {
  const [selectedIcon, setSelectedIcon] = useState(
    initialItem?.icon_key || FOCUS_ICON_KEYS[0]
  );

  const [state, formAction, isPending] = useActionState(
    async (prevState, formData) => {
      const result = await upsertFocusAreaAction(prevState, formData);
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
  const isEditing = Boolean(initialItem?.id);

  return (
    <form
      action={formAction}
      className="rounded-md border border-border bg-card p-5 space-y-4"
    >
      <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
        <h2 className="text-base font-semibold">
          {isEditing ? "Edit Focus Area" : "Add Focus Area"}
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

      {isEditing && <input type="hidden" name="id" value={initialItem.id} />}

      <div className="space-y-2">
        <Label htmlFor="focus-title">Title</Label>
        <Input
          ref={titleInputRef}
          id="focus-title"
          name="title"
          required
          maxLength={100}
          defaultValue={initialItem?.title ?? ""}
          placeholder="Backend Development"
        />
        {fieldErrors?.title?.[0] && (
          <p className="text-xs text-red-700 dark:text-red-400" role="alert">
            {fieldErrors.title[0]}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="focus-description">Description</Label>
        <Textarea
          id="focus-description"
          name="description"
          rows={3}
          required
          maxLength={300}
          defaultValue={initialItem?.description ?? ""}
          placeholder="Short description of this focus area."
        />
        {fieldErrors?.description?.[0] && (
          <p className="text-xs text-red-700 dark:text-red-400" role="alert">
            {fieldErrors.description[0]}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="focus-icon">Icon</Label>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-11 w-11 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-md border border-border bg-muted/40 text-foreground">
              <IconGlyph iconKey={selectedIcon} className="h-4 w-4" />
            </span>
            <AdminSelect
              id="focus-icon"
              name="icon_key"
              value={selectedIcon}
              onChange={(event) => setSelectedIcon(event.target.value)}
            >
              {FOCUS_ICON_KEYS.map((key) => (
                <option key={key} value={key}>
                  {ICON_LABELS[key] || key}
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
          <Label htmlFor="focus-sort-order">Sort order</Label>
          <Input
            id="focus-sort-order"
            name="sort_order"
            type="number"
            min={0}
            max={9999}
            defaultValue={initialItem?.sort_order ?? defaultSortOrder}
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
              ? "Save Focus Area"
              : "Add Focus Area"}
        </span>
      </Button>
    </form>
  );
}

export default function FocusAreasManager({ items }) {
  const [editingItem, setEditingItem] = useState(null);
  const [banner, setBanner] = useState(null);
  const [resetCount, setResetCount] = useState(0);
  const titleInputRef = useRef(null);

  const formKey = editingItem
    ? `edit-focus-${editingItem.id}`
    : `new-focus-${resetCount}`;

  return (
    <div className="space-y-6">
      {banner?.message && (
        <StatusBanner
          variant={banner.ok ? "success" : "error"}
          message={banner.message}
        />
      )}

      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5">
          <FocusAreaForm
            key={formKey}
            initialItem={editingItem}
            defaultSortOrder={items.length + 1}
            titleInputRef={titleInputRef}
            onSuccess={(result) => {
              setEditingItem(null);
              setResetCount((prev) => prev + 1);
              setBanner(result);
            }}
            onError={(result) => setBanner(result)}
            onCancelEdit={() => {
              setEditingItem(null);
              setBanner(null);
            }}
          />
        </div>

        <section
          aria-label="Focus areas list"
          className="lg:col-span-7 min-w-0 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold">Current Focus Areas</h2>
            <span className="font-mono text-xs text-muted-foreground">
              {items.length} {items.length === 1 ? "item" : "items"}
            </span>
          </div>

          {items.length === 0 ? (
            <div className="rounded-md border border-border bg-card p-6 space-y-3">
              <p className="text-sm font-medium text-foreground">
                No focus areas yet
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Focus areas appear alongside your About bio on the landing page. Add your first focus area to display it there.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => titleInputRef.current?.focus()}
              >
                Create first focus area
              </Button>
            </div>
          ) : (
            <ul className="divide-y divide-border border-y border-border">
              {items.map((item) => {
                const isBeingEdited = editingItem?.id === item.id;
                return (
                  <li
                    key={item.id}
                    className="py-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-muted/40 text-foreground mt-0.5">
                        <IconGlyph iconKey={item.icon_key} className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-semibold text-foreground">
                            {item.title}
                          </h3>
                          <span className="font-mono text-xs text-muted-foreground">
                            #{item.sort_order}
                          </span>
                          {isBeingEdited && (
                            <span className="font-mono text-xs font-medium text-primary">
                              Editing
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        aria-label={`Edit ${item.title}`}
                        onClick={() => {
                          setEditingItem(item);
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
                        itemId={item.id}
                        itemLabel={item.title}
                        action={deleteFocusAreaAction}
                        onResult={(result) => {
                          if (result?.ok && editingItem?.id === item.id) {
                            setEditingItem(null);
                          }
                          setBanner(result);
                        }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}