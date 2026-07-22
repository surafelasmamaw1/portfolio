import { Github, Linkedin, Twitter } from "lucide-react";
import Container from "../ui/Container";

export default function Footer() {
  return (
    <footer className="py-10 border-t border-border">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted text-sm">
            © {new Date().getFullYear()} Your Name. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a 
              href="#" 
              aria-label="GitHub"
              className="text-muted hover:text-foreground transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href="#" 
              aria-label="LinkedIn"
              className="text-muted hover:text-foreground transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href="#" 
              aria-label="Twitter"
              className="text-muted hover:text-foreground transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
