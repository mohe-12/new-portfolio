import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { BrandLogo } from "./BrandLogo";
import { CONTACT, NAV } from "./data";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(y / max, 1) : 0);

      let current = "";
      for (const n of NAV) {
        const el = document.getElementById(n.id);
        if (el && el.getBoundingClientRect().top <= 140) current = n.id;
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
    <header className="fixed inset-x-0 top-0 z-50 bg-hero text-primary-foreground shadow-soft">
      <div className="h-0.5 w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-primary via-primary-glow to-accent transition-[width] duration-150"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <div className="relative px-4 sm:px-6">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 py-2.5 lg:py-3">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="group flex shrink-0 items-center pl-1"
            aria-label="Mohammed — Software Engineer, back to top"
          >
            <BrandLogo className="h-8 w-auto transition-transform duration-300 group-hover:scale-[1.03] md:h-7 lg:h-9 xl:h-10 [&_.stroke-primary]:stroke-primary-foreground" />
          </Link>

          <ul className="hidden items-center gap-1 rounded-full border border-primary-foreground/15 bg-primary-foreground/10 p-1 backdrop-blur-md md:flex">
            {NAV.map((n) => (
              <li key={n.id}>
                <Link
                  to="/"
                  hash={n.id}
                  className={`group relative block whitespace-nowrap rounded-full px-2 py-1.5 text-xs font-medium transition-all duration-300 lg:px-3.5 lg:text-sm xl:px-4 ${
                    active === n.id
                      ? "bg-primary-foreground text-primary shadow-soft"
                      : "text-primary-foreground/85 hover:bg-primary-foreground/15 hover:text-primary-foreground"
                  }`}
                >
                  {n.label}
                  <span
                    className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent transition-all duration-300 xl:inset-x-4 ${
                      active === n.id
                        ? "hidden"
                        : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              to="/"
              hash="contact"
              className="group relative hidden items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full bg-accent px-5 py-2 text-sm font-semibold text-accent-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow sm:inline-flex"
            >
              <Sparkles className="size-3.5" />
              Hire me
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-accent-foreground/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </Link>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
              className={`relative grid size-10 place-items-center rounded-full transition-all duration-300 active:scale-95 md:hidden ${
                open
                  ? "bg-accent text-accent-foreground"
                  : "bg-primary-foreground/15 text-primary-foreground ring-1 ring-primary-foreground/30"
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
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary-foreground/30 to-transparent"
      />

      {/* Mobile menu backdrop */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 -z-10 bg-foreground/30 backdrop-blur-md transition-opacity duration-500 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
      />

      {/* Mobile menu sheet */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        className={`absolute inset-x-3 top-[4.5rem] origin-top overflow-hidden rounded-[1.75rem] border border-border/60 bg-card/95 shadow-glow backdrop-blur-2xl transition-all duration-500 ease-[cubic-bezier(.2,.8,.2,1)] sm:inset-x-auto sm:right-4 sm:w-[24rem] md:hidden ${
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible -translate-y-3 scale-95 opacity-0"
        }`}
      >
        <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-primary-glow/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 size-44 rounded-full bg-accent/25 blur-3xl" />

        <div className="relative max-h-[calc(100dvh-6rem)] overflow-y-auto p-3">
          <p className="px-3 pb-2 pt-1 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Navigate
          </p>
          <ul className="space-y-1">
            {NAV.map((n, i) => {
              const isActive = active === n.id;
              return (
                <li
                  key={n.id}
                  className={`transition-all duration-500 ${open ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"}`}
                  style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
                >
                  <Link
                    to="/"
                    hash={n.id}
                    tabIndex={open ? 0 : -1}
                    onClick={() => setOpen(false)}
                    className={`group flex items-center gap-4 rounded-2xl px-3 py-3 transition-all duration-300 active:scale-[0.98] ${
                      isActive ? "bg-primary/10 text-primary" : "text-foreground hover:bg-secondary"
                    }`}
                  >
                    <span
                      className={`grid size-9 shrink-0 place-items-center rounded-xl font-display text-xs font-semibold transition-colors ${
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-secondary-foreground group-hover:bg-primary/10 group-hover:text-primary"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1 truncate font-display text-lg font-semibold">
                      {n.label}
                    </span>
                    {isActive ? (
                      <span className="size-2 shrink-0 rounded-full bg-primary shadow-glow" />
                    ) : (
                      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div
            className={`mt-3 rounded-2xl border border-border/60 bg-secondary/50 p-3 transition-all duration-500 ${
              open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
            style={{ transitionDelay: open ? `${80 + NAV.length * 50}ms` : "0ms" }}
          >
            <Link
              to="/"
              hash="contact"
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-accent px-4 py-3 font-semibold text-accent-foreground shadow-soft transition active:scale-[0.98]"
            >
              <Sparkles className="size-4" />
              Hire me
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>

            <a
              href="/mohammed-resume.pdf"
              download="mohammed-resume.pdf"
              tabIndex={open ? 0 : -1}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-border/60 bg-card/70 px-4 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
            >
              Download Resume
              <ArrowUpRight className="size-4" />
            </a>

            <div className="mt-3 flex items-center justify-between gap-3 px-1">
              <a
                href={`mailto:${CONTACT.email}`}
                tabIndex={open ? 0 : -1}
                className="min-w-0 truncate text-xs text-muted-foreground transition hover:text-primary"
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
                    className="grid size-8 place-items-center rounded-full border border-border/60 bg-card text-muted-foreground transition hover:border-primary/40 hover:text-primary"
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
