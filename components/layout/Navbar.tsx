"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  User,
  FileText,
  Code2,
  FolderOpen,
  Briefcase,
  Mail,
  Menu,
  X,
  Moon,
  Sun,
  Award,
} from "lucide-react";
import { useTheme } from "next-themes";
import Container from "../ui/Container";

const navItems = [
  { name: "Home",     href: "#home",     id: "home",     icon: Home },
  { name: "About",    href: "#about",    id: "about",    icon: User },
  { name: "Timeline", href: "#timeline", id: "timeline", icon: Award },
  { name: "Skills",   href: "#skills",   id: "skills",   icon: Code2 },
  { name: "Resume",   href: "#resume",   id: "resume",   icon: FileText },
  { name: "Services", href: "#services", id: "services", icon: Briefcase },
  { name: "Projects", href: "#projects", id: "projects", icon: FolderOpen },
  { name: "Contact",  href: "#contact",  id: "contact",  icon: Mail },
];

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="w-9 h-9" />;

  const isDark = theme === "dark";

  return (
    <motion.button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle dark mode"
      whileHover={{ scale: 1.1, rotate: 10 }}
      whileTap={{ scale: 0.9 }}
      transition={{ duration: 0.2, type: "spring", stiffness: 400, damping: 10 }}
      className={`relative flex items-center justify-center w-9 h-9 rounded-full border transition-all duration-300 ${
        isDark
          ? "border-border bg-border/30 text-accent hover:bg-blue-500/20 hover:border-blue-500/50 hover:shadow-[0_0_16px_rgba(59,130,246,0.25)]"
          : "border-border bg-transparent text-muted hover:text-foreground hover:bg-border/40 hover:shadow-[0_0_16px_rgba(59,130,246,0.25)]"
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute"
          >
            <Sun className="w-4 h-4" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ rotate: 90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: -90, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute"
          >
            <Moon className="w-4 h-4" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 30);

    const sectionIds = navItems.map((i) => i.id);
    const scrollPosition = window.scrollY + 120;

    // If scrolled to bottom of page, activate last section
    const atBottom =
      window.innerHeight + window.scrollY >= document.body.scrollHeight - 10;
    if (atBottom) {
      setActiveSection(sectionIds[sectionIds.length - 1]);
      return;
    }

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        const { offsetTop, offsetHeight } = el;
        if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
          setActiveSection(id);
          break;
        }
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 dark:bg-background/90 backdrop-blur-xl shadow-sm"
          : "bg-transparent"
      }`}
    >
      <Container>
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.a
            href="#home"
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2, type: "spring", stiffness: 400, damping: 10 }}
            className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-full border border-border bg-background dark:bg-[#1E2540] shadow-sm transition-colors duration-200"
            aria-label="Go to home"
          >
            <span className="font-serif text-2xl font-bold tracking-tight text-accent">SA</span>
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.name}
                  href={item.href}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2, type: "spring", stiffness: 400, damping: 10 }}
                  className={`relative flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? "text-background bg-foreground"
                      : "text-muted hover:text-foreground hover:bg-border/40 hover:shadow-[0_0_16px_rgba(59,130,246,0.25)] dark:hover:bg-blue-500/20"
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  {item.name}
                </motion.a>
              );
            })}
          </nav>

          {/* Right: theme toggle + mobile menu */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.2, type: "spring", stiffness: 400, damping: 10 }}
              className="md:hidden p-2 text-foreground"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
      </Container>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-background border-t border-border"
          >
            <Container>
              <nav className="py-6 space-y-1" aria-label="Mobile navigation">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  const Icon = item.icon;
                  return (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      whileHover={{ scale: 1.05, x: 4 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2, type: "spring", stiffness: 400, damping: 10 }}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all ${
                      isActive
                        ? "text-background bg-foreground"
                        : "text-foreground hover:bg-border/40 hover:shadow-[0_0_16px_rgba(59,130,246,0.25)] dark:hover:bg-blue-500/20"
                    }`}
                    >
                      <Icon className="w-5 h-5" />
                      {item.name}
                    </motion.a>
                  );
                })}
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
