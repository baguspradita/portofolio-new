import Link from "next/link";
import Navbar from "@/components/Navbar";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { defaultContent } from "@/lib/default-content";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Experience | Bagus Pradita",
  description:
    "Work experience, civic committees, education, and technical certifications of Muhamad Bagus Pradita Kalifatullah.",
  openGraph: {
    title: "Experience | Muhamad Bagus Pradita Kalifatullah",
    description:
      "Work experience, civic committees, education, and certifications.",
    type: "website",
  },
};

export default function ExperiencePage() {
  const {
    profile,
    workExperiences,
    otherExperiences,
    educationHistory,
    awardsAndCertifications,
  } = defaultContent;

  const sectionAnchors = [
    { id: "work", label: "Work & Internship", count: workExperiences.length },
    {
      id: "committees",
      label: "Committees & Civic",
      count: otherExperiences.length,
    },
    { id: "education", label: "Education", count: educationHistory.length },
    {
      id: "certifications",
      label: "Certifications",
      count: awardsAndCertifications.length,
    },
  ];

  return (
    <>
      <Navbar profile={profile} />
      <main id="main-content">
        <section className="pt-28 pb-12 md:pt-36 md:pb-16 border-b border-border">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs font-medium text-primary">
                Experience
              </p>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
                Experience &amp; Education
              </h1>
              <p className="text-base text-muted-foreground leading-relaxed">
                Timeline of engineering work, civic committees, academic
                background, and certifications.
              </p>
            </div>
            <nav
              aria-label="Experience sections"
              className="flex flex-wrap gap-2 pt-6"
            >
              {sectionAnchors.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="inline-flex items-center gap-1.5 min-h-[44px] md:min-h-9 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span>{section.label}</span>
                  <span className="font-mono text-muted-foreground">
                    ({section.count})
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </section>

        <ExperienceTimeline
          workExperiences={workExperiences}
          otherExperiences={otherExperiences}
          educationHistory={educationHistory}
          awardsAndCertifications={awardsAndCertifications}
        />

        <section className="py-16 md:py-20 border-t border-border bg-muted/30">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="text-xl font-semibold tracking-tight">
                Interested in working together?
              </h2>
              <p className="text-sm text-muted-foreground">
                Explore the implemented systems or reach out directly for
                internships and project collaborations.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button asChild>
                <Link href="/contact">
                  <span>Get in Touch</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/projects">View Projects</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer profile={profile} />
    </>
  );
}
