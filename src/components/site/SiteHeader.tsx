import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { BrandLogo } from "./BrandLogo";
import { NAV } from "./data";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("home");
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(y / max, 1) : 0);
      setScrolled(y > 28);

      let current = "home";
      for (const n of NAV) {
        const el = document.getElementById(n.id);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = n.id;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-primary via-primary-glow to-accent transition-[width] duration-150"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <div className="px-3 pt-2.5 sm:px-6 sm:pt-3">
        <nav
          aria-label="Primary navigation"
          className={`mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-2xl px-3 py-2 transition-[background-color,border-color,color,box-shadow] duration-300 sm:gap-3 sm:px-4 ${
            scrolled
              ? "border border-border/70 bg-card/90 text-foreground shadow-soft backdrop-blur-xl"
              : "border border-primary-foreground/15 bg-primary-foreground/[0.06] text-primary-foreground backdrop-blur-xl"
          }`}
        >
          <Link
            to="/"
            hash="home"
            onClick={() => setOpen(false)}
            className="group flex min-w-0 shrink-0 items-center gap-2 pl-0.5"
            aria-label="Mohammed Hasen — Back to top"
          >
            <BrandLogo
              className={`h-8 w-auto transition-transform duration-300 group-hover:scale-[1.03] sm:h-9 ${
                scrolled
                  ? "[&_.stroke-primary]:stroke-primary"
                  : "[&_.stroke-primary]:stroke-primary-foreground"
              }`}
            />
          </Link>

          <ul
            className={`hidden items-center gap-0.5 rounded-xl p-1 transition-colors duration-300 md:flex ${
              scrolled
                ? "border border-border/60 bg-secondary/70"
                : "border border-primary-foreground/15 bg-primary-foreground/10"
            }`}
          >
            {NAV.map((n) => {
              const isActive = active === n.id;
              return (
                <li key={n.id} className="relative">
                  <Link
                    to="/"
                    hash={n.id}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative z-10 block whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors duration-200 lg:px-3 lg:text-sm ${
                      isActive
                        ? scrolled
                          ? "text-primary-foreground"
                          : "text-primary"
                        : scrolled
                          ? "text-secondary-foreground/80 hover:text-foreground"
                          : "text-primary-foreground/85 hover:text-primary-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="header-active-pill"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 30 }
                        }
                        className={`absolute inset-0 -z-10 rounded-lg shadow-sm ${
                          scrolled ? "bg-primary" : "bg-primary-foreground"
                        }`}
                      />
                    )}
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              to="/"
              hash="contact"
              className="group relative hidden min-h-10 items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-xl bg-accent px-3.5 py-2 text-xs font-bold text-accent-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow sm:inline-flex lg:px-4 lg:text-sm"
            >
              <Sparkles className="size-3.5" />
              Let&apos;s talk
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </Link>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((prev) => !prev)}
              className={`relative grid size-10 place-items-center rounded-xl transition-all duration-200 active:scale-95 md:hidden ${
                open
                  ? "bg-accent text-accent-foreground"
                  : scrolled
                    ? "border border-border bg-secondary/80 text-foreground"
                    : "border border-primary-foreground/25 bg-primary-foreground/10 text-primary-foreground"
              }`}
            >
              <span className="relative block h-3.5 w-4.5">
                <span
                  className={`absolute left-0 h-0.5 w-full rounded-full bg-current transition-all duration-300 ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 h-0.5 rounded-full bg-current transition-all duration-300 ${
                    open ? "w-0 opacity-0" : "w-3/4 opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 h-0.5 w-full rounded-full bg-current transition-all duration-300 ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </div>

      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 -z-10 bg-foreground/35 backdrop-blur-md transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
        className={`absolute inset-x-3 top-[4.5rem] origin-top overflow-hidden rounded-2xl border border-border bg-card/95 text-card-foreground shadow-glow backdrop-blur-2xl transition-all duration-300 ease-[cubic-bezier(.2,.8,.2,1)] sm:inset-x-auto sm:right-6 sm:w-[23rem] md:hidden ${
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible -translate-y-2 scale-95 opacity-0"
        }`}
      >
        <div className="pointer-events-none absolute -right-14 -top-14 size-44 rounded-full bg-primary-glow/15 blur-3xl" />

        <div className="relative max-h-[calc(100dvh-5.5rem)] overflow-y-auto p-3">
          <p className="px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Navigation
          </p>

          <ul className="space-y-1">
            {NAV.map((n, i) => {
              const isActive = active === n.id;
              return (
                <li key={n.id}>
                  <Link
                    to="/"
                    hash={n.id}
                    tabIndex={open ? 0 : -1}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={`group flex min-h-12 items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                      isActive ? "bg-primary/10 text-primary" : "text-foreground hover:bg-secondary"
                    }`}
                  >
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-lg font-display text-xs font-bold transition-colors ${
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-secondary-foreground group-hover:bg-primary/15 group-hover:text-primary"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1 truncate font-display text-sm font-semibold">
                      {n.label}
                    </span>
                    {isActive ? (
                      <span className="size-2 shrink-0 rounded-full bg-primary" />
                    ) : (
                      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-2 border-t border-border/70 p-3 pt-4">
            <Link
              to="/"
              hash="contact"
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-bold text-accent-foreground shadow-soft transition active:scale-[0.98]"
            >
              <Sparkles className="size-4" />
              Let&apos;s talk
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
