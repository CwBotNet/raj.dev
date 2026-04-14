import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  hover?: boolean;
  className?: string;
}

export default function Card({
  children,
  hover = true,
  className = "",
}: CardProps) {
  return (
    <div
      className={`bg-bg-3 border border-border rounded-[14px] transition-all duration-200 ${
        hover
          ? "hover:border-border-2 hover:-translate-y-1"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
