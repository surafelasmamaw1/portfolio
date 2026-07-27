"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Tag from "../ui/Tag";

const skills = [
  "React", "HTML", "CSS", "Tailwind CSS", "JavaScript", 
  "Node.js", "Express.js", "PHP", "MySQL", "Flutter"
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
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-2">
  Hey I'm <span className="text-blue-500">Software Developer</span>
</h2>
<div className="flex items-center gap-2 mb-6">
  <span className="text-xl font-semibold text-white-500">Design. Develop. Deliver.</span>
</div>
<p className="text-body text-muted mb-10 max-w-2xl leading-relaxed">
  Hey, I'm Surafel  Software Developer
  Design. Develop. Deploy.
  I build modern web applications enhanced with AI — combining clean engineering with thoughtful design to create software people trust and enjoy.
</p>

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
