export type ExperienceKind =
  | "internship"
  | "research"
  | "freelance"
  | "technical-leadership"
  | "startup";

export interface ExperienceEntry {
  id: string;
  role: string;
  organisation: string;
  kind: ExperienceKind;
  start: string;
  end: string | null;
  location: string;
  summary: string;
  highlights: string[];
  link?: string | null;
  verified: boolean;
}

/**
 * This section remains hidden until verified experience records are supplied.
 */
export const experiences: ExperienceEntry[] = [];

export const experienceNote =
  "Internship, research, freelance and technical leadership records will be published here once verified.";
