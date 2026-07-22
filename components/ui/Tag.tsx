import { motion } from "framer-motion";
import { getTechIcon } from "@/lib/techIcons";

interface TagProps {
  children: string;
  className?: string;
}

export default function Tag({ children, className = "" }: TagProps) {
  const icon = getTechIcon(children);

  return (
    <motion.span
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2, type: "spring", stiffness: 400, damping: 10 }}
      className={`inline-flex items-center gap-1.5 rounded-3xl border border-border bg-background px-4 py-2 text-body-small font-medium text-foreground transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] dark:hover:bg-blue-500/20 dark:hover:border-blue-500/40 ${className}`}
    >
      {icon && (
        <svg
          role="img"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          className="h-3.5 w-3.5 flex-shrink-0"
          style={{ fill: `#${icon.hex}` }}
          aria-label={icon.label}
        >
          <path d={icon.path} />
        </svg>
      )}
      {children}
    </motion.span>
  );
}
