import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import ProjectCard from "../projects/ProjectCard";

const projects = [
  {
    title: "Embodied Policy Lab (extending Hugging Face LeRobot)",
    period: "Apr 2026 – Present",
    icon: "robotics" as const,
    description:
      "ACT experiment pipeline on PushT comparing action chunk sizes 10 and 50, with configs, an automated runner, and a Colab notebook.",
    highlights: [
      "Developed rollout evaluation, trajectory metrics, and kinematics modules.",
      "Strengthened robot control utilities with loop timing and device fault handling.",
      "Currently training both configurations and analysing success rate against motion smoothness.",
    ],
    tech: ["Python", "LeRobot", "ACT", "PushT", "Colab"],
    github: "https://github.com/surafelasmamaw1/Embodied-Policy-Lab",
  },
  {
    title: "LLM Fine-Tuning & Alignment Engine (extending Axolotl)",
    period: "Jan 2026 – Present",
    icon: "llm" as const,
    description:
      "Hardened an Axolotl-based LLM training codebase with validation across CLI arguments, label dropout, reward workers, and checkpoint resume.",
    highlights: [
      "Built model parameter and training-run diagnostics, backed by 14 new unit tests.",
      "Next: LoRA fine-tuning of a small language model on Amharic instruction data.",
    ],
    tech: ["Python", "Axolotl", "LoRA", "LLM", "Unit Testing"],
    github: "https://github.com/surafelasmamaw1/FineTuning-and-Alignment-Engine",
  },
  {
    title: "RLPostTrain (extending Hugging Face TRL)",
    period: "Dec 2025 – Present",
    icon: "rl" as const,
    description:
      "Designed an arithmetic accuracy reward and repetition metric, and built a GRPO pipeline for comparing reward designs.",
    highlights: [
      "Reinforced existing reward functions with input checks and pytest tests.",
      "Currently running the comparison and analysing reward hacking.",
    ],
    tech: ["Python", "Hugging Face TRL", "GRPO", "RL", "pytest"],
    github: "https://github.com/surafelasmamaw1/RLPostTrainescription",
  },
  {
    title: "DFCIC – Digital Forensics & Extraction Tool",
    icon: "forensics" as const,
    description:
      "Digital forensics platform for rapid mobile acquisition, automated artifact analysis, and cryptographically sealed evidence management.",
    highlights: [
      "Built a NestJS, BullMQ, and Socket.IO backend with RBAC, PostgreSQL evidence vault, and live NDJSON telemetry streaming.",
      "Developed a Python forensic engine for ADB/iOS bridging, SQLite & content-provider parsing, and SHA-256 chain-of-custody manifests.",
      "Created a React 19 + TypeScript command center with geo-location mapping, social link analysis, and live extraction monitoring.",
    ],
    tech: ["React 19", "NestJS", "Python", "PostgreSQL", "Redis", "Docker"],
    github: "https://github.com/surafelasmamaw1/mobile-extraction",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-16 bg-foreground/5">
      <Container>
        <SectionHeading>Featured Projects</SectionHeading>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
