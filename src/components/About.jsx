import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Card, CardContent } from "@/components/ui/card";
import { Server, Monitor, GraduationCap, Lightbulb } from "lucide-react";

const focusAreas = [
  {
    title: "Backend Development",
    description: "Membangun API, database, dan logika server",
    icon: Server,
  },
  {
    title: "Frontend Development",
    description: "Membuat antarmuka web yang responsif dan intuitif",
    icon: Monitor,
  },
  {
    title: "Computer Science",
    description: "Mahasiswa Informatika Semester 6",
    icon: GraduationCap,
  },
  {
    title: "Continuous Learning",
    description: "Selalu eksplorasi teknologi dan best practice baru",
    icon: Lightbulb,
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="lg:col-span-3 space-y-6">
            <ScrollReveal>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
                About Me
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-2">
                Backend & Frontend Developer
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.05}>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Saya adalah mahasiswa semester 6 program studi informatika yang memiliki minat dalam pengembangan aplikasi web. saya tertarik pada pengembangan backend maupun frontend, mulai dari merancang database dan logika aplikasi hingga membangun antarmuka yang responsif dan mudah digunakan.
                </p>
                <p>
                  Saya senang mempelajari teknologi baru, mengembangkan keterampilan pemrograman, dan menerapkan pengetahuan yang saya pelajari melalui berbagai proyek pengembangan web. Bagi saya, setiap proyek merupakan kesempatan untuk terus belajar dan berkembang sebagai developer.
                </p>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal
            direction="right"
            delay={0.15}
            className="lg:col-span-2 grid grid-cols-1 gap-3"
          >
            {focusAreas.map((area) => (
              <Card key={area.title} className="border-dashed hover:border-primary/30 transition-colors">
                <CardContent className="p-4 flex items-start gap-3">
                  <div className="p-2 rounded-md bg-primary/10 shrink-0">
                    <area.icon className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{area.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{area.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}