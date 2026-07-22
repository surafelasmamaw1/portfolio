"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

export default function TimelineSection() {
  const [activeTab, setActiveTab] = useState("certifications");

  const tabs = [
    { id: "experience", label: "Experience" },
    { id: "certifications", label: "Certifications" },
    { id: "education", label: "Education" },
  ];

  const content = {
    experience: [
      {
        title: "Senior Software Developer",
        company: "Tech Company",
        date: "2022 - Present",
        description: "Developed and maintained web applications using React and Node.js.",
      },
      {
        title: "Junior Developer",
        company: "Startup Inc",
        date: "2020 - 2022",
        description: "Built responsive user interfaces and integrated APIs.",
      },
    ],
    certifications: [
      {
        title: "Data Analysis Nanodegree",
        issuer: "Udacity",
        date: "2023",
        description: "Completed comprehensive data analysis program, covering SQL, Python, and data visualization.",
      },
      {
        title: "AI Fundamentals Nanodegree",
        issuer: "Udacity",
        date: "2022",
        description: "Mastered artificial intelligence fundamentals, machine learning, and deep learning concepts.",
      },
      {
        title: "FUSE AI Foundations Program",
        issuer: "FUSE",
        date: "2021",
        description: "Completed AI foundations program focusing on machine learning, neural networks, and AI applications.",
      },
    ],
    education: [
      {
        degree: "Bachelor of Computer Science",
        school: "University Name",
        date: "2016 - 2020",
        description: "Graduated with honors, focused on software engineering and web development.",
      },
    ],
  };

  return (
    <section id="timeline" className="py-16">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-2">
                Educational . Experience . Certifications
              </h2>
              <div className="w-1/3 h-1 bg-foreground rounded-full" />
            </div>

            <div className="flex flex-wrap gap-4 justify-center">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2, type: "spring", stiffness: 400, damping: 10 }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-8 py-3 rounded-2xl border-2 font-semibold text-lg transition-all duration-300 ${
                    activeTab === tab.id
                      ? "bg-foreground text-background border-foreground shadow-[0_0_30px_rgba(59,130,246,0.6)] dark:bg-blue-500 dark:text-white dark:border-blue-500"
                      : "bg-background text-foreground border-border hover:border-foreground hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] dark:hover:bg-blue-500/20 dark:hover:border-blue-500 dark:hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]"
                  }`}
                >
                  {tab.label}
                </motion.button>
              ))}
            </div>

            <div className="mt-8">
              {content[activeTab as keyof typeof content].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ scale: 1.02, y: -4 }}
                  className="mb-6 p-6 rounded-2xl border border-border bg-background transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] dark:hover:bg-blue-500/10 dark:hover:border-blue-500/30 dark:hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]"
                >
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {item.title || item.degree}
                  </h3>
                  <p className="text-sm text-accent mb-2">
                    {item.company || item.issuer || item.school} • {item.date}
                  </p>
                  <p className="text-muted">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
