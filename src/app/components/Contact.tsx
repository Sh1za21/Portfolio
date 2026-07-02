import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";

type Lang = "en" | "ru";

interface ContactProps {
  lang: Lang;
}

const content = {
  en: {
    sectionLabel: "04 / Contact",
    title: "Get in Touch",
    subtitle: "Have a project in mind or want to talk? I'm always open to new opportunities and interesting conversations.",
    email: "ber1bekovw@gmail.com",
    phone: "+998-90-912-21-43",
    location: "Tashkent,Uzbekistan",
    form: {
      name: "Your name",
      email: "Your email",
      message: "Your message",
      send: "Send Message",
      sending: "Sending...",
      sent: "Message sent!",
      namePlaceholder: "John Doe",
      emailPlaceholder: "john@example.com",
      messagePlaceholder: "Tell me about your project...",
    },
    info: [
      { label: "Email", value: "ber1bekovw@gmail.com", icon: "mail" },
      { label: "Phone", value: "+998-90-912-21-43", icon: "phone" },
      { label: "Location", value: "Tashkent,Uzbekistan", icon: "location" },
    ],
    available: "Currently available for freelance and full-time positions.",
  },
  ru: {
    sectionLabel: "04 / Контакты",
    title: "Связаться",
    subtitle: "Есть проект или хотите пообщаться? Я всегда открыт к новым возможностям и интересным разговорам.",
    email: "ber1bekovw@gmail.com",
    phone: "+998-90-912-21-43",
    location: "Ташкент,Узбекистан",
    form: {
      name: "Ваше имя",
      email: "Ваш email",
      message: "Ваше сообщение",
      send: "Отправить",
      sending: "Отправка...",
      sent: "Сообщение отправлено!",
      namePlaceholder: "Иван Иванов",
      emailPlaceholder: "ivan@example.com",
      messagePlaceholder: "Расскажите о вашем проекте...",
    },
    info: [
      { label: "Email", value: "ber1bekovw@gmail.com", icon: "mail" },
      { label: "Телефон", value: "+998-90-912-21-43", icon: "phone" },
      { label: "Местоположение", value: "Ташкент,Узбекистан", icon: "location" },
    ],
    available: "Открыт к фриланс и full-time предложениям.",
  },
};

export function Contact({ lang }: ContactProps) {
  const t = content[lang];
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1500);
  };

  const icons: Record<string, React.ReactNode> = {
    mail: <Mail size={15} />,
    phone: <Phone size={15} />,
    location: <MapPin size={15} />,
  };

  return (
    <section id="contact" className="py-24 border-t border-border" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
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

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left — Info */}
          <div>
            <p className="text-muted-foreground mb-10" style={{ fontSize: "16px", lineHeight: 1.7, maxWidth: "380px" }}>
              {t.subtitle}
            </p>

            <div className="flex flex-col gap-5 mb-10">
              {t.info.map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-9 h-9 flex items-center justify-center rounded border border-border text-muted-foreground bg-card flex-shrink-0">
                    {icons[item.icon]}
                  </div>
                  <div>
                    <p
                      className="text-muted-foreground"
                      style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}
                    >
                      {item.label}
                    </p>
                    <p className="text-foreground" style={{ fontSize: "14px", fontWeight: 500 }}>
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="inline-flex items-center gap-2 px-4 py-3 border border-accent/30 bg-accent/5 rounded"
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse flex-shrink-0" />
              <span className="text-accent" style={{ fontSize: "13px", fontWeight: 500 }}>
                {t.available}
              </span>
            </div>
          </div>

          {/* Right — Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  className="text-muted-foreground"
                  style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}
                >
                  {t.form.name}
                </label>
                <input
                  type="text"
                  placeholder={t.form.namePlaceholder}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="px-4 py-3 bg-card border border-border rounded text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all duration-200"
                  style={{ fontSize: "14px" }}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  className="text-muted-foreground"
                  style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}
                >
                  {t.form.email}
                </label>
                <input
                  type="email"
                  placeholder={t.form.emailPlaceholder}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className="px-4 py-3 bg-card border border-border rounded text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all duration-200"
                  style={{ fontSize: "14px" }}
                />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                className="text-muted-foreground"
                style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}
              >
                {t.form.message}
              </label>
              <textarea
                placeholder={t.form.messagePlaceholder}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                rows={6}
                className="px-4 py-3 bg-card border border-border rounded text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 transition-all duration-200 resize-none"
                style={{ fontSize: "14px" }}
              />
            </div>
            <button
              type="submit"
              disabled={status !== "idle"}
              className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3 bg-foreground text-primary-foreground rounded hover:bg-accent disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200"
              style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.04em" }}
            >
              {status === "idle" && <><Send size={14} />{t.form.send}</>}
              {status === "sending" && t.form.sending}
              {status === "sent" && <><span>✓</span>{t.form.sent}</>}
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto px-6 mt-24 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
        <span
          className="text-muted-foreground"
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px" }}
        >
          © 2026 Alex Petrov. All rights reserved.
        </span>
        <span
          className="text-muted-foreground"
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px" }}
        >
          Built with React + Vite + Tailwind
        </span>
      </div>
    </section>
  );
}
