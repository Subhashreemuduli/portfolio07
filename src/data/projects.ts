export type ProjectCategory = "saas" | "tools" | "ai" | "desktop";

export type ProjectLinks = {
  github?: string;
  live?: string;
};

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  categories?: ProjectCategory[];
  categoryLabel?: string;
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
      "20+ in-browser PDF and Word tools with on-device processing, WebAssembly, Web Workers, and PWA offline support via Serwist.",
    highlights: [
      "20+ PDF and Word tools, including merge, split, compress, convert and an in-browser editor",
      "On-device processing so files stay in the browser",
      "qpdf WebAssembly and Web Workers for heavy jobs",
      "Serwist service workers for offline PWA use",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "WebAssembly",
      "Web Workers",
      "pdf-lib",
      "Serwist",
      "PWA",
    ],
    links: {},
  },
  {
    id: "banking-back-office",
    title: "Banking Back-Office Platform",
    category: "saas",
    featured: true,
    description:
      "Loan origination, KYM/KYC member onboarding and ReKYM refresh screens for bank operations.",
    highlights: [
      "LOS application and approval workflows",
      "KYM/KYC onboarding with screening and document review",
      "ReKYM refresh with hold, refer, approve and reject actions",
    ],
    tech: [
      "Next.js",
      "React",
      "Redux",
      "React Hook Form",
      "SWR",
      "Tailwind CSS",
    ],
    links: {},
  },
  {
    id: "forgenite-ai-agent-saas",
    title: "Multi-tenant AI Agent SaaS & CRM",
    category: "saas",
    categories: ["saas", "ai"],
    categoryLabel: "SaaS · AI",
    featured: true,
    description:
      "Tenant onboarding, bot creation, uploads, live chat/voice, and CRM features for day-to-day sales and support work.",
    highlights: [
      "Onboarding, guided bot creation and file uploads",
      "Live chat and voice over WebSockets and SSE",
      "CRM calendar planner and AI assist",
    ],
    tech: ["Next.js", "TypeScript", "Zustand", "SWR", "WebSockets", "SSE"],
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
      "One-script embed for any website",
      "Iframe isolation from the host site",
      "Auto-reconnect and session timeout handling",
      "Live text chat and voice calls",
    ],
    tech: ["React", "Vite", "WebSockets", "iframe"],
    links: {},
  },
  {
    id: "idocx-rbac-permissions",
    title: "RBAC & Permissions UI",
    category: "saas",
    featured: false,
    description:
      "Folder tree, groups, and grant/revoke flows so each user sees only role-allowed resources.",
    highlights: [
      "Folder tree permissions",
      "Groups and role mapping",
      "Grant/revoke across tenant, CRM and document modules",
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
      "Hardware scanner app with duplex scan, blank-page removal, and PDF/TIFF/PNG export, linked to the document web flow in real time.",
    highlights: [
      "WIA, TWAIN and eSCL device support",
      "Duplex scan and blank-page removal",
      "Image editing and metadata templates",
      "PDF, TIFF and PNG export",
    ],
    tech: ["Electron", "React", "TypeScript"],
    links: {},
  },
  {
    id: "irecon-reconciliation-uis",
    title: "Reconciliation UIs",
    category: "saas",
    featured: false,
    description:
      "Two-leg and four-leg matching workflows with data sources, rules, dashboards and reports.",
    highlights: [
      "Data-source setup and field mapping",
      "Rule maintenance and manual match",
      "Dashboards and reports",
    ],
    tech: ["React", "Next.js", "TypeScript"],
    links: {},
  },
  {
    id: "netflix-gpt",
    title: "Netflix GPT – AI Movie Discovery App",
    category: "ai",
    featured: false,
    description:
      "Firebase authentication, a live movie API, and OpenAI search so users can find titles with natural-language queries.",
    highlights: [
      "Sign-in and sign-up with Firebase and client-side validation",
      "Live movie titles, posters, and metadata",
      "Natural-language search by mood, genre, or theme",
      "Responsive UI with Redux and Tailwind CSS",
    ],
    tech: ["React", "Redux", "Firebase", "OpenAI API", "Tailwind CSS"],
    links: {
      github: "https://github.com/Subhashreemuduli/Netflix-GPT",
    },
  },
];
