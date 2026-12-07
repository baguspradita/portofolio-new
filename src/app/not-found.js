import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { defaultContent } from "@/lib/default-content";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Page Not Found | Bagus Pradita",
  description: "The requested page could not be found.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <>
      <Navbar profile={defaultContent.profile} />
      <main
        id="main-content"
        className="pt-28 pb-20 md:pt-40 md:pb-32 min-h-[70dvh] flex items-center"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-lg space-y-5">
            <p className="font-mono text-xs font-medium text-primary">
              404 · Not Found
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
              Page not found
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              The page you requested does not exist or may have been moved. Use
              the links below to return to the portfolio.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button asChild>
                <Link href="/">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Home</span>
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/projects">
                  <span>View Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer profile={defaultContent.profile} />
    </>
  );
}
