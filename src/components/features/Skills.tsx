import { skillsData } from "@/lib/data/skills";
import ScrollReveal from "@/components/layouts/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Tag from "@/components/ui/Tag";

function CodeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[22px] h-[22px] stroke-accent fill-none" strokeWidth="1.8">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function ServerIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[22px] h-[22px] stroke-accent fill-none" strokeWidth="1.8">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  );
}

function DatabaseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[22px] h-[22px] stroke-accent fill-none" strokeWidth="1.8">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  );
}

function CloudIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[22px] h-[22px] stroke-accent fill-none" strokeWidth="1.8">
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z" />
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[22px] h-[22px] stroke-accent fill-none" strokeWidth="1.8">
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[22px] h-[22px] stroke-accent fill-none" strokeWidth="1.8">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
    </svg>
  );
}

const iconMap: Record<string, React.ReactNode> = {
  code: <CodeIcon />,
  server: <ServerIcon />,
  database: <DatabaseIcon />,
  cloud: <CloudIcon />,
  layers: <LayersIcon />,
  sun: <SunIcon />,
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-5 md:px-8 bg-bg">
      <div className="max-w-[1100px] mx-auto">
        <ScrollReveal>
          <SectionHeader
            label="Technical Skills"
            title="What I work with"
            subtitle="A full-stack toolkit built through real projects, certifications, and a lot of late nights."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {skillsData.map((skill, index) => (
            <ScrollReveal key={skill.id} delay={(index % 3) as 0 | 1 | 2}>
              <Card className="p-7 h-full">
                <div className="w-11 h-11 rounded-[10px] bg-accent-glow border border-border-2 flex items-center justify-center mb-5">
                  {iconMap[skill.iconType]}
                </div>
                <h3 className="font-head text-[1.05rem] font-bold text-text mb-2.5">
                  {skill.title}
                </h3>
                <p className="text-[0.875rem] text-text-2 leading-[1.7] mb-5">
                  {skill.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {skill.tags.map((tag) => (
                    <Tag key={tag} label={tag} />
                  ))}
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
