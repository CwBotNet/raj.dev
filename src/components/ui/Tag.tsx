interface TagProps {
  label: string;
  variant?: "skill" | "project";
}

export default function Tag({ label, variant = "skill" }: TagProps) {
  const base =
    "text-[0.72rem] font-medium rounded-full tracking-[0.01em] inline-block";

  const variants = {
    skill:
      "px-3 py-1.5 bg-accent/8 border border-accent/20 text-accent-2",
    project:
      "px-2.5 py-1 bg-accent-glow border border-border-2 text-accent text-[0.68rem] font-medium",
  };

  return <span className={`${base} ${variants[variant]}`}>{label}</span>;
}
