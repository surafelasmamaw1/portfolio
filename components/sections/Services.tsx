"use client";

import { motion } from "framer-motion";
import { Code, Palette, Server, Smartphone, Zap, Layout } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "Building modern, responsive, and performant web applications using React, Next.js, and TypeScript."
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Creating beautiful, intuitive user interfaces with focus on accessibility and user experience."
  },
  {
    icon: Server,
    title: "Backend Development",
    description: "Developing scalable APIs and server-side applications with Node.js, Prisma, and databases."
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    description: "Ensuring applications work flawlessly across all devices, from mobile to desktop."
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Improving application speed and efficiency for better user experience and SEO."
  },
  {
    icon: Layout,
    title: "Full Stack Solutions",
    description: "End-to-end development services from database design to deployment and maintenance."
  }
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
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ scale: 1.08, y: -12 }}
                  className="p-8 rounded-2xl border border-border bg-background transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] dark:hover:bg-blue-500/10 dark:hover:border-blue-500/30"
                >
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">{service.title}</h3>
                  <p className="text-muted leading-relaxed">{service.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
