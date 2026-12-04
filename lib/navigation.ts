export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/", description: "Introduction and featured work" },
  { label: "About", href: "/about", description: "Biography and professional profile" },
  { label: "Projects", href: "/projects", description: "Projects and innovations" },
  { label: "Skills", href: "/skills", description: "Technical capability map" },
  { label: "Education", href: "/education", description: "Academic background" },
  { label: "Research", href: "/research", description: "Research and innovation interests" },
  { label: "Resume", href: "/resume", description: "Resume & CV centre" },
  { label: "Contact", href: "/contact", description: "Get in touch" },
];

export const secondaryNav: NavItem[] = [
  { label: "Achievements", href: "/achievements" },
  { label: "Experience", href: "/experience" },
  { label: "404", href: "/this-page-does-not-exist" },
];
