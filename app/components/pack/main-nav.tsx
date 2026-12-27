"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { id: "projects", label: "Work", href: "/#projects" },
  { id: "stack", label: "Stack", href: "/#stack" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "experiments", label: "Playground", href: "/#experiments" },
  { id: "blogs", label: "Writing", href: "/blogs", route: true },
  { id: "skills", label: "Skills", href: "/skills", route: true },
];

export function MainNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const menuButton = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpen(false);
    setActive("");
    if (pathname !== "/") return;

    const updateActive = () => {
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        setActive("contact");
        return;
      }
      const current = links.filter((l) => !l.route).filter(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= 120;
      }).at(-1);
      setActive(current?.id ?? "");
    };
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const href = (id: string) => (pathname === "/" ? `#${id}` : `/#${id}`);

  return (
    <header ref={headerRef} className="pointer-events-none fixed inset-x-0 top-3 z-[300] px-4 sm:top-4 md:flex md:justify-center">
      <div className="pill-nav-shell pointer-events-auto mx-auto flex h-14 w-full max-w-[680px] items-center justify-between gap-2 rounded-full pl-2 pr-2 md:w-auto md:max-w-none md:gap-3">
        <Link
          href="/"
          aria-label="Reyhan Andrea Firdaus, home"
          onClick={() => setOpen(false)}
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full py-1 pl-1 pr-3 text-[13px] font-semibold tracking-tight text-foreground transition-colors hover:bg-secondary/70"
        >
          <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-border/80 bg-primary-soft">
            <Image
              src="/reyn_rbg.png"
              alt=""
              fill
              sizes="32px"
              className="object-cover object-top"
              priority
            />
          </span>
          <span className="leading-none">Reyhan Andrea</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {links.map((item) => {
            const isActive = item.route ? pathname.startsWith(item.href) : active === item.id;
            return (
              <Link
                key={item.id}
                href={item.route ? item.href : href(item.id)}
                aria-current={isActive ? (item.route ? "page" : "location") : undefined}
                className={cn(
                  "inline-flex min-h-9 items-center whitespace-nowrap rounded-full px-3.5 text-[13px] font-medium leading-none transition-[background-color,color] duration-150",
                  isActive
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <a
            href={href("contact")}
            className="hidden min-h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-foreground px-4 text-[13px] font-semibold leading-none text-background transition-[background-color,color,transform] duration-150 hover:bg-primary hover:text-primary-foreground active:translate-y-px md:inline-flex"
          >
            Let&apos;s talk
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>

          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-card text-foreground transition-colors hover:bg-secondary active:translate-y-px md:hidden"
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!open}
        className="pill-nav-shell pointer-events-auto mx-auto mt-2.5 max-w-[680px] rounded-3xl p-2 md:hidden"
        onBlur={(event) => {
          if (!headerRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
        }}
      >
        <div className="flex flex-col gap-0.5">
          {links.map((item, index) => {
            const isActive = item.route ? pathname.startsWith(item.href) : active === item.id;
            return (
              <Link
                key={item.id}
                href={item.route ? item.href : href(item.id)}
                onClick={() => setOpen(false)}
                aria-current={isActive ? (item.route ? "page" : "location") : undefined}
                className={cn(
                  "flex min-h-12 items-center justify-between whitespace-nowrap rounded-2xl px-4 text-sm font-medium transition-colors hover:bg-secondary",
                  isActive ? "bg-secondary text-foreground" : "text-muted-foreground"
                )}
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] text-muted-foreground">0{index + 1}</span>
              </Link>
            );
          })}
          <a
            href={href("contact")}
            onClick={() => setOpen(false)}
            className="mt-1 flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-foreground px-4 text-sm font-semibold text-background transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Let&apos;s talk
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  );
}
