"use client";

import { useActionState, useRef, useState } from "react";
import { ExternalLink, Pencil, Plus, X } from "lucide-react";
import {
  deleteSocialLinkAction,
  upsertSocialLinkAction,
} from "@/app/admin/actions";
import { SOCIAL_ICON_KEYS } from "@/lib/validators";
import { getSafeHttpUrl } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AdminSelect } from "@/components/admin/AdminSelect";
import ConfirmDeleteButton from "@/components/admin/ConfirmDeleteButton";
import IconGlyph from "@/components/admin/IconGlyph";
import StatusBanner from "@/components/admin/StatusBanner";

const SOCIAL_ICON_LABELS = {
  github: "GitHub",
  linkedin: "LinkedIn",
  mail: "Mail",
  globe: "Website / Globe",
  twitter: "Twitter",
  x: "X",
  instagram: "Instagram",
};

function SocialLinkForm({
  initialItem,
  defaultSortOrder,
  labelInputRef,
  onSuccess,
  onError,
  onCancelEdit,
}) {
  const [selectedIcon, setSelectedIcon] = useState(
    initialItem?.icon_key || SOCIAL_ICON_KEYS[0]
  );

  const [state, formAction, isPending] = useActionState(
    async (prevState, formData) => {
      const result = await upsertSocialLinkAction(prevState, formData);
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
          {isEditing ? "Edit Social Link" : "Add Social Link"}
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
        <Label htmlFor="social-label">Label</Label>
        <Input
          ref={labelInputRef}
          id="social-label"
          name="label"
          required
          maxLength={60}
          defaultValue={initialItem?.label ?? ""}
          placeholder="GitHub"
        />
        {fieldErrors?.label?.[0] && (
          <p className="text-xs text-red-700 dark:text-red-400" role="alert">
            {fieldErrors.label[0]}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="social-url">URL</Label>
        <Input
          id="social-url"
          name="url"
          type="url"
          required
          maxLength={500}
          defaultValue={initialItem?.url ?? ""}
          placeholder="https://github.com/username"
        />
        {fieldErrors?.url?.[0] && (
          <p className="text-xs text-red-700 dark:text-red-400" role="alert">
            {fieldErrors.url[0]}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="social-icon">Icon</Label>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-11 w-11 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-md border border-border bg-muted/40 text-foreground">
              <IconGlyph iconKey={selectedIcon} className="h-4 w-4" />
            </span>
            <AdminSelect
              id="social-icon"
              name="icon_key"
              value={selectedIcon}
              onChange={(event) => setSelectedIcon(event.target.value)}
            >
              {SOCIAL_ICON_KEYS.map((key) => (
                <option key={key} value={key}>
                  {SOCIAL_ICON_LABELS[key] || key}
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
          <Label htmlFor="social-sort-order">Sort order</Label>
          <Input
            id="social-sort-order"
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
              ? "Save Social Link"
              : "Add Social Link"}
        </span>
      </Button>
    </form>
  );
}

export default function SocialLinksManager({ socialLinks }) {
  const [editingItem, setEditingItem] = useState(null);
  const [banner, setBanner] = useState(null);
  const [resetCount, setResetCount] = useState(0);
  const labelInputRef = useRef(null);

  const formKey = editingItem
    ? `edit-social-${editingItem.id}`
    : `new-social-${resetCount}`;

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
          <SocialLinkForm
            key={formKey}
            initialItem={editingItem}
            defaultSortOrder={socialLinks.length + 1}
            labelInputRef={labelInputRef}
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
          aria-label="Social links list"
          className="lg:col-span-7 min-w-0 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold">Current Social Links</h2>
            <span className="font-mono text-xs text-muted-foreground">
              {socialLinks.length} {socialLinks.length === 1 ? "link" : "links"}
            </span>
          </div>

          {socialLinks.length === 0 ? (
            <div className="rounded-md border border-border bg-card p-6 space-y-3">
              <p className="text-sm font-medium text-foreground">
                No social links saved yet
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Social links appear beneath the contact form on the landing page. Add your GitHub, LinkedIn, or website link.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => labelInputRef.current?.focus()}
              >
                Add first social link
              </Button>
            </div>
          ) : (
            <ul className="divide-y divide-border border-y border-border">
              {socialLinks.map((social) => {
                const safeUrl = getSafeHttpUrl(social.url);
                const isBeingEdited = editingItem?.id === social.id;

                return (
                  <li
                    key={social.id}
                    className="py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-muted/40 text-foreground mt-0.5">
                        <IconGlyph iconKey={social.icon_key} className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-semibold text-foreground">
                            {social.label}
                          </h3>
                          <span className="font-mono text-xs text-muted-foreground">
                            #{social.sort_order}
                          </span>
                          {isBeingEdited && (
                            <span className="font-mono text-xs font-medium text-primary">
                              Editing
                            </span>
                          )}
                        </div>
                        {safeUrl ? (
                          <a
                            href={safeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex max-w-full items-center gap-1 text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-sm"
                          >
                            <span className="truncate">{safeUrl}</span>
                            <ExternalLink
                              className="h-3 w-3 shrink-0"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          <p className="truncate text-xs text-muted-foreground">
                            {social.url}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        aria-label={`Edit ${social.label}`}
                        onClick={() => {
                          setEditingItem(social);
                          setBanner(null);
                          requestAnimationFrame(() => {
                            labelInputRef.current?.focus();
                          });
                        }}
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Edit</span>
                      </Button>

                      <ConfirmDeleteButton
                        itemId={social.id}
                        itemLabel={social.label}
                        action={deleteSocialLinkAction}
                        onResult={(result) => {
                          if (result?.ok && editingItem?.id === social.id) {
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