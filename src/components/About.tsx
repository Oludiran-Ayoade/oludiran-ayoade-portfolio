import { Code, Database, Layers, Server } from "lucide-react";
import Reveal from "@/components/Reveal";

const highlights = [
  {
    icon: Code,
    title: "Frontend",
    description: "React.js, Next.js, TypeScript, HTML/CSS, Sass.",
  },
  {
    icon: Server,
    title: "Backend",
    description: "ASP.NET Core, Node.js/Express, C#, PHP/Laravel.",
  },
  {
    icon: Database,
    title: "Databases",
    description: "PostgreSQL, MongoDB, MySQL.",
  },
  {
    icon: Layers,
    title: "Architecture",
    description: "Clean Architecture, CQRS, Vertical Slice Architecture, REST APIs.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-[clamp(4.5rem,9vw,7.5rem)]">
      <div className="container mx-auto px-4">
        <div className="grid gap-[clamp(2.5rem,6vw,5rem)] lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <p className="section-tag">01 · About</p>
            <h2 className="mt-5 max-w-[16ch] text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-[1.05]">
              A builder's mindset, applied to code
            </h2>
            <div className="mt-6 max-w-[52ch] space-y-4 text-[1.02rem] leading-relaxed text-muted-foreground">
              <p>
                I'm a <span className="font-medium text-foreground">Full Stack Developer</span>{" "}
                with roots in Civil Engineering — structured, methodical, and obsessed with
                getting things right.
              </p>
              <p>
                Currently building robust backend systems at{" "}
                <span className="font-medium text-accent">Aft Solutions</span>, where I design
                RESTful APIs using <span className="font-medium text-foreground">ASP.NET Core</span>{" "}
                with Vertical Slice Architecture, CQRS patterns, and JWT-based auth. I care
                deeply about code that scales and is easy for the next developer to understand.
              </p>
              <p>
                Before that, I spent over a year creating DSA content at Datacurve, helping
                engineers prepare for coding interviews — and I still love the algorithmic
                side of the craft.
              </p>
            </div>
          </Reveal>

          <div className="lg:pt-16">
            <ul className="divide-y divide-border border-y border-border">
              {highlights.map((item, i) => (
                <Reveal key={item.title} delay={i * 70}>
                  <li className="group flex items-start gap-5 py-6">
                    <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-gradient-primary group-hover:text-primary-foreground group-hover:shadow-glow-primary">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold transition-colors duration-200 group-hover:text-accent">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                    <span className="ml-auto mt-1 font-mono text-sm text-muted-foreground/50">
                      0{i + 1}
                    </span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
