"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Server, Monitor, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Backend",
    icon: Server,
    skills: ["PHP", "Laravel", "CodeIgniter", "Node.js", "Express.js", "MySQL", "PostgreSQL", "REST API", ],
  },
  {
    title: "Frontend",
    icon: Monitor,
    skills: ["HTML", "CSS", "Tailwind CSS", "Javascript", "Shadcn UI", "Bootstrap", "React"],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["Git", "Github", "Supabase", "Vercel", "Postman", "PGadmin", "XAMPP", "Visual Studio Code", "Antigravity", "Qoder"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 bg-muted/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
            Skills
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-2 mb-12">
            Teknologi dan Tools
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-4">
          {skillCategories.map((category, idx) => (
            <ScrollReveal key={category.title} delay={idx * 0.08}>
              <Card className="h-full transition-colors hover:border-primary/30">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-md bg-primary/10">
                      <category.icon className="h-4 w-4 text-primary" />
                    </div>
                    <CardTitle className="text-base">{category.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="font-mono text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}