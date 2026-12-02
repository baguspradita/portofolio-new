"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { defaultContent } from "@/lib/default-content";
import { getIconComponent } from "@/lib/icons";
import { getSafeFormspreeUrl, getSafeHttpUrl } from "@/lib/utils";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";

export default function Contact({
  profile = defaultContent.profile,
  socialLinks = defaultContent.socialLinks,
}) {
  const [status, setStatus] = useState("idle");

  const contactHeading =
    profile?.contact_heading || defaultContent.profile.contact_heading;
  const contactSubheading =
    profile?.contact_subheading || defaultContent.profile.contact_subheading;
  const safeFormspreeEndpoint = getSafeFormspreeUrl(profile?.formspree_endpoint);
  const formspreeEndpoint =
    safeFormspreeEndpoint &&
    safeFormspreeEndpoint.startsWith("https://formspree.io/")
      ? safeFormspreeEndpoint
      : defaultContent.profile.formspree_endpoint;
  const rawSocialLinks = Array.isArray(socialLinks)
    ? socialLinks
    : defaultContent.socialLinks;
  const safeSocialLinks = rawSocialLinks
    .map((social) => {
      const safeUrl = getSafeHttpUrl(social?.url);
      if (!safeUrl) return null;
      return {
        ...social,
        safeUrl,
      };
    })
    .filter(Boolean);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");

    const form = e.target;
    const formData = new FormData(form);

    try {
      const res = await fetch(formspreeEndpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-16 md:py-28 bg-muted/30">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="font-mono text-xs font-medium text-primary">
              Contact
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-2">
              {contactHeading}
            </h2>
            <p className="text-muted-foreground mt-3">{contactSubheading}</p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <Card className="border-border shadow-none">
            <CardContent className="p-6 space-y-5">
              {status === "success" ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="text-center py-8 space-y-3"
                >
                  <CheckCircle2
                    className="h-10 w-10 mx-auto text-primary"
                    aria-hidden="true"
                  />
                  <h3 className="text-lg font-semibold">Message sent</h3>
                  <p className="text-sm text-muted-foreground">
                    Thank you for reaching out. I&apos;ll get back to you soon.
                  </p>
                  <Button variant="outline" onClick={() => setStatus("idle")}>
                    Send another message
                  </Button>
                </div>
              ) : (
                <form
                  action={formspreeEndpoint}
                  method="POST"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        name="name"
                        autoComplete="name"
                        required
                        placeholder="Your name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Tell me about your project or opportunity..."
                      className="resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={status === "loading"}
                    aria-busy={status === "loading"}
                  >
                    {status === "loading" ? (
                      <>
                        <span
                          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
                          aria-hidden="true"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Send Message
                      </>
                    )}
                  </Button>
                  <div aria-live="polite">
                    {status === "error" && (
                      <div
                        role="alert"
                        className="flex items-center justify-center gap-2 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-red-700 dark:text-red-400"
                      >
                        <AlertCircle
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>Unable to send your message. Please try again.</span>
                      </div>
                    )}
                  </div>
                </form>
              )}
            </CardContent>
          </Card>
        </ScrollReveal>

        {safeSocialLinks.length > 0 && (
          <ScrollReveal delay={0.15}>
            <div className="flex justify-center gap-3 mt-8">
              {safeSocialLinks.map((social, idx) => {
                const Icon = getIconComponent(social?.icon_key);
                return (
                  <Button
                    key={social?.id ?? `${social?.label ?? "social"}-${idx}`}
                    variant="outline"
                    size="icon"
                    asChild
                  >
                    <a
                      href={social.safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social?.label || "Social link"}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </Button>
                );
              })}
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}