"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/lib/site-config";
import { ArrowDownToLine, Mail } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface StoryShellProps {
  children: React.ReactNode;
}

export function StoryShell({ children }: StoryShellProps) {
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState("00");

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      if (progressRef.current) progressRef.current.style.transform = "scaleX(0)";
      const onScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? window.scrollY / max : 0;
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Top thin progress indicator
      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
          },
        });
      }

      // Chapter index indicator
      document.querySelectorAll<HTMLElement>("[data-chapter]").forEach((el) => {
        const num = el.dataset.chapter ?? "00";
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => setActiveChapter(num),
          onEnterBack: () => setActiveChapter(num),
        });
      });

      // Generic text reveals — always resolve cleanly to opacity: 1 for WCAG AA contrast
      document.querySelectorAll<HTMLElement>('[data-reveal="text"]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      // Screenshot browser-frame reveals
      document.querySelectorAll<HTMLElement>('[data-reveal="shot"]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 28, scale: 0.985 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          },
        );
      });
    });

    // Anchor link smooth jump via Lenis
    const onAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!target) return;
      const id = target.getAttribute("href");
      if (!id || id === "#") return;
      const dest = document.querySelector(id);
      if (dest) {
        e.preventDefault();
        lenis.scrollTo(dest as HTMLElement, { offset: -24 });
      }
    };
    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Fixed thin scroll progress indicator */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-foreground/10"
        aria-hidden="true"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left scale-x-0 bg-accent"
        />
      </div>

      {/* Always-visible minimal navigation bar */}
      <header className="fixed inset-x-0 top-[2px] z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-12 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a
            href="#prologue"
            className="flex items-center gap-3 text-sm font-medium tracking-tight text-foreground transition-colors hover:text-accent"
          >
            <span className="font-mono text-[11px] tabular-nums text-accent">
              {activeChapter}
            </span>
            <span className="hidden sm:inline">{siteConfig.name}</span>
            <span className="sm:hidden">M. Iqbal</span>
          </a>

          <nav aria-label="Primary" className="flex items-center gap-4 sm:gap-5">
            <a
              href="#epilogue"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground transition-colors hover:text-accent"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Contact</span>
            </a>
            <a
              href={siteConfig.cvUrl}
              download
              className="inline-flex items-center gap-1.5 border border-accent/60 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <ArrowDownToLine className="h-3 w-3" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </nav>
        </div>
      </header>

      <main className="relative pt-12">{children}</main>
    </div>
  );
}
