import { ExternalLink, Github } from "lucide-react";
import { Brutalism, Pot } from "../../utils/images";

type Lang = "en" | "ru";

interface ProjectsProps {
  lang: Lang;
}

const content = {
  en: {
    sectionLabel: "02 / Projects",
    title: "Selected Work",
    subtitle: "A selection of projects that showcase my approach to building robust, scalable web applications.",
    viewCode: "Code",
    viewLive: "Live",
    tags: "Stack",
  },
  ru: {
    sectionLabel: "02 / Проекты",
    title: "Избранные работы",
    subtitle: "Проекты, демонстрирующие мой подход к созданию надёжных масштабируемых веб-приложений.",
    viewCode: "Код",
    viewLive: "Сайт",
    tags: "Стек",
  },
};

const projects = [
  {
    id: 1,
    title: { en: "Brutalism", ru: "Брутализм" },
    description: {
      en: "Brutalism is not just a style, it's a philosophy that challenges stereotypes about beauty and harmony.",
      ru: "Брутализм — это не просто стиль, это философия, которая бросает вызов стереотипам о красоте и гармонии.",
    },
    image: { Brutalism },
    tags: ["React", "TypeScript", "SCSS"],
    github: "https://github.com/Sh1za21/brutalism",
    featured: true,
  },
  {
    id: 2,
    title: { en: "E-Commerce Platform", ru: "E-Commerce платформа" },
    description: {
      en: "Natural energy, tranquility, and harmony — this is what we offer through our clay pots. Inspired by the teachings of Feng Shui, we have created a collection of items that help fill your home with positive energy and create a space for prosperity.",
      ru: "Естественная энергия, спокойствие и гармония — вот что мы предлагаем через наши глиняные горшки. Вдохновленные учениями фэн-шуй, мы создали коллекцию предметов, которые помогут наполнить ваш дом позитивной энергией и создать пространство для процветания.",
    },
    image: { Pot },
    tags: ["Vite", "TypeScript", "SCSS", "React"],
    github: "https://github.com",
    featured: false,
  },
  {
    id: 3,
    title: { en: "Employer Hiring Portal", ru: "Портал для найма" },
    description: {
      en: "We offer a wide selection of clay pots, crafted with attention to every detail. All of our products reflect the philosophy of Feng Shui, helping you create a harmonious space. The soft shades of gray and beige perfectly complement any interior, while the variety of shapes allows you to choose the pot that will become part of your unique energy.",
      ru: "Мы предлагаем широкий выбор глиняных горшков, изготовленных с вниманием к каждой детали. Все наши изделия отражают философию фэн-шуй, помогая вам создать гармоничное пространство. Мягкие оттенки серого и бежевого идеально дополнят любой интерьер, а разнообразие форм позволит вам выбрать горшок, который станет частью вашей уникальной энергии.",
    },
    image: "https://images.unsplash.com/photo-1763718528755-4bca23f82ac3?w=800&h=500&fit=crop&auto=format",
    tags: ["React", "TypeScript", "SCSS", "React"],
    github: "https://github.com",
    featured: false,
  },
  {
    id: 4,
    title: { en: "Dev Tools Suite", ru: "Набор инструментов для разработчиков" },
    description: {
      en: "Discover the most popular clay pots that attract the attention of our customers.",
      ru: "Откройте для себя самые популярные глиняные горшки, привлекающие внимание наших покупателей.",
    },
    image: "https://images.unsplash.com/photo-1648134859179-ed0c98f54519?w=800&h=500&fit=crop&auto=format",
    tags: ["SCSS", "Vite", "TypeScript"],
    github: "https://github.com",
    featured: false,
  },
];

export function Projects({ lang }: ProjectsProps) {
  const t = content[lang];

  return (
    <section id="projects" className="py-24 border-t border-border" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <p
              className="text-accent mb-3"
              style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", fontWeight: 500, letterSpacing: "0.08em" }}
            >
              {t.sectionLabel}
            </p>
            <h2
              className="text-foreground"
              style={{ fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1 }}
            >
              {t.title}
            </h2>
          </div>
          <p
            className="text-muted-foreground md:max-w-xs"
            style={{ fontSize: "14px", lineHeight: 1.6 }}
          >
            {t.subtitle}
          </p>
        </div>

        {/* Featured project */}
        {projects.filter((p) => p.featured).map((project) => (
          <div
            key={project.id}
            className="mb-8 rounded overflow-hidden border border-border bg-card hover:border-foreground/20 transition-all duration-300 group"
          >
            <div className="grid md:grid-cols-2">
              <div className="relative overflow-hidden bg-secondary" style={{ minHeight: "280px" }}>
                <img
                  src={Brutalism}
                  alt={project.title[lang]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  style={{ minHeight: "280px" }}
                />
                <div className="absolute top-4 left-4">
                  <span
                    className="px-2 py-1 bg-accent text-white rounded"
                    style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", fontWeight: 500 }}
                  >
                    featured
                  </span>
                </div>
              </div>
              <div className="p-8 flex flex-col justify-between">
                <div>
                  <h3
                    className="text-foreground mb-4"
                    style={{ fontSize: "24px", fontWeight: 700, letterSpacing: "-0.01em" }}
                  >
                    {project.title[lang]}
                  </h3>
                  <p className="text-muted-foreground mb-6" style={{ fontSize: "14px", lineHeight: 1.7 }}>
                    {project.description[lang]}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 border border-border rounded text-muted-foreground"
                        style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all duration-200"
                    style={{ fontSize: "12px", fontWeight: 500 }}
                  >
                    <Github size={13} />
                    {t.viewCode}
                  </a>
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-foreground text-primary-foreground rounded hover:bg-accent transition-all duration-200"
                    style={{ fontSize: "12px", fontWeight: 500 }}
                  >
                    <ExternalLink size={13} />
                    {t.viewLive}
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Other projects grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {projects.filter((p) => !p.featured).map((project) => (
            <div
              key={project.id}
              className="rounded overflow-hidden border border-border bg-card hover:border-foreground/20 transition-all duration-300 group flex flex-col"
            >
              <div className="relative overflow-hidden bg-secondary" style={{ height: "180px" }}>
                <img
                  src={Pot}
                  alt={project.title[lang]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3
                  className="text-foreground mb-2"
                  style={{ fontSize: "16px", fontWeight: 600, letterSpacing: "-0.01em" }}
                >
                  {project.title[lang]}
                </h3>
                <p className="text-muted-foreground mb-4 flex-1" style={{ fontSize: "13px", lineHeight: 1.6 }}>
                  {project.description[lang]}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 border border-border rounded text-muted-foreground"
                      style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px" }}
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span
                      className="px-2 py-0.5 text-muted-foreground"
                      style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px" }}
                    >
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>
                <div className="flex gap-2 pt-3 border-t border-border">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors duration-200"
                    style={{ fontSize: "12px", fontWeight: 500 }}
                  >
                    <Github size={12} />
                    {t.viewCode}
                  </a>
                  <span className="text-border">·</span>
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-accent hover:text-accent/80 transition-colors duration-200"
                    style={{ fontSize: "12px", fontWeight: 500 }}
                  >
                    <ExternalLink size={12} />
                    {t.viewLive}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
