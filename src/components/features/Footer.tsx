"use client";

import { scrollToSection } from "@/lib/utils";

export default function Footer() {
  return (
    <footer className="py-8 px-8 text-center text-text-2 text-[0.8rem] border-t border-border">
      <p>
        Built with passion by{" "}
        <button
          onClick={() => scrollToSection("#home")}
          className="text-accent hover:underline bg-transparent border-none cursor-pointer p-0"
        >
          Raj Sahani
        </button>{" "}
        · New Delhi, India · {new Date().getFullYear()}
      </p>
    </footer>
  );
}
