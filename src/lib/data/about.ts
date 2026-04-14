import { AboutData } from "@/types/portfolio";

export const aboutData: AboutData = {
  paragraphs: [
    'I\'m a <strong>full-stack developer</strong> with a Computer Science diploma from PDM University and a deep obsession with building things that are both <strong>functional and beautiful</strong>. My journey into tech has been equal parts formal education and relentless self-teaching.',
    'From architecting <strong>RESTful APIs</strong> to crafting pixel-perfect UIs, I work across the entire stack. I\'m most at home in the <strong>Next.js + Node.js ecosystem</strong>, but I\'m always pushing into new territory — currently exploring TypeScript, Rust, and cloud infrastructure.',
    'Outside of code, I\'m driven by a desire to <strong>solve real problems</strong>. Every project I build starts with a genuine pain point — Whip Track, for instance, was born from my own frustration trying to track my learning progress as a developer.',
  ],
  certifications: [
    {
      name: "Responsive Web Design",
      issuer: "freeCodeCamp",
      year: "2023",
      iconType: "medal",
    },
    {
      name: "The Complete Web Development Bootcamp",
      issuer: "Udemy",
      year: "2023",
      iconType: "book",
    },
    {
      name: "0-100 Full-Stack Web Development Cohort",
      issuer: "100xDevs",
      year: "2024",
      iconType: "star",
    },
  ],
  education: [
    {
      degree: "Diploma in Computer Science",
      school: "PDM University (PDM Polytechnic)",
      year: "2019 – 2022 · Relevant: Data Structures, Web Technologies, DBMS",
    },
  ],
  badgeNumber: "10+",
  badgeText: "Projects\ndelivered",
};
