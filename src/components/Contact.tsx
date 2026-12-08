import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";

const Contact = () => {
  const channels = [
    {
      icon: Mail,
      label: "Email",
      value: "ooludiranayoade@gmail.com",
      href: "mailto:ooludiranayoade@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+234 706 060 1254",
      href: "tel:+2347060601254",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Ibadan, Oyo State, Nigeria",
      href: null,
    },
  ];

  const socials = [
    { icon: Github, label: "GitHub", href: "https://github.com/Oludiran-Ayoade" },
    { icon: Linkedin, label: "LinkedIn", href: "#" },
    { icon: Mail, label: "Email", href: "mailto:ooludiranayoade@gmail.com" },
  ];

  return (
    <section id="contact" className="py-[clamp(4.5rem,9vw,7.5rem)]">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-[clamp(2.5rem,6vw,5rem)] lg:grid-cols-2">
          <Reveal>
            <p className="section-tag">07 · Contact</p>
            <h2 className="mt-5 max-w-[14ch] text-[clamp(2.2rem,5vw,3.8rem)] font-extrabold leading-[1.05]">
              Let's build <span className="text-gradient">something.</span>
            </h2>
            <p className="mt-5 max-w-[44ch] text-[clamp(1.02rem,1.4vw,1.18rem)] leading-relaxed text-muted-foreground">
              Open to backend and full-stack roles, freelance projects, and technical
              collaborations. The fastest way to reach me is email — I usually reply
              within a day.
            </p>
            <a
              href="mailto:ooludiranayoade@gmail.com"
              className="mt-8 inline-flex min-h-[50px] items-center gap-2 rounded-full bg-primary px-7 font-bold text-primary-foreground transition-all duration-200 hover:bg-accent hover:shadow-glow-primary active:translate-y-px"
            >
              Send an email
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-2xl border border-border bg-card p-7 shadow-card">
              <ul className="divide-y divide-border">
                {channels.map((c) => (
                  <li key={c.label} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-lg bg-primary/10 text-primary">
                      <c.icon className="h-[18px] w-[18px]" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                        {c.label}
                      </p>
                      {c.href ? (
                        <a
                          href={c.href}
                          className="mt-0.5 block truncate font-medium text-foreground/90 underline-offset-4 transition-colors hover:text-accent hover:underline"
                        >
                          {c.value}
                        </a>
                      ) : (
                        <span className="mt-0.5 block font-medium text-foreground/90">{c.value}</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex gap-3 border-t border-border pt-6">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="grid h-10 w-10 place-items-center rounded-lg border border-border text-muted-foreground transition-colors duration-200 hover:border-primary hover:text-accent"
                  >
                    <s.icon className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
