import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#education", label: "Education" },
    { href: "#contact", label: "Contact" }
  ];

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled || isOpen
          ? "border-b border-border/70 bg-background/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container mx-auto flex h-[64px] items-center gap-6 px-4">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary font-display text-[0.8rem] font-bold text-white shadow-glow-primary">
            OA
          </span>
          <span className="font-display text-[1.05rem] font-bold tracking-[-0.01em]">
            Olutimileyin
          </span>
        </button>

        <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Main">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => scrollToSection(item.href)}
              className="rounded-md px-3.5 py-2 text-[0.92rem] font-medium text-muted-foreground transition-colors duration-200 hover:text-primary"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <ThemeToggle />
          <button
            onClick={() => scrollToSection("#contact")}
            className="hidden min-h-[40px] items-center gap-1.5 rounded-full bg-primary px-5 text-[0.9rem] font-bold text-primary-foreground transition-all duration-200 hover:brightness-110 hover:shadow-glow-primary lg:inline-flex"
          >
            Get in touch
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            className="grid h-[40px] w-[40px] place-items-center rounded-lg border border-border text-foreground transition-colors hover:bg-secondary lg:hidden"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown panel */}
      <div
        className={`overflow-hidden border-t border-border/70 bg-background/95 backdrop-blur-xl transition-[max-height,opacity] duration-300 lg:hidden ${
          isOpen ? "max-h-[420px] opacity-100" : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <nav className="container mx-auto grid gap-1 px-4 py-4" aria-label="Mobile">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => scrollToSection(item.href)}
              className="flex items-center justify-between rounded-lg px-3 py-3 text-left font-display text-lg font-medium text-foreground/90 transition-colors hover:bg-secondary"
            >
              {item.label}
              <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
            </button>
          ))}
          <button
            onClick={() => scrollToSection("#contact")}
            className="mt-2 inline-flex min-h-[46px] items-center justify-center rounded-lg bg-primary font-bold text-primary-foreground"
          >
            Get in touch
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navigation;
