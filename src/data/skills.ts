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
    category: "APIs & Quality",
    items: [
      "REST",
      "Axios",
      "WebSockets",
      "SSE",
      "OAuth/JWT",
      "OpenAI API",
      "Firebase",
      "Jest",
      "Vitest",
      "SonarQube",
      "GitLab CI/CD",
      "Git/GitHub",
    ],
  },
];
