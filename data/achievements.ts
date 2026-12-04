export type AchievementKind =
  | "hackathon"
  | "ideathon"
  | "competition"
  | "award"
  | "certification"
  | "leadership";

export interface Achievement {
  id: string;
  title: string;
  org: string;
  date: string;
  kind: AchievementKind;
  description: string;
  link?: string | null;
  verified: boolean;
}

/**
 * Only verified achievements are listed. This array stays empty until
 * supporting details (event, organiser, date, evidence link) are supplied.
 */
export const achievements: Achievement[] = [];

export const achievementKinds: { id: AchievementKind; label: string }[] = [
  { id: "hackathon", label: "Hackathons" },
  { id: "ideathon", label: "Ideathons" },
  { id: "competition", label: "Technical Competitions" },
  { id: "award", label: "Awards" },
  { id: "certification", label: "Certifications" },
  { id: "leadership", label: "Leadership" },
];

export const achievementsNote =
  "Achievement records are published only when the event, organiser, date and evidence have been verified. Records are pending publication.";
