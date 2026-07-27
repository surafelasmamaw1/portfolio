"use client";

import Image from "next/image";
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
          <div className="mt-8 flex flex-col md:flex-row gap-10 items-start">
            {/* Profile photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex-shrink-0 mx-auto md:mx-0"
            >
              <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-2xl overflow-hidden border-2 border-border shadow-lg">
                <Image
                  src="/profile-photo.png"
                  alt="Surafel Asmamaw"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>

            {/* Bio */}
            <div className="space-y-4 text-left">
              <p className="text-xl md:text-2xl text-foreground leading-relaxed">
                I&apos;m Surafel Asmamaw, a Software Engineer passionate about building modern,
                secure, and user-focused applications. My experience spans web development,
                cybersecurity, digital forensics, and artificial intelligence, allowing me to create
                solutions that are both functional and reliable.
              </p>
              <p className="text-xl md:text-2xl text-foreground leading-relaxed">
                Currently, I work as{" "}
                <span className="text-blue-500 font-semibold">
                  an Application Software Developer at INSA
                </span>
                , where I contribute to software development and digital forensic solutions while
                continuously exploring new technologies and improving my skills.
              </p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
