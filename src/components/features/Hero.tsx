"use client";

import { heroData } from "@/lib/data/hero";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import Button from "@/components/ui/Button";
import FloatingIcons from "./FloatingIcons";

function GridIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

const iconMap: Record<string, React.ReactNode> = {
  grid: <GridIcon />,
  download: <DownloadIcon />,
};

export default function Hero() {
  const typedText = useTypingAnimation(heroData.typingWords);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-5 md:px-8 relative overflow-hidden"
    >
      {/* Background circles */}
      <div className="absolute w-[700px] h-[700px] rounded-full bg-[radial-gradient(circle,rgba(79,142,247,0.08)_0%,transparent_70%)] -top-[200px] -right-[200px] pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(79,142,247,0.05)_0%,transparent_70%)] -bottom-[100px] -left-[100px] pointer-events-none" />

      <div className="max-w-[1100px] mx-auto w-full pt-20 relative z-[1]">
        <FloatingIcons />
        {/* Tag */}
        <div className="inline-flex items-center gap-2 text-[0.8rem] text-accent bg-accent-glow border border-border-2 rounded-full px-4 py-1.5 mb-6 tracking-[0.04em] uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          {heroData.tag}
        </div>

        {/* Name */}
        <h1 className="font-head font-extrabold text-[clamp(3rem,8vw,6.5rem)] leading-none tracking-[-0.04em] text-text mb-2">
          {heroData.name}
          <br />
          <span className="text-accent">{heroData.highlightedName}</span>
        </h1>

        {/* Typing animation */}
        <div className="font-head text-[clamp(1.2rem,3vw,2rem)] font-semibold text-text mb-8 min-h-10">
          I build{" "}
          <span className="text-accent">{typedText}</span>
          <span className="inline-block w-[3px] h-[1.2em] bg-accent ml-0.5 align-middle animate-blink" />
        </div>

        {/* Description */}
        <p className="text-base text-text-2 max-w-[520px] leading-[1.8] mb-10">
          {heroData.description}
        </p>

        {/* CTA buttons */}
        <div className="flex gap-4 flex-wrap">
          {heroData.ctaButtons.map((btn) => (
            <Button
              key={btn.label}
              href={btn.href}
              variant={btn.variant}
              download={btn.download}
              icon={btn.icon ? iconMap[btn.icon] : undefined}
            >
              {btn.label}
            </Button>
          ))}
        </div>

        {/* Stats */}
        <div className="flex gap-10 mt-14 flex-wrap">
          {heroData.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="font-head text-[2rem] font-extrabold text-text leading-none">
                {stat.value}
              </span>
              <span className="text-[0.78rem] text-text-2 mt-1 uppercase tracking-[0.05em]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
