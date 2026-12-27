import { ArrowUp, ArrowUpRight } from "lucide-react";

export default function Credit() {
  return (
    <footer className="mt-4 border-t border-border/80">
      <div className="page-shell py-10 sm:py-12">
        <p className="max-w-[26ch] text-[clamp(1.6rem,4vw,2.6rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-foreground">
          Built with clarity.{" "}
          <span className="text-display-muted">Shipped with care.</span>
        </p>

        <div className="mt-8 flex flex-col justify-between gap-5 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p className="font-mono text-[11px]">© {new Date().getFullYear()} Reyhan Andrea Firdaus</p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="/skills"
              className="inline-flex min-h-9 items-center gap-1 whitespace-nowrap font-medium transition-colors hover:text-foreground"
            >
              <span>Skills</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href="/references"
              className="inline-flex min-h-9 items-center gap-1 whitespace-nowrap font-medium transition-colors hover:text-foreground"
            >
              <span>References</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href="/blogs"
              className="inline-flex min-h-9 items-center gap-1 whitespace-nowrap font-medium transition-colors hover:text-foreground"
            >
              <span>Writing</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href="/Reyhan%20Andrea%20Firdaus.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1 whitespace-nowrap font-medium transition-colors hover:text-foreground"
            >
              <span>Resume</span>
              <ArrowUpRight size={13} aria-hidden="true" />
              <span className="sr-only"> (PDF, opens in new tab)</span>
            </a>
            <a
              href="#main-content"
              className="inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap font-medium transition-colors hover:text-foreground"
            >
              <span>Back to top</span>
              <ArrowUp size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
