export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  highlights: string[];
  tech: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: "impacto-digifin",
    role: "Frontend Developer",
    company: "Impacto DigiFin Technologies Pvt Ltd",
    location: "Bengaluru",
    startDate: "May 2025",
    endDate: "Present",
    highlights: [
      "Built banking back-office screens for loan origination (LOS), KYM/KYC member onboarding with screening, and ReKYM refresh workflows, including acquire, hold, refer, approve, and reject actions.",
      "Built a multi-tenant AI-agent SaaS frontend for onboarding, bot creation, uploads, and live chat/voice via WebSockets and SSE, and implemented RBAC so each user sees only role-allowed resources.",
      "Built a privacy-first PDF/Word toolkit (20+ tools) in Next.js and TypeScript with in-browser editing, WebAssembly, Web Workers, and PWA offline support via Serwist service workers, so files stay on-device and the UI stays responsive.",
      "Shipped a one-script React/Vite chat–voice widget with iframe isolation, auto-reconnect, and session timeouts, and an Electron scanner app (WIA/TWAIN/eSCL) with duplex scan, blank-page removal, and PDF/TIFF/PNG export.",
      "Delivered reconciliation UIs for two-leg and four-leg matching, including data sources, rules and reports, plus CRM features such as a calendar planner and AI assist.",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "WebAssembly",
      "WebSockets",
      "SSE",
      "Serwist",
      "RBAC",
      "Electron",
    ],
  },
  {
    id: "ivy-comptech",
    role: "Software Engineer",
    company: "Ivy Comptech Pvt Ltd",
    location: "Hyderabad",
    startDate: "Aug 2022",
    endDate: "Nov 2024",
    highlights: [
      "Led migration from a monolithic frontend to a modular microfrontend architecture, enabling teams to build and release modules independently and improving long-term maintainability.",
      "Modernized key screens with CSS Grid and Flexbox for consistent responsive UI across devices; partnered with design and backend on production releases.",
      "Designed and implemented a fund transfer feature with real-time data handling, streamlining the transfer flow and reducing friction for end users.",
      "Recognized as Star Performer of the Sprint for fast ramp-up and consistently delivering high-quality work on schedule.",
    ],
    tech: ["React", "Microfrontends", "CSS Grid", "Flexbox"],
  },
];
