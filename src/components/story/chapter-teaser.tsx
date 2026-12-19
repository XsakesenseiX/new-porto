import { ArrowDown } from "lucide-react";

interface ChapterTeaserProps {
  nextId: string;
  chapterLabel: string;
  line: string;
}

export function ChapterTeaser({ nextId, chapterLabel, line }: ChapterTeaserProps) {
  return (
    <div className="mt-14 border-t border-border pt-6 md:mt-20">
      <a
        href={`#${nextId}`}
        className="group inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
          Next · {chapterLabel}
        </span>
        <span className="text-foreground/90 group-hover:text-foreground">{line}</span>
        <ArrowDown
          className="h-3.5 w-3.5 text-accent transition-transform group-hover:translate-y-0.5"
          aria-hidden="true"
        />
      </a>
    </div>
  );
}
