import { ArrowRight, Github, Mail, MapPin, Phone } from "lucide-react";

const techLogos = [
  { slug: "react", name: "React" },
  { slug: "nextdotjs", name: "Next.js" },
  { slug: "typescript", name: "TypeScript" },
  { slug: "dotnet", name: "ASP.NET Core / C#" },
  { slug: "nodedotjs", name: "Node.js" },
  { slug: "postgresql", name: "PostgreSQL" },
  { slug: "mongodb", name: "MongoDB" },
  { slug: "mysql", name: "MySQL" },
  { slug: "laravel", name: "Laravel" },
  { slug: "tailwindcss", name: "Tailwind CSS" },
];

const stats = [
  { value: "3+", label: "Years experience" },
  { value: "15+", label: "Projects shipped" },
  { value: "12+", label: "Technologies" },
];

const scrollTo = (href: string) => {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
};

const Hero = () => {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="dot-grid absolute inset-0" aria-hidden="true" />
        <div
          className="absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-primary/[0.07] blur-3xl"
          aria-hidden="true"
        />

        <div className="container relative z-[2] mx-auto grid min-h-[max(100svh,640px)] items-center gap-14 px-4 pb-20 pt-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          {/* Left: type */}
          <div>
            <p
              className="rise font-mono text-[0.85rem] font-medium uppercase tracking-[0.28em] text-accent"
              style={{ animationDelay: ".05s" }}
            >
              Full Stack Developer
            </p>

            <h1 className="mt-6 font-display font-extrabold leading-[1.04] tracking-[-0.03em]">
              <span
                className="word-rise block text-[clamp(2.6rem,6vw,4.6rem)]"
                style={{ animationDelay: ".15s" }}
              >
                I'm <span className="text-accent">Oludiran-Ayoade</span>
              </span>
              <span
                className="word-rise mt-1 block text-[clamp(2.2rem,5vw,3.8rem)] text-foreground/85"
                style={{ animationDelay: ".28s" }}
              >
                Olutimileyin
              </span>
            </h1>

            <p
              className="rise mt-6 max-w-[50ch] text-[clamp(1rem,1.3vw,1.12rem)] leading-relaxed text-muted-foreground"
              style={{ animationDelay: ".42s" }}
            >
              Crafting scalable APIs and intuitive interfaces. Based in{" "}
              <span className="font-semibold text-foreground">Ibadan, Oyo State, Nigeria</span>.
              Passionate about clean architecture, CQRS patterns, and turning complex
              problems into elegant code.
            </p>

            <div
              className="rise mt-8 flex flex-wrap items-center gap-4"
              style={{ animationDelay: ".55s" }}
            >
              <button
                onClick={() => scrollTo("#projects")}
                className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-primary px-7 font-bold text-primary-foreground transition-all duration-200 hover:bg-accent hover:shadow-glow-primary active:translate-y-px"
              >
                View my work
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => scrollTo("#contact")}
                className="inline-flex min-h-[50px] items-center rounded-full border-2 border-muted-foreground/40 px-7 font-bold text-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                Get in touch
              </button>
            </div>

            <div
              className="rise mt-7 flex flex-wrap gap-x-6 gap-y-3 text-[0.95rem] text-muted-foreground"
              style={{ animationDelay: ".65s" }}
            >
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" />
                Ibadan, Oyo State, Nigeria
              </span>
              <a
                href="mailto:ooludiranayoade@gmail.com"
                className="flex items-center gap-2 transition-colors hover:text-accent"
              >
                <Mail className="h-4 w-4 text-accent" />
                ooludiranayoade@gmail.com
              </a>
            </div>

            <div className="rise mt-5 flex gap-3" style={{ animationDelay: ".72s" }}>
              <a
                href="https://github.com/Oludiran-Ayoade"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-muted-foreground transition-all duration-200 hover:border-primary hover:text-accent"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="tel:+2347060601254"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-muted-foreground transition-all duration-200 hover:border-primary hover:text-accent"
              >
                <Phone className="h-4 w-4" />
                +234 706 060 1254
              </a>
            </div>
          </div>

          {/* Right: portrait frame + rotating badge */}
          <div className="rise relative mx-auto w-full max-w-[440px]" style={{ animationDelay: ".4s" }}>
            <div className="relative rounded-[2rem] border border-primary/30 bg-card p-2.5 shadow-card">
              <div className="overflow-hidden rounded-[1.6rem]">
                <img
                  src="/portrait.jpg"
                  alt="Portrait of Oludiran-Ayoade Olutimileyin"
                  width={777}
                  height={1200}
                  loading="eager"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Corner accents */}
            <span className="absolute -right-2 top-8 h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span className="absolute -left-2 top-1/3 h-1.5 w-1.5 rounded-full bg-primary/70" aria-hidden="true" />
            <span className="absolute -right-1 bottom-16 h-1.5 w-1.5 rounded-full bg-primary/50" aria-hidden="true" />

            {/* Rotating badge */}
            <div className="absolute -left-12 top-10 hidden h-28 w-28 sm:block">
              <div className="spin-slow absolute inset-0">
                <svg viewBox="0 0 100 100" className="h-full w-full">
                  <defs>
                    <path id="badge-circle" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                  </defs>
                  <text className="fill-foreground font-mono text-[8px] uppercase tracking-[0.24em]">
                    <textPath href="#badge-circle">
                      Open to work • Full-stack •
                    </textPath>
                  </text>
                </svg>
              </div>
              <span className="absolute inset-0 m-auto grid h-11 w-11 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow-primary">
                <ArrowRight className="h-5 w-5 -rotate-45" />
              </span>
            </div>

            {/* Floating chips */}
            <span className="float-soft absolute -right-4 top-24 chip bg-card shadow-card">ASP.NET Core</span>
            <span className="float-soft absolute -right-6 bottom-32 chip bg-card shadow-card" style={{ animationDelay: "-2.5s" }}>React</span>
            <span className="float-soft absolute -left-3 bottom-16 chip bg-card shadow-card" style={{ animationDelay: "-5s" }}>PostgreSQL</span>
          </div>
        </div>

        {/* Stats strip */}
        <div className="container relative z-[2] mx-auto px-4 pb-14">
          <dl className="rise flex flex-wrap gap-x-12 gap-y-4 border-t border-border/70 pt-6" style={{ animationDelay: ".8s" }}>
            {stats.map((s) => (
              <div key={s.label} className="flex items-baseline gap-3">
                <dd className="font-display text-3xl font-extrabold text-gradient">{s.value}</dd>
                <dt className="font-mono text-[0.78rem] uppercase tracking-[0.12em] text-muted-foreground">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Tech marquee */}
      <div className="marquee overflow-hidden border-y border-border/60 bg-card/40 py-6" aria-label="Technologies I work with">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <ul
              key={dup}
              className="flex flex-none items-center gap-[clamp(2.4rem,5vw,4.5rem)]"
              aria-hidden={dup === 1}
              data-dup={dup === 1 ? "" : undefined}
            >
              {techLogos.map((t) => (
                <li key={t.slug} className="flex items-center gap-2.5">
                  <img
                    src={`https://cdn.simpleicons.org/${t.slug}/A89B8C`}
                    alt=""
                    width={24}
                    height={24}
                    loading="lazy"
                    className="h-6 w-6 opacity-80"
                  />
                  <span className="text-sm font-medium text-muted-foreground">{t.name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </>
  );
};

export default Hero;
