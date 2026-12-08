import { GraduationCap, School } from "lucide-react";
import Reveal from "@/components/Reveal";

const Education = () => {
  const education = [
    {
      degree: "Master of Business Administration (MBA)",
      institution: "Lead City University",
      location: "Ibadan, Nigeria",
      period: "Sep 2026 — Present",
      type: "Postgraduate Degree",
      icon: GraduationCap,
      note: "",
      inView: true,
    },
    {
      degree: "B.Eng Civil Engineering",
      institution: "Covenant University",
      location: "Nigeria",
      period: "2015 — 2020",
      type: "Undergraduate Degree",
      icon: GraduationCap,
      note: "Engineering foundation — analytical thinking, structural problem-solving. The transition into software came through self-learning, bootcamps and hands-on projects.",
      inView: false,
    },
    {
      degree: "Secondary School Certificate",
      institution: "Winners International College Oyo",
      location: "Ibadan, Oyo State, Nigeria",
      period: "Secondary School",
      type: "Secondary School",
      icon: School,
      note: "Focus on sciences and mathematics.",
      inView: false,
    },
  ];

  return (
    <section id="education" className="py-[clamp(4.5rem,9vw,7.5rem)]">
      <div className="container mx-auto px-4">
        <Reveal>
          <p className="section-tag">05 · Education</p>
          <h2 className="mt-5 max-w-[16ch] text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-[1.05]">
            Education
          </h2>
        </Reveal>

        <div className="mt-[clamp(2.2rem,5vw,3.5rem)] grid max-w-3xl gap-4 md:grid-cols-2">
          {education.map((edu, index) => (
            <Reveal key={index} delay={index * 80} className={edu.inView ? "md:col-span-2" : ""}>
              <article className={`group flex h-full flex-col rounded-2xl border bg-card p-7 shadow-card transition-colors duration-300 hover:border-primary/50 ${
                edu.inView ? "border-primary/40" : "border-border"
              }`}>
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-gradient-primary group-hover:text-primary-foreground">
                    <edu.icon className="h-5 w-5" />
                  </span>
                  <div className="flex items-center gap-2">
                    {edu.inView && (
                      <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[0.78rem] text-accent">
                        In view
                      </span>
                    )}
                    <span className="chip">{edu.period}</span>
                  </div>
                </div>
                <p className="mt-5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {edu.type}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold leading-[1.15]">
                  {edu.degree}
                </h3>
                <p className="mt-1.5 font-semibold text-accent">{edu.institution}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{edu.location}</p>
                {edu.note && (
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{edu.note}</p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
