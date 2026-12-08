import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = [
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" }
  ];

  const socials = [
    { icon: Github, label: "GitHub", href: "https://github.com/Oludiran-Ayoade" },
    { icon: Linkedin, label: "LinkedIn", href: "#" },
    { icon: Mail, label: "Email", href: "mailto:ooludiranayoade@gmail.com" },
  ];

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-4 py-10 md:flex-row">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5"
        >
          <span className="grid h-7 w-7 place-items-center rounded-md bg-gradient-primary font-display text-[0.7rem] font-bold text-primary-foreground">
            OA
          </span>
          <span className="font-display font-bold">Olutimileyin</span>
        </button>

        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2" aria-label="Footer">
          {links.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollToSection(link.href)}
              className="text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-accent"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors duration-200 hover:border-primary hover:text-accent"
            >
              <s.icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-border/60">
        <p className="container mx-auto px-4 py-5 text-center font-mono text-xs text-muted-foreground">
          &copy; {currentYear} Oludiran-Ayoade Olutimileyin · Ibadan, Nigeria
        </p>
      </div>
    </footer>
  );
};

export default Footer;
