import { siteConfig } from "@/lib/site-config";
import { ChapterTeaser } from "./chapter-teaser";

export function Prologue() {
  return (
    <section
      id="prologue"
      data-chapter="00"
      className="relative flex min-h-[calc(100svh-3rem)] flex-col justify-between px-5 py-12 sm:px-8 md:py-16"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between border-b border-border pb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        <span>00 · Prologue</span>
        <span>{siteConfig.location} · {siteConfig.status}</span>
      </div>

      <div className="mx-auto my-auto w-full max-w-6xl py-14 md:py-20">
        <p
          data-reveal="text"
          className="font-mono text-xs uppercase tracking-[0.2em] text-accent"
        >
          {siteConfig.name}
        </p>

        <h1
          data-reveal="text"
          className="mt-5 max-w-4xl font-serif text-[clamp(2.85rem,7.5vw,6.25rem)] font-normal leading-[0.98] tracking-[-0.025em] text-foreground text-balance"
        >
          {siteConfig.heroStatement}
        </h1>

        <p
          data-reveal="text"
          className="mt-7 max-w-xl text-base leading-relaxed text-secondary-foreground/90 sm:text-lg"
        >
          Software engineer and cybersecurity researcher — a short scroll from
          networking foundations to published defense research and production web
          systems.
        </p>
      </div>

      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          {siteConfig.headline.map((role) => (
            <span key={role}>{role}</span>
          ))}
        </div>

        <ChapterTeaser
          nextId="foundations"
          chapterLabel="01 Foundations"
          line="It started with cables, subnets, and threat models."
        />
      </div>
    </section>
  );
}
