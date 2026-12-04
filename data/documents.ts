export type DocumentTrack = "software" | "ai" | "research" | "portfolio";

export interface ResumeDocument {
  id: string;
  title: string;
  track: DocumentTrack;
  trackLabel: string;
  description: string;
  /** Relative path under /public. Null until the PDF is uploaded. */
  file: string | null;
  version: string;
  lastUpdated: string | null;
  pages: number | null;
}

export const resumeDocuments: ResumeDocument[] = [
  {
    id: "software-developer",
    title: "General Software Developer Resume",
    track: "software",
    trackLabel: "Software Engineering",
    description:
      "Full-stack product engineering focus: Next.js, React, Firebase and deployment work.",
    file: null,
    version: "—",
    lastUpdated: null,
    pages: null,
  },
  {
    id: "ai-automation",
    title: "AI & Automation Resume",
    track: "ai",
    trackLabel: "AI & Automation",
    description:
      "AI integrations, chatbot development, messaging automation and business workflow automation.",
    file: null,
    version: "—",
    lastUpdated: null,
    pages: null,
  },
  {
    id: "research-internship",
    title: "Research Internship CV",
    track: "research",
    trackLabel: "Research",
    description:
      "Academic CV oriented toward research internships in AI, automation and intelligent systems.",
    file: null,
    version: "—",
    lastUpdated: null,
    pages: null,
  },
  {
    id: "project-portfolio",
    title: "Detailed Project Portfolio",
    track: "portfolio",
    trackLabel: "Portfolio",
    description:
      "Documented project case studies: AutoHub Solutions, SkipQ, Achayapathra, ESP32 Smart Parking, Clouds Nest Ooty, KSB Construction and Pepsi Scooter.",
    file: null,
    version: "—",
    lastUpdated: null,
    pages: null,
  },
];

export const documentsNote =
  "Documents are listed here as soon as the PDF files are uploaded to /public/documents. No placeholder files are published.";
