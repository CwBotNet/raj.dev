import { SkillCategory } from "@/types/portfolio";

export const skillsData: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "I build responsive, accessible, and performant UIs with a strong eye for visual hierarchy and design detail. From complex state management to smooth animations.",
    iconType: "code",
    tags: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Redux Toolkit",
      "Framer Motion",
      "Shadcn/UI",
      "GSAP",
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    description:
      "I architect clean, scalable backend systems — RESTful APIs, GraphQL endpoints, and real-time services. I care deeply about data structure, validation, and performance.",
    iconType: "server",
    tags: [
      "Node.js",
      "Express.js",
      "HonoJS",
      "GraphQL",
      "gRPC",
      "WebSockets",
      "REST APIs",
      "Cloudflare Workers",
    ],
  },
  {
    id: "database",
    title: "Databases & ORM",
    description:
      "Comfortable designing schemas for both relational and document databases. I write efficient queries, manage migrations, and think about data modeling from the start.",
    iconType: "database",
    tags: ["MongoDB", "PostgreSQL", "Prisma ORM", "Redis", "Mongoose"],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    description:
      "I deploy and maintain production applications with a focus on reliability. From setting up CI/CD pipelines to containerizing apps and managing cloud infrastructure.",
    iconType: "cloud",
    tags: [
      "AWS S3 / EC2",
      "Docker",
      "GitHub Actions",
      "Vercel",
      "CI/CD",
      "Git",
    ],
  },
  {
    id: "fullstack",
    title: "Full-Stack Frameworks",
    description:
      "I build complete, end-to-end applications using modern full-stack patterns. Comfortable across the T3 stack, MERN, and server-component-based architectures.",
    iconType: "layers",
    tags: [
      "MERN Stack",
      "T3 Stack",
      "Next.js Full-Stack",
      "ASP.NET Core",
      "tRPC",
    ],
  },
  {
    id: "languages",
    title: "Languages",
    description:
      "JavaScript is my native tongue, TypeScript is my standard, and I'm actively learning Rust for systems-level understanding. Strong foundations in HTML5 and CSS3.",
    iconType: "sun",
    tags: [
      "JavaScript (ES6+)",
      "TypeScript",
      "Rust",
      "HTML5",
      "CSS3",
    ],
  },
];
