import type { Profile } from "@/lib/types";

export const profile: Profile = {
  name: "Srinivasan U.",
  displayName: "Srinivasan U.",
  initials: "SU",
  title: "Software Developer | AI & Automation Engineer",
  headline: "Software Developer & AI Automation Engineer",
  location: "Trichy, Tamil Nadu, India",
  intro:
    "I build intelligent software solutions, explore emerging technologies, and transform innovative ideas into practical engineering systems. My interests span software development, artificial intelligence, automation and IoT systems.",
  summary:
    "B.Tech Information Technology student with a focus on full-stack product engineering, applied AI and automation. I work across the stack — from Next.js and Firebase product builds to ESP32-based IoT dashboards with live sensor state.",
  github: "https://github.com/usrinivasan240-cpu",
  linkedin: "https://www.linkedin.com/in/srinivasan-u-410995379/",
  email: null,
  phone: null,
  photo: {
    src: "/images/profile.jpg",
    alt: "Portrait of Srinivasan U.",
    state: "published",
  },
  graduationYear: "2029",
  institution: "J.J. College of Engineering and Technology",
  degree: "B.Tech Information Technology",
  cgpa: "8.99",
  objective:
    "To contribute to software engineering, AI and automation roles, research internships and innovation programs where strong fundamentals meet practical system building — including opportunities in international engineering teams.",
};

export const socialLinks = [
  { label: "GitHub", href: profile.github, external: true },
  { label: "LinkedIn", href: profile.linkedin, external: true },
] as const;

export const contactChannels = [
  {
    label: "Email",
    value: profile.email,
    href: profile.email ? `mailto:${profile.email}` : null,
    state: profile.email ? "published" : "pending",
  },
  {
    label: "Phone",
    value: profile.phone,
    href: profile.phone ? `tel:${profile.phone.replace(/\s/g, "")}` : null,
    state: profile.phone ? "published" : "pending",
  },
  {
    label: "Location",
    value: profile.location,
    href: null,
    state: "published",
  },
] as const;
