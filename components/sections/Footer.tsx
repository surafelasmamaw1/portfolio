import { ArrowUp } from "lucide-react";
import Container from "../ui/Container";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-border/80">
      <Container>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <a href="#home" className="flex items-center justify-center w-9 h-9 rounded-full border border-border bg-background dark:bg-[#1E2540] shadow-sm transition-colors">
            <span className="font-serif text-lg font-bold tracking-tight text-accent">SA</span>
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
