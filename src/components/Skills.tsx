import { Braces, Database, Layers, MonitorSmartphone, Server, Wrench } from "lucide-react";
import Reveal from "@/components/Reveal";

const Skills = () => {
  const skillCategories = [
    {
      icon: Braces,
      title: "Languages",
      skills: ["JavaScript", "TypeScript", "C#", "HTML", "CSS", "PHP"],
    },
    {
      icon: MonitorSmartphone,
      title: "Frontend",
      skills: ["React.js", "Next.js", "Sass", "Bootstrap", "Tailwind CSS", "Flutter"],
    },
    {
      icon: Server,
      title: "Backend",
      skills: ["ASP.NET Core", "Node.js", "Express.js", "Laravel", "Carter", "Cortex.Mediator"],
    },
    {
      icon: Database,
      title: "Databases",
      skills: ["PostgreSQL", "MongoDB", "MySQL", "Entity Framework Core"],
    },
    {
      icon: Wrench,
      title: "Tools & Platforms",
      skills: ["Git", "Postman", "WordPress", "JWT", "ASP.NET Identity"],
    },
    {
      icon: Layers,
      title: "Architecture & Patterns",
      skills: ["REST APIs", "CQRS", "Clean Architecture", "Vertical Slice Architecture"],
    },
  ];

  return (
    <section id="skills" className="py-[clamp(4.5rem,9vw,7.5rem)]">
      <div className="container mx-auto px-4">
        <Reveal>
          <p className="section-tag">03 · Skills</p>
          <h2 className="mt-5 max-w-[16ch] text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-[1.05]">
            The stack I reach for
          </h2>
        </Reveal>

        <div className="mt-[clamp(2.2rem,5vw,3.5rem)] grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <Reveal key={index} delay={index * 60}>
              <article className="group h-full rounded-2xl border border-border bg-card p-7 shadow-card transition-colors duration-300 hover:border-primary/50">
                <div className="flex items-center gap-3.5">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary transition-all duration-300 group-hover:bg-gradient-primary group-hover:text-primary-foreground">
                    <category.icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-bold">{category.title}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} className="chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
