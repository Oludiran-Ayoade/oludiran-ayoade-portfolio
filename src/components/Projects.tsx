import { useState } from "react";
import { ArrowUpRight, Database, ExternalLink, FolderOpen, Github, Layers, Server } from "lucide-react";
import Reveal from "@/components/Reveal";

const featuredProject = {
  title: "OyoBooking NG",
  live: "https://oyobooking.ng",
  role: "Backend Lead",
  poster: "/preview-oyobooking.jpg",
  description:
    "A premier booking and reservation platform for Ibadan, Oyo State. Architected and engineered the complete backend using ASP.NET Core with Vertical Slice Architecture (VSA) — implementing RESTful APIs, reservation workflows, authentication, and business logic.",
  tech: ["ASP.NET Core", "C#", "VSA", "REST APIs", "MySQL", "EF Core"],
  highlights: [
    { icon: Server, label: "Backend Architecture", desc: "Vertical Slice Architecture with clean, modular feature slices" },
    { icon: Database, label: "Database Design", desc: "MySQL with Entity Framework Core for data persistence" },
    { icon: Layers, label: "API Development", desc: "RESTful endpoints for reservations, users, and bookings" },
  ],
};

const previewProjects = [
  {
    title: "Open School Field",
    description:
      "A school facility marketplace for Oyo State — book school fields and venues for events, sports, and gatherings.",
    tech: ["React", "TypeScript", "Vite", "Vercel"],
    poster: "/preview-openschoolfield.jpg",
    github: "https://github.com/Oludiran-Ayoade",
    live: "https://open-school-field-five.vercel.app/",
  },
];

const projects = [
  {
    title: "NairaRate.ng",
    description:
      "A platform for tracking Nigerian Naira exchange rates across multiple currencies, with real-time comparisons and historical trends.",
    tech: ["React.js", "JavaScript", "CSS", "API Integration"],
    github: "https://github.com/Oludiran-Ayoade",
    live: "https://nairarate.ng/",
  },
  {
    title: "Fancy Churros",
    description:
      "A visually engaging landing page for a churros brand, showcasing modern web design and responsive layouts.",
    tech: ["HTML", "CSS", "JavaScript", "Netlify"],
    github: "https://github.com/Oludiran-Ayoade",
    live: "https://fancy-churros-49b58a.netlify.app/",
  },
  {
    title: "Steady Boba",
    description:
      "A modern landing page for a boba tea brand with smooth animations and responsive design for all devices.",
    tech: ["HTML", "Sass", "JavaScript", "Responsive Design"],
    github: "https://github.com/Oludiran-Ayoade",
    live: "https://steady-boba-1c9363.netlify.app/",
  },
  {
    title: "Department of Accounting",
    description:
      "An institutional website for a university accounting department with course information, faculty profiles, and resources.",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    github: "https://github.com/Oludiran-Ayoade",
    live: "https://deptofaccounting.netlify.app/",
  },
];

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

const BrowserPreview = ({ live, title, poster }: { live: string; title: string; poster: string }) => {
  const [loaded, setLoaded] = useState(false);
  return (
  <div className="relative w-full overflow-hidden rounded-xl border border-border bg-card shadow-card transition-transform duration-500 group-hover:scale-[1.02]">
    <div className="flex items-center gap-2 border-b border-border bg-card px-4 py-3">
      <span className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
      <span className="h-2.5 w-2.5 rounded-full bg-primary/60" />
      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/60" />
      <span className="ml-3 flex-1 truncate font-mono text-xs text-muted-foreground">
        {host(live)}
      </span>
    </div>
    <div className="relative h-[280px] w-full bg-muted">
      <img
        src={poster}
        alt={`${title} homepage preview`}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
      <iframe
        src={live}
        title={`${title} live preview`}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`absolute inset-0 h-full w-full bg-white transition-opacity duration-700 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        sandbox="allow-scripts allow-same-origin allow-forms"
      />
    </div>
    <a
      href={live}
      target="_blank"
      rel="noreferrer"
      className="absolute inset-0 flex items-center justify-center bg-background/0 transition-all duration-300 hover:bg-background/60"
      aria-label={`Open ${title} in a new tab`}
    >
      <span className="flex translate-y-2 items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        View live site
        <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </a>
  </div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="bg-secondary/30 py-[clamp(4.5rem,9vw,7.5rem)]">
      <div className="container mx-auto px-4">
        <Reveal>
          <p className="section-tag">04 · Projects</p>
          <h2 className="mt-5 max-w-[16ch] text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-[1.05]">
            Things I have built
          </h2>
        </Reveal>

        {/* Featured project */}
        <Reveal className="mt-[clamp(2.2rem,5vw,3.5rem)]">
          <article className="group grid overflow-hidden rounded-2xl border border-primary/25 bg-card shadow-card transition-colors duration-300 hover:border-primary/50 lg:grid-cols-[1.35fr_1fr]">
            <div className="space-y-5 p-7 md:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 font-mono text-xs uppercase tracking-widest text-accent">
                  ★ Featured project
                </span>
                <span className="font-mono text-xs text-muted-foreground">{featuredProject.role}</span>
              </div>

              <h3 className="font-display text-2xl font-extrabold transition-colors duration-200 group-hover:text-accent md:text-3xl">
                {featuredProject.title}
              </h3>

              <p className="leading-relaxed text-muted-foreground">
                {featuredProject.description}
              </p>

              <ul className="space-y-2.5 pt-1">
                {featuredProject.highlights.map(({ icon: Icon, label, desc }) => (
                  <li key={label} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-lg bg-primary/10">
                      <Icon className="h-3.5 w-3.5 text-accent" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold leading-tight">{label}</span>
                      <span className="text-xs leading-relaxed text-muted-foreground">{desc}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-1">
                {featuredProject.tech.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-3 pt-2">
                <a
                  href={featuredProject.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition-all duration-200 hover:bg-accent hover:shadow-glow-primary"
                >
                  Visit live site
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="https://github.com/Oludiran-Ayoade"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-muted-foreground transition-colors duration-200 hover:border-primary hover:text-accent"
                >
                  <Github className="h-4 w-4" />
                  Code
                </a>
              </div>
            </div>

            {/* Live site preview in a browser frame */}
            <div className="relative hidden items-center justify-center border-l border-border bg-background/60 p-8 lg:flex">
              <div className="w-full max-w-sm">
                <BrowserPreview live={featuredProject.live} title={featuredProject.title} poster={featuredProject.poster} />
              </div>
            </div>
          </article>
        </Reveal>

        {/* Projects with live previews */}
        <div className="mt-6 space-y-6">
          {previewProjects.map((project) => (
            <Reveal key={project.title}>
              <article className="group grid gap-6 rounded-2xl border border-border bg-card p-7 shadow-card transition-colors duration-300 hover:border-primary/50 md:grid-cols-2 md:items-center md:p-8">
                <div>
                  <h3 className="font-display text-xl font-bold transition-colors group-hover:text-accent md:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-3">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition-all duration-200 hover:bg-accent hover:shadow-glow-primary"
                    >
                      Visit live site
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-muted-foreground transition-colors duration-200 hover:border-primary hover:text-accent"
                    >
                      <Github className="h-4 w-4" />
                      Code
                    </a>
                  </div>
                </div>
                <BrowserPreview live={project.live} title={project.title} poster={project.poster} />
              </article>
            </Reveal>
          ))}
        </div>

        {/* Other projects — compact cards */}
        <Reveal delay={80}>
          <p className="mb-4 mt-14 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Other notable projects
          </p>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 60}>
              <article className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-card">
                <div className="mb-5 flex items-start justify-between">
                  <FolderOpen className="h-7 w-7 text-primary transition-colors group-hover:text-accent" />
                  <div className="flex gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="text-muted-foreground transition-colors hover:text-foreground"
                        aria-label={`${project.title} on GitHub`}
                      >
                        <Github className="h-[17px] w-[17px]" />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="text-muted-foreground transition-colors hover:text-foreground"
                        aria-label={`${project.title} live site`}
                      >
                        <ExternalLink className="h-[17px] w-[17px]" />
                      </a>
                    )}
                  </div>
                </div>
                <h3 className="font-display font-semibold transition-colors group-hover:text-accent">
                  {project.title}
                </h3>
                <p className="mb-4 mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-x-3 gap-y-1">
                  {project.tech.map((t) => (
                    <span key={t} className="font-mono text-xs text-muted-foreground/70">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100} className="mt-10 text-center">
          <a
            href="https://github.com/Oludiran-Ayoade"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-medium text-muted-foreground transition-all duration-200 hover:border-primary hover:text-accent"
          >
            <Github className="h-4 w-4" />
            View all repositories on GitHub
          </a>
        </Reveal>
      </div>
    </section>
  );
};

export default Projects;
