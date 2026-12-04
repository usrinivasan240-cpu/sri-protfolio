import { profile } from "@/data/profile";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const site = {
  name: `${profile.name} — ${profile.title}`,
  shortName: profile.name,
  title: `${profile.name} · ${profile.title}`,
  description: profile.intro,
  url: SITE_URL,
  locale: "en_IN",
  keywords: [
    "Srinivasan U",
    "Software Developer",
    "AI Engineer",
    "Automation Engineer",
    "Next.js Developer",
    "Full Stack Developer",
    "IoT",
    "ESP32",
    "FoodTech",
    "Trichy Tamil Nadu",
    "J.J. College of Engineering and Technology",
  ],
  author: profile.name,
  github: profile.github,
  linkedin: profile.linkedin,
} as const;

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Software Developer | AI & Automation Engineer",
  url: SITE_URL,
  sameAs: [profile.github, profile.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Trichy",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "J.J. College of Engineering and Technology",
  },
  knowsAbout: [
    "Software Development",
    "Artificial Intelligence",
    "Automation",
    "IoT & Smart Systems",
    "Web Development",
  ],
};
