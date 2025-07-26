import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, School, BookOpen } from "lucide-react";

const Education = () => {
  const education = [
    {
      degree: "B. Eng Civil Engineering",
      institution: "Covenant University",
      location: "Nigeria",
      period: "2015 - 2020",
      type: "University",
      icon: GraduationCap,
      description: "Undergraduate degree in Civil Engineering with strong foundation in mathematics, problem-solving, and analytical thinking."
    },
    {
      degree: "Secondary Education",
      institution: "Winners International College Oyo",
      location: "Oyo State, Nigeria",
      period: "Secondary School",
      type: "Secondary",
      icon: School,
      description: "Completed secondary education with focus on sciences and mathematics."
    },
    {
      degree: "Primary Education",
      institution: "Cornerstone Primary School",
      location: "Oyo, Oyo State, Nigeria",
      period: "Primary School",
      type: "Primary",
      icon: BookOpen,
      description: "Foundation education with emphasis on core subjects and early academic development."
    }
  ];

  return (
    <section id="education" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-accent bg-clip-text text-transparent">
            Education
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            My academic journey that laid the foundation for my technical career
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {education.map((edu, index) => (
            <Card 
              key={index} 
              className="bg-card hover:bg-card/80 border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-elegant group"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-primary rounded-full flex items-center justify-center group-hover:shadow-glow-primary transition-all duration-300 flex-shrink-0">
                    <edu.icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  
                  <div className="flex-1">
                    <CardTitle className="text-xl font-bold text-card-foreground group-hover:text-primary transition-colors duration-300 mb-2">
                      {edu.degree}
                    </CardTitle>
                    <div className="space-y-1">
                      <p className="text-lg font-semibold text-primary">
                        {edu.institution}
                      </p>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-muted-foreground">
                        <span>{edu.location}</span>
                        <span className="hidden sm:inline">•</span>
                        <span>{edu.period}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <p className="text-card-foreground/80 leading-relaxed">
                  {edu.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Card className="bg-gradient-secondary border-border/50 max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold mb-4 text-primary">
                Academic Transition
              </h3>
              <p className="text-card-foreground/80 leading-relaxed">
                While my formal education was in Civil Engineering, I successfully transitioned 
                into software development through self-learning, bootcamps, and hands-on projects. 
                This journey has given me a unique perspective on problem-solving and systematic thinking.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Education;