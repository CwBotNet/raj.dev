"use client";

import { useState } from "react";
import Link from "next/link";
import { navLinks } from "@/constants/navigation";
import { scrollToSection } from "@/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      scrollToSection(href);
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-5 md:px-8 py-4 flex items-center justify-between bg-bg/85 backdrop-blur-2xl border-b border-border">
      <button
        onClick={() => scrollToSection("#home")}
        className="font-head font-extrabold text-[1.1rem] text-text tracking-tight cursor-pointer bg-transparent border-none"
      >
        Raj<span className="text-accent">.</span>dev
      </button>

      {/* Desktop nav */}
      <ul className="hidden md:flex gap-8 list-none">
        {navLinks.map((link) => (
          <li key={link.href}>
            <button
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm text-text-2 hover:text-text transition-colors duration-200 cursor-pointer bg-transparent border-none"
            >
              {link.label}
            </button>
          </li>
        ))}
      </ul>

      <button
        onClick={() => scrollToSection("#contact")}
        className="hidden md:inline-block text-sm font-medium px-5 py-2 border border-border-2 rounded-lg text-accent hover:bg-accent-glow transition-all duration-200 cursor-pointer bg-transparent"
      >
        Hire Me
      </button>

      {/* Hamburger */}
      <button
        className="flex md:hidden flex-col gap-[5px] cursor-pointer p-1 bg-transparent border-none"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation menu"
      >
        <span
          className={`w-[22px] h-[2px] bg-text-2 rounded-sm transition-all duration-300 ${
            isOpen ? "rotate-45 translate-y-[7px]" : ""
          }`}
        />
        <span
          className={`w-[22px] h-[2px] bg-text-2 rounded-sm transition-all duration-300 ${
            isOpen ? "opacity-0" : ""
          }`}
        />
        <span
          className={`w-[22px] h-[2px] bg-text-2 rounded-sm transition-all duration-300 ${
            isOpen ? "-rotate-45 -translate-y-[7px]" : ""
          }`}
        />
      </button>

      {/* Mobile menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-bg-2/95 backdrop-blur-xl border-b border-border md:hidden">
          <ul className="flex flex-col p-6 gap-4 list-none">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-left text-base text-text-2 hover:text-accent transition-colors duration-200 cursor-pointer bg-transparent border-none w-full"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => {
                  scrollToSection("#contact");
                  setIsOpen(false);
                }}
                className="inline-block text-sm font-medium px-5 py-2.5 border border-border-2 rounded-lg text-accent hover:bg-accent-glow transition-all duration-200 mt-2 cursor-pointer bg-transparent"
              >
                Hire Me
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
