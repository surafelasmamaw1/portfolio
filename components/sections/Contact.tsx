"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";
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
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("submitting");

    try {
      const formData = new FormData();
      formData.append("access_key", "89429d11-e490-457f-8f69-342467c35ae4");
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("subject", data.subject);
      formData.append("message", data.message);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();
      if (result.success) {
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
            <div className="mt-12 flex flex-wrap gap-3">
              {/* GitHub */}
              <a
                href="https://github.com/surafelasmamaw1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="group p-3 rounded-full border border-border bg-background transition-all duration-300 hover:scale-110 hover:border-[#181717] hover:shadow-[0_0_12px_rgba(24,23,23,0.25)] dark:hover:shadow-[0_0_12px_rgba(255,255,255,0.12)]"
              >
                <Github className="w-5 h-5 text-muted group-hover:text-[#181717] dark:group-hover:text-white transition-colors" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/surafel-asmamaw"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="group p-3 rounded-full border border-border bg-background transition-all duration-300 hover:scale-110 hover:border-[#0A66C2] hover:shadow-[0_0_12px_rgba(10,102,194,0.3)]"
              >
                <Linkedin className="w-5 h-5 text-muted group-hover:text-[#0A66C2] transition-colors" />
              </a>

              {/* X (Twitter) */}
              <a
                href="https://twitter.com/surafel8902"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="group p-3 rounded-full border border-border bg-background transition-all duration-300 hover:scale-110 hover:border-[#1DA1F2] hover:shadow-[0_0_12px_rgba(29,161,242,0.3)]"
              >
                <svg
                  role="img"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-muted group-hover:text-[#000000] dark:group-hover:text-white transition-colors"
                  style={{ fill: "currentColor" }}
                  aria-hidden="true"
                >
                  <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/suraa_fel"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="group p-3 rounded-full border border-border bg-background transition-all duration-300 hover:scale-110 hover:border-[#E1306C] hover:shadow-[0_0_12px_rgba(225,48,108,0.3)]"
              >
                <svg
                  role="img"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-muted transition-colors"
                  style={{ fill: "currentColor" }}
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#F58529" />
                      <stop offset="30%" stopColor="#DD2A7B" />
                      <stop offset="70%" stopColor="#8134AF" />
                      <stop offset="100%" stopColor="#515BD4" />
                    </linearGradient>
                  </defs>
                  <path        
                    className="group-hover:hidden"
                    d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
                  />
                  <path
                    className="hidden group-hover:block"
                    fill="url(#ig-grad)"
                    d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
                  />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/251932036633"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="group p-3 rounded-full border border-border bg-background transition-all duration-300 hover:scale-110 hover:border-[#25D366] hover:shadow-[0_0_12px_rgba(37,211,102,0.3)]"
              >
                <svg
                  role="img"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-muted group-hover:text-[#25D366] transition-colors"
                  style={{ fill: "currentColor" }}
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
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
              <div className="p-8 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-2xl text-center">
                <h3 className="text-xl font-semibold text-green-800 dark:text-green-300 mb-2">Thank you!</h3>
                <p className="text-green-700 dark:text-green-400 leading-relaxed mb-6">
                  Your message has been sent successfully. I'll get back to you soon!
                </p>
                <Button
                  onClick={() => setStatus("idle")}
                  size="lg"
                  className="w-full"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {status === "error" && (
                  <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-300">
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
                        ? "border-red-500 dark:border-red-400 focus:border-red-500 dark:focus:border-red-400" 
                        : "border-border focus:border-accent"
                    } bg-background focus:outline-none focus:ring-2 focus:ring-accent/20`}
                  />
                  {errors.name && (
                    <p className="text-red-500 dark:text-red-400 text-sm mt-2">{errors.name.message}</p>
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
                        ? "border-red-500 dark:border-red-400 focus:border-red-500 dark:focus:border-red-400" 
                        : "border-border focus:border-accent"
                    } bg-background focus:outline-none focus:ring-2 focus:ring-accent/20`}
                  />
                  {errors.email && (
                    <p className="text-red-500 dark:text-red-400 text-sm mt-2">{errors.email.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="subject" className="block text-base font-medium text-foreground mb-2">Subject</label>
                  <input
                    id="subject"
                    type="text"
                    {...register("subject")}
                    className={`w-full px-4 py-3.5 rounded-lg border-2 transition-all text-foreground ${
                      errors.subject 
                        ? "border-red-500 dark:border-red-400 focus:border-red-500 dark:focus:border-red-400" 
                        : "border-border focus:border-accent"
                    } bg-background focus:outline-none focus:ring-2 focus:ring-accent/20`}
                  />
                  {errors.subject && (
                    <p className="text-red-500 dark:text-red-400 text-sm mt-2">{errors.subject.message}</p>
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
                        ? "border-red-500 dark:border-red-400 focus:border-red-500 dark:focus:border-red-400" 
                        : "border-border focus:border-accent"
                    } bg-background focus:outline-none focus:ring-2 focus:ring-accent/20 resize-none`}
                  />
                  {errors.message && (
                    <p className="text-red-500 dark:text-red-400 text-sm mt-2">{errors.message.message}</p>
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
