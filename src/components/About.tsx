import { Card, CardContent } from "@/components/ui/card";
import { Code, Database, Globe, Zap } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: "DSA Expert",
      description: "Creating complex algorithms and data structures content for students and professionals"
    },
    {
      icon: Globe,
      title: "Full-Stack Development",
      description: "Building scalable applications with MERN stack, Next.js, and modern technologies"
    },
    {
      icon: Database,
      title: "Backend Engineering",
      description: "Experience with Node.js, PHP Laravel, and database optimization"
    },
    {
      icon: Zap,
      title: "Problem Solver",
      description: "Optimizing solutions for coding interviews and competitive programming"
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-accent bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I'm a passionate software engineer with a strong background in full-stack development 
            and algorithm design. Currently creating DSA content at Datacurve while building 
            innovative web applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {highlights.map((item, index) => (
            <Card 
              key={index} 
              className="bg-card hover:bg-card/80 border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-card group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 text-center">
                <div className="mb-4 mx-auto w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center group-hover:shadow-glow-primary transition-all duration-300 group-hover:scale-110">
                  <item.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-card-foreground">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <div className="animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
            <h3 className="text-2xl font-semibold mb-6 text-primary">
              My Journey
            </h3>
            <div className="space-y-4 text-foreground/80">
              <p>
                With a Civil Engineering background from Covenant University, I transitioned 
                into software development and discovered my passion for creating digital solutions.
              </p>
              <p>
                Over the past few years, I've worked across various technologies - from frontend 
                development with React and Next.js to backend systems with Node.js and PHP Laravel.
              </p>
              <p>
                Currently, I focus on creating educational DSA content while building full-stack 
                applications that solve real-world problems.
              </p>
            </div>
          </div>
          
          <div className="relative animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
            <Card className="bg-gradient-secondary border-border/50 shadow-card hover:shadow-elegant transition-all duration-300 hover:scale-[1.02]">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Experience</span>
                    <span className="text-primary font-semibold">2+ Years</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Projects Completed</span>
                    <span className="text-primary font-semibold">15+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Technologies Mastered</span>
                    <span className="text-primary font-semibold">12+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Certifications</span>
                    <span className="text-primary font-semibold">4</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;