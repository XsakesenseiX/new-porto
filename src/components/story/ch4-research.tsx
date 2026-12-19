"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { research } from "@/content/research";
import { ChapterTeaser } from "./chapter-teaser";

gsap.registerPlugin(ScrollTrigger);

const TRAFFIC_ROWS = [
  { flow: "10.0.0.14 → 10.0.0.2:443", detection: "Benign", prevention: "No action · allow" },
  { flow: "198.51.100.7 → :80 SYN flood", detection: "Malicious", prevention: "Rate-limit / drop source" },
  { flow: "203.0.113.42 → ports 1–1024", detection: "Malicious", prevention: "Block scan · alert SOC" },
  { flow: "192.0.2.88 → :22 repeated auth", detection: "Malicious", prevention: "Enforce lockout / ACL" },
] as const;

export function Ch4Research() {
  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !tableRef.current) return;

    const ctx = gsap.context(() => {
      const cells = tableRef.current?.querySelectorAll<HTMLElement>(".prevention-col");
      if (!cells?.length) return;

      gsap.fromTo(
        cells,
        { opacity: 0.08, x: 16 },
        {
          opacity: 1,
          x: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: tableRef.current,
            start: "top 75%",
            end: "center 48%",
            scrub: 0.5,
          },
        },
      );
    }, tableRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="research"
      data-chapter="04"
      className="px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
          04 · Research · {research.publication} · 2025
        </p>

        <h2
          data-reveal="text"
          className="mt-4 max-w-4xl font-serif text-[clamp(2rem,4.3vw,3.3rem)] leading-[1.08] tracking-[-0.02em] text-foreground"
        >
          {research.title}
        </h2>

        <p
          data-reveal="text"
          className="mt-5 max-w-2xl text-[15px] leading-relaxed text-secondary-foreground/90 sm:text-base"
        >
          Most NIDS benchmarks stop at <em>malicious</em> or <em>benign</em>.
          As first author at ICISIT 2025, I proposed enriching those labels with
          actionable prevention categories.
        </p>

        {/* Full-bleed editorial ruled ledger */}
        <div
          ref={tableRef}
          className="mt-10 overflow-x-auto border-y border-border"
        >
          <table className="w-full min-w-[540px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                <th className="py-3.5 pr-4 font-normal">Traffic Pattern</th>
                <th className="py-3.5 px-4 font-normal">Detection</th>
                <th className="prevention-col py-3.5 pl-4 font-normal text-accent">
                  + Prevention
                </th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {TRAFFIC_ROWS.map((row) => (
                <tr key={row.flow} className="border-b border-border/60 last:border-b-0">
                  <td className="py-4 pr-4 font-mono text-xs text-foreground">
                    {row.flow}
                  </td>
                  <td className="py-4 px-4 text-secondary-foreground">
                    {row.detection}
                  </td>
                  <td className="prevention-col py-4 pl-4 font-mono text-xs text-accent">
                    {row.prevention}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] text-muted-foreground">
            Illustrative schema example · {research.authorRole} · {research.presentationType}
          </p>
          <a
            href={research.doiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-accent underline-offset-4 hover:underline"
          >
            <span>DOI {research.doi}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <ChapterTeaser
          nextId="mazadeco"
          chapterLabel="05 MazaDeco"
          line="Theory meets production — including the bugs that hide one request away."
        />
      </div>
    </section>
  );
}
