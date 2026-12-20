export type NavLink = {
  id: string;
  label: string;
  href: string;
};

export const navLinks: NavLink[] = [
  { id: "hero", label: "Home", href: "#hero" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const sectionIds = [
  "hero",
  "about",
  "skills",
  "experience",
  "projects",
  "contact",
] as const;

export type SectionId = (typeof sectionIds)[number];

export const heroContent = {
  availability: "Open to opportunities",
  greeting: "Hi, I'm",
  viewProjects: "View Projects",
  downloadResume: "Download Resume",
  contactMe: "Contact Me",
  resumeHref: "/resume.pdf",
  scrollLabel: "Scroll down",
  techChips: ["React", "Next.js", "TypeScript", "WebAssembly"],
} as const;

export const footerContent = {
  backToTop: "Back to top",
} as const;

export const skillsContent = {
  eyebrow: "Skills",
  title: "The tools behind the work",
  subtitle: "Languages, frameworks, and practices used across product and enterprise delivery.",
  allTab: "All",
  tablistLabel: "Skill categories",
} as const;

export const experienceContent = {
  eyebrow: "Experience",
  title: "Roles that shipped production work",
  subtitle: "Frontend architecture, delivery, and collaboration across product and enterprise teams.",
  currentBadge: "Current",
  showMore: "Show more",
  showLess: "Show less",
  educationLabel: "Education",
  previewCount: 3,
} as const;

export const projectsContent = {
  eyebrow: "Projects",
  title: "Selected work across products and tools",
  subtitle: "SaaS platforms, in-browser tooling, AI features, and desktop applications.",
  filterLabel: "Project categories",
  featuredBadge: "Featured",
  openDetails: "Open project details",
  closeModal: "Close project details",
  github: "GitHub",
  live: "Live",
  highlights: "Highlights",
  techStack: "Tech stack",
  filters: [
    { id: "all", label: "All" },
    { id: "saas", label: "SaaS" },
    { id: "tools", label: "Tools" },
    { id: "ai", label: "AI" },
    { id: "desktop", label: "Desktop" },
  ],
} as const;

export const contactContent = {
  eyebrow: "Contact",
  title: "Let's talk about the next build",
  subtitle: "Reach out for product work, frontend architecture, or a new collaboration.",
  copyHint: "Click the email card to copy the address.",
  copied: "Copied!",
  copyFailed: "Unable to copy the email address.",
  send: "Send message",
  sending: "Sending...",
  sendAnother: "Send another message",
  successTitle: "Message sent",
  successMessage: "Thanks for reaching out. I'll get back to you soon.",
  successToast: "Message sent",
  ctaEyebrow: "Open to opportunities",
  ctaTitle: "Have a product, role, or idea in mind?",
  ctaSubtitle:
    "I'm available for fullstack frontend work across React, Next.js, banking workflows, AI products, and real-time experiences.",
  ctaPrimary: "Email me",
  ctaSecondary: "Write a message",
  fields: {
    name: "Name",
    email: "Email",
    message: "Message",
  },
  cards: {
    email: "Email",
    phone: "Phone",
    linkedin: "LinkedIn",
    github: "GitHub",
    location: "Location",
    linkedinValue: "linkedin.com/in/subhashree-muduli-41b371223",
    githubValue: "github.com/Subhashreemuduli",
  },
} as const;
