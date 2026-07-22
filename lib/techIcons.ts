import {
  siReact,
  siNextdotjs,
  siNodedotjs,
  siTypescript,
  siJavascript,
  siPython,
  siMongodb,
  siTailwindcss,
  siPrisma,
  siStripe,
  siSocketdotio,
  siGit,
  siDocker,
  siGithub,
  siFigma,
  siPostgresql,
  siLinux,
  siMysql,
  siExpress,
  siVuedotjs,
  siAngular,
  siGraphql,
  siRedis,
  siFirebase,
  siVercel,
  siGitlab,
} from "simple-icons";

export interface TechIconData {
  path: string;
  hex: string;
  label: string;
}

/** Maps a tech label string to its simple-icons data */
const techMap: Record<string, TechIconData> = {
  // Frameworks & Libraries
  React: { path: siReact.path, hex: siReact.hex, label: "React" },
  "Next.js": { path: siNextdotjs.path, hex: "#000000", label: "Next.js" },
  "Node.js": { path: siNodedotjs.path, hex: siNodedotjs.hex, label: "Node.js" },
  Vue: { path: siVuedotjs.path, hex: siVuedotjs.hex, label: "Vue" },
  Angular: { path: siAngular.path, hex: siAngular.hex, label: "Angular" },
  Express: { path: siExpress.path, hex: "#000000", label: "Express" },
  "Express.js": { path: siExpress.path, hex: "#000000", label: "Express.js" },
  Flutter: { path: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.438 9.8 8.205 11.385.6.11.793-.255.793-.57 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.334-1.753-1.334-1.753-1.089-.744.083-.729.083-.729 1.206.085 1.839 1.236 1.839 1.236 1.071 1.834 2.809 1.304 3.495.997.108-.775.417-1.304.76-1.604-2.665-.303-5.466-1.332-5.466-5.93 0-1.311.47-2.38 1.236-3.22-.123-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.302 1.23a11.503 11.503 0 013.004-.404c1.02.005 2.047.138 3.005.404 2.292-1.552 3.298-1.23 3.298-1.23.653 1.653.242 2.873.12 3.176.77.84 1.235 1.91 1.235 3.22 0 4.61-2.804 5.623-5.476 5.92.432.372.816 1.103.816 2.222 0 1.605-.014 2.896-.014 3.29 0 .316.192.684.801.57C20.566 21.795 24 17.31 24 12c0-6.63-5.37-12-12-12z", hex: "#02569B", label: "Flutter" },

  // Languages
  TypeScript: { path: siTypescript.path, hex: siTypescript.hex, label: "TypeScript" },
  JavaScript: { path: siJavascript.path, hex: siJavascript.hex, label: "JavaScript" },
  Python: { path: siPython.path, hex: siPython.hex, label: "Python" },
  SQL: { path: siMysql.path, hex: siMysql.hex, label: "SQL" },
  GraphQL: { path: siGraphql.path, hex: siGraphql.hex, label: "GraphQL" },
  HTML: { path: "M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75L8.29 8.922l.019-1.188H15V13h-3.57v.519l.042.519L12 15.5l.286-1.462L15 14v-2.519h-2.893l.018-.519v-1.962H8.531V9.75zm7.063 6.43l-.017-.206.267.306-4.295 1.232-4.302-1.232.27-.306-.017.206-1.11-12.484h10.856l-1.11 12.484z", hex: "#E34F26", label: "HTML" },
  CSS: { path: "M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm14.086 15.365L11.97 17.25l-3.615-1.885L7.31 12.06h3.604v-.606l-3.406-.607-.303-3.409h7.036l-.303 3.409-1.515.303v.607h3.604l-.538 5.364z", hex: "#1572B6", label: "CSS" },
  PHP: { path: "M12.003 0C5.373 0 0 5.373 0 12c0 6.628 5.373 12 12.003 12C18.632 24 24 18.628 24 12 24 5.372 18.632 0 12.003 0zm3.085 12.01c-.003 3.092-1.593 5.36-3.086 5.36-1.494 0-3.086-2.268-3.086-5.36 0-3.093 1.592-5.361 3.086-5.361 1.493 0 3.083 2.268 3.086 5.361zm-6.73 0c0 1.35.307 2.397.817 3.147.51.75 1.19 1.125 2.041 1.125.85 0 1.53-.375 2.042-1.125.51-.75.818-1.797.818-3.147 0-1.35-.308-2.398-.818-3.148-.51-.75-1.191-1.125-2.042-1.125-.85 0-1.53.375-2.04 1.125-.51.75-.818 1.798-.818 3.148zm7.596 2.994c-.335.484-.836.796-1.503.938-.668.143-1.403.143-2.205 0-.802-.142-1.436-.455-1.904-.938-.468-.484-.734-1.083-.797-1.796h1.495c.023.396.132.739.327 1.028.195.289.475.434.84.434.366 0 .646-.145.84-.434.195-.289.304-.632.327-1.028h1.484c-.063.713-.33 1.312-.803 1.796zm-9.393-2.994c-.023.396-.132.739-.327 1.028-.195.289-.475.434-.84.434-.366 0-.646-.145-.84-.434-.195-.289-.304-.632-.327-1.028H5.57c.063.713.33 1.312.803 1.796.335.484.836.796 1.503.938.668.143 1.403.143 2.205 0 .802-.142 1.436-.455 1.904-.938.468-.484.734-1.083.797-1.796H9.81zm-2.302-2.994c.468.484.734 1.083.797 1.796h-1.495c-.023-.396-.132-.739-.327-1.028-.195-.289-.475-.434-.84-.434-.366 0-.646.145-.84.434-.195.289-.304.632-.327 1.028H3.21c.063-.713.33-1.312.803-1.796.335-.484.836-.796 1.503-.938.668-.143 1.403-.143 2.205 0 .802.142 1.436.455 1.904.938zm9.393 2.994c.023-.396.132-.739.327-1.028.195-.289.475-.434.84-.434.366 0 .646.145.84.434.195.289.304.632.327 1.028h1.484c-.063-.713-.33-1.312-.803-1.796-.335-.484-.836-.796-1.503-.938-.668-.143-1.403-.143-2.205 0-.802.142-1.436.455-1.904.938-.468.484-.734 1.083-.797 1.796h1.495z", hex: "#777BB4", label: "PHP" },

  // Databases & ORMs
  MongoDB: { path: siMongodb.path, hex: siMongodb.hex, label: "MongoDB" },
  Prisma: { path: siPrisma.path, hex: "#2D3748", label: "Prisma" },
  PostgreSQL: { path: siPostgresql.path, hex: siPostgresql.hex, label: "PostgreSQL" },
  MySQL: { path: siMysql.path, hex: siMysql.hex, label: "MySQL" },
  Redis: { path: siRedis.path, hex: siRedis.hex, label: "Redis" },
  Firebase: { path: siFirebase.path, hex: siFirebase.hex, label: "Firebase" },

  // Styling
  Tailwind: { path: siTailwindcss.path, hex: siTailwindcss.hex, label: "Tailwind" },
  "Tailwind CSS": { path: siTailwindcss.path, hex: siTailwindcss.hex, label: "Tailwind CSS" },

  // Payments & Services
  Stripe: { path: siStripe.path, hex: siStripe.hex, label: "Stripe" },

  // Real-time
  "Socket.io": { path: siSocketdotio.path, hex: "#010101", label: "Socket.io" },

  // Tools
  Git: { path: siGit.path, hex: siGit.hex, label: "Git" },
  Docker: { path: siDocker.path, hex: siDocker.hex, label: "Docker" },
  Figma: { path: siFigma.path, hex: siFigma.hex, label: "Figma" },
  Linux: { path: siLinux.path, hex: "#000000", label: "Linux" },

  // Platforms
  GitHub: { path: siGithub.path, hex: "#181717", label: "GitHub" },
  GitLab: { path: siGitlab.path, hex: siGitlab.hex, label: "GitLab" },
  Vercel: { path: siVercel.path, hex: "#000000", label: "Vercel" },
};

export function getTechIcon(name: string): TechIconData | null {
  return techMap[name] ?? null;
}
