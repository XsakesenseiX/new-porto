"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { BrowserFrame } from "./browser-frame";
import { ChapterTeaser } from "./chapter-teaser";

gsap.registerPlugin(ScrollTrigger);

interface Ch6PentaPelitaProps {
  pentaShot: string | null;
}

const REMOVED_LAYERS = ["CMS", "Database", "Admin Panel", "Runtime API", "Auth Layer"] as const;

export function Ch6PentaPelita({ pentaShot }: Ch6PentaPelitaProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !stageRef.current) return;

    const ctx = gsap.context(() => {
      const heavy = stageRef.current?.querySelectorAll<HTMLElement>(".stack-drop");
      const finalPage = stageRef.current?.querySelector<HTMLElement>(".static-page");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: "top 74%",
          end: "center 40%",
          scrub: 0.5,
        },
      });

      if (heavy?.length) {
        tl.to(heavy, {
          opacity: 0.14,
          y: 12,
          stagger: 0.08,
          ease: "power2.out",
        });
      }
      if (finalPage) {
        tl.fromTo(
          finalPage,
          { borderColor: "rgba(243,239,230,0.16)", scale: 0.96 },
          { borderColor: "#e2a04a", scale: 1, ease: "power2.out" },
          0.15,
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="penta-pelita"
      data-chapter="06"
      className="px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            06 · Penta Pelita Semesta · 2026 · Live
          </p>
          <h2
            data-reveal="text"
            className="mt-4 font-serif text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.06] tracking-[-0.02em] text-foreground"
          >
            Not every site needs a server to babysit.
          </h2>
          <p
            data-reveal="text"
            className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-secondary-foreground/90 sm:text-base"
          >
            An export site for Virgin Coconut Oil, patchouli oil, and vanilla
            beans — built static in Astro with zero client JS by default.
          </p>
        </div>

        {/* Visual reduction stage: heavy stack fading to one static page */}
        <div
          ref={stageRef}
          className="mx-auto mt-12 max-w-3xl border-y border-border py-10"
        >
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {REMOVED_LAYERS.map((layer) => (
              <span
                key={layer}
                className="stack-drop border border-border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground line-through decoration-muted-foreground/60"
              >
                {layer}
              </span>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <div className="static-page w-full max-w-md border-2 border-accent bg-card px-6 py-7 text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Shipped surface
              </p>
              <p className="mt-2 font-serif text-3xl text-foreground">
                One static page
              </p>
              <p className="mt-2 font-mono text-xs text-muted-foreground">
                Astro SSG · fast globally · no backend attack surface
              </p>
              <a
                href="https://pentapelitasemesta.id"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-accent underline-offset-4 hover:underline"
              >
                <span>pentapelitasemesta.id</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <BrowserFrame
          src={pentaShot}
          alt="Penta Pelita Semesta static export website screenshot"
          urlLabel="pentapelitasemesta.id · Astro SSG"
          className="mx-auto mt-10 max-w-3xl"
        />

        <ChapterTeaser
          nextId="epilogue"
          chapterLabel="Epilogue"
          line="If your next system needs security and restraint, let's talk."
        />
      </div>
    </section>
  );
}
