"use client";

import { ReactNode, MouseEvent } from "react";
import Link from "next/link";
import { scrollToSection } from "@/lib/utils";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: (e: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  variant?: "primary" | "secondary";
  download?: boolean;
  className?: string;
  icon?: ReactNode;
}

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  download,
  className = "",
  icon,
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 font-head font-bold text-[0.9rem] rounded-[10px] transition-all duration-250 tracking-[0.01em]";

  const variants = {
    primary:
      "px-8 py-3.5 bg-accent text-white hover:bg-accent-2 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(79,142,247,0.3)]",
    secondary:
      "px-8 py-3.5 border border-border-2 text-text hover:bg-accent-glow hover:border-accent hover:-translate-y-0.5",
  };

  const combinedClassName = `${base} ${variants[variant]} ${className}`;

  const handleClick = (e: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    if (onClick) {
      onClick(e);
    }

    if (href?.startsWith("#")) {
      e.preventDefault();
      scrollToSection(href);
    }
  };

  if (href && !href.startsWith("#")) {
    return (
      <Link
        href={href}
        download={download || undefined}
        className={combinedClassName}
        onClick={handleClick as any}
      >
        {icon}
        {children}
      </Link>
    );
  }

  return (
    <button
      onClick={handleClick as any}
      className={combinedClassName}
    >
      {icon}
      {children}
    </button>
  );
}
