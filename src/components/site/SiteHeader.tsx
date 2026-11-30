import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Download, FileText, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "./BrandLogo";
import { CONTACT, NAV } from "./data";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("home");
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    let frame = 0;
    const updateScrollState = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const nextProgress = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;
        setProgress((current) => (current === nextProgress ? current : nextProgress));
        setScrolled((current) => (current === y > 28 ? current : y > 28));
      });
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    const sections = NAV.map(({ id }) => document.getElementById(id)).filter(
      (section): section is HTMLElement => section !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (current) setActive(current.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const header = headerRef.current;
    const trigger = triggerRef.current;
    const menu = menuRef.current;
    const outsideElements = header?.parentElement
      ? Array.from(header.parentElement.children).filter(
          (element): element is HTMLElement => element instanceof HTMLElement && element !== header,
        )
      : [];
    const previousInert = outsideElements.map((element) => element.inert);
    const headerControls = Array.from(
      header?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? [],
    ).filter((element) => element !== trigger && !menu?.contains(element));
    const previousHeaderInert = headerControls.map((element) => element.inert);
    outsideElements.forEach((element) => {
      element.inert = true;
    });
    headerControls.forEach((element) => {
      element.inert = true;
    });
    document.body.style.overflow = "hidden";

    const getFocusableElements = () =>
      Array.from(
        menu?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((element) => !element.hasAttribute("disabled"));

    getFocusableElements()[0]?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== "Tab") return;
      const focusableElements = getFocusableElements();
      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];

      if (!first || !last) {
        event.preventDefault();
        menu?.focus();
      } else if (
        event.shiftKey &&
        (document.activeElement === first || !menu || !menu.contains(document.activeElement))
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last || !menu || !menu.contains(document.activeElement))
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    const onFocusIn = (event: FocusEvent) => {
      if (menu && event.target instanceof Node && !menu.contains(event.target)) {
        getFocusableElements()[0]?.focus({ preventScroll: true });
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onFocusIn);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      outsideElements.forEach((element, index) => {
        const wasInert = previousInert[index];
        if (wasInert !== undefined) element.inert = wasInert;
      });
      headerControls.forEach((element, index) => {
        const wasInert = previousHeaderInert[index];
        if (wasInert !== undefined) element.inert = wasInert;
      });
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onFocusIn);
      window.removeEventListener("resize", onResize);
      const desktopTarget =
        window.innerWidth >= 768
          ? header?.querySelector<HTMLElement>('[aria-current="location"]')
          : null;
      (desktopTarget ?? trigger)?.focus({ preventScroll: true });
    };
  }, [open]);

  const socials = [
    { href: CONTACT.github, Icon: Github, label: "GitHub" },
    { href: CONTACT.linkedin, Icon: Linkedin, label: "LinkedIn" },
    { href: `mailto:${CONTACT.email}`, Icon: Mail, label: "Email" },
  ];

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50">
      {/* Top Reading Progress Indicator */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-primary via-primary-glow to-accent transition-[width] duration-150"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* Main Header Bar */}
      <div className="relative z-10 px-3 pt-2.5 sm:px-6 sm:pt-3.5">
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
            className="group flex shrink-0 items-center gap-2.5 pl-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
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
                  <a
                    href={`#${n.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative z-10 block whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 lg:px-4 lg:text-sm ${
                      isActive
                        ? scrolled
                          ? "text-primary-foreground"
                          : "text-primary"
                        : scrolled
                          ? "text-secondary-foreground/80 hover:text-foreground"
                          : "text-primary-foreground/85 hover:text-primary-foreground"
                    } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`}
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
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop Right Actions + Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-2">
            <Link
              to="/"
              hash="contact"
              tabIndex={open ? undefined : -1}
              onClick={() => setOpen(false)}
              className="group relative hidden items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:inline-flex lg:px-5 lg:text-sm"
            >
              <Sparkles className="size-3.5" />
              Hire me
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </Link>
            {/*  <a
              href="/mohammed-resume.pdf"
              download="mohammed-resume.pdf"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:hidden lg:px-5 lg:text-sm"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>*/}

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              ref={triggerRef}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((prev) => !prev)}
              className={`relative grid size-10 max-sm:size-11 place-items-center rounded-full transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 md:hidden ${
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
        className={`fixed inset-0 z-0 bg-foreground/35 backdrop-blur-md transition-opacity duration-300 motion-reduce:transition-none md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile Menu Sheet */}
      <div
        ref={menuRef}
        id="mobile-menu"
        role="dialog"
        aria-modal={open ? "true" : undefined}
        aria-label="Site navigation"
        aria-hidden={!open}
        inert={!open}
        tabIndex={-1}
        className={`absolute inset-x-3 top-[4.65rem] z-10 origin-top overflow-hidden rounded-[1.75rem] border border-border bg-card/95 text-card-foreground shadow-glow backdrop-blur-2xl transition-all duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none sm:inset-x-auto sm:right-6 sm:w-[23rem] md:hidden ${
          open
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-2 scale-95 opacity-0"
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
                  <a
                    href={`#${n.id}`}
                    aria-current={isActive ? "location" : undefined}
                    tabIndex={open ? undefined : -1}
                    onClick={() => setOpen(false)}
                    className={`group flex items-center gap-3.5 rounded-2xl px-3 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset ${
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
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile Secondary Panel */}
          <div className="mt-3.5 rounded-2xl border border-border/70 bg-secondary/70 p-3">
            <Link
              to="/"
              hash="contact"
              tabIndex={open ? undefined : -1}
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground shadow-soft transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
            >
              <Sparkles className="size-4" />
              Hire me
              <ArrowUpRight className="size-4" />
            </Link>

            <div className="mt-3 flex items-center justify-between gap-3 border-t border-border/60 px-1 pt-3">
              <a
                href={`mailto:${CONTACT.email}`}
                tabIndex={open ? undefined : -1}
                className="min-w-0 truncate text-xs font-medium text-muted-foreground transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
              >
                {CONTACT.email}
              </a>
              <div className="flex shrink-0 items-center gap-1.5">
                {socials.map(({ href, Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    tabIndex={open ? undefined : -1}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    className="grid size-8 max-sm:size-10 place-items-center rounded-full border border-border bg-card text-muted-foreground transition hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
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
