import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type StackItem = {
  name: string;
  role: string;
  logo?: string;
  monogram?: string;
  highlight?: boolean;
};

const PRODUCTION_STACK: StackItem[] = [
  { name: "Laravel", role: "Primary backend", logo: "/tech/laravel.svg" },
  { name: "PHP", role: "Server runtime", logo: "/tech/php.png" },
  { name: "Livewire", role: "Reactive UI", monogram: "LW" },
  { name: "Blade", role: "Server templates", monogram: "BL" },
  { name: "Vue.js", role: "Frontend UI", logo: "/tech/vuejs.svg" },
  { name: "Tailwind CSS", role: "Responsive styling", logo: "/tech/tailwind.svg" },
];

const DATA_AND_TOOLS: StackItem[] = [
  { name: "MySQL", role: "Relational DB", logo: "/tech/mysql.svg" },
  { name: "PostgreSQL", role: "Relational DB", logo: "/tech/postgresql.svg" },
  { name: "Docker", role: "Environments", logo: "/tech/docker.svg" },
  { name: "Git", role: "Version control", logo: "/tech/git.svg" },
];

const EXPLORING_STACK: StackItem[] = [
  { name: "Go (Golang)", role: "Learning, HackerRank Basic", logo: "/tech/go.svg", highlight: true },
  { name: "React", role: "Side builds", logo: "/tech/reactjs.svg" },
  { name: "Next.js", role: "Portfolio & web", logo: "/tech/next.svg" },
  { name: "Python", role: "CLI & desktop", logo: "/tech/python.svg" },
  { name: "Django", role: "ML prototypes", logo: "/tech/django.svg" },
];

function StackChip({ item, muted = false }: { item: StackItem; muted?: boolean }) {
  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-3 rounded-2xl border px-3.5 py-3 transition-[border-color,background-color] duration-150",
        item.highlight
          ? "border-primary/40 bg-card hover:border-primary"
          : muted
          ? "border-border/70 bg-background/80 hover:border-border-strong hover:bg-card"
          : "border-border/80 bg-background/70 hover:border-primary/40 hover:bg-card"
      )}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-card p-1.5">
        {item.logo ? (
          <Image src={item.logo} alt="" width={20} height={20} className="h-5 w-5 object-contain" />
        ) : (
          <span className="font-mono text-[10px] font-semibold tracking-tight text-foreground">
            {item.monogram}
          </span>
        )}
      </span>
      <div className="min-w-0">
        <p className="truncate text-[13px] font-semibold leading-tight text-foreground">
          {item.name}
        </p>
        <p className="mt-0.5 truncate text-[11px] leading-tight text-muted-foreground">
          {item.role}
        </p>
      </div>
    </div>
  );
}

export default function Approach() {
  return (
    <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
      <div className="surface-card min-w-0 p-6 sm:p-8 lg:col-span-2">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
              01 / Used in production
            </p>
            <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.03em] text-foreground sm:text-2xl">
              Current Project Stack
            </h3>
          </div>
          <p className="max-w-[44ch] text-[13px] leading-6 text-muted-foreground sm:text-right">
            So far, my shipped web projects are built in Laravel with Livewire, Vue, or Blade, organized to match each project&apos;s real needs.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTION_STACK.map((item) => (
            <StackChip key={item.name} item={item} />
          ))}
        </div>
      </div>

      <div className="surface-card min-w-0 p-6 sm:p-7">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          02 / Data & workflow
        </p>
        <h3 className="mt-1.5 text-lg font-semibold tracking-[-0.025em] text-foreground">
          Storage & Daily Tooling
        </h3>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {DATA_AND_TOOLS.map((item) => (
            <StackChip key={item.name} item={item} />
          ))}
        </div>
      </div>

      <div className="atmospheric-band flex min-w-0 flex-col justify-between rounded-[28px] p-6 sm:p-7">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                03 / Learning & next
              </p>
              <h3 className="mt-1.5 text-lg font-semibold tracking-[-0.025em] text-foreground">
                Exploring Beyond Current Stack
              </h3>
            </div>
            <a
              href="#experiments"
              aria-label="Jump to playground experiments"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border/80 bg-card text-foreground transition-[background-color,color,border-color] duration-150 hover:border-foreground hover:bg-foreground hover:text-background"
            >
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <p className="mt-2.5 text-[13px] leading-6 text-muted-foreground">
            I want to grow into <span className="font-medium text-foreground">Go</span> for backend work. No production Go project yet, just steady practice alongside personal builds in React, Next.js, and Python.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {EXPLORING_STACK.map((item) => (
              <StackChip key={item.name} item={item} muted />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
