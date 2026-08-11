"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Tag from "../ui/Tag";

const skills = [
  "TypeScript", "JavaScript", "Python", "React", "Next.js",
  "Node.js", "Express.js", "Vue.js", "Flutter", "Tailwind CSS",
  "PostgreSQL", "Docker",
];

export default function Hero() {
  return (
    <section id="home" className="pt-28 pb-12">
      <Container>
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="font-serif text-hero-mobile md:text-hero-tablet lg:text-hero-desktop font-bold leading-tighter tracking-tighter mb-4 text-balance text-blue-500">
              Surafel Asmamaw
            </h1>
            <div className="flex items-center gap-2 mb-6">
              <span className="text-xl font-semibold text-foreground/60">Design. Develop. Deliver.</span>
            </div>
            <div className="text-body text-muted mb-10 max-w-2xl leading-relaxed space-y-4 text-left">
              <p>
                Hey, I'm Surafel — <span className="text-blue-500 font-semibold">Software Developer</span> • <span className="text-blue-500 font-semibold">AI Enthusiast</span> • <span className="text-blue-500 font-semibold">Cybersecurity Engineer</span>
              </p>
              <p>
                Building intelligent software that is secure, scalable, and beautifully designed. I develop modern web applications powered by AI and backed by clean architecture. From intuitive user experiences to secure backend systems, I create software that solves real problems, performs reliably, and delivers exceptional user experiences.
              </p>
              <div>
                <p className="text-foreground font-semibold mb-2"></p>
                <ul className="space-y-1.5 pl-1">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-0.5">▸</span>
                    <span><span className="text-blue-500 font-semibold">Software Developer</span> building production applications</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-0.5">▸</span>
                    <span>Exploring <span className="text-blue-500 font-semibold">Artificial Intelligence</span> and applied ML</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-0.5">▸</span>
                    <span>Passionate about <span className="text-blue-500 font-semibold">Cybersecurity & Reverse Engineering</span></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-0.5">▸</span>
                    <span>Building modern full-stack applications end-to-end</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 mb-10">
              <Button href="/cv-surafel-asmamaw.pdf" size="lg" download>
                Download CV
              </Button>
              <Button variant="outline" size="lg" href="#contact">
                Contact →
              </Button>
            </div>
            <div className="pt-2 border-t border-border/40">
              <p className="text-sm text-muted mb-4 text-center tracking-widest uppercase font-medium">Tech Stack</p>
              <div className="flex flex-wrap justify-center gap-3">
                {skills.map((skill, i) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.06 }}
                    whileHover={{ scale: 1.08, y: -3, transition: { type: "spring", stiffness: 500, damping: 20, duration: 0.15 } }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Tag size="lg">{skill}</Tag>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
