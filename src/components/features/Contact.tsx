"use client";

import { useState } from "react";
import Link from "next/link";
import { contactData } from "@/lib/data/contact";
import ScrollReveal from "@/components/layouts/ScrollReveal";
import SectionHeader from "@/components/ui/SectionHeader";

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] stroke-accent fill-none" strokeWidth="1.8">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] stroke-accent fill-none" strokeWidth="1.8">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] stroke-accent fill-none" strokeWidth="1.8">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] stroke-accent fill-none" strokeWidth="1.8">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] stroke-current fill-none stroke-2">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

const contactIconMap: Record<string, React.ReactNode> = {
  email: <MailIcon />,
  linkedin: <LinkedInIcon />,
  github: <GithubIcon />,
  location: <LocationIcon />,
};

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      return;
    }
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormState({ name: "", email: "", service: "", message: "" });
  }

  return (
    <section id="contact" className="py-24 px-5 md:px-8 bg-bg">
      <div className="max-w-[1100px] mx-auto">
        <ScrollReveal>
          <SectionHeader
            label="Get In Touch"
            title="Let's work together"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16 mt-14 items-start">
          {/* Contact info */}
          <ScrollReveal>
            <div>
              <h3 className="font-head text-2xl font-bold mb-3">
                {contactData.heading}
              </h3>
              <p className="text-text-2 text-[0.95rem] leading-[1.8] mb-8">
                {contactData.description}
              </p>
              <div className="flex flex-col gap-3">
                {contactData.links.map((link) => {
                  const inner = (
                    <>
                      <span className="shrink-0">{contactIconMap[link.type]}</span>
                      {link.label}
                    </>
                  );

                  if (link.href) {
                    return (
                      <Link
                        key={link.label}
                        href={link.href}
                        target={link.type !== "email" ? "_blank" : undefined}
                        rel={link.type !== "email" ? "noopener noreferrer" : undefined}
                        className="flex items-center gap-4 text-[0.9rem] text-text-2 p-3.5 bg-bg-3 border border-border rounded-[10px] hover:border-border-2 hover:text-text transition-all duration-200"
                      >
                        {inner}
                      </Link>
                    );
                  }

                  return (
                    <div
                      key={link.label}
                      className="flex items-center gap-4 text-[0.9rem] text-text-2 p-3.5 bg-bg-3 border border-border rounded-[10px]"
                    >
                      {inner}
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          {/* Contact form */}
          <ScrollReveal delay={1}>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-name"
                    className="text-[0.82rem] font-medium text-text-2 uppercase tracking-[0.05em]"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    placeholder="John Doe"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="bg-bg-3 border border-border rounded-[10px] px-4 py-3.5 text-text font-body text-[0.9rem] outline-none focus:border-accent transition-colors duration-200 placeholder:text-text-2/50"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-email"
                    className="text-[0.82rem] font-medium text-text-2 uppercase tracking-[0.05em]"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    placeholder="john@example.com"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    className="bg-bg-3 border border-border rounded-[10px] px-4 py-3.5 text-text font-body text-[0.9rem] outline-none focus:border-accent transition-colors duration-200 placeholder:text-text-2/50"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-service"
                  className="text-[0.82rem] font-medium text-text-2 uppercase tracking-[0.05em]"
                >
                  What do you need?
                </label>
                <select
                  id="contact-service"
                  value={formState.service}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      service: e.target.value,
                    }))
                  }
                  className="bg-bg-3 border border-border rounded-[10px] px-4 py-3.5 text-text font-body text-[0.9rem] outline-none focus:border-accent transition-colors duration-200 appearance-none cursor-pointer"
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {contactData.serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-message"
                  className="text-[0.82rem] font-medium text-text-2 uppercase tracking-[0.05em]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  placeholder="Tell me about your project or opportunity..."
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                  className="bg-bg-3 border border-border rounded-[10px] px-4 py-3.5 text-text font-body text-[0.9rem] outline-none focus:border-accent transition-colors duration-200 placeholder:text-text-2/50 resize-y min-h-[130px] leading-[1.6]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-white font-head font-bold text-[0.95rem] border-none rounded-[10px] cursor-pointer hover:bg-accent-2 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(79,142,247,0.3)] transition-all duration-250 tracking-[0.01em] w-full"
              >
                {submitted ? "Message Sent! ✓" : "Send Message"}
                {!submitted && <SendIcon />}
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
