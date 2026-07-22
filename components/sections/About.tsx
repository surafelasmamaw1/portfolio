"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Tag from "../ui/Tag";

const skills = {
  Languages: ["TypeScript", "JavaScript", "Python", "SQL"],
  Frameworks: ["React", "Next.js", "Node.js"],
  Tools: ["Prisma", "Tailwind CSS", "Git", "Figma"],
  "Focus Areas": ["Full Stack Development", "UI/UX", "Performance", "Testing"],
};

export default function About() {
  return (
    <section id="about" className="py-40">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <SectionHeading>About Me</SectionHeading>
          <div className="mt-12 space-y-8">
            <p className="text-body text-muted leading-relaxed text-balance">
              I'm a software developer with a passion for building beautiful, functional
              applications. With a background in computer science, I love turning complex
              problems into simple, elegant solutions.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-muted">
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Education</h4>
                <p>Computer Science, University of Example</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Currently</h4>
                <p>Working on personal projects</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Location</h4>
                <p>City, Country</p>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10">
            {Object.entries(skills).map(([category, items], idx) => (
              <div key={category}>
                <h3 className="text-subheading font-semibold text-foreground mb-5">{category}</h3>
                <div className="flex flex-wrap gap-2.5">
                  {items.map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.08 + i * 0.03 }}
                    >
                      <Tag>{item}</Tag>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
