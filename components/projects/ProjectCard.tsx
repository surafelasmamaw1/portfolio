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
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className="group"
    >
      <div className="overflow-hidden rounded-card border border-border bg-white shadow-sm">
        {/* Image Placeholder */}
        <div className="relative h-56 bg-border overflow-hidden">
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
