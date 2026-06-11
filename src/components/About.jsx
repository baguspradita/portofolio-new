import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Calendar, FolderGit2, Cpu, Users } from "lucide-react";

const stats = [
  { label: "Years Experience", value: "2+", icon: Calendar },
  { label: "Projects Completed", value: "15+", icon: FolderGit2 },
  { label: "Technologies", value: "10+", icon: Cpu },
  { label: "Happy Clients", value: "8+", icon: Users },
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
                Building things for the web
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
            className="lg:col-span-2 grid grid-cols-2 gap-3"
          >
            {stats.map((stat) => (
              <Card key={stat.label} className="border-dashed">
                <CardContent className="p-5">
                  <stat.icon className="h-4 w-4 text-muted-foreground mb-3" />
                  <p className="text-2xl font-bold tracking-tight">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}