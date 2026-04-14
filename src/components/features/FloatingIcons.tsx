"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

const icons = [
  {
    name: "JavaScript",
    pos: "top-[15%] right-[10%]",
    size: "w-28 h-28", // Increased size slightly for 3D assets
    animation: "animate-float float-slow",
    src: "/images/3d/javascript2.png",
    parallaxSpeed: 0.05,
    style: { mixBlendMode: "screen" as any },
  },
  {
    name: "Rust",
    pos: "top-[45%] right-[25%]",
    size: "w-32 h-32",
    animation: "animate-float delay-1000",
    src: "/images/3d/rust1.png",
    parallaxSpeed: 0.08,
    style: { mixBlendMode: "screen" as any },
  },
  {
    name: "TypeScript",
    pos: "bottom-[15%] right-[8%]",
    size: "w-24 h-24",
    animation: "animate-float float-fast delay-2000",
    src: "/images/3d/typescript1.png",
    parallaxSpeed: 0.1,
    style: { 
      mixBlendMode: "screen" as any,
      filter: "brightness(0.6) contrast(1.4)",
    },
  },
  // {
  //   name: "Next.js",
  //   pos: "top-[25%] right-[38%]",
  //   size: "w-18 h-18",
  //   animation: "animate-drift delay-3000",
  //   src: "/images/3d/nextjs.png",
  //   parallaxSpeed: 0.03,
  // },
];

export default function FloatingIcons() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2),
        y: (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2),
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none hidden lg:block overflow-hidden">
      {icons.map((icon) => (
        <div
          key={icon.name}
          className={`absolute ${icon.pos} ${icon.size} ${icon.animation} flex items-center justify-center transition-transform duration-300 ease-out`}
          style={{
            transform: `translate3d(${mousePos.x * icon.parallaxSpeed * 400}px, ${
              mousePos.y * icon.parallaxSpeed * 400
            }px, 0)`,
          }}
          title={icon.name}
        >
          <div 
            className="relative w-full h-full transform hover:scale-110 transition-all duration-500 rounded-full overflow-hidden"
            style={{
              ...icon.style,
              WebkitMaskImage: "radial-gradient(circle, black 50%, transparent 95%)",
              maskImage: "radial-gradient(circle, black 50%, transparent 95%)",
            }}
          >
            <Image
              src={icon.src}
              alt={icon.name}
              fill
              className="object-contain scale-125" // Scale up to fill the mask
              sizes="120px"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
