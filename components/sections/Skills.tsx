"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import {
  siTypescript,
  siJavascript,
  siPython,
  siDart,
  siCplusplus,
  siReact,
  siNextdotjs,
  siNodedotjs,
  siVuedotjs,
  siFlutter,
  siExpress,
  siDocker,
  siLinux,
  siGit,
  siGithub,
  siTensorflow,
  siScikitlearn,
  siPostgresql,
  siMysql,
  siPrisma,
  siTailwindcss,
  siFigma,
} from "simple-icons";

import {
  Shield,
  Database,
  Cpu,
  Cloud,
  Coffee,
  Search,
  Server,
} from "lucide-react";

const ICON_SIZE = "w-7 h-7";

const iconMap: Record<string, { path: string; color: string }> = {
  TypeScript: { path: siTypescript.path, color: "#3178C6" },
  JavaScript: { path: siJavascript.path, color: "#F7DF1E" },
  Python: { path: siPython.path, color: "#3776AB" },
  Dart: { path: siDart.path, color: "#0175C2" },
  "C++": { path: siCplusplus.path, color: "#00599C" },
  React: { path: siReact.path, color: "#61DAFB" },
  "Next.js": { path: siNextdotjs.path, color: "#2563EB" },
  "Node.js": { path: siNodedotjs.path, color: "#339933" },
  "Vue.js": { path: siVuedotjs.path, color: "#4FC08D" },
  Flutter: { path: siFlutter.path, color: "#02569B" },
  "Express.js": { path: siExpress.path, color: "#B0B7C3" },
  Docker: { path: siDocker.path, color: "#2496ED" },
  Linux: { path: siLinux.path, color: "#FCC624" },
  Git: { path: siGit.path, color: "#F05032" },
  GitHub: { path: siGithub.path, color: "#E6EDF3" },
  TensorFlow: { path: siTensorflow.path, color: "#FF6F00" },
  "Scikit-learn": { path: siScikitlearn.path, color: "#F7931E" },
  PostgreSQL: { path: siPostgresql.path, color: "#4169E1" },
  MySQL: { path: siMysql.path, color: "#4479A1" },
  Prisma: { path: siPrisma.path, color: "#4C78F9" },
  "Tailwind CSS": { path: siTailwindcss.path, color: "#06B6D4" },
  Figma: { path: siFigma.path, color: "#F24E1E" },
};

const skills: Record<string, string[]> = {
  Languages: [
    "TypeScript",
    "JavaScript",
    "Python",
    "Java",
    "Dart",
    "C++",
    "SQL",
  ],

  Frameworks: [
    "React",
    "Next.js",
    "Node.js",
    "Vue.js",
    "Flutter",
    "Express.js",
    "Tailwind CSS",
  ],

  "Cloud & DevOps": [
    "Docker",
    "Linux",
    "AWS",
    "Google Cloud",
    "Git",
    "GitHub",
  ],

  //"AI & Data": [
  //  "TensorFlow",
  //  "Scikit-learn",
  //  "Data Engineering",
  //  "Data Analysis",
  //  "Machine Learning",
  //],

  "Databases & Tools": [
    "PostgreSQL",
    "MySQL",
    "Prisma",
    "Figma",
  ],

  //Cybersecurity: [
  //  "Digital Forensics",
  //  "Reverse Engineering",
  //  "Penetration Testing",
  //  "System Hardening",
  //],
};

function SkillIcon({ name }: { name: string }) {
  const icon = iconMap[name];

  if (name === "Next.js")
    return (
      <svg
        role="img"
        viewBox="0 0 24 24"
        className={`${ICON_SIZE} flex-shrink-0 text-foreground`}
        aria-hidden="true"
      >
        <path d={siNextdotjs.path} fill="currentColor" />
      </svg>
    );

  if (icon) {
    return (
      <svg
        role="img"
        viewBox="0 0 24 24"
        className={`${ICON_SIZE} flex-shrink-0`}
        style={{ fill: icon.color }}
        aria-hidden="true"
      >
        <path d={icon.path} />
      </svg>
    );
  }

  if (name === "Java")
    return (
      <Coffee className={`${ICON_SIZE} flex-shrink-0 text-orange-500`} />
    );

  if (name === "SQL")
    return (
      <Database className={`${ICON_SIZE} flex-shrink-0 text-blue-400`} />
    );

  if (name === "AWS")
    return (
      <Cloud className={`${ICON_SIZE} flex-shrink-0 text-orange-400`} />
    );

  if (name === "Google Cloud")
    return (
      <Cloud className={`${ICON_SIZE} flex-shrink-0 text-blue-500`} />
    );

  if (name === "Machine Learning")
    return (
      <Cpu className={`${ICON_SIZE} flex-shrink-0 text-orange-400`} />
    );

  if (
    name === "Data Engineering" ||
    name === "Data Analysis"
  )
    return (
      <Server className={`${ICON_SIZE} flex-shrink-0 text-blue-400`} />
    );

  if (
    name.includes("Forensics") ||
    name.includes("Hardening") ||
    name.includes("Engineering") ||
    name.includes("Testing")
  )
    return (
      <Shield className={`${ICON_SIZE} flex-shrink-0 text-rose-400`} />
    );

  return (
    <Search className={`${ICON_SIZE} flex-shrink-0 text-muted`} />
  );
}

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
                transition={{
                  duration: 0.3,
                  delay: idx * 0.1,
                }}
                whileHover={{
                  scale: 1.05,
                  y: -8,
                }}
                className="p-6 rounded-2xl border border-border bg-background transition-all duration-300 hover:shadow-[0_0_24px_rgba(59,130,246,0.35)] dark:hover:bg-blue-500/10 dark:hover:border-blue-500/30"
              >
                <h3 className="text-subheading font-semibold text-foreground mb-5">
                  {category}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {items.map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, y: 4 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.3,
                        delay: idx * 0.08 + i * 0.03,
                      }}
                      className="flex items-center gap-2 px-3 py-2 rounded-full border border-border bg-background text-sm font-medium text-foreground transition-all duration-200"
                    >
                      <SkillIcon name={item} />
                      <span>{item}</span>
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