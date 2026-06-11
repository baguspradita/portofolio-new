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
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "E-Commerce REST API",
    description:
      "Scalable backend API with JWT auth, Midtrans payment integration, and real-time order tracking.",
    tech: ["Node.js", "Express", "PostgreSQL", "Redis"],
    github: "#",
    demo: "#",
  },
  {
    title: "Task Management App",
    description:
      "Collaborative project management tool with real-time updates and drag-and-drop boards.",
    tech: ["React", "Next.js", "Socket.io", "MongoDB"],
    github: "#",
    demo: "#",
  },
  {
    title: "AI Chat Platform",
    description:
      "Chatbot platform powered by OpenAI API with conversation history and multi-model support.",
    tech: ["Python", "FastAPI", "React", "Docker"],
    github: "#",
    demo: "#",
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
                Selected work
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
                      <Github className="h-4 w-4" />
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