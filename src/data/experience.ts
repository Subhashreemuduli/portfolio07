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
      "Delivered a privacy-first PDF/Word toolkit (20+ tools) in Next.js, React and TypeScript with in-browser editing, so documents are processed on-device and never leave the browser for core tools.",
      "Moved heavy PDF compress/protect/unlock work to WebAssembly (qpdf) and Web Workers, keeping the UI responsive under large files, and added PWA offline support.",
      "Built the multi-tenant Forgenite SaaS frontend for AI agents (onboarding, bot creation, uploads) with live chat/voice over WebSockets and SSE.",
      "Implemented RBAC across Tenant, CRM and iDocx permission UIs (folder tree, groups, grant/revoke) so users only see and act on resources their role allows.",
      "Shipped a one-script React/Vite chat–voice widget with iframe isolation, auto-reconnect and session timeouts so any website can embed live support without style or script conflicts.",
      "Built an Electron scanner desktop app (WIA/TWAIN/eSCL) that connects hardware scanners to the iDocx web flow in real time, with duplex scan, blank-page removal and PDF/TIFF/PNG export.",
      "Delivered iRecon UIs for two-leg and four-leg reconciliation plus Forgenite CRM features (Calendar Planner, AI Assist).",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "WebAssembly",
      "WebSockets",
      "SSE",
      "Electron",
      "RBAC",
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
      "Led migration from a monolithic frontend to a modular microfrontend architecture, enabling teams to build and release modules independently.",
      "Modernized key screens with CSS Grid and Flexbox for consistent responsive UI across devices; partnered with design and backend on production releases.",
      "Designed and implemented a fund transfer feature with real-time data handling, streamlining the transfer flow for end users.",
      "Recognized as Star Performer of the Sprint for fast ramp-up and consistently delivering high-quality work on schedule.",
    ],
    tech: ["React", "Microfrontends", "CSS Grid", "Flexbox"],
  },
];
