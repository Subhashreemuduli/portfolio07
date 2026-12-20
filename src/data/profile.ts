export type ProfileStat = {
  value: number;
  suffix: string;
  label: string;
  detail?: string;
};

export type Profile = {
  name: string;
  title: string;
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
  title: "Full Stack Developer (Frontend Focused)",
  taglines: [
    "I build scalable React & Next.js applications",
    "Microfrontends, RBAC & real-time experiences",
    "Privacy-first, in-browser tools with WebAssembly",
  ],
  location: "Bengaluru, Karnataka",
  photoSrc: "/profile.jpg",
  photoAlt: "Portrait of Subhashree Muduli",
  email: "subhashreemuduli097@gmail.com",
  phone: "+91 6371857634",
  linkedin: "https://linkedin.com/in/subhashree-muduli-41b371223",
  github: "https://github.com/Subhashreemuduli",
  summary:
    "Frontend-focused full stack developer with 3+ years of experience building scalable, production-ready web applications for product companies and enterprise teams. Strong in React, Next.js and TypeScript, with hands-on delivery of microfrontends, RBAC, real-time chat/voice (WebSockets, SSE), WebAssembly browser tooling, PWAs and embeddable widgets. I own features end-to-end, from UI architecture and API integration to testing and release.",
  stats: [
    { value: 3, suffix: "+", label: "Years Experience" },
    {
      value: 20,
      suffix: "+",
      label: "Tools Shipped",
      detail: "PDF/Word toolkit",
    },
    { value: 2, suffix: "", label: "Companies" },
    { value: 6, suffix: "+", label: "Production Products" },
  ],
};
