import { ArrowDown, Github, Linkedin, Twitter } from "lucide-react";
import { Img } from "../../utils/images"

type Lang = "en" | "ru";

interface HeroProps {
  lang: Lang;
}

const content = {
  en: {
    greeting: "Hello, I'm",
    name: "Xasan Berdibekov",
    role: "Frontend Developer",
    description:
      "I build high-performance web applications with clean architecture and thoughtful UX. Focused on React, Node.js, and modern cloud infrastructure.",
    available: "Available for work",
    cta: "View Projects",
    scroll: "Scroll down",
    photoAlt: "Xasan Berdibekov — Frontend Developer",
    stats: [
      { value: "0", label: "Years of experience" },
      { value: "0", label: "Projects completed" },
      { value: "0", label: "Happy clients" },
    ],
  },
  ru: {
    greeting: "Привет, я",
    name: "Хасан Бердибеков",
    role: "Frontend Разработчик",
    description:
      "Создаю высокопроизводительные веб-приложения с чистой архитектурой и продуманным UX. Специализируюсь на React,и современной облачной инфраструктуре.",
    available: "Открыт к предложениям",
    cta: "Смотреть проекты",
    scroll: "Прокрутить вниз",
    photoAlt: "Хасан Бердибеков — Frontend Разработчик",
    stats: [
      { value: "0", label: "Лет опыта" },
      { value: "0", label: "Проектов" },
      { value: "0", label: "Клиентов" },
    ],
  },
};

export function Hero({ lang }: HeroProps) {
  const t = content[lang];

  return (
    <section
      id="about"
      className="min-h-screen pt-14 flex flex-col"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="flex-1 max-w-6xl mx-auto px-6 w-full grid md:grid-cols-2 gap-16 items-center py-20">
        {/* Left — Text */}
        <div>
          <div
            className="inline-flex items-center gap-2 mb-8 px-3 py-1.5 rounded border border-accent/30 bg-accent/5"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span
              className="text-accent"
              style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", fontWeight: 500 }}
            >
              {t.available}
            </span>
          </div>

          <p
            className="text-muted-foreground mb-2"
            style={{ fontSize: "14px", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}
          >
            {t.greeting}
          </p>

          <h1
            className="text-foreground mb-3"
            style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.03em" }}
          >
            {t.name}
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <span className="flex-1 h-px bg-accent" />
            <span
              className="text-accent"
              style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", fontWeight: 500 }}
            >
              {t.role}
            </span>
          </div>

          <p
            className="text-muted-foreground mb-10 leading-relaxed"
            style={{ fontSize: "16px", maxWidth: "460px" }}
          >
            {t.description}
          </p>

          <div className="flex items-center gap-4 mb-12">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-primary-foreground hover:bg-accent hover:text-white transition-all duration-200 rounded"
              style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.04em" }}
            >
              {t.cta}
              <ArrowDown size={14} />
            </a>
            <div className="flex items-center gap-3">
              {[
                { href: "https://github.com/Sh1za21", icon: <Github size={16} />, label: "GitHub" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 flex items-center justify-center rounded border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-0 border border-border rounded overflow-hidden">
            {t.stats.map((stat, i) => (
              <div
                key={i}
                className={`px-5 py-4 ${i < t.stats.length - 1 ? "border-r border-border" : ""}`}
              >
                <div
                  className="text-foreground mb-1"
                  style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em" }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-muted-foreground"
                  style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Photo */}
        <div className="flex justify-center md:justify-end">
          <div className="relative">
            {/* Accent frame */}
            <div
              className="absolute -bottom-4 -right-4 w-full h-full border-2 border-accent rounded"
              style={{ zIndex: 0 }}
            />
            <div className="relative z-10 w-72 h-80 md:w-80 md:h-96 rounded overflow-hidden border border-border bg-secondary">
              <img
                src={Img}
                alt={t.photoAlt}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Label */}
            <div
              className="absolute -top-3 left-4 px-3 py-1 bg-accent text-white rounded"
              style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", fontWeight: 500 }}
            >
              dev
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="pb-8 flex justify-center">
        <a
          href="#projects"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <span style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            {t.scroll}
          </span>
          <ArrowDown size={14} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}
