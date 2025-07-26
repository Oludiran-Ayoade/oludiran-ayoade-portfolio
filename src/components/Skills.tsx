import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Database, Globe, Wrench } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      skills: ["JavaScript", "TypeScript", "Java", "HTML/CSS", "PHP"]
    },
    {
      title: "Frameworks & Libraries",
      icon: Globe,
      skills: ["React.js", "Next.js", "Node.js", "Express.js", "Laravel", "Flutter", "Bootstrap", "Sass"]
    },
    {
      title: "Databases & Tools",
      icon: Database,
      skills: ["MongoDB", "MySQL", "WordPress", "Postman", "Axios", "Firebase"]
    },
    {
      title: "Specializations",
      icon: Wrench,
      skills: ["MERN Stack", "RESTful APIs", "Data Structures", "Algorithms", "Responsive Design", "API Integration"]
    }
  ];

  const certifications = [
    {
      title: "MERN Stack Certification",
      issuer: "SQI College of ICT",
      year: "2024"
    },
    {
      title: "JavaScript and Firebase Certification",
      issuer: "SQI College of ICT",
      year: "2024"
    },
    {
      title: "Web Design Certification",
      issuer: "SQI College of ICT",
      year: "2023"
    },
    {
      title: "Java Programming Language Certification",
      issuer: "Parach Computers",
      year: "2021"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-accent bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {skillCategories.map((category, index) => (
            <Card 
              key={index} 
              className="bg-card hover:bg-card/80 border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-elegant group h-full"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center group-hover:shadow-glow-primary transition-all duration-300">
                    <category.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-card-foreground">
                    {category.title}
                  </CardTitle>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, idx) => (
                    <Badge 
                      key={idx} 
                      variant="secondary"
                      className="bg-secondary/50 hover:bg-primary/20 text-secondary-foreground border border-border/50 transition-colors duration-300 text-xs"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-primary">
            Certifications & Achievements
          </h3>
          
          <div className="grid sm:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <Card 
                key={index} 
                className="bg-gradient-secondary border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-elegant group"
              >
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-semibold text-card-foreground group-hover:text-primary transition-colors duration-300">
                      {cert.title}
                    </h4>
                    <Badge variant="outline" className="border-primary/30 text-primary">
                      {cert.year}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    {cert.issuer}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;