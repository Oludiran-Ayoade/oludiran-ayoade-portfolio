import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, MapPin } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "DSA Content Creator",
      company: "Datacurve",
      location: "Remote",
      period: "Sep 2024 – Dec 2024",
      current: true,
      description: [
        "Designed and developed complex data structures and algorithms (DSA) problems for students and professionals",
        "Created optimized solutions and detailed explanations for topics like arrays, trees, graphs, and dynamic programming",
        "Collaborated with experts to tailor problem sets for coding interviews and competitive programming"
      ],
      technologies: ["JavaScript", "TypeScript"]
    },
    {
      title: "Frontend Engineer",
      company: "BoatCruize",
      location: "Remote",
      period: "Jul 2024 – Aug 2024",
      current: false,
      description: [
        "Enhanced user experience and interface using Next.js and Sass",
        "Transformed wireframes into responsive, visually appealing UIs",
        "Conducted API testing with Postman and collaborated with backend developers for seamless integration"
      ],
      technologies: ["Next.js", "Sass", "React.js", "Postman"]
    },
    {
      title: "MERN Stack Engineer Apprentice",
      company: "SQI College of ICT",
      location: "Oyo State, Nigeria",
      period: "Jul 2023 – Jun 2024",
      current: false,
      description: [
        "Built full-stack applications using MongoDB, Express.js, React.js, and Node.js",
        "Developed RESTful APIs and responsive UIs with React and Next.js",
        "Collaborated on projects involving advanced JavaScript, TypeScript, and API integration"
      ],
      technologies: ["MERN Stack", "Next.js", "TypeScript", "Axios"]
    },
    {
      title: "Fullstack Engineer",
      company: "Novy Systems",
      location: "Nigeria",
      period: "Jul 2023 – Aug 2023",
      current: false,
      description: [
        "Contributed to backend development using PHP, Laravel, and MySQL for the \"Health Then More\" app",
        "Managed and optimized a WordPress website, ensuring performance and user experience",
        "Prepared technical reports documenting system architecture and API specifications"
      ],
      technologies: ["PHP", "Laravel", "MySQL", "WordPress"]
    },
    {
      title: "Frontend Developer Intern",
      company: "Cloudware Technologies",
      location: "Nigeria",
      period: "Aug 2022 – May 2023",
      current: false,
      description: [
        "Developed responsive web interfaces using HTML, CSS, Bootstrap, and React",
        "Taught web design workshops, mentoring interns in creating web projects"
      ],
      technologies: ["HTML", "CSS", "JavaScript", "React.js"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-accent bg-clip-text text-transparent">
            Work Experience
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A journey through various roles where I've grown as a developer and contributed to impactful projects
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card 
              key={index} 
              className="bg-card hover:bg-card/80 border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-card hover:scale-[1.02] group relative overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {exp.current && (
                <div className="absolute top-0 right-0 bg-gradient-primary text-primary-foreground px-3 py-1 text-xs font-medium rounded-bl-lg">
                  Current
                </div>
              )}
              
              <CardHeader className="pb-4">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div>
                    <CardTitle className="text-xl font-bold text-card-foreground group-hover:text-primary transition-colors duration-300">
                      {exp.title}
                    </CardTitle>
                    <p className="text-lg font-semibold text-primary mt-1">
                      {exp.company}
                    </p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <CalendarDays className="h-4 w-4" />
                      {exp.period}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {exp.location}
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {exp.description.map((item, idx) => (
                    <li key={idx} className="text-card-foreground/80 leading-relaxed flex items-start gap-2">
                      <span className="text-primary mt-1.5 text-xs">▪</span>
                      {item}
                    </li>
                  ))}
                </ul>
                
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, idx) => (
                    <Badge 
                      key={idx} 
                      variant="secondary"
                      className="bg-secondary/50 hover:bg-primary/20 text-secondary-foreground border border-border/50 transition-colors duration-300"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;