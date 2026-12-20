export type ProfileStat = {
  value: string;
  suffix: string;
  label: string;
  detail?: string;
};

export type Profile = {
  name: string;
  title: string;
  heroTitle: string;
  taglines: string[];
  location: string;
  photoSrc: string;
  photoAlt: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  summary: string;
  stats: ProfileStat[];
};

export const profile: Profile = {
  name: "Subhashree Muduli",
  title: "Fullstack Engineer (Frontend Focused)",
  heroTitle: "Fullstack Engineer (Frontend Focused) | AI Prompt Engineer",
  taglines: [
    "I build scalable React and Next.js products, including banking workflows, AI SaaS, and privacy-first browser tools.",
  ],
  location: "Bengaluru, Karnataka",
  photoSrc: "/profile.jpg",
  photoAlt: "Portrait of Subhashree Muduli",
  email: "subhashreemuduli097@gmail.com",
  phone: "+91 6371857634",
  linkedin: "https://linkedin.com/in/subhashree-muduli-41b371223",
  github: "https://github.com/Subhashreemuduli",
  summary:
    "Fullstack Engineer (Frontend Focused) and AI Prompt Engineer with 3.10 years of experience building scalable, production-ready web applications for product companies and enterprise teams. Strong in React, Next.js and TypeScript, with delivery across microfrontends, RBAC, real-time chat/voice (WebSockets, SSE), LLM prompt design, WebAssembly browser tooling, PWAs and banking back-office workflows. I own features end-to-end, from UI architecture and API integration to testing and release.",
  stats: [
    { value: "3.10", suffix: "", label: "Years Experience" },
    {
      value: "20",
      suffix: "+",
      label: "Tools Shipped",
      detail: "PDF/Word toolkit",
    },
    { value: "2", suffix: "", label: "Companies" },
    { value: "6", suffix: "+", label: "Production Products" },
  ],
};
