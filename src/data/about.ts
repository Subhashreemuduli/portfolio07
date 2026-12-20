export type AboutHighlight = {
  id: string;
  title: string;
  description: string;
  icon: "layers" | "radio" | "cpu";
};

export type AboutContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  highlights: AboutHighlight[];
  quickFactsTitle: string;
  labels: {
    location: string;
    experience: string;
    role: string;
    education: string;
    status: string;
  };
  availability: string;
  downloadResume: string;
};

export const aboutContent: AboutContent = {
  eyebrow: "About",
  title: "Interfaces built to last in production",
  subtitle:
    "I design and ship interfaces that stay fast, clear, and reliable after they leave the prototype stage.",
  highlights: [
    {
      id: "banking",
      title: "Banking Back-Office Workflows",
      description:
        "Loan origination, KYM/KYC onboarding and ReKYM refresh screens for bank operations.",
      icon: "layers",
    },
    {
      id: "realtime",
      title: "Real-time Systems (WebSockets/SSE)",
      description: "Live chat and voice experiences over WebSockets and SSE.",
      icon: "radio",
    },
    {
      id: "performance",
      title: "Performance with WebAssembly & Web Workers",
      description:
        "Heavy in-browser work moved off the main thread, with Serwist service workers for PWA offline use.",
      icon: "cpu",
    },
  ],
  quickFactsTitle: "Profile",
  labels: {
    location: "Location",
    experience: "Experience",
    role: "Current role",
    education: "Education",
    status: "Status",
  },
  availability: "Available for opportunities",
  downloadResume: "Download Resume",
};
