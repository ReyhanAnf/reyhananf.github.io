"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

export default function ShareArticleButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // Fall back to clipboard copy if share sheet dismissed
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard refusal
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border/90 bg-card px-3.5 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
    >
      {copied ? <Check size={13} className="text-primary" aria-hidden="true" /> : <Share2 size={13} aria-hidden="true" />}
      <span>{copied ? "Link copied" : "Share"}</span>
    </button>
  );
}
