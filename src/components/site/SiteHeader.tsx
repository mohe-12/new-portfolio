import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { BrandLogo } from "./BrandLogo";
import { NAV } from "./data";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("home");

  const shouldReduceMotion = useReducedMotion();

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  // Close the mobile menu.
  const closeMenu = useCallback(() => {
    setOpen(false);
  }, []);

  // Scroll progress and active navigation tracking.
  useEffect(() => {
    let frameId = 0;

    const updateScrollState = () => {
      const scrollY = window.scrollY;

      const documentHeight = document.documentElement.scrollHeight;

      const viewportHeight = window.innerHeight;

      const maxScroll = documentHeight - viewportHeight;

      const nextProgress = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;

      let current = "home";

      for (const item of NAV) {
        const element = document.getElementById(item.id);

        if (element && element.getBoundingClientRect().top <= 160) {
          current = item.id;
        }
      }

      setProgress((previous) =>
        Math.abs(previous - nextProgress) > 0.002 ? nextProgress : previous,
      );

      setActive((previous) => (previous !== current ? current : previous));
    };

    const handleScroll = () => {
      if (frameId) return;

      frameId = window.requestAnimationFrame(() => {
        updateScrollState();
        frameId = 0;
      });
    };

    updateScrollState();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  // Lock background scrolling while the mobile menu is open.
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  // Focus management, keyboard navigation, and Escape handling.
  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        menuButtonRef.current?.focus();
        wasOpenRef.current = false;
      }

      return;
    }

    wasOpenRef.current = true;

    const menu = menuRef.current;

    if (!menu) return;

    // Move focus into the menu after it opens.
    const firstFocusable = menu.querySelector<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex="0"]',
    );

    firstFocusable?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = Array.from(
        menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex="0"]'),
      ).filter((element) => {
        return element.getClientRects().length > 0;
      });

      if (focusableElements.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];

      if (event.shiftKey) {
        if (document.activeElement === first || !menu.contains(document.activeElement)) {
          event.preventDefault();
          last?.focus();
        }
      } else {
        if (document.activeElement === last || !menu.contains(document.activeElement)) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, closeMenu]);

  // Close the mobile menu when entering desktop layout.
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        closeMenu();
      }
    };

    mediaQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      mediaQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, [closeMenu]);

  const motionTransition = shouldReduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 380, damping: 30 };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Scroll progress indicator */}
      <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-primary via-primary-glow to-accent motion-reduce:transition-none"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* Main navigation */}
      <div className="px-3 pt-3 sm:px-6 sm:pt-4">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-full border border-white/70 bg-white/95 px-3 py-2 text-[#103958] shadow-[0_14px_40px_rgba(16,57,88,0.16),0_2px_8px_rgba(16,57,88,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] ring-1 ring-[#103958]/5 backdrop-blur-2xl transition-[background-color,border-color,box-shadow] duration-300 motion-reduce:transition-none sm:gap-4 sm:px-5 sm:py-2.5"
        >
          {/* Brand logo */}
          <Link
            to="/"
            hash="home"
            onClick={closeMenu}
            className="group flex min-w-0 shrink-0 cursor-pointer items-center gap-2 pl-0.5 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 active:scale-[0.97]"
            aria-label="Mohammed Hasen — Back to top"
          >
            <BrandLogo className="h-7 w-auto transition-transform duration-300 motion-reduce:transition-none group-hover:scale-[1.03] sm:h-8 lg:h-9 [&_.stroke-primary]:stroke-primary" />
          </Link>

          {/* Desktop navigation */}
          <ul className="hidden items-center gap-0.5 rounded-full border border-border/60 bg-secondary/60 p-1 transition-colors duration-300 md:flex">
            {NAV.map((item) => {
              const isActive = active === item.id;

              return (
                <li key={item.id} className="relative">
                  <Link
                    to="/"
                    hash={item.id}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative z-10 block whitespace-nowrap rounded-full px-2.5 py-2 text-[11px] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 lg:px-3 lg:text-xs ${
                      isActive
                        ? "text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="header-active-pill"
                        transition={motionTransition}
                        className="absolute inset-0 -z-10 rounded-full bg-primary shadow-sm"
                      />
                    )}

                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Header actions */}
          <div className="flex shrink-0 items-center gap-2">
            {/* Desktop contact button */}
            <Link
              to="/"
              hash="contact"
              className="group relative hidden min-h-10 items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full bg-[#F2B632] px-4 py-2 text-xs font-bold text-[#103958] shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f5c34c] hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B632] focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none md:inline-flex lg:px-5 lg:text-sm"
            >
              <Sparkles className="size-3.5" />
              Let's talk
              <ArrowUpRight className="size-4 transition-transform duration-300 motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 motion-reduce:transition-none group-hover:translate-x-full"
              />
            </Link>

            {/* Mobile menu toggle */}
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((previous) => !previous)}
              className={`relative grid size-10 shrink-0 place-items-center rounded-full transition-all duration-200 active:scale-95 motion-reduce:transition-none md:hidden ${
                open
                  ? "bg-accent text-accent-foreground"
                  : "border border-border/70 bg-secondary/70 text-foreground hover:bg-secondary"
              }`}
            >
              <span className="relative block h-3.5 w-4.5">
                <span
                  className={`absolute left-0 h-0.5 w-full rounded-full bg-current transition-all duration-300 motion-reduce:transition-none ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />

                <span
                  className={`absolute left-0 top-1.5 h-0.5 rounded-full bg-current transition-all duration-300 motion-reduce:transition-none ${
                    open ? "w-0 opacity-0" : "w-3/4 opacity-100"
                  }`}
                />

                <span
                  className={`absolute left-0 h-0.5 w-full rounded-full bg-current transition-all duration-300 motion-reduce:transition-none ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile backdrop */}
      <button
        type="button"
        aria-label="Close navigation menu"
        tabIndex={open ? 0 : -1}
        onClick={closeMenu}
        className={`fixed inset-0 -z-10 cursor-default bg-foreground/30 backdrop-blur-sm transition-opacity duration-300 motion-reduce:transition-none md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile navigation dialog */}
      <div
        ref={menuRef}
        id="mobile-menu"
        role="dialog"
        aria-modal={open ? true : undefined}
        aria-label="Site navigation"
        aria-hidden={!open}
        className={`absolute inset-x-3 top-[4.75rem] origin-top overflow-hidden rounded-[1.5rem] border border-border/70 bg-card/95 text-card-foreground shadow-2xl shadow-foreground/10 backdrop-blur-2xl transition-all duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none sm:inset-x-auto sm:right-6 sm:w-[23rem] md:hidden ${
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible -translate-y-2 scale-95 opacity-0"
        }`}
      >
        {/* Decorative background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-14 size-44 rounded-full bg-primary-glow/15 blur-3xl"
        />

        <div className="relative max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain p-3">
          <p className="px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Navigation
          </p>

          {/* Mobile navigation links */}
          <ul className="space-y-1">
            {NAV.map((item, index) => {
              const isActive = active === item.id;

              return (
                <li key={item.id}>
                  <Link
                    to="/"
                    hash={item.id}
                    tabIndex={open ? 0 : -1}
                    onClick={closeMenu}
                    aria-current={isActive ? "location" : undefined}
                    className={`group flex min-h-12 items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-200 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset ${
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
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="min-w-0 flex-1 truncate font-display text-sm font-semibold">
                      {item.label}
                    </span>

                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="size-2 shrink-0 rounded-full bg-primary"
                      />
                    ) : (
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary motion-reduce:transition-none"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile contact button */}
          <div className="mt-2 border-t border-border/70 p-3 pt-4">
            <Link
              to="/"
              hash="contact"
              tabIndex={open ? 0 : -1}
              onClick={closeMenu}
              className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#F2B632] px-4 py-3 text-sm font-bold text-[#103958] shadow-soft transition hover:bg-[#f5c34c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B632] focus-visible:ring-offset-2 focus-visible:ring-offset-card active:scale-[0.98] motion-reduce:transition-none"
            >
              <Sparkles className="size-4" />
              Let's talk
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
