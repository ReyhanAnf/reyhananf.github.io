import Approach from "./components/pack/approach";
import Contact from "./components/pack/contact";
import Experience from "./components/pack/experience";
import Header from "./components/pack/header";
import Project from "./components/pack/project";
import Experiment from "./components/pack/experiment";
import { getPortfolioProjects, getPlaygroundItems, getSiteProfile } from "@/lib/content";

function SectionHeading({
  number,
  eyebrow,
  title,
  mutedTitle,
  description,
  count,
}: {
  number: string;
  eyebrow: string;
  title: string;
  mutedTitle: string;
  description: string;
  count?: number;
}) {
  return (
    <div className="mb-10 flex flex-col gap-3 sm:mb-12">
      <div className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
        <span>
          <span className="text-primary">{number}</span> / {eyebrow}
        </span>
        {count !== undefined && (
          <>
            <span className="text-border-strong" aria-hidden="true">/</span>
            <span className="tabular-nums">{String(count).padStart(2, "0")}</span>
          </>
        )}
      </div>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <h2 className="min-w-0 text-[clamp(2rem,4.5vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.042em] text-foreground [overflow-wrap:anywhere]">
          {title}{" "}
          <span className="text-display-muted">{mutedTitle}</span>
        </h2>
        <p className="max-w-[36ch] text-[14px] leading-6 text-muted-foreground sm:text-right">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  const profile = getSiteProfile();
  const projects = getPortfolioProjects();
  const experiments = getPlaygroundItems();
  const projectsCount = projects.length;
  const experimentsCount = experiments.length;

  return (
    <main>
      <section id="hero" aria-label="Introduction">
        <Header initialProfile={profile} />
      </section>

      <section id="projects" aria-label="Selected work" className="pb-16 pt-20 sm:pb-24 sm:pt-28">
        <div className="page-shell">
          <SectionHeading
            number="01"
            eyebrow="Work"
            title="Selected work."
            mutedTitle="Built for real use."
            count={projectsCount}
            description="Production systems, booking tools, storefronts, and web platforms shipped for real teams and communities."
          />
          <Project initialProjects={projects} />
        </div>
      </section>

      <section id="stack" aria-label="Tools and focus" className="portfolio-section border-t border-border/70">
        <div className="page-shell">
          <SectionHeading
            number="02"
            eyebrow="Stack"
            title="Tools I use."
            mutedTitle="And where I'm heading."
            description="What powers my shipped projects today, alongside the languages and tools I am actively learning next."
          />
          <Approach />
        </div>
      </section>

      <section id="experience" aria-label="Experience" className="portfolio-section border-t border-border/70">
        <div className="page-shell">
          <SectionHeading
            number="03"
            eyebrow="Experience"
            title="Career timeline."
            mutedTitle="The journey so far."
            description="Working across multi-tenant products, client delivery, and practical web operations."
          />
          <Experience initialProfile={profile} />
        </div>
      </section>

      <section id="experiments" aria-label="Playground" className="portfolio-section border-t border-border/70">
        <div className="page-shell">
          <SectionHeading
            number="04"
            eyebrow="Playground"
            title="Experiments."
            mutedTitle="Side projects & tools."
            count={experimentsCount}
            description="Smaller builds exploring machine learning, desktop utilities, and new web ideas."
          />
          <Experiment initialItems={experiments} />
        </div>
      </section>

      <section id="contact" aria-label="Contact" className="pb-16 pt-6 sm:pb-24">
        <div className="page-shell">
          <Contact />
        </div>
      </section>
    </main>
  );
}
