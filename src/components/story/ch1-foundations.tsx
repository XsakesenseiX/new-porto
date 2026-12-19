"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChapterTeaser } from "./chapter-teaser";

gsap.registerPlugin(ScrollTrigger);

const NODES = [
  { id: "amikom", x: 115, y: 195, label: "2022 · Amikom", sub: "Computer Eng.", above: false },
  { id: "sec", x: 255, y: 98, label: "Cybersecurity", sub: "Focus track", above: true },
  { id: "ccna1", x: 375, y: 205, label: "CCNA 1", sub: "Networking", above: false },
  { id: "ccna2", x: 495, y: 98, label: "CCNA 2", sub: "Routing", above: true },
  { id: "ccna3", x: 585, y: 205, label: "2024 · CCNA 3", sub: "Enterprise", above: false },
] as const;

const EDGES = [
  [0, 1],
  [0, 2],
  [1, 2],
  [1, 3],
  [2, 3],
  [2, 4],
  [3, 4],
] as const;

export function Ch1Foundations() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const lines = sectionRef.current?.querySelectorAll<SVGLineElement>(".net-edge");
      const nodes = sectionRef.current?.querySelectorAll<SVGGElement>(".net-node");

      if (lines?.length) {
        lines.forEach((line) => {
          const len = line.getTotalLength();
          gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
        });
      }
      if (nodes?.length) {
        gsap.set(nodes, { opacity: 0.2, scale: 0.88, transformOrigin: "center" });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          end: "center 35%",
          scrub: 0.6,
        },
      });

      if (lines?.length) {
        tl.to(lines, {
          strokeDashoffset: 0,
          duration: 1,
          stagger: 0.12,
          ease: "none",
        });
      }
      if (nodes?.length) {
        tl.to(
          nodes,
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.12,
            ease: "power2.out",
          },
          0.08,
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="foundations"
      ref={sectionRef}
      data-chapter="01"
      className="px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Narrow left copy column */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              01 · Foundations · 2022–2024
            </p>
            <h2
              data-reveal="text"
              className="mt-4 font-serif text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.06] tracking-[-0.02em] text-foreground"
            >
              Learn how packets move before you try to defend them.
            </h2>
            <p
              data-reveal="text"
              className="mt-5 max-w-md text-[15px] leading-relaxed text-secondary-foreground/90 sm:text-base"
            >
              In 2022 I started my Computer Engineering degree at Universitas
              Amikom Yogyakarta, focused on cybersecurity. By 2024 I finished
              Cisco CCNA 1–3.
            </p>
          </div>

          {/* Wide right SVG network topology */}
          <div className="lg:col-span-7">
            <div className="overflow-x-auto border-y border-border py-6">
              <svg
                viewBox="0 0 700 290"
                className="h-auto w-full min-w-[340px]"
                role="img"
                aria-label="Network topology connecting 2022 Amikom Computer Engineering, Cybersecurity focus, and CCNA 1 through 3 in 2024"
              >
                {EDGES.map(([a, b], idx) => (
                  <line
                    key={idx}
                    className="net-edge"
                    x1={NODES[a].x}
                    y1={NODES[a].y}
                    x2={NODES[b].x}
                    y2={NODES[b].y}
                    stroke="#e2a04a"
                    strokeOpacity="0.65"
                    strokeWidth="1.5"
                  />
                ))}

                {NODES.map((node) => (
                  <g key={node.id} className="net-node">
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="14"
                      fill="#1a1714"
                      stroke="#e2a04a"
                      strokeWidth="1.5"
                    />
                    <circle cx={node.x} cy={node.y} r="3.5" fill="#e2a04a" />
                    <text
                      x={node.x}
                      y={node.above ? node.y - 36 : node.y + 34}
                      textAnchor="middle"
                      fill="#f3efe6"
                      fontSize="12"
                      fontFamily="var(--font-jetbrains-mono), monospace"
                    >
                      {node.label}
                    </text>
                    <text
                      x={node.x}
                      y={node.above ? node.y - 21 : node.y + 50}
                      textAnchor="middle"
                      fill="#a69c8f"
                      fontSize="10.5"
                      fontFamily="var(--font-inter), sans-serif"
                    >
                      {node.sub}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </div>

        <ChapterTeaser
          nextId="first-users"
          chapterLabel="02 First users"
          line="Then real students started messaging at all hours."
        />
      </div>
    </section>
  );
}
