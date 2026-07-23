import { ArrowUp } from "lucide-react";
import Container from "../ui/Container";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-border/80">
      <Container>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <a href="#home" className="font-serif text-2xl font-bold tracking-tight text-foreground">
            SA
          </a>
          <p className="text-muted text-sm text-center">
            © {new Date().getFullYear()} Surafel Asmamaw. All rights reserved.
          </p>
          <a 
            href="#home" 
            aria-label="Back to top"
            className="p-2.5 rounded-lg border border-border text-foreground hover:bg-border/40 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
