"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

const experience = [
  {
    title: "Mobile Application Developer (Part-time, Remote)",
    company: "Remote Team, Aarhus, Denmark",
    location: "Remote",
    period: "Sep 2025 – Present",
    description:
      "Leading the development of a Flutter-based mobile application for AI-powered mood tracking and mental health support. Integrated AI-driven insights and personalized recommendations to improve user engagement. Collaborated with international AI and backend teams to build scalable, secure, and user-centered features.",
  },
  {
    title: "Application Software Developer",
    company: "INSA (Information Network Security Administration)",
    location: "Addis Ababa, Ethiopia",
    period: "Feb 2025 – Present",
    description:
      "Designed, developed, and maintained secure web applications and internal systems supporting digital forensic operations. Developed and enhanced cybersecurity and digital forensic tools to support cybercrime investigations. Collaborated with cross-functional teams throughout the software development lifecycle including system design, testing, deployment, and maintenance.",
  },
  {
    title: "Network and System Administrator",
    company: "B/G/R/S Science and Technology Bureau",
    location: "Assosa, Ethiopia",
    period: "Feb 2023 – Jun 2024",
    description:
      "Installed and maintained network infrastructure and computer systems to ensure secure and reliable institutional operations. Configured and managed routers, network services, and security settings. Supported cybersecurity initiatives including system hardening and secure configuration practices. Provided technical troubleshooting and incident resolution.",
  },
];

export default function Resume() {
  return (
    <section id="resume" className="py-16">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <SectionHeading>Resume</SectionHeading>

          {/* Section header */}
          <div className="flex items-center gap-3 mt-10 mb-8">
            <div className="w-10 h-10 rounded-xl bg-blue-500/15 flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-blue-400" strokeWidth={1.8} />
            </div>
            <h3 className="text-2xl font-semibold text-foreground">Experience</h3>
          </div>

          {/* Full-width timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-blue-400/70 via-border/60 to-transparent" />

            <div className="space-y-6 pl-2">
              {experience.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
                  className="relative flex items-start gap-5"
                >
                  {/* Icon node on the line */}
                  <div className="flex-shrink-0 w-11 h-11 rounded-full bg-blue-500/15 dark:bg-blue-500/25 border-2 border-border flex items-center justify-center shadow-md z-10">
                    <Briefcase className="w-5 h-5 text-blue-400" strokeWidth={1.8} />
                  </div>

                  {/* Card — full remaining width */}
                  <motion.div
                    whileHover={{ scale: 1.015, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="flex-1 p-7 rounded-2xl border border-border bg-background shadow-sm transition-all duration-300 hover:shadow-[0_0_28px_rgba(59,130,246,0.35)] dark:hover:bg-blue-500/10 dark:hover:border-blue-500/30"
                  >
                    {/* Top row: title + date */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                      <h4 className="text-xl font-semibold text-foreground">{item.title}</h4>
                      <span className="flex items-center gap-1.5 text-sm text-accent font-semibold whitespace-nowrap">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.period}
                      </span>
                    </div>

                    {/* Company */}
                    <p className="text-base font-medium text-foreground/80 mb-1">{item.company}</p>

                    {/* Location */}
                    <p className="flex items-center gap-1.5 text-sm text-muted mb-4">
                      <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                      {item.location}
                    </p>

                    {/* Description */}
                    <p className="text-muted leading-relaxed">{item.description}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
