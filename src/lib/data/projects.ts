import { Project } from "@/types/portfolio";

export const projectsData: Project[] = [
  {
    id: "whip-track",
    thumbLabel: "WT",
    title: "Whip Track",
    description:
      "A full-stack productivity tool for developers to visually track their learning stack and project progress. Born from a real gap I experienced in my own dev journey.",
    tags: ["Next.js", "MongoDB", "Tailwind"],
    githubUrl: "#",
    liveUrl: "#",
  },
  {
    id: "task-flow",
    thumbLabel: "TF",
    title: "Task Flow API",
    description:
      "A structured RESTful API for task and workflow management. Focused on clean data schema design, validation layers, and hierarchical categorization.",
    tags: ["Node.js", "Express", "PostgreSQL"],
    githubUrl: "#",
  },
  {
    id: "lms",
    thumbLabel: "LMS",
    title: "Learning Management System",
    description:
      "Multi-user LMS with secure authentication, course progress tracking, and AWS S3 media delivery. Achieved 58% faster load times via code-splitting and asset optimization.",
    tags: ["MERN Stack", "AWS S3", "Redis"],
    githubUrl: "#",
    liveUrl: "#",
  },
  {
    id: "b2b",
    thumbLabel: "B2B",
    title: "Full-Stack B2B Platform",
    description:
      "Scalable B2B platform with high-performance data fetching, Redis caching, and a fully responsive UI. Built to handle complex business workflows end-to-end.",
    tags: ["React", "Node.js", "Redis", "Tailwind"],
    githubUrl: "#",
  },
  {
    id: "serverless-api",
    thumbLabel: "API",
    title: "Serverless API Deployment",
    description:
      "Lightweight serverless backend services deployed on Cloudflare Workers with automated CI/CD pipelines via GitHub Actions. Zero cold-start, globally distributed.",
    tags: ["Cloudflare Workers", "HonoJS", "CI/CD"],
    githubUrl: "#",
  },
];
