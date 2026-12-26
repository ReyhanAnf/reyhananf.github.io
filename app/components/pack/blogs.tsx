import type { BlogPost } from "./types";
import { ArrowUpRight, BookOpen } from "lucide-react";

export default function Blogs({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) {
    return (
      <div className="surface-card max-w-3xl p-7 sm:p-10">
        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-primary">
          <BookOpen size={20} aria-hidden="true" />
        </div>
        <h2 className="text-xl font-semibold tracking-[-0.025em] text-foreground">
          Articles & Technical Notes
        </h2>
        <p className="mt-2.5 max-w-[56ch] text-sm leading-7 text-muted-foreground">
          Articles and technical writing are currently being migrated and updated. In the meantime, feel free to explore source code and recent projects on GitHub.
        </p>
        <a
          href="https://github.com/reyhananf"
          target="_blank"
          rel="noopener noreferrer"
          className="action-pill-primary mt-6"
        >
          <span>View GitHub profile</span>
          <ArrowUpRight size={15} aria-hidden="true" />
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      </div>
    );
  }

  return (
    <div className="surface-card max-w-3xl overflow-hidden">
      <div className="divide-y divide-border/80">
        {posts.map((post, index) => (
          <article key={post.id}>
            <a
              href={post.link || `/blog/${post.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 px-6 py-6 transition-colors hover:bg-secondary/40 sm:gap-6 sm:px-8"
            >
              <span className="font-mono text-xs font-medium text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-grow">
                <p className="eyebrow mb-1.5">Technical notes</p>
                <h2 className="text-base font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-lg">
                  {post.title}
                </h2>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-[background-color,color] duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
