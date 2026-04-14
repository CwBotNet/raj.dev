import { ReactNode } from "react";

interface SectionHeaderProps {
  label: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

export default function SectionHeader({
  label,
  title,
  subtitle,
}: SectionHeaderProps) {
  return (
    <>
      <p className="text-xs uppercase tracking-[0.12em] text-accent font-medium mb-3">
        {label}
      </p>
      <h2
        className="font-head font-extrabold text-[clamp(2rem,5vw,3rem)] tracking-tight leading-[1.1] mb-4"
        dangerouslySetInnerHTML={{ __html: title }}
      />
      {subtitle && (
        <p className="text-text-2 text-base max-w-[560px] leading-[1.8]">
          {subtitle}
        </p>
      )}
    </>
  );
}
