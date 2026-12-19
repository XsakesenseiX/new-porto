import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const CONTACT_LINKS = [
  { label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}`, external: false },
  { label: "Phone / WA", value: siteConfig.phone, href: `tel:${siteConfig.phone}`, external: false },
  { label: "GitHub", value: "@XsakesenseiX", href: siteConfig.links.github, external: true },
  { label: "Instagram", value: "@baaalle", href: siteConfig.links.instagram, external: true },
  { label: "Discord", value: siteConfig.links.discord, href: null, external: false },
] as const;

export function Epilogue() {
  return (
    <section
      id="epilogue"
      data-chapter="07"
      className="px-5 pt-20 pb-14 sm:px-8 md:pt-28 md:pb-20"
    >
      <div className="mx-auto max-w-4xl text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
          Epilogue · {siteConfig.status}
        </p>

        <h2
          data-reveal="text"
          className="mt-5 font-serif text-[clamp(2.4rem,5.5vw,4.4rem)] leading-[1.03] tracking-[-0.025em] text-foreground"
        >
          Let&apos;s build something solid.
        </h2>

        <p
          data-reveal="text"
          className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-secondary-foreground/90 sm:text-base"
        >
          Available for full-stack engineering, security-minded web builds, and
          DevSecOps collaborations from {siteConfig.location}.
        </p>

        <div className="mt-8 flex justify-center">
          <a
            href={siteConfig.cvUrl}
            download
            className="inline-flex items-center gap-2 bg-accent px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-accent-foreground transition-opacity hover:opacity-90"
          >
            <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </div>

        {/* Minimal hairline contact ledger */}
        <div className="mt-12 border-t border-border text-left">
          {CONTACT_LINKS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col justify-between gap-1 border-b border-border py-4 sm:flex-row sm:items-center"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                {item.label}
              </span>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-1.5 text-sm text-foreground transition-colors hover:text-accent sm:text-base"
                >
                  <span className="break-all">{item.value}</span>
                  {item.external && (
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  )}
                </a>
              ) : (
                <span className="font-mono text-sm text-foreground">{item.value}</span>
              )}
            </div>
          ))}
        </div>

        <footer className="mt-12 flex flex-col items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} {siteConfig.name}</span>
          <span>Sleman, Yogyakarta · Indonesia</span>
        </footer>
      </div>
    </section>
  );
}
