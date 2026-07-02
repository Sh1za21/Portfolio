import { Moon, Sun, Globe } from "lucide-react";

type Lang = "en" | "ru";

interface NavbarProps {
  theme: "light" | "dark";
  lang: Lang;
  onToggleTheme: () => void;
  onToggleLang: () => void;
}

const labels: Record<Lang, { nav: string[]; themeLabel: string; langLabel: string }> = {
  en: {
    nav: ["About", "Projects", "Skills", "Contact"],
    themeLabel: "Toggle theme",
    langLabel: "RU",
  },
  ru: {
    nav: ["Обо мне", "Проекты", "Навыки", "Контакты"],
    themeLabel: "Тема",
    langLabel: "EN",
  },
};

const navIds = ["about", "projects", "skills", "contact"];

export function Navbar({ theme, lang, onToggleTheme, onToggleLang }: NavbarProps) {
  const t = labels[lang];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <a
          href="#about"
          className="text-foreground hover:text-accent transition-colors duration-200"
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", letterSpacing: "0.02em" }}
        >
          <span className="text-accent">{"<"}</span>
          {"dev.portfolio"}
          <span className="text-accent">{" />"}</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {t.nav.map((label, i) => (
            <a
              key={navIds[i]}
              href={`#${navIds[i]}`}
              className="text-muted-foreground hover:text-foreground transition-colors duration-200"
              style={{ fontSize: "13px", fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase" }}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={onToggleLang}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all duration-200"
            style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", fontWeight: 500 }}
            aria-label={t.langLabel}
          >
            <Globe size={12} />
            {t.langLabel}
          </button>
          <button
            onClick={onToggleTheme}
            className="w-8 h-8 flex items-center justify-center rounded border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all duration-200"
            aria-label={t.themeLabel}
          >
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>
      </div>
    </header>
  );
}
