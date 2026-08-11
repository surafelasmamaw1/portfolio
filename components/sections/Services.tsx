"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Figma,
  Database,
  MonitorSmartphone,
  Gauge,
  Layers,
} from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Building modern, responsive, and performant web applications using React, Next.js, and TypeScript.",
    gradient: "from-blue-500/20 to-cyan-500/10",
    iconColor: "text-blue-400",
    borderGlow: "hover:shadow-[0_0_24px_rgba(59,130,246,0.3)] dark:hover:border-blue-500/40",
  },
  {
    icon: Figma,
    title: "UI/UX Design",
    description:
      "Creating beautiful, intuitive user interfaces with focus on accessibility and user experience.",
    gradient: "from-purple-500/20 to-pink-500/10",
    iconColor: "text-purple-400",
    borderGlow: "hover:shadow-[0_0_24px_rgba(168,85,247,0.3)] dark:hover:border-purple-500/40",
  },
  {
    icon: Database,
    title: "Backend Development",
    description:
      "Developing scalable APIs and server-side applications with Node.js, Prisma, and databases.",
    gradient: "from-green-500/20 to-emerald-500/10",
    iconColor: "text-green-400",
    borderGlow: "hover:shadow-[0_0_24px_rgba(34,197,94,0.3)] dark:hover:border-green-500/40",
  },
  {
    icon: MonitorSmartphone,
    title: "Responsive Design",
    description:
      "Ensuring applications work flawlessly across all devices, from mobile to desktop.",
    gradient: "from-orange-500/20 to-amber-500/10",
    iconColor: "text-orange-400",
    borderGlow: "hover:shadow-[0_0_24px_rgba(249,115,22,0.3)] dark:hover:border-orange-500/40",
  },
  {
    icon: Gauge,
    title: "Performance Optimization",
    description:
      "Improving application speed and efficiency for better user experience and SEO scores.",
    gradient: "from-red-500/20 to-rose-500/10",
    iconColor: "text-red-400",
    borderGlow: "hover:shadow-[0_0_24px_rgba(239,68,68,0.3)] dark:hover:border-red-500/40",
  },
  {
    icon: Layers,
    title: "Full Stack Solutions",
    description:
      "End-to-end development services from database design to deployment and maintenance.",
    gradient: "from-accent/20 to-yellow-500/10",
    iconColor: "text-accent",
    borderGlow: "hover:shadow-[0_0_24px_rgba(166,110,63,0.3)] dark:hover:border-accent/40",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <SectionHeading>Services</SectionHeading>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.07 }}
                  whileHover={{ scale: 1.04, y: -8 }}
                  className={`p-8 rounded-2xl border border-border bg-background transition-all duration-300 ${service.borderGlow} dark:hover:bg-white/5`}
                >
                  {/* Icon container with per-service gradient */}
                  <div
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${service.gradient} border border-white/20 dark:border-white/10 ring-1 ring-inset ring-white/30 dark:ring-white/5 flex items-center justify-center mb-6 shadow-lg`}
                  >
                    <Icon className={`w-10 h-10 ${service.iconColor}`} strokeWidth={1.5} />
                  </div>

                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted leading-relaxed text-sm">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
