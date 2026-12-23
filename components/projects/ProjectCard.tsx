"use client";

import { motion } from "framer-motion";
import {
  Github,
  ExternalLink,
  Bot,
  SlidersHorizontal,
  Activity,
  ShieldCheck,
  FolderGit2,
} from "lucide-react";
import Tag from "../ui/Tag";
import Button from "../ui/Button";

type ProjectIconKey = "robotics" | "llm" | "rl" | "forensics";

const iconMap: Record<
  ProjectIconKey,
  { icon: typeof Bot; gradient: string; color: string }
> = {
  robotics: {
    icon: Bot,
    gradient: "from-blue-500/20 to-cyan-500/10",
    color: "text-blue-400",
  },
  llm: {
    icon: SlidersHorizontal,
    gradient: "from-purple-500/20 to-indigo-500/10",
    color: "text-purple-400",
  },
  rl: {
    icon: Activity,
    gradient: "from-emerald-500/20 to-teal-500/10",
    color: "text-emerald-400",
  },
  forensics: {
    icon: ShieldCheck,
    gradient: "from-amber-500/20 to-orange-500/10",
    color: "text-amber-400",
  },
};

interface Project {
  title: string;
  period?: string;
  description: string;
  highlights?: string[];
  tech: string[];
  github: string;
  demo?: string;
  icon?: ProjectIconKey;
}

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const iconConfig = project.icon ? iconMap[project.icon] : null;
  const IconComponent = iconConfig?.icon ?? FolderGit2;
  const iconGradient = iconConfig?.gradient ?? "from-blue-500/20 to-cyan-500/10";
  const iconColor = iconConfig?.color ?? "text-blue-400";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      whileHover={{ scale: 1.02, y: -6 }}
      className="group h-full"
    >
      <div className="flex h-full flex-col overflow-hidden rounded-card border border-border dark:border-border bg-background dark:bg-[#1A1D2E] shadow-sm transition-all duration-300 hover:shadow-[0_0_24px_rgba(59,130,246,0.25)] dark:hover:bg-blue-500/10 dark:hover:border-blue-500/30">
        {/* Content */}
        <div className="flex flex-1 flex-col p-7">
          <div className="flex items-center justify-between gap-3 mb-5">
            <div
              className={`w-11 h-11 rounded-xl bg-gradient-to-br ${iconGradient} border border-border/60 flex items-center justify-center flex-shrink-0`}
            >
              <IconComponent className={`w-5 h-5 ${iconColor}`} strokeWidth={1.8} />
            </div>
            {project.period && (
              <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                {project.period}
              </span>
            )}
          </div>

          <h3 className="text-xl font-semibold text-foreground mb-3">{project.title}</h3>
          <p className="text-muted mb-4 leading-relaxed text-sm">{project.description}</p>
          {project.highlights && project.highlights.length > 0 && (
            <ul className="space-y-2 mb-5 text-sm text-muted list-disc pl-4">
              {project.highlights.map((item) => (
                <li key={item} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          )}
          <div className="flex flex-wrap gap-2 mb-7 mt-auto">
            {project.tech.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>
          <div className="flex gap-3">
            <Button
              href={project.github}
              size="sm"
              variant="outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-4 h-4 mr-2" />
              GitHub
            </Button>
            {project.demo && project.demo !== "#" && (
              <Button
                href={project.demo}
                size="sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Live Demo
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
