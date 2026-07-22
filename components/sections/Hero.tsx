"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-24 pb-40">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Left Content - 3 columns */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-3"
          >
            <h1 className="font-serif text-hero-mobile md:text-hero-tablet lg:text-hero-desktop font-semibold leading-tighter tracking-tighter mb-6 text-balance">
              Your Name
              <br />
              <span className="text-accent">Software Developer</span>
            </h1>
            <p className="text-body text-muted mb-10 max-w-xl leading-relaxed">
              I build thoughtful, well-crafted digital products. Passionate about clean code,
              user experience, and solving real problems with elegant solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="#projects" size="lg">
                View My Work
              </Button>
              <Button variant="outline" size="lg" href="#">
                Download Resume
              </Button>
            </div>
          </motion.div>

          {/* Right Content - 2 columns, Portrait Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-2 relative"
          >
            {/* Offset Background Frame - more asymmetrical */}
            <div className="absolute -top-8 -right-4 w-full h-full bg-accent/10 rounded-2xl" />
            <div className="relative w-full aspect-[3/4] bg-border rounded-2xl flex items-center justify-center overflow-hidden">
              <span className="text-9xl">👨‍💻</span>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
