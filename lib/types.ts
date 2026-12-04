export type PublishState = "published" | "pending";

export interface SocialLink {
  label: string;
  href: string;
  external: boolean;
}

export interface Profile {
  name: string;
  displayName: string;
  initials: string;
  title: string;
  headline: string;
  location: string;
  intro: string;
  summary: string;
  github: string;
  linkedin: string;
  email: string | null;
  phone: string | null;
  photo: { src: string | null; alt: string; state: PublishState };
  graduationYear: string;
  institution: string;
  degree: string;
  cgpa: string;
  objective: string;
}
