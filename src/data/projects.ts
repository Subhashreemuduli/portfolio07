export type ProjectCategory = "saas" | "tools" | "ai" | "desktop";

export type ProjectLinks = {
  github?: string;
  live?: string;
};

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  featured: boolean;
  description: string;
  highlights: string[];
  tech: string[];
  links: ProjectLinks;
};

export const projects: Project[] = [
  {
    id: "pdf-word-toolkit",
    title: "Privacy-First PDF & Word Toolkit",
    category: "tools",
    featured: true,
    description:
      "20+ in-browser tools with on-device processing, WebAssembly (qpdf) + Web Workers, and PWA offline support.",
    highlights: [
      "20+ in-browser tools",
      "On-device processing",
      "WebAssembly (qpdf) + Web Workers",
      "PWA offline",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "WebAssembly",
      "Web Workers",
      "pdf-lib",
      "PWA",
    ],
    links: {},
  },
  {
    id: "forgenite-ai-agent-saas",
    title: "Forgenite – Multi-tenant AI Agent SaaS",
    category: "saas",
    featured: true,
    description:
      "Onboarding, bot creation, uploads, live chat/voice via WebSockets + SSE, and CRM features (Calendar Planner, AI Assist).",
    highlights: [
      "Onboarding, bot creation, uploads",
      "Live chat/voice via WebSockets + SSE",
      "CRM features (Calendar Planner, AI Assist)",
    ],
    tech: ["React", "TypeScript", "WebSockets", "SSE", "RBAC"],
    links: {},
  },
  {
    id: "embeddable-chat-voice-widget",
    title: "Embeddable Chat–Voice Widget",
    category: "saas",
    featured: false,
    description:
      "One-script embed with iframe isolation, auto-reconnect and session timeouts.",
    highlights: [
      "One-script embed",
      "Iframe isolation",
      "Auto-reconnect",
      "Session timeouts",
    ],
    tech: ["React", "Vite", "WebSockets", "iframe"],
    links: {},
  },
  {
    id: "idocx-rbac-permissions",
    title: "iDocx RBAC & Permissions UI",
    category: "saas",
    featured: false,
    description:
      "Folder tree, groups, and grant/revoke across Tenant, CRM and iDocx.",
    highlights: [
      "Folder tree",
      "Groups",
      "Grant/revoke across Tenant, CRM and iDocx",
    ],
    tech: ["React", "TypeScript", "RBAC"],
    links: {},
  },
  {
    id: "electron-scanner-desktop-app",
    title: "Electron Scanner Desktop App",
    category: "desktop",
    featured: false,
    description:
      "WIA/TWAIN/eSCL, duplex scan, blank-page removal, PDF/TIFF/PNG export, and a real-time link to iDocx.",
    highlights: [
      "WIA/TWAIN/eSCL",
      "Duplex scan",
      "Blank-page removal",
      "PDF/TIFF/PNG export",
      "Real-time link to iDocx",
    ],
    tech: ["Electron", "React", "TypeScript"],
    links: {},
  },
  {
    id: "irecon-reconciliation-uis",
    title: "iRecon Reconciliation UIs",
    category: "saas",
    featured: false,
    description: "Two-leg and four-leg reconciliation workflows.",
    highlights: ["Two-leg reconciliation workflows", "Four-leg reconciliation workflows"],
    tech: ["React", "TypeScript"],
    links: {},
  },
  {
    id: "netflix-gpt",
    title: "Netflix GPT – AI Movie Discovery",
    category: "ai",
    featured: false,
    description:
      "Firebase auth, live movie API, OpenAI natural-language search (mood/genre/theme), fully responsive.",
    highlights: [
      "Firebase auth",
      "Live movie API",
      "OpenAI natural-language search (mood/genre/theme)",
      "Fully responsive",
    ],
    tech: ["React", "Redux", "Firebase", "OpenAI API", "Tailwind CSS"],
    links: {
      github: "https://github.com/Subhashreemuduli/Netflix-GPT",
    },
  },
];
