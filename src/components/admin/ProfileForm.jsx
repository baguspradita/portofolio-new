"use client";

import { useActionState, useState } from "react";
import { Save } from "lucide-react";
import { saveProfileAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import StatusBanner from "@/components/admin/StatusBanner";

function FieldError({ errors, name }) {
  const message = errors?.[name]?.[0];
  if (!message) {
    return null;
  }
  return (
    <p className="text-xs text-red-700 dark:text-red-400" role="alert">
      {message}
    </p>
  );
}

export default function ProfileForm({ initialProfile, hasSavedProfile }) {
  const [isAvailable, setIsAvailable] = useState(
    Boolean(initialProfile?.is_available ?? true)
  );
  const [state, formAction, isPending] = useActionState(
    saveProfileAction,
    null
  );

  const fieldErrors = state?.fieldErrors;

  return (
    <form action={formAction} className="space-y-8">
      {!hasSavedProfile && (
        <StatusBanner
          variant="info"
          message="No profile row exists in Supabase yet. The form is prefilled with fallback defaults; save once to store row 1 in site_profile."
        />
      )}

      {state?.message && (
        <StatusBanner
          variant={state.ok ? "success" : "error"}
          message={state.message}
        />
      )}

      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold tracking-tight">
            Identity &amp; Hero
          </h2>
          <p className="text-sm text-muted-foreground">
            Shown in the site header, hero headline, and footer copyright.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="profile-brand-handle">Brand handle</Label>
            <Input
              id="profile-brand-handle"
              name="brand_handle"
              required
              maxLength={50}
              defaultValue={initialProfile?.brand_handle ?? ""}
              placeholder="yourhandle"
            />
            <FieldError errors={fieldErrors} name="brand_handle" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="profile-full-name">Full name</Label>
            <Input
              id="profile-full-name"
              name="full_name"
              required
              maxLength={120}
              defaultValue={initialProfile?.full_name ?? ""}
              placeholder="Your full name"
            />
            <FieldError errors={fieldErrors} name="full_name" />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="profile-display-name">Display name (Hero H1)</Label>
            <Textarea
              id="profile-display-name"
              name="display_name"
              rows={2}
              required
              maxLength={120}
              defaultValue={initialProfile?.display_name ?? ""}
              placeholder="Line 1&#10;Line 2"
            />
            <p className="text-xs text-muted-foreground">
              Line breaks render as separate lines in the hero heading.
            </p>
            <FieldError errors={fieldErrors} name="display_name" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="profile-role-title">Role title</Label>
            <Input
              id="profile-role-title"
              name="role_title"
              required
              maxLength={120}
              defaultValue={initialProfile?.role_title ?? ""}
              placeholder="Backend & Frontend Developer"
            />
            <FieldError errors={fieldErrors} name="role_title" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="profile-hero-description">Hero description</Label>
          <Textarea
            id="profile-hero-description"
            name="hero_description"
            rows={3}
            required
            maxLength={500}
            defaultValue={initialProfile?.hero_description ?? ""}
            placeholder="Concise overview of what you build."
          />
          <FieldError errors={fieldErrors} name="hero_description" />
        </div>
      </section>

      <section className="space-y-4 border-t border-border pt-6">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold tracking-tight">
            Availability &amp; Hero Spec Rail
          </h2>
          <p className="text-sm text-muted-foreground">
            Controls the status indicator, focus summary, and core stack line next to the hero.
          </p>
        </div>

        <div className="space-y-2">
          <input
            type="hidden"
            name="is_available"
            value={isAvailable ? "true" : "false"}
          />
          <label
            htmlFor="profile-is-available"
            className="inline-flex min-h-[44px] items-center gap-3 rounded-md border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground"
          >
            <input
              id="profile-is-available"
              type="checkbox"
              checked={isAvailable}
              onChange={(event) => setIsAvailable(event.target.checked)}
              className="h-4 w-4 accent-primary rounded border-input focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            />
            <span>Available for work or internships</span>
          </label>
          <FieldError errors={fieldErrors} name="is_available" />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="profile-availability-text">Availability text</Label>
            <Input
              id="profile-availability-text"
              name="availability_text"
              required
              maxLength={120}
              defaultValue={initialProfile?.availability_text ?? ""}
              placeholder="Open to work & internships"
            />
            <FieldError errors={fieldErrors} name="availability_text" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="profile-hero-focus">Hero focus</Label>
            <Input
              id="profile-hero-focus"
              name="hero_focus"
              required
              maxLength={160}
              defaultValue={initialProfile?.hero_focus ?? ""}
              placeholder="REST APIs, Databases & Web UI"
            />
            <FieldError errors={fieldErrors} name="hero_focus" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="profile-hero-core-stack">Hero core stack</Label>
            <Input
              id="profile-hero-core-stack"
              name="hero_core_stack"
              required
              maxLength={160}
              defaultValue={initialProfile?.hero_core_stack ?? ""}
              placeholder="Laravel, Express.js, React, SQL"
            />
            <FieldError errors={fieldErrors} name="hero_core_stack" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="profile-cv-url">CV PDF URL (optional)</Label>
          <Input
            id="profile-cv-url"
            name="cv_url"
            maxLength={500}
            defaultValue={initialProfile?.cv_url ?? ""}
            placeholder="/cv.pdf or https://..."
          />
          <p className="text-xs text-muted-foreground">
            Place a PDF file in public/cv.pdf and enter /cv.pdf, or paste an external PDF link.
          </p>
          <FieldError errors={fieldErrors} name="cv_url" />
        </div>
      </section>

      <section className="space-y-4 border-t border-border pt-6">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold tracking-tight">About Section</h2>
          <p className="text-sm text-muted-foreground">
            Heading and two bio paragraphs displayed beside your focus areas.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="profile-about-heading">About heading</Label>
          <Input
            id="profile-about-heading"
            name="about_heading"
            required
            maxLength={160}
            defaultValue={initialProfile?.about_heading ?? ""}
            placeholder="Building across backend and frontend"
          />
          <FieldError errors={fieldErrors} name="about_heading" />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="profile-about-bio-1">Bio paragraph 1</Label>
            <Textarea
              id="profile-about-bio-1"
              name="about_bio_1"
              rows={5}
              required
              maxLength={2000}
              defaultValue={initialProfile?.about_bio_1 ?? ""}
            />
            <FieldError errors={fieldErrors} name="about_bio_1" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="profile-about-bio-2">Bio paragraph 2</Label>
            <Textarea
              id="profile-about-bio-2"
              name="about_bio_2"
              rows={5}
              required
              maxLength={2000}
              defaultValue={initialProfile?.about_bio_2 ?? ""}
            />
            <FieldError errors={fieldErrors} name="about_bio_2" />
          </div>
        </div>
      </section>

      <section className="space-y-4 border-t border-border pt-6">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold tracking-tight">
            Contact Section
          </h2>
          <p className="text-sm text-muted-foreground">
            Copy and public contact email shown in the Contact section.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="profile-contact-heading">Contact heading</Label>
            <Input
              id="profile-contact-heading"
              name="contact_heading"
              required
              maxLength={120}
              defaultValue={initialProfile?.contact_heading ?? ""}
              placeholder="Get in Touch"
            />
            <FieldError errors={fieldErrors} name="contact_heading" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact_email">Public Contact Email</Label>
            <Input
              id="contact_email"
              name="contact_email"
              type="email"
              maxLength={160}
              defaultValue={initialProfile?.contact_email ?? ""}
              placeholder="you@example.com"
            />
            <p className="text-xs text-muted-foreground">
              Shown as a direct email channel in the Contact section. Leave blank to hide.
            </p>
            <FieldError errors={fieldErrors} name="contact_email" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="profile-contact-subheading">
            Contact subheading
          </Label>
          <Input
            id="profile-contact-subheading"
            name="contact_subheading"
            required
            maxLength={300}
            defaultValue={initialProfile?.contact_subheading ?? ""}
            placeholder="Interested in working together? Reach out directly by email or through the profiles below."
          />
          <FieldError errors={fieldErrors} name="contact_subheading" />
        </div>
      </section>

      <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          Changes revalidate the public home page immediately after saving.
        </p>
        <Button type="submit" disabled={isPending} aria-busy={isPending}>
          <Save className="h-4 w-4" aria-hidden="true" />
          <span>{isPending ? "Saving..." : "Save Profile"}</span>
        </Button>
      </div>
    </form>
  );
}