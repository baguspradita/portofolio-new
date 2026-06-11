import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

function GithubIcon({ className }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

const projects = [
  {
    title: "AetherNote",
    description:
      "Aplikasi catatan & jurnal digital premium berbasis Express.js REST API dengan PostgreSQL (Supabase), autentikasi JWT, dan frontend vanilla CSS/JS. Siap deploy di Vercel.",
    tech: ["HTML", "CSS", "JavaScript", "Express", "Supabase"],
    github: "https://github.com/baguspradita/AetherNote.git",
    demo: "https://aether-note-beta.vercel.app/",
  },
  {
    title: "Sistem Informasi Perpustakaan Berbasis Web Dengan Perhitungan Denda Automatis",
    description:
      "Sistem manajemen perpustakaan sekolah berbasis web dengan fitur peminjaman, pengembalian, dan manajemen koleksi buku. Dilengkapi role-based access control untuk siswa, guru, dan petugas perpustakaan.",
    tech: ["HTML", "CSS", "Laravel 12", "Blade", "Tailwind CSS v4", "Vite", "MySQL"],
    github: "https://github.com/baguspradita/perpustakaan-muhi.git",
    demo: "https://baguspradita.my.id/",
  },
  {
    title: "E-Commerce Backend With Laravel Passport",
    description:
      "Kede REST API — Backend e-commerce berbasis Laravel 12 dengan autentikasi OAuth2 (Laravel Passport). Menyajikan 40+ RESTful endpoint untuk manajemen pengguna, produk, keranjang, pesanan, ulasan, favorit, notifikasi, dan pembayaran. Dibangun dengan arsitektur RESTful yang konsisten, validasi input, eager loading, pagination, fitur pencarian & filter, serta siap pakai dengan demo data.",
    tech: ["HTML", "CSS", "PHP ", "Laravel 12", "Laravel Passport", "MySQL", "Vite", "Tailwind CSS", "Axios (HTTP client)"],
    github: "https://github.com/baguspradita/restapi-kede.git",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Real-time analytics with interactive charts, data export, and role-based access control.",
    tech: ["Next.js", "D3.js", "Prisma", "PostgreSQL"],
    github: "#",
    demo: "#",
  },
  {
    title: "Social Media API",
    description:
      "Microservices social platform with feed algorithm, notifications, and media pipeline.",
    tech: ["Go", "gRPC", "Redis", "Kubernetes"],
    github: "#",
    demo: "#",
  },
  {
    title: "DevOps Pipeline Tool",
    description:
      "CI/CD automation with multi-cloud deployment, monitoring, and rollback capabilities.",
    tech: ["Docker", "GitHub Actions", "AWS", "Terraform"],
    github: "#",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
                Projects
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-2">
                Project Saya
              </h2>
            </div>
            <p className="hidden sm:block text-sm text-muted-foreground">
              {projects.length} projects
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, idx) => (
            <ScrollReveal key={project.title} delay={idx * 0.06}>
              <Card className="h-full group transition-colors hover:border-primary/30">
                <CardHeader>
                  <CardTitle className="text-base group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="outline" className="font-mono text-xs">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="gap-2">
                  <Button variant="ghost" size="sm" asChild>
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <GithubIcon className="h-4 w-4" />
                      Code
                    </a>
                  </Button>
                  <Button variant="ghost" size="sm" asChild>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" />
                      Demo
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}