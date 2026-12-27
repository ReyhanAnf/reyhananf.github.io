"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ArticleView } from "@/app/components/pack/article-view";

function LiveArticleReader() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug") || "";
  return <ArticleView slug={slug} />;
}

export default function ReadArticlePage() {
  return (
    <Suspense
      fallback={
        <main className="atmospheric-hero-canvas min-h-[75vh]">
          <div className="page-shell pb-24 pt-28 sm:pt-36">
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
              Loading article...
            </p>
          </div>
        </main>
      }
    >
      <LiveArticleReader />
    </Suspense>
  );
}
