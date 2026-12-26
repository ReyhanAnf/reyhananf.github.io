"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";

const EMAIL = "andreafirdausr@gmail.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="atmospheric-band overflow-hidden rounded-[32px] p-7 sm:p-10 lg:p-14">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-14">
        <div className="min-w-0">
          <p className="mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
            <span className="text-primary">05</span> / Contact
          </p>

          <h2 className="min-w-0 text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.045em] text-foreground [overflow-wrap:anywhere]">
            Something in mind?
            <span className="block text-display-muted">Let&apos;s build it.</span>
          </h2>

          <p className="mt-5 max-w-[46ch] text-[15px] leading-7 text-muted-foreground">
            Open to discussing full stack web roles, backend projects, or practical collaborations.
          </p>
        </div>

        <div className="flex flex-col items-start gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <a href={`mailto:${EMAIL}`} className="action-pill-primary">
              <Mail size={15} aria-hidden="true" />
              <span>Send email</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="action-pill-secondary"
              aria-live="polite"
            >
              {copied ? (
                <>
                  <Check size={15} className="text-primary" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={15} aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>

          <a
            href={`mailto:${EMAIL}`}
            className="break-all pl-1 font-mono text-xs text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary"
          >
            {EMAIL}
          </a>
        </div>
      </div>
    </div>
  );
}
