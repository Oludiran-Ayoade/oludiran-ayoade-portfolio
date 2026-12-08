import { useState } from "react";
import { Calendar, ChevronRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const experiences = [
  {
    role: "Backend Developer",
    company: "Aft Solutions",
    location: "Remote",
    period: "Apr 2026 — Aug 2026",
    current: false,
    bullets: [
      "Developing and maintaining RESTful APIs using ASP.NET Core with Vertical Slice Architecture (VSA).",
      "Implementing authentication and authorization systems using ASP.NET Identity and JWT.",
      "Building clean, scalable backend features using Cortex.Mediator, Carter, and EF Core with PostgreSQL.",
      "Writing structured, maintainable code following clean architecture principles and CQRS patterns.",
    ],
    tech: ["ASP.NET Core", "C#", "Entity Framework Core", "PostgreSQL", "Cortex.Mediator", "Carter", "JWT"],
  },
  {
    role: "DSA Content Creator",
    company: "Datacurve",
    location: "Remote",
    period: "Sep 2024 — Apr 2026",
    current: false,
    bullets: [
      "Designed and developed complex DSA problems for students and professionals.",
      "Created optimized solutions and detailed explanations for arrays, trees, graphs, and dynamic programming.",
      "Collaborated with experts to tailor problem sets for coding interviews and competitive programming.",
    ],
    tech: ["JavaScript", "TypeScript"],
  },
  {
    role: "Frontend Engineer",
    company: "BoatCruize",
    location: "Remote",
    period: "Jul 2024 — Aug 2024",
    current: false,
    bullets: [
      "Enhanced user experience and interface quality with Next.js and Sass.",
      "Transformed wireframes into responsive, visually appealing UIs.",
      "Tested APIs with Postman and collaborated with backend developers on integration.",
    ],
    tech: ["Next.js", "React.js", "Sass", "Postman"],
  },
  {
    role: "MERN Stack Engineer Apprentice",
    company: "SQI College of ICT",
    location: "Oyo State, Nigeria",
    period: "Jul 2023 — Jun 2024",
    current: false,
    bullets: [
      "Built full-stack applications using MongoDB, Express.js, React.js, and Node.js.",
      "Developed RESTful APIs and responsive UIs with React and Next.js.",
      "Collaborated on projects involving advanced JavaScript, TypeScript, and API integration.",
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Next.js", "TypeScript", "Axios"],
  },
  {
    role: "Fullstack Engineer",
    company: "Novy Systems",
    location: "Nigeria",
    period: "Jul 2023 — Aug 2023",
    current: false,
    bullets: [
      "Contributed to backend development with PHP, Laravel, and MySQL for the \"Health Then More\" app.",
      "Managed and optimized a WordPress website for performance and user experience.",
      "Prepared technical reports documenting system architecture and API specifications.",
    ],
    tech: ["PHP", "Laravel", "MySQL", "WordPress"],
  },
  {
    role: "Frontend Developer Intern",
    company: "Cloudware Technologies",
    location: "Nigeria",
    period: "Aug 2022 — May 2023",
    current: false,
    bullets: [
      "Developed responsive web interfaces using HTML, CSS, Bootstrap, and React.",
      "Taught web design workshops, mentoring interns as they built their first projects.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "React.js", "Bootstrap"],
  },
];

const Experience = () => {
  const [active, setActive] = useState(0);
  const exp = experiences[active];

  return (
    <section id="experience" className="bg-secondary/30 py-[clamp(4.5rem,9vw,7.5rem)]">
      <div className="container mx-auto px-4">
        <Reveal>
          <p className="section-tag">02 · Experience</p>
          <h2 className="mt-5 max-w-[16ch] text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-[1.05]">
            Where I have worked
          </h2>
        </Reveal>

        <Reveal delay={100} className="mt-[clamp(2.2rem,5vw,3.5rem)]">
          <div className="grid gap-8 md:grid-cols-[230px_1fr]">
            {/* Company tab list */}
            <div
              role="tablist"
              aria-label="Employers"
              className="flex shrink-0 gap-1 overflow-x-auto border-b border-border pb-3 md:flex-col md:border-b-0 md:border-l-2 md:pb-0"
            >
              {experiences.map((ex, i) => (
                <button
                  key={ex.company}
                  role="tab"
                  aria-selected={active === i}
                  onClick={() => setActive(i)}
                  className={`-ml-0.5 shrink-0 whitespace-nowrap rounded-r-lg border-l-2 px-4 py-3 text-left text-sm font-medium transition-all duration-200 md:whitespace-normal ${
                    active === i
                      ? "border-accent bg-primary/10 text-accent"
                      : "border-transparent text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                  }`}
                >
                  <span className="block">{ex.company}</span>
                  {ex.current && (
                    <span className="mt-0.5 block font-mono text-xs text-primary">● Current</span>
                  )}
                </button>
              ))}
            </div>

            {/* Content panel */}
            <div className="min-h-[300px] rounded-2xl border border-border bg-card p-7 shadow-card md:p-9" role="tabpanel">
              <div key={active} className="rise">
                <h3 className="font-display text-[clamp(1.35rem,2.4vw,1.9rem)] font-bold leading-[1.15]">
                  {exp.role} <span className="text-accent">@ {exp.company}</span>
                </h3>
                <p className="mt-2 flex items-center gap-2 font-mono text-sm text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" />
                  {exp.period} · {exp.location}
                </p>

                <ul className="mt-6 space-y-3">
                  {exp.bullets.map((b, i) => (
                    <li key={i} className="flex gap-3 leading-relaxed text-foreground/80">
                      <ChevronRight className="mt-1 h-4 w-4 flex-none text-primary" />
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Experience;
