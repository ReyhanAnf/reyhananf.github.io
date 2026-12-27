import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getDesignRefs } from "@/lib/content";
import { ReferencesGallery } from "../components/pack/references-gallery";

export default function ReferencesPage() {
  const refs = getDesignRefs();

  return (
    <main className="atmospheric-hero-canvas min-h-[75vh]">
      <div className="page-shell pb-20 pt-28 sm:pt-36">
        <Link
          href="/"
          className="action-pill-secondary mb-10 inline-flex min-h-10 px-4 text-xs"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to portfolio</span>
        </Link>

        <div className="mb-10 max-w-2xl">
          <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
            Archive / References
          </p>
          <h1 className="text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.045em] text-foreground [overflow-wrap:anywhere]">
            Design references.{" "}
            <span className="text-display-muted">Interfaces worth studying.</span>
          </h1>
          <p className="mt-4 text-[15px] leading-7 text-muted-foreground">
            A curated collection of websites, layouts, and typographic details that shape my visual taste.
          </p>
        </div>

        <ReferencesGallery refs={refs} />
      </div>
    </main>
  );
}
