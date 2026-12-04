export interface CourseworkItem {
  name: string;
  published: boolean;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  cgpa: string;
  summary: string;
  coursework: CourseworkItem[];
  courseworkNote: string | null;
  highlights: string[];
}

export const education: EducationEntry[] = [
  {
    id: "btech-it",
    degree: "B.Tech Information Technology",
    institution: "J.J. College of Engineering and Technology",
    location: "Tamil Nadu, India",
    period: "2025 — 2029",
    status: "In progress · Expected graduation 2029",
    cgpa: "8.99",
    summary:
      "Undergraduate programme in Information Technology with an emphasis on software development, intelligent systems and engineering project work.",
    coursework: [],
    courseworkNote:
      "Relevant coursework list will be published once confirmed against the current semester plan.",
    highlights: [
      "Current CGPA: 8.99",
      "Expected graduation: 2029",
      "Project work spanning full-stack products, AI systems and IoT builds",
    ],
  },
];

export const educationTimeline = education.map((entry) => ({
  id: entry.id,
  title: entry.degree,
  organisation: entry.institution,
  period: entry.period,
  meta: `CGPA ${entry.cgpa}`,
  description: entry.summary,
}));
