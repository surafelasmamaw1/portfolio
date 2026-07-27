"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, GraduationCap, Calendar, Building2, ExternalLink, BarChart3, Brain, Sparkles, X } from "lucide-react";
import Container from "../ui/Container";

const tabs = [
  { id: "certifications", label: "Certifications", icon: Award },
  { id: "education",      label: "Education",      icon: GraduationCap },
];

const content = {
  certifications: [
    {
      title: "Data Analysis Nanodegree",
      issuer: "Udacity",
      date: "2023",
      description:
        "Completed comprehensive data analysis program, covering SQL, Python, and data visualisation.",
      pdfUrl: "/certificates/udacity-data-analysis.pdf",
      icon: BarChart3,
    },
    {
      title: "AI Fundamentals Nanodegree",
      issuer: "Udacity",
      date: "2022",
      description:
        "Mastered artificial intelligence fundamentals, machine learning, and deep learning concepts.",
      pdfUrl: "/certificates/udacity-ai-fundamentals.pdf",
      icon: Brain,
    },
    {
      title: "FUSE AI Foundations Program",
      issuer: "FUSE",
      date: "2021",
      description:
        "Completed AI foundations program focusing on machine learning, neural networks, and AI applications.",
      pdfUrl: "/certificates/fuse-ai-foundations.pdf",
      icon: Sparkles,
    },
  ],
  education: [
    {
      degree: "Bachelor of Computer Science",
      school: "Assosa University",
      date: "2015 – 2019",
      description:
        "Strong foundation in software engineering, algorithms, databases, software architecture, web technologies, and mobile application development. Built practical experience in system design, full-stack development, database management, and collaborative software engineering..",
      pdfUrl: "/certificates/original-degree.pdf",
      icon: GraduationCap,
    },
  ],
};

type TabId = keyof typeof content;
type Item = (typeof content)[TabId][number];

function getTitle(item: Item): string {
  return "title" in item ? item.title : item.degree;
}
function getSubtitle(item: Item): string {
  return "issuer" in item ? item.issuer : "school" in item ? item.school : "";
}
function getPdfUrl(item: Item): string | null {
  return "pdfUrl" in item ? (item.pdfUrl as string | null) : null;
}

const tabMeta: Record<TabId, { color: string; iconColor: string; glowColor: string }> = {
  certifications: {
    color:     "from-blue-500/20 to-cyan-400/10",
    iconColor: "text-blue-500",
    glowColor: "rgba(59,130,246,0.45)",
  },
  education: {
    color:     "from-blue-500/20 to-cyan-400/10",
    iconColor: "text-blue-500",
    glowColor: "rgba(59,130,246,0.45)",
  },
};

export default function TimelineSection() {
  const [activeTab, setActiveTab] = useState<TabId>("certifications");
  const [pdfModal, setPdfModal] = useState<{ url: string; title: string } | null>(null);

  const meta = tabMeta[activeTab];
  const TabIcon = tabs.find((t) => t.id === activeTab)!.icon;

  return (
    <section id="timeline" className="py-16">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Heading */}
          <div className="mb-8 text-center">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-3">
              Education &amp; Certifications
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-accent to-transparent rounded-full mx-auto" />
          </div>

          {/* Tab buttons */}
          <div className="flex flex-wrap gap-3 mb-8 justify-center">
            {tabs.map((tab) => {
              const TIcon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, type: "spring", stiffness: 400, damping: 12 }}
                  onClick={() => setActiveTab(tab.id as TabId)}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-full border-2 font-semibold text-base transition-all duration-300 ${
                    isActive
                      ? "bg-blue-500 text-white border-blue-500 shadow-[0_0_24px_rgba(59,130,246,0.5)]"
                      : "bg-background text-foreground border-border hover:border-blue-400 dark:hover:bg-blue-500/15 dark:hover:border-blue-400"
                  }`}
                >
                  <TIcon className="w-4 h-4" strokeWidth={1.8} />
                  {tab.label}
                </motion.button>
              );
            })}
          </div>

          {/* Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className={`grid grid-cols-1 gap-5 justify-items-center ${
                content[activeTab].length === 1
                  ? "max-w-sm mx-auto"
                  : content[activeTab].length === 2
                  ? "md:grid-cols-2 max-w-2xl mx-auto"
                  : "md:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {content[activeTab].map((item, idx) => {
                const ItemIcon = (item as any).icon || TabIcon;
                return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  whileHover={{ scale: 1.04, y: -8 }}
                  className="relative p-6 rounded-2xl border border-border bg-background transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] dark:hover:bg-blue-500/10 dark:hover:border-blue-500/30 overflow-hidden w-full"
                >
                  {/* Icon badge centred */}
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${meta.color} flex items-center justify-center mb-4 mx-auto`}
                  >
                    <ItemIcon className={`w-6 h-6 ${meta.iconColor}`} strokeWidth={1.6} />
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-semibold text-foreground mb-1 leading-snug text-center">
                    {getTitle(item)}
                  </h3>

                  {/* Issuer / School row */}
                  <div className="flex items-center justify-center gap-1.5 text-sm text-blue-500 font-medium mb-2">
                    <Building2 className="w-3.5 h-3.5 flex-shrink-0" />
                    {getSubtitle(item)}
                  </div>

                  {/* Date row */}
                  <div className="flex items-center justify-center gap-1.5 text-xs text-muted mb-3">
                    <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                    {item.date}
                  </div>

                  {/* Description */}
                  <p className="text-muted text-sm leading-relaxed text-center">{item.description}</p>

                  {/* View Certificate button */}
                  {getPdfUrl(item) && (
                    <div className="mt-4 flex justify-center">
                      <button
                        onClick={() =>
                          setPdfModal({ url: getPdfUrl(item)!, title: getTitle(item) })
                        }
                        className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold border bg-gradient-to-br ${meta.color} border-current ${meta.iconColor} hover:opacity-80 transition-opacity`}
                      >
                        <ExternalLink className="w-3 h-3" />
                        View Certificate
                      </button>
                    </div>
                  )}

                  {/* Subtle accent corner glow */}
                  <div
                    className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-10 blur-2xl pointer-events-none"
                    style={{ background: meta.glowColor }}
                  />
                </motion.div>
              )})}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </Container>

      {/* PDF Modal */}
      <AnimatePresence>
        {pdfModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setPdfModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative w-full max-w-3xl bg-background rounded-2xl border border-border shadow-2xl flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button — floating top-right */}
              <button
                onClick={() => setPdfModal(null)}
                aria-label="Close"
                className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-black/50 hover:bg-black/70 transition-colors"
              >
                <X className="w-4 h-4 text-white" />
              </button>

              {/* PDF viewer — sized to A4 landscape, no browser chrome */}
              <iframe
                src={`${pdfModal.url}#toolbar=0&navpanes=0&scrollbar=0`}
                className="w-full"
                style={{ height: "calc(100vw * 0.5)", maxHeight: "75vh", minHeight: "400px" }}
                title={pdfModal.title}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
