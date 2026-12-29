import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Badge } from "@/components/ui/badge";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { getLocalizedContent } from "@/lib/i18n/content";
import { getUiDictionary } from "@/lib/i18n/ui";
import { getIconComponent } from "@/lib/icons";

export default function Skills({ categories, locale = DEFAULT_LOCALE }) {
  const localizedCategories = getLocalizedContent(locale).skillCategories;
  const ui = getUiDictionary(locale).skills;
  const skillCategories = Array.isArray(categories)
    ? categories
    : localizedCategories;

  return (
    <section id="skills" className="py-12 md:py-20 bg-muted/30 border-t border-border scroll-mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-10">
            {ui.heading}
          </h2>
        </ScrollReveal>

        {skillCategories.length === 0 ? (
          <p className="text-sm text-muted-foreground">{ui.emptyMessage}</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, idx) => {
              const Icon = getIconComponent(category?.icon_key);
              const categorySkills = Array.isArray(category?.skills)
                ? category.skills
                : [];

              return (
                <ScrollReveal
                  key={category?.id ?? `${category?.title ?? "category"}-${idx}`}
                  delay={idx * 0.05}
                >
                  <div className="border-t border-border pt-6">
                    <div className="flex items-center gap-2.5 mb-4">
                      <Icon
                        className="h-4 w-4 text-primary shrink-0"
                        aria-hidden="true"
                      />
                      <h3 className="text-base font-semibold">
                        {category?.title}
                      </h3>
                    </div>
                    <ul className="flex flex-wrap gap-1.5">
                      {categorySkills.map((skill, skillIdx) => {
                        const skillName =
                          typeof skill === "string"
                            ? skill
                            : skill?.name ?? "";
                        if (!skillName) return null;

                        const skillKey =
                          typeof skill === "string"
                            ? `${skill}-${skillIdx}`
                            : skill?.id ?? `${skillName}-${skillIdx}`;

                        return (
                          <li key={skillKey}>
                            <Badge
                              variant="secondary"
                              className="font-mono text-xs font-normal"
                            >
                              {skillName}
                            </Badge>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}