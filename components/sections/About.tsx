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
          className="max-w-4xl"
        >
          <SectionHeading>About Me</SectionHeading>
          <div className="mt-8 space-y-6">
            <p className="text-body text-muted leading-relaxed text-balance">
              I'm a software developer with a passion for building beautiful, functional
              applications. With a background in computer science, I love turning complex
              problems into simple, elegant solutions.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-muted">
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Education</h4>
                <p>Computer Science, University of Example</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Currently</h4>
                <p>Working on personal projects</p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Location</h4>
                <p>City, Country</p>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
