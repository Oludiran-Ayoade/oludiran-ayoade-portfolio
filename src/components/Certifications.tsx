import { Award } from "lucide-react";
import Reveal from "@/components/Reveal";

const certifications = [
  { name: "Java Programming Language Training", issuer: "Parach Computers", year: "2021" },
  { name: "Web Design Certification", issuer: "SQI College of ICT", year: "2023" },
  { name: "JavaScript & Firebase Certification", issuer: "SQI College of ICT", year: "2024" },
  { name: "MERN Stack Certification", issuer: "SQI College of ICT", year: "2024" },
];

const Certifications = () => {
  return (
    <section id="certifications" className="bg-secondary/30 py-[clamp(4.5rem,9vw,7.5rem)]">
      <div className="container mx-auto px-4">
        <Reveal>
          <p className="section-tag">06 · Certifications</p>
          <h2 className="mt-5 max-w-[16ch] text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-[1.05]">
            Certifications
          </h2>
        </Reveal>

        <div className="mt-[clamp(2.2rem,5vw,3.5rem)] grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, index) => (
            <Reveal key={cert.name} delay={index * 60}>
              <article className="group h-full rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-card">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary transition-all duration-300 group-hover:bg-gradient-primary group-hover:text-primary-foreground">
                  <Award className="h-5 w-5" />
                </span>
                <p className="mt-4 font-semibold leading-snug">{cert.name}</p>
                <p className="mt-2 text-sm text-muted-foreground">{cert.issuer}</p>
                <p className="mt-3 font-mono text-xs text-accent">{cert.year}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
