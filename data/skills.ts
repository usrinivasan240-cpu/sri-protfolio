export interface SkillItem {
  name: string;
  evidence?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    description: "Core languages used for algorithmic work, systems and scripting.",
    icon: "code",
    items: [
      { name: "C", evidence: "Systems and structured programming fundamentals" },
      { name: "C++", evidence: "Object-oriented and performance-oriented programming" },
      { name: "Python", evidence: "Automation, scripting and AI integration work" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Interface engineering for product-grade web applications.",
    icon: "layout",
    items: [
      { name: "HTML", evidence: "Semantic document structure" },
      { name: "CSS", evidence: "Responsive layout and design systems" },
      { name: "JavaScript", evidence: "Interactive application logic" },
      { name: "React", evidence: "Component-driven user interfaces" },
      { name: "Next.js", evidence: "AutoHub Solutions · Achayapathra — deployed on Vercel" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "Server-side logic and application services.",
    icon: "server",
    items: [{ name: "Node.js", evidence: "Server-side JavaScript services" }],
  },
  {
    id: "database",
    title: "Database",
    description: "Data modelling and persistence for real-time products.",
    icon: "database",
    items: [
      { name: "Firebase Firestore", evidence: "Achayapathra · ESP32 Smart Parking" },
      { name: "MongoDB", evidence: "Document-oriented data modelling" },
    ],
  },
  {
    id: "ai-automation",
    title: "AI & Automation",
    description: "Applied AI integrations and automated business workflows.",
    icon: "sparkles",
    items: [
      { name: "AI Integrations", evidence: "Achayapathra · AutoHub Solutions" },
      { name: "Chatbot Development", evidence: "AutoHub Solutions — AI chatbots" },
      { name: "Workflow Automation", evidence: "AutoHub Solutions — business workflows" },
      { name: "Messaging Automation", evidence: "WhatsApp automation · chatbots" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Deployment",
    description: "Shipping and hosting production web applications.",
    icon: "cloud",
    items: [
      { name: "Vercel", evidence: "AutoHub · SkipQ · Achayapathra live deployments" },
      { name: "Firebase", evidence: "Auth, Firestore and hosting services" },
      { name: "GitHub", evidence: "Version control and collaboration" },
    ],
  },
  {
    id: "embedded",
    title: "Embedded & IoT",
    description: "Microcontroller, sensor and connected-device engineering.",
    icon: "cpu",
    items: [
      { name: "ESP32", evidence: "ESP32 Smart Parking — firmware" },
      { name: "Sensors", evidence: "Slot presence sensing and LED indicators" },
      { name: "IoT", evidence: "Connected devices with live Firestore state" },
      { name: "Arduino (C++)", evidence: "ESP32 firmware development" },
    ],
  },
];

export const skillSummary = skillCategories.flatMap((c) => c.items.map((i) => i.name));
