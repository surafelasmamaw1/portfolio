"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

export default function About() {
  return (
    <section id="about" className="py-16">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-5xl mx-auto"
        >
          <SectionHeading className="text-left">About Me</SectionHeading>
          <div className="mt-8">
            <div className="space-y-4 text-left">
              <p className="text-xl md:text-2xl text-foreground leading-relaxed">
                I'm Surafel Asmamaw, a Software Engineer passionate about building modern, secure, and user-focused applications. My experience spans web development, cybersecurity, digital forensics, and artificial intelligence, allowing me to create solutions that are both functional and reliable. Currently, I work as <span className="text-blue-500 font-semibold">an Application Software Developer at INSA</span>, where I contribute to software development and digital forensic solutions while continuously exploring new technologies and improving my skills.
              </p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
