"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

const experience = [
  {
    title: "Senior Software Developer",
    company: "Tech Innovations Inc.",
    period: "2022 - Present",
    description: "Lead development of scalable web applications, mentor junior developers, and implement best practices for code quality and performance."
  },
  {
    title: "Software Developer",
    company: "Digital Solutions Co.",
    period: "2020 - 2022",
    description: "Developed full-stack applications using React and Node.js, collaborated with cross-functional teams, and optimized application performance."
  },
  {
    title: "Junior Developer",
    company: "StartUp Hub",
    period: "2019 - 2020",
    description: "Built responsive user interfaces, contributed to backend APIs, and participated in code reviews and agile processes."
  }
];

const education = [
  {
    degree: "Bachelor of Computer Science",
    school: "University of Technology",
    period: "2015 - 2019",
    description: "Graduated with honors, focused on software engineering and web development."
  }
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
          
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Experience */}
            <div>
              <h3 className="text-subheading font-semibold text-foreground mb-8">Experience</h3>
              <div className="space-y-8">
                {experience.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    whileHover={{ scale: 1.05, y: -8 }}
                    className="p-6 rounded-2xl border border-border bg-background transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] dark:hover:bg-blue-500/10 dark:hover:border-blue-500/30"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-xl font-semibold text-foreground">{item.title}</h4>
                      <span className="text-sm text-accent font-medium">{item.period}</span>
                    </div>
                    <p className="text-muted font-medium mb-3">{item.company}</p>
                    <p className="text-muted leading-relaxed">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-subheading font-semibold text-foreground mb-8">Education</h3>
              <div className="space-y-8">
                {education.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    whileHover={{ scale: 1.05, y: -8 }}
                    className="p-6 rounded-2xl border border-border bg-background transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] dark:hover:bg-blue-500/10 dark:hover:border-blue-500/30"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-xl font-semibold text-foreground">{item.degree}</h4>
                      <span className="text-sm text-accent font-medium">{item.period}</span>
                    </div>
                    <p className="text-muted font-medium mb-3">{item.school}</p>
                    <p className="text-muted leading-relaxed">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
