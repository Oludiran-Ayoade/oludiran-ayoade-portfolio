import { Github, Linkedin, Mail, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/20 border-t border-border/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo and Description */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold bg-gradient-accent bg-clip-text text-transparent mb-2">
              Olutimileyin Emmanuel
            </h3>
            <p className="text-muted-foreground text-sm">
              Full-Stack Developer & DSA Content Creator
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-4">
            <a 
              href="mailto:ooludiranayoade@gmail.com"
              className="w-10 h-10 bg-card hover:bg-primary/20 border border-border/50 hover:border-primary/30 rounded-lg flex items-center justify-center transition-all duration-300 hover:shadow-glow-primary group"
            >
              <Mail className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
            </a>
            <a 
              href="#"
              className="w-10 h-10 bg-card hover:bg-primary/20 border border-border/50 hover:border-primary/30 rounded-lg flex items-center justify-center transition-all duration-300 hover:shadow-glow-primary group"
            >
              <Github className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
            </a>
            <a 
              href="#"
              className="w-10 h-10 bg-card hover:bg-primary/20 border border-border/50 hover:border-primary/30 rounded-lg flex items-center justify-center transition-all duration-300 hover:shadow-glow-primary group"
            >
              <Linkedin className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-muted-foreground text-sm flex items-center justify-center md:justify-end gap-1">
              Made with <Heart className="h-4 w-4 text-red-500" /> © {currentYear}
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border/50 text-center">
          <p className="text-muted-foreground text-xs">
            Built with React, TypeScript, and Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;