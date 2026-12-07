import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/button";
import { defaultContent } from "@/lib/default-content";
import { ArrowRight, Mail } from "lucide-react";

export default function HomeContactCta({
  profile = defaultContent.profile,
}) {
  const activeProfile = profile ?? defaultContent.profile;
  const heading =
    activeProfile?.contact_heading || defaultContent.profile.contact_heading;
  const subheading =
    activeProfile?.contact_subheading ||
    defaultContent.profile.contact_subheading;
  const isAvailable =
    typeof activeProfile?.is_available === "boolean"
      ? activeProfile.is_available
      : defaultContent.profile.is_available;
  const availabilityText =
    activeProfile?.availability_text ||
    defaultContent.profile.availability_text;

  return (
    <section className="py-16 md:py-24 bg-muted/30 border-t border-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-xl space-y-3">
              <p className="font-mono text-xs font-medium text-primary">
                Contact
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                {heading}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {subheading}
              </p>
              <p className="flex items-center gap-2 pt-1 text-sm font-medium text-foreground">
                <span
                  className={`h-2 w-2 rounded-full shrink-0 ${
                    isAvailable
                      ? "bg-emerald-600 dark:bg-emerald-400"
                      : "bg-muted-foreground"
                  }`}
                  aria-hidden="true"
                />
                <span>{availabilityText}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button asChild>
                <Link href="/contact">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Open Contact Page</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/experience">View Experience</Link>
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
