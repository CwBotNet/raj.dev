"use client";

import { useState } from "react";
import Image from "next/image";
import { aboutData } from "@/lib/data/about";
import ScrollReveal from "@/components/layouts/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";

function MedalIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-accent fill-none stroke-2">
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-accent fill-none stroke-2">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-accent fill-none stroke-2">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

const iconMap = {
  medal: <MedalIcon />,
  book: <BookIcon />,
  star: <StarIcon />,
};

export default function About() {
  const [activeTab, setActiveTab] = useState<"certs" | "edu">("certs");

  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="py-24 px-5 md:px-8 bg-bg-2">
      <div className="max-w-[1100px] mx-auto">
        <ScrollReveal>
          <SectionHeader
            label="About Me"
            title="Crafting digital<br/>experiences with code"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start mt-14">
          {/* Text content */}
          <ScrollReveal>
            <div>
              {aboutData.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-text-2 text-base leading-[1.9] mb-4 [&_strong]:text-text [&_strong]:font-medium"
                  dangerouslySetInnerHTML={{ __html: p }}
                />
              ))}

              {/* Tabs */}
              <div className="flex gap-2 mt-8 border-b border-border">
                <button
                  className={`text-[0.85rem] font-medium px-5 py-2.5 cursor-pointer border-b-2 -mb-px transition-all duration-200 bg-transparent border-t-0 border-l-0 border-r-0 ${
                    activeTab === "certs"
                      ? "text-accent border-b-accent"
                      : "text-text-2 border-b-transparent"
                  }`}
                  onClick={() => setActiveTab("certs")}
                >
                  Certifications
                </button>
                <button
                  className={`text-[0.85rem] font-medium px-5 py-2.5 cursor-pointer border-b-2 -mb-px transition-all duration-200 bg-transparent border-t-0 border-l-0 border-r-0 ${
                    activeTab === "edu"
                      ? "text-accent border-b-accent"
                      : "text-text-2 border-b-transparent"
                  }`}
                  onClick={() => setActiveTab("edu")}
                >
                  Education
                </button>
              </div>

              {/* Certifications tab */}
              {activeTab === "certs" && (
                <div className="pt-6 space-y-3">
                  {aboutData.certifications.map((cert) => (
                    <div
                      key={cert.name}
                      className="flex items-center gap-4 p-3.5 bg-bg-3 border border-border rounded-[14px]"
                    >
                      <div className="w-10 h-10 rounded-lg bg-accent-glow border border-border-2 flex items-center justify-center shrink-0">
                        {iconMap[cert.iconType]}
                      </div>
                      <div>
                        <div className="font-medium text-[0.9rem] text-text">
                          {cert.name}
                        </div>
                        <div className="text-[0.78rem] text-text-2 mt-0.5">
                          {cert.issuer} · {cert.year}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Education tab */}
              {activeTab === "edu" && (
                <div className="pt-6 space-y-3">
                  {aboutData.education.map((edu) => (
                    <div
                      key={edu.degree}
                      className="p-5 bg-bg-3 border border-border rounded-[14px]"
                    >
                      <div className="font-semibold text-[0.95rem] font-head text-text">
                        {edu.degree}
                      </div>
                      <div className="text-[0.85rem] text-accent mt-1">
                        {edu.school}
                      </div>
                      <div className="text-[0.78rem] text-text-2 mt-1">
                        {edu.year}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </ScrollReveal>

          {/* Image block */}
          <ScrollReveal delay={2} className="hidden lg:block">
            <div className="relative">
              <div className="rounded-[14px] overflow-hidden border border-border aspect-[4/5] bg-bg-3 flex items-center justify-center">
                {!imgError ? (
                  <Image
                    src="/images/about-avatar.png"
                    alt="Raj Sahani"
                    width={400}
                    height={500}
                    className="w-full h-full object-cover"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="font-head text-[6rem] font-extrabold text-border-2">
                    RS
                  </div>
                )}
              </div>
              <div className="absolute -bottom-6 -left-6 bg-bg-3 border border-border rounded-xl px-5 py-3.5 flex items-center gap-3">
                <div className="font-head text-2xl font-extrabold text-accent leading-none">
                  {aboutData.badgeNumber}
                </div>
                <div className="text-[0.75rem] text-text-2 leading-[1.4] whitespace-pre-line">
                  {aboutData.badgeText}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
