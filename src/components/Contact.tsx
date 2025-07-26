import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "ooludiranayoade@gmail.com",
      href: "mailto:ooludiranayoade@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+234 706 060 1254",
      href: "tel:+2347060601254"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Oyo State, Nigeria",
      href: null
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "#",
      description: "Check out my code repositories"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "#",
      description: "Let's connect professionally"
    },
    {
      icon: ExternalLink,
      label: "Portfolio",
      href: "#",
      description: "View my complete portfolio"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-accent bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to collaborate on your next project? Let's discuss how we can work together
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-primary">
                Contact Information
              </h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <Card 
                    key={index} 
                    className="bg-card hover:bg-card/80 border-border/50 hover:border-primary/30 transition-all duration-300 group"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center group-hover:shadow-glow-primary transition-all duration-300">
                          <info.icon className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">
                            {info.label}
                          </p>
                          {info.href ? (
                            <a 
                              href={info.href}
                              className="text-card-foreground hover:text-primary transition-colors duration-300 font-medium"
                            >
                              {info.value}
                            </a>
                          ) : (
                            <p className="text-card-foreground font-medium">
                              {info.value}
                            </p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-primary">
                Let's Connect
              </h3>
              <div className="space-y-4">
                {socialLinks.map((social, index) => (
                  <Card 
                    key={index} 
                    className="bg-card hover:bg-card/80 border-border/50 hover:border-primary/30 transition-all duration-300 group cursor-pointer"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center group-hover:shadow-glow-primary transition-all duration-300">
                            <social.icon className="h-6 w-6 text-primary-foreground" />
                          </div>
                          <div>
                            <p className="font-medium text-card-foreground group-hover:text-primary transition-colors duration-300">
                              {social.label}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {social.description}
                            </p>
                          </div>
                        </div>
                        <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="lg:pl-8">
            <Card className="bg-gradient-secondary border-border/50 shadow-elegant h-full">
              <CardContent className="p-8 h-full flex flex-col justify-center">
                <div className="text-center">
                  <h3 className="text-3xl font-bold mb-6 text-primary">
                    Ready to Start a Project?
                  </h3>
                  <p className="text-card-foreground/80 mb-8 leading-relaxed">
                    I'm currently available for freelance work and full-time opportunities. 
                    Whether you need a full-stack web application, DSA content creation, 
                    or technical consultation, I'd love to help bring your ideas to life.
                  </p>
                  
                  <div className="space-y-4">
                    <Button 
                      size="lg" 
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow-primary transition-all duration-300 hover:scale-105"
                    >
                      <Mail className="mr-2 h-5 w-5" />
                      Send me an email
                    </Button>
                    
                    <div className="text-sm text-muted-foreground">
                      <p>Usually responds within 24 hours</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-border/50">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold text-primary">2+</p>
                      <p className="text-sm text-muted-foreground">Years Experience</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-primary">15+</p>
                      <p className="text-sm text-muted-foreground">Projects Completed</p>
                    </div>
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

export default Contact;