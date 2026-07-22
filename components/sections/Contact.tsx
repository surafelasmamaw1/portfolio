"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Github, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { z } from "zod";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import { contactFormSchema } from "@/lib/zodSchemas";

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-16">
      <Container>
        <SectionHeading>Get In Touch</SectionHeading>
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:pr-8"
          >
            <p className="text-body text-muted mb-12 leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities to be
              part of your visions. Feel free to reach out!
            </p>
            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-1">Email</h4>
                  <a href="mailto:sura0fel@gmail.com" className="text-muted hover:text-foreground transition-colors">
                    sura0fel@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-1">Phone</h4>
                  <a href="tel:+251932036633" className="text-muted hover:text-foreground transition-colors">
                    +251 932 036 633
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-1">Location</h4>
                  <p className="text-muted">Addis Ababa, Ethiopia</p>
                </div>
              </div>
            </div>
            <div className="mt-12 flex gap-4">
              <a 
                href="#" 
                aria-label="GitHub"
                className="p-3 bg-border rounded-full hover:bg-accent hover:text-white transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                aria-label="LinkedIn"
                className="p-3 bg-border rounded-full hover:bg-accent hover:text-white transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                aria-label="Twitter"
                className="p-3 bg-border rounded-full hover:bg-accent hover:text-white transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          >
            {status === "success" ? (
              <div className="p-8 bg-green-50 border border-green-200 rounded-card text-center">
                <h3 className="text-xl font-semibold text-green-800 mb-2">Thank you!</h3>
                <p className="text-green-700 leading-relaxed">
                  Your message has been sent successfully. I'll get back to you soon!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {status === "error" && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                    Something went wrong. Please try again.
                  </div>
                )}
                <div>
                  <label htmlFor="name" className="block text-base font-medium text-foreground mb-2">Name</label>
                  <input
                    id="name"
                    type="text"
                    {...register("name")}
                    className={`w-full px-4 py-3.5 rounded-lg border-2 transition-all text-foreground ${
                      errors.name 
                        ? "border-red-500 focus:border-red-500" 
                        : "border-border focus:border-accent"
                    } bg-background focus:outline-none focus:ring-2 focus:ring-accent/20`}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-2">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="email" className="block text-base font-medium text-foreground mb-2">Email</label>
                  <input
                    id="email"
                    type="email"
                    {...register("email")}
                    className={`w-full px-4 py-3.5 rounded-lg border-2 transition-all text-foreground ${
                      errors.email 
                        ? "border-red-500 focus:border-red-500" 
                        : "border-border focus:border-accent"
                    } bg-background focus:outline-none focus:ring-2 focus:ring-accent/20`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-2">{errors.email.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="message" className="block text-base font-medium text-foreground mb-2">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    {...register("message")}
                    className={`w-full px-4 py-3.5 rounded-lg border-2 transition-all text-foreground ${
                      errors.message 
                        ? "border-red-500 focus:border-red-500" 
                        : "border-border focus:border-accent"
                    } bg-background focus:outline-none focus:ring-2 focus:ring-accent/20 resize-none`}
                  />
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-2">{errors.message.message}</p>
                  )}
                </div>
                <Button
                  type="submit"
                  size="lg"
                  disabled={status === "submitting"}
                  className="w-full"
                >
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
