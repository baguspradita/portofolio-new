import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ArrowDown, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--primary)_0%,_transparent_50%)] opacity-[0.03]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <ScrollReveal>
          <Badge variant="secondary" className="mb-8 font-mono text-xs">
            Available for work & internships
          </Badge>
        </ScrollReveal>

        <ScrollReveal delay={0.05}>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            Muhamad Bagus
            <br />
            Pradita K.
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="max-w-lg space-y-4 mb-10">
            <p className="text-lg text-muted-foreground">
              Backend & Frontend Developer
            </p>
            <p className="text-base text-muted-foreground/80 leading-relaxed">
              Mengembangkan aplikasi web yang fungsional dan responsif
              Berfokus pada backend yang kuat dan antarmuka yang intuitif
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="flex items-center gap-3">
            <Button asChild>
              <a href="#projects">
                View Work
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="#contact">
                <Mail className="h-4 w-4" />
                Contact
              </a>
            </Button>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="absolute bottom-12 left-4 sm:left-6 lg:left-8">
            <a href="#about" className="text-muted-foreground/40 hover:text-muted-foreground transition-colors">
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}