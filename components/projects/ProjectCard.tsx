"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import Tag from "../ui/Tag";
import Button from "../ui/Button";

interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo: string;
}

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ 
        y: -12, 
        scale: 1.03,
        transition: { duration: 0.3, type: "spring", stiffness: 400, damping: 10 }
      }}
      className="group"
    >
      <div className="overflow-hidden rounded-card border border-border bg-background shadow-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] dark:hover:bg-blue-500/10 dark:hover:border-blue-500/30">
        {/* Image Placeholder */}
        <div className="relative h-56 bg-border dark:bg-[#252838] overflow-hidden">
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="w-full h-full flex items-center justify-center"
          >
            <span className="text-7xl">🚀</span>
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-7">
          <h3 className="text-xl font-semibold text-foreground mb-3">{project.title}</h3>
          <p className="text-muted mb-5 leading-relaxed">{project.description}</p>
          <div className="flex flex-wrap gap-2.5 mb-7">
            {project.tech.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>
          <div className="flex gap-3">
            <Button href={project.github} size="sm" variant="outline">
              <Github className="w-4 h-4 mr-2" />
              GitHub
            </Button>
            <Button href={project.demo} size="sm">
              <ExternalLink className="w-4 h-4 mr-2" />
              Live Demo
            </Button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
