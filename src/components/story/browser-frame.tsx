import Image from "next/image";

interface BrowserFrameProps {
  src: string | null;
  alt: string;
  urlLabel: string;
  className?: string;
}

export function BrowserFrame({ src, alt, urlLabel, className = "" }: BrowserFrameProps) {
  if (!src) return null;

  return (
    <figure className={`story-shot-reveal ${className}`} data-reveal="shot">
      <div className="overflow-hidden rounded-lg border border-border bg-card shadow-2xl">
        <div className="flex items-center gap-2 border-b border-border bg-[#1a1714] px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-foreground/20" aria-hidden="true" />
          <span className="h-2 w-2 rounded-full bg-foreground/20" aria-hidden="true" />
          <span className="h-2 w-2 rounded-full bg-foreground/20" aria-hidden="true" />
          <span className="ml-2 truncate font-mono text-[11px] text-muted-foreground">
            {urlLabel}
          </span>
        </div>
        <div className="relative aspect-[16/10] w-full bg-[#161310]">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 768px) 100vw, 720px"
            className="object-cover object-top"
          />
        </div>
      </div>
    </figure>
  );
}
