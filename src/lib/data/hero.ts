import { HeroData } from "@/types/portfolio";

export const heroData: HeroData = {
  tag: "Available for Internships",
  name: "Hello, I'm",
  highlightedName: "Raj Sahani",
  typingWords: [
    "Full-Stack Apps.",
    "Scalable APIs.",
    "Beautiful UIs.",
    "Real Solutions.",
  ],
  description:
    "Full-stack developer passionate about creating performant, scalable web applications. Bridging the gap between data, design, and code.",
  stats: [
    { value: "2+", label: "Years Building" },
    { value: "10+", label: "Projects Shipped" },
    { value: "3", label: "Certifications" },
  ],
  ctaButtons: [
    {
      label: "View Projects",
      href: "#projects",
      variant: "primary",
      icon: "grid",
    },
    {
      label: "Download CV",
      href: "/cv.pdf",
      variant: "secondary",
      icon: "download",
      download: true,
    },
  ],
};
