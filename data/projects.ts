export type ProjectCategory =
  | "ai"
  | "foodtech"
  | "iot"
  | "hospitality"
  | "business"
  | "webdev";

export type ProjectStatus =
  | "deployed"
  | "in-development"
  | "prototype"
  | "research"
  | "concept"
  | "details-pending";

export type ArchitecturePhase = "implemented" | "specified" | "proposed";

export interface ArchitectureLayer {
  title: string;
  phase: ArchitecturePhase;
  items: string[];
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  published: boolean;
}

export interface Project {
  slug: string;
  index: string;
  name: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  status: ProjectStatus;
  statusLabel: string;
  summary: string;
  tags: string[];
  overview: string | null;
  problem: string | null;
  solution: string | null;
  architecture: ArchitectureLayer[];
  architectureNote: string | null;
  technologies: string[];
  contribution: string | null;
  implementationStatus: string | null;
  screenshots: ProjectScreenshot[];
  repo: string | null;
  live: string | null;
  outcomes: string[];
  featured: boolean;
}

export const projectCategories: { id: ProjectCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & Automation" },
  { id: "foodtech", label: "FoodTech" },
  { id: "iot", label: "IoT" },
  { id: "hospitality", label: "Hospitality" },
  { id: "business", label: "Business Websites" },
  { id: "webdev", label: "Web Development" },
];

export const projects: Project[] = [
  {
    slug: "autohub-solutions",
    index: "01",
    name: "AutoHub Solutions",
    subtitle: "AI & Business Automation",
    category: "ai",
    categoryLabel: "AI & Business Automation",
    status: "in-development",
    statusLabel: "Deployment pending",
    summary:
      "AI chatbots, WhatsApp automation and business workflow solutions built for real client operations.",
    tags: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "WhatsApp Automation",
      "AI Chatbots",
    ],
    overview:
      "AutoHub Solutions is the company platform for WhatsApp and AI-based communication automation services: a production website with marketing pages for services, use cases and pricing, plus an admin-managed backend for leads, service content and pricing — ready to integrate with WhatsApp APIs.",
    problem:
      "Businesses lose staff hours to repetitive enquiry handling and cross-tool workflows, and an automation practice needs a single platform to present its chatbot, WhatsApp and workflow offerings and capture leads.",
    solution:
      "A Next.js website with marketing pages (services, how it works, use cases, pricing, contact) backed by API routes, Prisma with PostgreSQL for leads and content models, and an authenticated admin portal — with a scalable architecture ready for WhatsApp API integration.",
    architecture: [
      {
        title: "Frontend",
        phase: "implemented",
        items: [
          "Next.js 14 + React + TypeScript marketing site",
          "Tailwind CSS + Framer Motion UI across home, about, services, use cases, pricing and contact",
          "Responsive layouts and route-level metadata",
        ],
      },
      {
        title: "Backend & data",
        phase: "implemented",
        items: [
          "Next.js API routes with Zod validation",
          "Prisma ORM with PostgreSQL for leads and content models",
          "Admin authentication with bcryptjs password hashing",
        ],
      },
      {
        title: "Automation readiness",
        phase: "specified",
        items: [
          "Scalable architecture ready for WhatsApp API integration",
          "Lead storage and management flows feeding automation pipelines",
        ],
      },
    ],
    architectureNote:
      "Frontend and backend layers are implemented in the published repository. WhatsApp API integration is specified as a ready extension point, not yet claimed as a live integration.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "Framer Motion",
      "Zod",
    ],
    contribution:
      "Designed and built the platform end to end — marketing site, API layer, database schema and admin portal.",
    implementationStatus:
      "Platform built and repository published; the intended production domain (autohub.solutions) is not currently resolving, so no live link is shown until deployment is confirmed.",
    screenshots: [
      {
        src: "/images/projects/autohub/placeholder.svg",
        alt: "AutoHub Solutions interface screenshot pending publication",
        caption: "Screenshot pending publication",
        published: false,
      },
    ],
    repo: "https://github.com/usrinivasan240-cpu/Autohub-solution",
    live: null,
    outcomes: [],
    featured: true,
  },
  {
    slug: "esc-q",
    index: "02",
    name: "Esc-Q / SkipQ",
    subtitle: "FoodTech & SaaS",
    category: "foodtech",
    categoryLabel: "FoodTech & SaaS",
    status: "deployed",
    statusLabel: "Deployed",
    summary:
      "Smart canteen ordering, cart management, food court administration and inventory management with role-based dashboards.",
    tags: ["React", "Vite", "TypeScript", "Tailwind CSS", "React Router", "Analytics"],
    overview:
      "Esc-Q (SkipQ) is a web platform for campus food service: a student ordering flow with cart management, chef and server dashboards for fulfillment, and a super-admin portal covering colleges, canteens, users and global analytics.",
    problem:
      "Canteen operations — ordering, carts, food-court administration and inventory — run without a shared digital system, leaving students, chefs and administrators on separate, unconnected workflows.",
    solution:
      "One React web application covering student ordering with cart management, chef and server dashboards, food court administration and inventory management, with an analytics dashboard giving super admins a global view.",
    architecture: [
      {
        title: "Student-facing app",
        phase: "implemented",
        items: [
          "Menu browsing and digital ordering",
          "Cart management and order placement",
          "Order status visibility",
        ],
      },
      {
        title: "Operational dashboards",
        phase: "implemented",
        items: [
          "Chef dashboard for kitchen fulfillment",
          "Server dashboard for handoff",
          "Food court administration and inventory management",
        ],
      },
      {
        title: "Super-admin portal",
        phase: "implemented",
        items: [
          "Dashboard stats for colleges, canteens, users, orders and revenue",
          "College, canteen and user management",
          "Global analytics view",
        ],
      },
    ],
    architectureNote:
      "All layers above are present in the published repository and the live deployment. Detailed module screenshots are being prepared for the case study.",
    technologies: [
      "React",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "React Router",
      "Lucide React",
    ],
    contribution:
      "Built the SkipQ web application — student ordering flow, chef and server dashboards, and the super-admin portal.",
    implementationStatus:
      "Live on Vercel with a public repository; case-study screenshots pending publication.",
    screenshots: [
      {
        src: "/images/projects/esc-q/placeholder.svg",
        alt: "SkipQ interface screenshot pending publication",
        caption: "Screenshot pending publication",
        published: false,
      },
    ],
    repo: "https://github.com/usrinivasan240-cpu/Canteen2.0-web",
    live: "https://canteen20-liart.vercel.app/",
    outcomes: [],
    featured: true,
  },
  {
    slug: "achayapathra",
    index: "03",
    name: "Achayapathra",
    subtitle: "AI & Social Impact",
    category: "ai",
    categoryLabel: "AI & Social Impact",
    status: "deployed",
    statusLabel: "Deployed",
    summary:
      "AI-powered food redistribution and food safety platform connecting food donors and NGOs to reduce food wastage.",
    tags: [
      "Next.js",
      "Firebase",
      "Genkit AI",
      "Leaflet",
      "QR Verification",
      "Recharts",
    ],
    overview:
      "Achayapathra is a full-stack platform for safe food redistribution: donation management, AI-assisted food-safety screening, NGO demand matching, live maps, QR-based verification and tracking, and impact dashboards for donors, volunteers and administrators.",
    problem:
      "Edible surplus food is wasted because donors cannot quickly verify safety and route it to the right NGO within the window in which the food is still viable.",
    solution:
      "An AI food-safety check screens batches before redistribution, after which donor-to-NGO matching, live mapping, QR verification and tracking move the food to a suitable receiving partner — with impact dashboards closing the loop.",
    architecture: [
      {
        title: "Platform",
        phase: "implemented",
        items: [
          "Next.js + TypeScript application with Firebase authentication and data",
          "Donation listing, NGO demand and matching flows",
          "Live maps (Leaflet) and QR verification",
        ],
      },
      {
        title: "AI & intelligence",
        phase: "implemented",
        items: [
          "Genkit AI integration for food-safety screening and insights",
          "AI-assisted routing support for donation matching",
        ],
      },
      {
        title: "Operations & reporting",
        phase: "implemented",
        items: [
          "Tracking, leaderboard and volunteer dashboards",
          "Impact and carbon dashboards with Recharts",
          "Certificates generated with jsPDF",
        ],
      },
    ],
    architectureNote:
      "All layers above are present in the published repository and the live deployment. Detailed model and matching-rules documentation is pending.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Firebase",
      "Genkit AI",
      "Leaflet",
      "Recharts",
      "jsPDF",
      "QRCode.react",
      "Tailwind CSS",
    ],
    contribution:
      "Built the platform end to end — donation and NGO flows, food-safety screening, mapping, verification and dashboards.",
    implementationStatus:
      "Live on Vercel with a public repository; detailed model documentation pending.",
    screenshots: [
      {
        src: "/images/projects/achayapathra/placeholder.svg",
        alt: "Achayapathra interface screenshot pending publication",
        caption: "Screenshot pending publication",
        published: false,
      },
    ],
    repo: "https://github.com/usrinivasan240-cpu/achayapathra",
    live: "https://achayapathra.vercel.app",
    outcomes: [],
    featured: true,
  },
  {
    slug: "esp32-smart-parking",
    index: "04",
    name: "ESP32 Smart Parking System",
    subtitle: "IoT & Smart Infrastructure",
    category: "iot",
    categoryLabel: "IoT & Smart Infrastructure",
    status: "deployed",
    statusLabel: "Deployed",
    summary:
      "Real-time parking slot monitoring using ESP32, sensors, Firebase and availability indicators.",
    tags: ["ESP32", "Arduino", "Firebase Firestore", "React", "Express", "Live Dashboard"],
    overview:
      "An IoT parking system with ESP32 firmware reading slot sensors and driving LED availability indicators, syncing occupancy state to Firebase Firestore over WiFi, and a live React dashboard (ParkQuantum) showing deck layouts, slot status and occupancy counts.",
    problem:
      "Drivers circulate looking for free slots, and lot operators have no reliable live view of occupancy without manual inspection.",
    solution:
      "ESP32 nodes detect vehicle presence at each slot and signal availability with LEDs, mirror occupancy to Firestore in real time, and a web dashboard presents live slot status, deck floor layouts and occupancy totals.",
    architecture: [
      {
        title: "Firmware",
        phase: "implemented",
        items: [
          "ESP32 with slot sensor inputs and LED availability indicators",
          "WiFi connectivity syncing slot state to Firebase Firestore",
        ],
      },
      {
        title: "Data",
        phase: "implemented",
        items: [
          "Firebase Firestore as the occupancy data layer",
          "Express API with firebase-admin for server-side access",
        ],
      },
      {
        title: "Web dashboard",
        phase: "implemented",
        items: [
          "React + Vite dashboard with live reservation and slot counts",
          "Deck floor layouts with status filters",
          "Deployed on Vercel",
        ],
      },
    ],
    architectureNote:
      "Firmware, data layer and dashboard are all present in the published repository with a live deployment. Bench validation write-up and photographs are pending publication.",
    technologies: [
      "ESP32",
      "Arduino (C++)",
      "React",
      "Vite",
      "TypeScript",
      "Firebase Firestore",
      "Firebase Admin",
      "Express",
      "Recharts",
    ],
    contribution:
      "ESP32 firmware, sensor and LED integration, Firestore sync, and the live parking dashboard.",
    implementationStatus:
      "Deployed web dashboard with published ESP32 firmware; hardware validation write-up pending.",
    screenshots: [
      {
        src: "/images/projects/smart-parking/placeholder.svg",
        alt: "Smart parking dashboard screenshot pending publication",
        caption: "Screenshot pending publication",
        published: false,
      },
    ],
    repo: "https://github.com/usrinivasan240-cpu/park-777",
    live: "https://park-777.vercel.app/",
    outcomes: [],
    featured: true,
  },
  {
    slug: "clouds-nest-ooty",
    index: "05",
    name: "Clouds Nest Ooty",
    subtitle: "Hospitality & Tourism",
    category: "hospitality",
    categoryLabel: "Hospitality & Tourism",
    status: "deployed",
    statusLabel: "Deployed",
    summary:
      "Hospitality and accommodation website for Clouds Nest by Aanvis Inn, Forest Gate, Ooty.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive Design", "Static Site"],
    overview:
      "A responsive single-page website for Clouds Nest by Aanvis Inn at Forest Gate, Ooty — presenting the property story, room types (Cozy Nest, Mountain View, Forest Family Suite), amenities, guest reviews, location and enquiry paths.",
    problem:
      "A hill-stay property needs an online presence that presents its rooms, amenities and location clearly to travellers before they book.",
    solution:
      "A static single-page site covering the property narrative, room showcase, amenities grid, guest reviews, location details and contact/enquiry sections — fast to load and easy to deploy.",
    architecture: [
      {
        title: "Presentation",
        phase: "implemented",
        items: [
          "Semantic single-page HTML covering hero, rooms, amenities, reviews and contact",
          "Responsive CSS layout for mobile and desktop",
        ],
      },
      {
        title: "Interaction",
        phase: "implemented",
        items: [
          "Vanilla JavaScript for navigation and page interactions",
          "Static deployment on Vercel",
        ],
      },
    ],
    architectureNote:
      "The entire site is a single static page — all layers above are implemented in the published repository and live deployment.",
    technologies: ["HTML", "CSS", "JavaScript"],
    contribution: "Designed and built the website — layout, responsive styling and interactions.",
    implementationStatus: "Live on Vercel with a public repository.",
    screenshots: [
      {
        src: "/images/projects/clouds-nest/placeholder.svg",
        alt: "Clouds Nest Ooty website screenshot pending publication",
        caption: "Screenshot pending publication",
        published: false,
      },
    ],
    repo: "https://github.com/usrinivasan240-cpu/clouds-nest-ooty",
    live: "https://clouds-nest-ooty.vercel.app",
    outcomes: [],
    featured: true,
  },
  {
    slug: "ksb-construction",
    index: "06",
    name: "KSB Construction",
    subtitle: "Business Website",
    category: "business",
    categoryLabel: "Business Website",
    status: "in-development",
    statusLabel: "Deployment pending",
    summary:
      "Professional construction company website for KSB Constructions, Trichy — built with Next.js, GSAP scroll animations and smooth scrolling.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Framer Motion", "Lenis"],
    overview:
      "A premium architectural-style marketing site for KSB Constructions (Trichy, Tamil Nadu): Next.js App Router pages with Tailwind CSS 4, GSAP + ScrollTrigger scroll-driven animations, Lenis smooth scrolling and Framer Motion transitions.",
    problem:
      "A construction company needs a credible, modern web presence that presents its services and projects with the polish of an architectural studio.",
    solution:
      "A Next.js 16 (App Router) site with TypeScript and Tailwind CSS 4, layered with GSAP + ScrollTrigger, Lenis smooth scroll and Framer Motion for a premium, motion-rich browsing experience.",
    architecture: [
      {
        title: "Frontend",
        phase: "implemented",
        items: [
          "Next.js 16 App Router with TypeScript",
          "Tailwind CSS 4 design system",
        ],
      },
      {
        title: "Motion layer",
        phase: "implemented",
        items: [
          "GSAP + ScrollTrigger scroll-driven animations",
          "Lenis smooth scrolling",
          "Framer Motion component transitions",
        ],
      },
    ],
    architectureNote:
      "Frontend and motion layers are implemented in the published repository. The repository marks final marketing copy as a content checklist to complete before launch.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
      "Framer Motion",
      "Lenis",
    ],
    contribution:
      "Designed and built the site — page structure, styling and scroll-driven animations.",
    implementationStatus:
      "Repository published with a complete Next.js build; the recorded Vercel deployment currently returns 404, so no live link is shown until it is restored. Repository also marks final marketing copy as a content checklist.",
    screenshots: [
      {
        src: "/images/projects/ksb-construction/placeholder.svg",
        alt: "KSB Construction website screenshot pending publication",
        caption: "Screenshot pending publication",
        published: false,
      },
    ],
    repo: "https://github.com/usrinivasan240-cpu/KSB-construction",
    live: null,
    outcomes: [],
    featured: true,
  },
  {
    slug: "pepsi-scooter",
    index: "07",
    name: "Pepsi Scooter",
    subtitle: "Web Development / Business Project",
    category: "webdev",
    categoryLabel: "Web Development / Business Project",
    status: "deployed",
    statusLabel: "Deployed",
    summary:
      "Interactive product website for the Pepsi Scooter X — an AI-powered smart scooter concept.",
    tags: ["HTML", "CSS", "JavaScript", "Static Site", "Interactive Demo"],
    overview:
      "A product website for the Pepsi Scooter X concept — a static, animation-rich single page presenting the scooter's positioning, AI feature set, an interactive part selector, a digital-twin view, a chat demo and dashboard visualisations.",
    problem:
      "The site frames the concept around current scooters having dumb batteries, no AI intelligence, limited safety innovation, no real-time health monitoring and a disconnected riding experience.",
    solution:
      "The Pepsi Scooter X site presents an AI-powered smart scooter concept — positioning it as intelligent, safe, sustainable and connected — through interactive sections: AI brain, part selector, digital twin, chat demo and dashboards.",
    architecture: [
      {
        title: "Presentation",
        phase: "implemented",
        items: [
          "Semantic HTML sections — hero, problem/solution, AI brain, part selector, dashboard, chat",
          "Modular CSS: hero, sections, features, dashboard, animations, responsive",
        ],
      },
      {
        title: "Interaction",
        phase: "implemented",
        items: [
          "Vanilla JavaScript modules — particles, animations, navigation map",
          "Digital twin, chat demo and dashboard visualisations",
        ],
      },
    ],
    architectureNote:
      "All sections are implemented in the published repository as a static site, deployed live on Vercel.",
    technologies: ["HTML", "CSS", "JavaScript"],
    contribution:
      "Built the single-page site — structure, styling, animations and interactive modules.",
    implementationStatus: "Live on Vercel with a public repository.",
    screenshots: [
      {
        src: "/images/projects/pepsi-scooter/placeholder.svg",
        alt: "Pepsi Scooter website screenshot pending publication",
        caption: "Screenshot pending publication",
        published: false,
      },
    ],
    repo: "https://github.com/usrinivasan240-cpu/pepsi-Scooter",
    live: "https://pepsi-scooter.vercel.app",
    outcomes: [],
    featured: true,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
