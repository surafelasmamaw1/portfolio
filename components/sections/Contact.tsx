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
            <div className="mt-12 flex flex-col gap-3 items-start">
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
