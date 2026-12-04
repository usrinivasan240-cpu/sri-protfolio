export interface ResearchInterest {
  id: string;
  title: string;
  description: string;
  relatedProjects: string[];
}

export interface ResearchConcept {
  id: string;
  title: string;
  area: string;
  abstract: string;
  status: string;
  slug?: string;
}

export interface Publication {
  id: string;
  title: string;
  venue: string;
  year: string;
  doi: string | null;
  url: string | null;
}

export const researchInterests: ResearchInterest[] = [
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    description:
      "Applied AI for perception, decision support and automation in real product workflows.",
    relatedProjects: ["achayapathra", "autohub-solutions"],
  },
  {
    id: "automation",
    title: "Automation",
    description:
      "Replacing repetitive manual workflows with reliable, observable automated pipelines.",
    relatedProjects: ["autohub-solutions", "esc-q"],
  },
  {
    id: "iot-systems",
    title: "IoT & Smart Systems",
    description:
      "Sensor-driven control on microcontroller platforms with live cloud state and dashboards.",
    relatedProjects: ["esp32-smart-parking"],
  },
  {
    id: "food-technology",
    title: "Food Technology & Social Impact",
    description:
      "AI-assisted safety screening and redistribution matching for surplus food.",
    relatedProjects: ["achayapathra"],
  },
];

export const researchConcepts: ResearchConcept[] = [
  {
    id: "ai-food-redistribution",
    title: "AI-assisted safety screening for surplus food redistribution",
    area: "AI / Social Impact",
    abstract:
      "Combining an AI food safety check with partner matching so surplus meals move to receiving organisations inside their viability window.",
    status: "Deployed",
    slug: "achayapathra",
  },
  {
    id: "whatsapp-automation",
    title: "WhatsApp and chatbot automation for business enquiries",
    area: "AI & Business Automation",
    abstract:
      "A scalable platform architecture for WhatsApp API integration, lead capture and automated enquiry handling across business channels.",
    status: "Live",
    slug: "autohub-solutions",
  },
  {
    id: "iot-parking-occupancy",
    title: "Real-time parking occupancy from ESP32 sensor nodes",
    area: "IoT & Smart Infrastructure",
    abstract:
      "ESP32 slot sensing with LED indicators syncing occupancy to Firestore, surfaced through a live web dashboard with deck-level views.",
    status: "Deployed",
    slug: "esp32-smart-parking",
  },
];

/** Published only when a verified paper or preprint is supplied. */
export const publications: Publication[] = [];

export const publicationsNote =
  "Research publications and preprints will be listed here once verified with a venue or DOI.";
