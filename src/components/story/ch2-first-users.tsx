"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BrowserFrame } from "./browser-frame";
import { ChapterTeaser } from "./chapter-teaser";

gsap.registerPlugin(ScrollTrigger);

interface Ch2FirstUsersProps {
  pawcketShot: string | null;
}

const MESSAGES = [
  {
    role: "student",
    text: "Where can I check the Computer Engineering class schedule?",
  },
  {
    role: "bot",
    text: "Here's the current schedule & academic procedure guide — replied automatically via Node.js.",
  },
  {
    role: "student",
    text: "No wait time?",
  },
  {
    role: "bot",
    text: "Rule-based logic built from scratch with whatsapp-web.js and Baileys. No LLM in the loop.",
  },
] as const;

export function Ch2FirstUsers({ pawcketShot }: Ch2FirstUsersProps) {
  const threadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !threadRef.current) return;

    const ctx = gsap.context(() => {
      const bubbles = threadRef.current?.querySelectorAll<HTMLElement>(".chat-bubble");
      if (!bubbles?.length) return;
      gsap.fromTo(
        bubbles,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.16,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: threadRef.current,
            start: "top 80%",
            once: true,
          },
        },
      );
    }, threadRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="first-users"
      data-chapter="02"
      className="px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Beat A: centered chat thread */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            02 · First Users · 2025
          </p>
          <h2
            data-reveal="text"
            className="mt-4 font-serif text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.06] tracking-[-0.02em] text-foreground"
          >
            Shipping code for people who just need an answer.
          </h2>
          <p
            data-reveal="text"
            className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-secondary-foreground/90 sm:text-base"
          >
            For Amikom&apos;s Computer Engineering program, I built a WhatsApp
            chatbot from scratch in JavaScript to handle repetitive student
            questions.
          </p>
        </div>

        <div
          ref={threadRef}
          className="mx-auto mt-10 max-w-xl space-y-3 border-y border-border py-8"
          aria-label="Illustrative WhatsApp chatbot conversation"
        >
          {MESSAGES.map((msg, i) => (
            <div
              key={i}
              className={`chat-bubble flex ${msg.role === "bot" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={
                  msg.role === "bot"
                    ? "max-w-[82%] rounded-2xl rounded-br-sm border border-accent/45 bg-accent/12 px-4 py-2.5 text-sm leading-relaxed text-foreground"
                    : "max-w-[82%] rounded-2xl rounded-bl-sm border border-border bg-card px-4 py-2.5 text-sm leading-relaxed text-secondary-foreground"
                }
              >
                <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {msg.role === "bot" ? "Program Bot" : "Student"}
                </span>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Beat B: offset Pawcket note + optional screenshot */}
        <div className="mt-14 ml-auto max-w-3xl md:mt-20">
          <div data-reveal="text" className="border-l border-accent/60 pl-5 sm:pl-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Oct 2025 · Pawcket · Live
            </p>
            <h3 className="mt-2 font-serif text-2xl leading-tight text-foreground sm:text-3xl">
              First client profile on the public web.
            </h3>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-secondary-foreground/90">
              Built with Nuxt.js server-side rendering so search crawlers receive
              complete HTML on first paint, deployed end-to-end on Vercel.
            </p>
          </div>

          <BrowserFrame
            src={pawcketShot}
            alt="Pawcket company profile website screenshot"
            urlLabel="pawcket · Nuxt.js SSR"
            className="mt-8"
          />
        </div>

        <ChapterTeaser
          nextId="bodyfit"
          chapterLabel="03 Bodyfit"
          line="Next, a gym staff needed different doors for different roles."
        />
      </div>
    </section>
  );
}
