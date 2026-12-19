"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { BrowserFrame } from "./browser-frame";
import { ChapterTeaser } from "./chapter-teaser";

gsap.registerPlugin(ScrollTrigger);

interface Ch5MazaDecoProps {
  mazadecoShot: string | null;
}

const METRICS = [
  { target: 535, label: "Tests passing", prefix: "", suffix: "" },
  { target: 5, label: "PHPStan level · 0 errors", prefix: "Lv. ", suffix: "" },
  { target: 23, label: "Tables across 7 domains", prefix: "", suffix: "" },
] as const;

export function Ch5MazaDeco({ mazadecoShot }: Ch5MazaDecoProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Stepped code lines
      const steps = sectionRef.current?.querySelectorAll<HTMLElement>(".code-step");
      if (steps?.length) {
        gsap.fromTo(
          steps,
          { opacity: 0, x: -12 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            stagger: 0.2,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: sectionRef.current?.querySelector(".code-stage"),
              start: "top 82%",
              once: true,
            },
          },
        );
      }

      // Count-up metrics
      sectionRef.current?.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count ?? "0");
        const prefix = el.dataset.prefix ?? "";
        const suffix = el.dataset.suffix ?? "";
        const obj = { val: 0 };

        gsap.to(obj, {
          val: end,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(obj.val)}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="mazadeco"
      ref={sectionRef}
      data-chapter="05"
      className="px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              05 · MazaDeco · 2026 · In progress
            </p>
            <h2
              data-reveal="text"
              className="mt-4 font-serif text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.06] tracking-[-0.02em] text-foreground"
            >
              Quality gates catch what happy paths miss.
            </h2>
          </div>

          <a
            href="https://mazadeco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-accent underline-offset-4 hover:underline"
          >
            <span>mazadeco.com</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <p
          data-reveal="text"
          className="mt-5 max-w-2xl text-[15px] leading-relaxed text-secondary-foreground/90 sm:text-base"
        >
          A B2B furniture catalog built on Laravel 13 and Filament 5.6 — with CI
          gating Pint, PHPStan, tests, and CVE audits on every push.
        </p>

        {/* Stepped code visual: Request 1 OK -> Request 2 500 -> Fix */}
        <div className="code-stage mt-10 border-y border-border py-7">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="code-step font-mono text-xs leading-relaxed">
              <div className="mb-2 flex items-center justify-between text-[11px] uppercase tracking-[0.12em]">
                <span className="text-muted-foreground">Request 1</span>
                <span className="text-foreground">200 OK</span>
              </div>
              <pre className="overflow-x-auto bg-card p-3.5 text-secondary-foreground">
                <code>{`Cache::put('catalog', $models, 1800);\n// Write succeeds silently`}</code>
              </pre>
            </div>

            <div className="code-step font-mono text-xs leading-relaxed">
              <div className="mb-2 flex items-center justify-between text-[11px] uppercase tracking-[0.12em]">
                <span className="text-muted-foreground">Request 2</span>
                <span className="text-[#f08b72]">500 Error</span>
              </div>
              <pre className="overflow-x-auto border border-[#d96b52]/40 bg-card p-3.5 text-secondary-foreground">
                <code>{`unserialize() blocked:\nserializable_classes => false`}</code>
              </pre>
            </div>

            <div className="code-step font-mono text-xs leading-relaxed">
              <div className="mb-2 flex items-center justify-between text-[11px] uppercase tracking-[0.12em]">
                <span className="text-muted-foreground">Fix</span>
                <span className="text-accent">ID Array</span>
              </div>
              <pre className="overflow-x-auto border border-accent/45 bg-card p-3.5 text-foreground">
                <code>{`// Cache primitive IDs, rehydrate\nCache::put('ids', $ids, 1800);`}</code>
              </pre>
            </div>
          </div>

          <div
            data-reveal="text"
            className="mt-7 grid grid-cols-1 gap-6 border-t border-border/60 pt-6 text-sm text-secondary-foreground/90 sm:grid-cols-2"
          >
            <p>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                Blade @context bug ·
              </span>{" "}
              Literal <code className="font-mono text-xs text-foreground">&apos;@context&apos;</code> inside
              raw echo parsed as a directive — moved into{" "}
              <code className="font-mono text-xs text-foreground">@php</code> with JSON parse tests.
            </p>
            <p>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                Contrast fix ·
              </span>{" "}
              Measured WhatsApp CTAs at{" "}
              <span className="font-mono text-foreground">2.19:1</span> — darkened
              page-scoped tokens to clear WCAG AA.
            </p>
          </div>
        </div>

        {/* Hairline metric strip (no cards) */}
        <div className="mt-10 grid grid-cols-1 gap-8 border-b border-border pb-10 sm:grid-cols-3">
          {METRICS.map((m) => (
            <div key={m.label}>
              <p
                data-count={m.target}
                data-prefix={m.prefix}
                data-suffix={m.suffix}
                className="font-serif text-5xl leading-none tracking-[-0.03em] tabular-nums text-foreground sm:text-6xl"
              >
                {m.prefix}
                {m.target}
                {m.suffix}
              </p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {m.label}
              </p>
            </div>
          ))}
        </div>

        <BrowserFrame
          src={mazadecoShot}
          alt="MazaDeco B2B furniture catalog platform screenshot"
          urlLabel="mazadeco.com · Laravel 13 + Filament"
          className="mx-auto mt-10 max-w-4xl"
        />

        <ChapterTeaser
          nextId="penta-pelita"
          chapterLabel="06 Penta Pelita"
          line="Knowing when to add rigor matters. Knowing when to remove it matters too."
        />
      </div>
    </section>
  );
}
