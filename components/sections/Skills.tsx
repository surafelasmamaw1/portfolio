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

export default function Skills() {
  return (
    <section id="skills" className="py-16">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <SectionHeading>Skills</SectionHeading>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, items], idx) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                whileHover={{ scale: 1.05, y: -8 }}
                className="p-6 rounded-2xl border border-border bg-background transition-all duration-300 hover:brightness-105 hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] dark:hover:bg-blue-500/10 dark:hover:border-blue-500/30"
              >
                <h3 className="text-subheading font-semibold text-foreground mb-5">{category}</h3>
                <div className="flex flex-wrap gap-3">
                  {items.map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, y: 4 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.08 + i * 0.03 }}
                    >
                      <Tag size="lg">{item}</Tag>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
