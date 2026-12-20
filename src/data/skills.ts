export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: [
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Responsive Design",
    ],
  },
  {
    category: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "Redux Toolkit",
      "Redux Saga",
      "Zustand",
      "SWR",
      "React Hook Form",
      "Tailwind CSS",
      "Material UI",
      "Bootstrap",
    ],
  },
  {
    category: "Architecture",
    items: [
      "Microfrontends",
      "RBAC",
      "PWA",
      "Service Workers",
      "Serwist",
      "Web Workers",
      "WebAssembly",
      "Electron",
      "pdf-lib",
      "Webpack",
      "Vite",
      "Docker",
    ],
  },
  {
    category: "APIs & AI",
    items: [
      "REST",
      "Axios",
      "WebSockets",
      "SSE",
      "OAuth/JWT",
      "OpenAI API",
      "Prompt Engineering",
      "Firebase",
      "Jest",
      "Vitest",
      "SonarQube",
      "GitLab CI/CD",
      "Git/GitHub",
    ],
  },
];
