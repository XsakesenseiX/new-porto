"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LockOpen, ShieldCheck } from "lucide-react";
import { BrowserFrame } from "./browser-frame";
import { ChapterTeaser } from "./chapter-teaser";

gsap.registerPlugin(ScrollTrigger);

interface Ch3BodyfitProps {
  bodyfitShot: string | null;
}

const LAYERS = [
  {
    step: "01",
    tier: "Panel",
    rule: "Which workspace a role can enter",
    example: "admin / staff boundary",
  },
  {
    step: "02",
    tier: "Resource",
    rule: "Which domain records become visible",
    example: "members · plans · schedules",
  },
  {
    step: "03",
    tier: "Action",
    rule: "What that role may execute inside",
    example: "view · create · update · delete",
  },
] as const;

export function Ch3Bodyfit({ bodyfitShot }: Ch3BodyfitProps) {
  const gateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !gateRef.current) return;

    const ctx = gsap.context(() => {
      const cols = gateRef.current?.querySelectorAll<HTMLElement>(".rbac-layer");
      if (!cols?.length) return;

      gsap.fromTo(
        cols,
        { opacity: 0.28, y: 18, borderColor: "rgba(243,239,230,0.12)" },
        {
          opacity: 1,
          y: 0,
          borderColor: "rgba(226,160,74,0.65)",
          duration: 0.65,
          stagger: 0.22,
          ease: "power2.out",
          scrollTrigger: {
            trigger: gateRef.current,
            start: "top 76%",
            end: "center 45%",
            scrub: 0.4,
          },
        },
      );
    }, gateRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="bodyfit"
      data-chapter="03"
      className="px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              03 · Bodyfit Tengah Sawah · 2025
            </p>
            <h2
              data-reveal="text"
              className="mt-4 font-serif text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.06] tracking-[-0.02em] text-foreground"
            >
              A flat admin flag breaks the moment roles diverge.
            </h2>
          </div>
          <p
            data-reveal="text"
            className="max-w-xs font-mono text-[11px] leading-relaxed uppercase tracking-[0.1em] text-muted-foreground"
          >
            Laravel Breeze + custom middleware · async queue · cron
          </p>
        </div>

        {/* Horizontal 3-layer unlocking gate */}
        <div
          ref={gateRef}
          className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6"
          aria-label="Three-layer RBAC unlocking sequence: panel, resource, action"
        >
          {LAYERS.map((layer, idx) => (
            <div
              key={layer.tier}
              className="rbac-layer border-t-2 border-border pt-5"
            >
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                <span>
                  {layer.step} · {layer.tier}
                  {idx < LAYERS.length - 1 ? " ›" : ""}
                </span>
                {idx < LAYERS.length - 1 ? (
                  <LockOpen className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </div>
              <p className="mt-3 font-serif text-2xl text-foreground">
                {layer.tier}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-secondary-foreground/90">
                {layer.rule}
              </p>
              <p className="mt-3 font-mono text-xs text-muted-foreground">
                {layer.example}
              </p>
            </div>
          ))}
        </div>

        <p
          data-reveal="text"
          className="mt-10 max-w-2xl text-[15px] leading-relaxed text-secondary-foreground/90"
        >
          Layered custom middleware on Laravel Breeze for role-based redirects,
          and moved recurring membership tasks onto queues and cron jobs for{" "}
          <span className="text-foreground">bodyfittengahsawah.com</span>.
        </p>

        <BrowserFrame
          src={bodyfitShot}
          alt="Bodyfit Tengah Sawah admin and company profile screenshot"
          urlLabel="bodyfittengahsawah.com"
          className="mx-auto mt-10 max-w-3xl"
        />

        <ChapterTeaser
          nextId="research"
          chapterLabel="04 Research"
          line="Access control answers who can act. Research asked what defenders should do."
        />
      </div>
    </section>
  );
}
