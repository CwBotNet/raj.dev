import Link from "next/link";
import { projectsData } from "@/lib/data/projects";
import ScrollReveal from "@/components/layouts/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";
import Tag from "@/components/ui/Tag";

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 stroke-current fill-none stroke-2">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 stroke-current fill-none stroke-2">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-5 md:px-8 bg-bg-2">
      <div className="max-w-[1100px] mx-auto">
        <ScrollReveal>
          <SectionHeader
            label="Work"
            title="Projects I've built"
            subtitle="Real problems. Real solutions. Every project here started with a question I couldn't leave unanswered."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {projectsData.map((project, index) => (
            <ScrollReveal key={project.id} delay={(index % 3) as 0 | 1 | 2}>
              <div className="bg-bg-3 border border-border rounded-[14px] overflow-hidden transition-all duration-200 hover:border-border-2 hover:-translate-y-1 flex flex-col h-full">
                {/* Thumbnail */}
                <div className="h-[180px] bg-gradient-to-br from-bg to-bg-3 relative overflow-hidden flex items-center justify-center border-b border-border">
                  <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_28px,rgba(255,255,255,0.07)_28px,rgba(255,255,255,0.07)_29px),repeating-linear-gradient(90deg,transparent,transparent_28px,rgba(255,255,255,0.07)_28px,rgba(255,255,255,0.07)_29px)] opacity-50" />
                  <span className="relative font-head text-[2.5rem] font-extrabold text-accent/15 tracking-[-0.04em] select-none">
                    {project.thumbLabel}
                  </span>
                </div>

                {/* Body */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <Tag key={tag} label={tag} variant="project" />
                    ))}
                  </div>
                  <h3 className="font-head text-[1.1rem] font-bold text-text mb-2">
                    {project.title}
                  </h3>
                  <p className="text-[0.875rem] text-text-2 leading-[1.7] flex-1 mb-5">
                    {project.description}
                  </p>
                  <div className="flex gap-3">
                    {project.githubUrl && (
                      <Link
                        href={project.githubUrl}
                        className="inline-flex items-center gap-1.5 text-[0.8rem] font-medium text-accent px-3.5 py-1.5 border border-border-2 rounded-lg hover:bg-accent-glow transition-all duration-200"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GithubIcon />
                        GitHub
                      </Link>
                    )}
                    {project.liveUrl && (
                      <Link
                        href={project.liveUrl}
                        className="inline-flex items-center gap-1.5 text-[0.8rem] font-medium text-accent px-3.5 py-1.5 border border-border-2 rounded-lg hover:bg-accent-glow transition-all duration-200"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLinkIcon />
                        Live Demo
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
