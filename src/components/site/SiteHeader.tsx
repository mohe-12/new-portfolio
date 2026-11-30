import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { BrandLogo } from "./BrandLogo";
import { CONTACT, NAV } from "./data";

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

  const socials = [
    { href: CONTACT.github, Icon: Github, label: "GitHub" },
    { href: CONTACT.linkedin, Icon: Linkedin, label: "LinkedIn" },
    { href: `mailto:${CONTACT.email}`, Icon: Mail, label: "Email" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top Reading Progress Indicator */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-primary via-primary-glow to-accent transition-[width] duration-150"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* Main Header Bar */}
      <div className="px-3 pt-2.5 sm:px-6 sm:pt-3.5">
        <nav
          aria-label="Primary navigation"
          className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full px-3.5 py-2 transition-[background-color,border-color,color,box-shadow,padding] duration-300 lg:px-5 lg:py-2.5 ${
            scrolled
              ? "border border-border/70 bg-card/85 text-foreground shadow-soft backdrop-blur-xl"
              : "border border-primary-foreground/15 bg-primary-foreground/5 text-primary-foreground backdrop-blur-md"
          }`}
        >
          {/* Brand Logo + Subtle Status Dot */}
          <Link
            to="/"
            hash="home"
            onClick={() => setOpen(false)}
            className="group flex shrink-0 items-center gap-2.5 pl-1"
            aria-label="Mohammed Hasen — Back to top"
          >
            <BrandLogo
              className={`h-8 w-auto transition-transform duration-300 group-hover:scale-[1.03] md:h-7 lg:h-8 ${
                scrolled
                  ? "[&_.stroke-primary]:stroke-primary"
                  : "[&_.stroke-primary]:stroke-primary-foreground"
              }`}
            />
          </Link>

          {/* Desktop Center Navigation with Sliding Active Pill */}
          <ul
            className={`hidden items-center gap-1 rounded-full p-1 transition-colors duration-300 md:flex ${
              scrolled
                ? "border border-border/60 bg-secondary/80"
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
                    className={`relative z-10 block whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 lg:px-4 lg:text-sm ${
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
                        className={`absolute inset-0 -z-10 rounded-full shadow-sm ${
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

          {/* Desktop Right Actions + Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-2">
            <a
              href="/mohammed-resume.pdf"
              download="mohammed-resume.pdf"
              aria-label="Download Resume"
              className={`inline-flex h-9 items-center gap-1.5 rounded-full px-2.5 text-[11px] font-semibold tracking-tight transition-all duration-200 active:scale-[0.96] md:hidden ${
                scrolled
                  ? "border border-border/80 bg-secondary/80 text-secondary-foreground hover:border-primary/40 hover:text-primary"
                  : "border border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground hover:border-primary-foreground/40 hover:bg-primary-foreground/20"
              }`}
            >
              <Download className="size-3.5" />
              <span>Resume</span>
            </a>

            <a
              href="/mohammed-resume.pdf"
              download="mohammed-resume.pdf"
              className={`hidden items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-200 lg:inline-flex ${
                scrolled
                  ? "border border-border bg-secondary/80 text-secondary-foreground hover:border-primary/40 hover:text-primary"
                  : "border border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20"
              }`}
            >
              <Download className="size-3.5" />
              Resume
            </a>

            <Link
              to="/"
              hash="contact"
              className="group relative hidden items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow sm:inline-flex lg:px-5 lg:text-sm"
            >
              <Sparkles className="size-3.5" />
              Hire me
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((prev) => !prev)}
              className={`relative grid size-10 place-items-center rounded-full transition-all duration-200 active:scale-95 md:hidden ${
                open
                  ? "bg-accent text-accent-foreground"
                  : scrolled
                    ? "border border-border bg-secondary text-foreground"
                    : "border border-primary-foreground/25 bg-primary-foreground/15 text-primary-foreground"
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

      {/* Mobile Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 -z-10 bg-foreground/35 backdrop-blur-md transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile Menu Sheet */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
        className={`absolute inset-x-3 top-[4.65rem] origin-top overflow-hidden rounded-[1.75rem] border border-border bg-card/95 text-card-foreground shadow-glow backdrop-blur-2xl transition-all duration-300 ease-[cubic-bezier(.2,.8,.2,1)] sm:inset-x-auto sm:right-6 sm:w-[23rem] md:hidden ${
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible -translate-y-2 scale-95 opacity-0"
        }`}
      >
        <div className="pointer-events-none absolute -right-14 -top-14 size-44 rounded-full bg-primary-glow/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-10 size-40 rounded-full bg-accent/20 blur-3xl" />

        <div className="relative max-h-[calc(100dvh-5.75rem)] overflow-y-auto p-3.5">
          <p className="px-3 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Menu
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
                    className={`group flex items-center gap-3.5 rounded-2xl px-3 py-2.5 transition-colors ${
                      isActive ? "bg-primary/10 text-primary" : "text-foreground hover:bg-secondary"
                    }`}
                  >
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-xl font-display text-xs font-bold transition-colors ${
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-secondary-foreground group-hover:bg-primary/15 group-hover:text-primary"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1 truncate font-display text-base font-semibold">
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

          {/* Mobile Secondary Panel */}
          <div className="mt-3.5 rounded-2xl border border-border/70 bg-secondary/70 p-3">
            <Link
              to="/"
              hash="contact"
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground shadow-soft transition active:scale-[0.98]"
            >
              <Sparkles className="size-4" />
              Hire me
              <ArrowUpRight className="size-4" />
            </Link>

            <a
              href="/mohammed-resume.pdf"
              download="mohammed-resume.pdf"
              tabIndex={open ? 0 : -1}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-card-foreground transition hover:border-primary/40 hover:text-primary"
            >
              <Download className="size-4" />
              Download Resume
            </a>

            <div className="mt-3 flex items-center justify-between gap-3 border-t border-border/60 px-1 pt-3">
              <a
                href={`mailto:${CONTACT.email}`}
                tabIndex={open ? 0 : -1}
                className="min-w-0 truncate text-xs font-medium text-muted-foreground transition hover:text-primary"
              >
                {CONTACT.email}
              </a>
              <div className="flex shrink-0 items-center gap-1.5">
                {socials.map(({ href, Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    tabIndex={open ? 0 : -1}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    className="grid size-8 place-items-center rounded-full border border-border bg-card text-muted-foreground transition hover:border-primary/40 hover:text-primary"
                  >
                    <Icon className="size-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
