type Lang = "en" | "ru";

interface SkillsProps {
  lang: Lang;
}

const content = {
  en: {
    sectionLabel: "03 / Skills",
    title: "Technical Stack",
    subtitle: "Technologies and tools I use to build products end-to-end.",
    categories: [
      {
        name: "Frontend",
        skills: [
          { name: "React", level: 70 },
          { name: "TypeScript", level: 40 },
        ],
      },
      {
        name: "DevOps & Tools",
        skills: [
          { name: "Git & GitHub", level: 95 },
          { name: "Bash", level: 82 },
        ],
      },
    ],
    also: "Also familiar with",
    tools: ["Figma","Stripe API"],
  },
  ru: {
    sectionLabel: "03 / Навыки",
    title: "Технологический стек",
    subtitle: "Технологии и инструменты, которые я использую для создания продуктов с нуля до продакшена.",
    categories: [
      {
        name: "Frontend",
        skills: [
          { name: "React", level: 70 },
          { name: "TypeScript", level: 40 },
        ],
      },
      {
        name: "DevOps и инструменты",
        skills: [
          { name: "Git & GitHub", level: 95 },
          { name: "Bash", level: 82 },
        ],
      },
    ],
    also: "Также знаком с",
    tools: ["Figma","Stripe API"],
  },
};

export function Skills({ lang }: SkillsProps) {
  const t = content[lang];

  return (
    <section id="skills" className="py-24 border-t border-border" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <p
            className="text-accent mb-3"
            style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", fontWeight: 500, letterSpacing: "0.08em" }}
          >
            {t.sectionLabel}
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2
              className="text-foreground"
              style={{ fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1 }}
            >
              {t.title}
            </h2>
            <p className="text-muted-foreground md:max-w-xs" style={{ fontSize: "14px", lineHeight: 1.6 }}>
              {t.subtitle}
            </p>
          </div>
        </div>

        {/* Skill categories */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {t.categories.map((cat, ci) => (
            <div key={ci} className="border border-border rounded p-6 bg-card">
              <h3
                className="text-foreground mb-6 pb-4 border-b border-border"
                style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}
              >
                {cat.name}
              </h3>
              <div className="flex flex-col gap-4">
                {cat.skills.map((skill, si) => (
                  <div key={si}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-foreground" style={{ fontSize: "13px", fontWeight: 500 }}>
                        {skill.name}
                      </span>
                      <span
                        className="text-accent"
                        style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px" }}
                      >
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent rounded-full transition-all duration-700"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional tools */}
        <div className="border border-border rounded p-6 bg-card">
          <p
            className="text-muted-foreground mb-4"
            style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}
          >
            {t.also}
          </p>
          <div className="flex flex-wrap gap-2">
            {t.tools.map((tool) => (
              <span
                key={tool}
                className="px-3 py-1.5 bg-secondary border border-border rounded text-foreground hover:border-accent/40 hover:text-accent transition-all duration-200"
                style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px" }}
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
