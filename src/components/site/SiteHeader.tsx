import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { BrandLogo } from "./BrandLogo";
import { CONTACT, NAV } from "./data";

// Same display face as the hero name (loaded in the route's head links).
const DISPLAY_FONT = '"Bricolage Grotesque", "Segoe UI", system-ui, sans-serif';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex="0"]';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  const shouldReduceMotion = useReducedMotion();

  const headerRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  const closeMenu = useCallback(() => setOpen(false), []);

  // Scroll progress, "scrolled" state and active section tracking.
  useEffect(() => {
    let frameId = 0;

    const update = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;

      let current = "home";
      for (const item of NAV) {
        const element = document.getElementById(item.id);
        if (element && element.getBoundingClientRect().top <= 160) current = item.id;
      }

      setScrolled(scrollY > 24);
      setProgress((prev) => (Math.abs(prev - nextProgress) > 0.002 ? nextProgress : prev));
      setActive((prev) => (prev !== current ? current : prev));
    };

    const onScroll = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        update();
        frameId = 0;
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  // Lock background scrolling while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Focus management, focus trap and Escape handling.
  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        menuButtonRef.current?.focus();
        wasOpenRef.current = false;
      }
      return;
    }

    wasOpenRef.current = true;

    overlayRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== "Tab") return;

      const header = headerRef.current;
      if (!header) return;

      // Trap focus across the whole header (logo, toggle and overlay links).
      const items = Array.from(header.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.getClientRects().length > 0,
      );
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;

      if (event.shiftKey && (current === first || !header.contains(current))) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && (current === last || !header.contains(current))) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, closeMenu]);

  // Close the mobile menu when entering the desktop layout.
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) closeMenu();
    };
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, [closeMenu]);

  const pillTransition = shouldReduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 380, damping: 30 };

  // Transparent over the hero, solid glass once the page scrolls.
  const solid = scrolled && !open;

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)]">
      {/* Bar background (fades in on scroll) */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 border-b transition-all duration-300 motion-reduce:transition-none ${
          solid
            ? "border-white/10 bg-[#0A2D4B]/85 shadow-[0_12px_30px_-18px_rgba(5,20,40,0.8)] backdrop-blur-xl"
            : "border-transparent bg-gradient-to-b from-[#0A2D4B]/70 to-transparent"
        }`}
      />

      <nav
        aria-label="Primary navigation"
        className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[4.5rem] sm:px-8"
      >
        <Link
          to="/"
          hash="home"
          onClick={closeMenu}
          aria-label="Mohammed Hasen — Back to top"
          className="group flex shrink-0 touch-manipulation items-center rounded-lg py-1 transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B632] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A2D4B] active:scale-[0.97] motion-reduce:transition-none"
        >
          <BrandLogo className="h-10 w-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] sm:h-12" />
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => {
            const isActive = active === item.id;

            return (
              <li key={item.id} className="relative">
                <Link
                  to="/"
                  hash={item.id}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative block whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B632] motion-reduce:transition-none ${
                    isActive ? "text-white" : "text-white/65 hover:text-white"
                  }`}
                >
                  {item.label}

                  {isActive && (
                    <motion.span
                      layoutId="header-underline"
                      transition={pillTransition}
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-[#F2B632]"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            to="/"
            hash="contact"
            className="group hidden min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#F2B632] px-5 py-2 text-sm font-bold text-[#103958] shadow-[0_14px_30px_-16px_rgba(242,182,50,0.9)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#f7c959] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B632] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A2D4B] active:scale-[0.97] motion-reduce:transition-none md:inline-flex"
          >
            Let's talk
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </Link>

          {/* Mobile menu toggle */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((prev) => !prev)}
            className={`relative grid size-11 shrink-0 touch-manipulation place-items-center rounded-full border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B632] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A2D4B] active:scale-95 motion-reduce:transition-none md:hidden ${
              open
                ? "border-[#F2B632] bg-[#F2B632] text-[#103958]"
                : "border-white/25 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
            }`}
          >
            <span className="relative block h-[14px] w-[18px]">
              <span
                className={`absolute left-0 h-0.5 w-full rounded-full bg-current transition-all duration-300 motion-reduce:transition-none ${
                  open ? "top-[6px] rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-[6px] h-0.5 rounded-full bg-current transition-all duration-300 motion-reduce:transition-none ${
                  open ? "w-0 opacity-0" : "w-3/4 opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-full rounded-full bg-current transition-all duration-300 motion-reduce:transition-none ${
                  open ? "top-[6px] -rotate-45" : "top-[12px]"
                }`}
              />
            </span>
          </button>
        </div>

        {/* Scroll progress, sits on the bar's bottom edge */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-transparent">
          <div
            className="h-full bg-gradient-to-r from-[#67B4DC] to-[#F2B632]"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </nav>

      {/* Mobile full-screen menu */}
      <div
        ref={overlayRef}
        id="mobile-menu"
        role="dialog"
        aria-modal={open ? true : undefined}
        aria-label="Site navigation"
        aria-hidden={!open}
        className={`fixed inset-0 -z-10 flex flex-col overflow-y-auto overscroll-contain bg-[#0A2D4B] px-5 pb-[calc(env(safe-area-inset-bottom)+1.5rem)] pt-[calc(env(safe-area-inset-top)+5.5rem)] text-white transition-[opacity,visibility] duration-300 motion-reduce:transition-none sm:px-8 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        {/* Decorative glow and ring (echoes the hero) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-32 size-[28rem] rounded-full bg-[#67B4DC]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-20 size-80 rounded-full border border-white/10"
        />

        <ul className="relative">
          {NAV.map((item, index) => {
            const isActive = active === item.id;

            return (
              <li
                key={item.id}
                style={{ transitionDelay: open ? `${80 + index * 50}ms` : "0ms" }}
                className={`border-b border-white/10 transition-all duration-500 ease-out motion-reduce:transition-none ${
                  open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                <Link
                  to="/"
                  hash={item.id}
                  onClick={closeMenu}
                  aria-current={isActive ? "location" : undefined}
                  className="group flex min-h-16 items-center justify-between gap-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B632] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A2D4B]"
                >
                  <span
                    style={{ fontFamily: DISPLAY_FONT }}
                    className={`text-[clamp(1.9rem,9vw,2.75rem)] font-extrabold leading-none tracking-[-0.03em] transition-colors duration-200 motion-reduce:transition-none ${
                      isActive ? "text-[#F2B632]" : "text-white group-hover:text-[#F2B632]"
                    }`}
                  >
                    {item.label}
                  </span>

                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="size-2.5 shrink-0 rounded-full bg-[#F2B632] shadow-[0_0_14px_2px_rgba(242,182,50,0.6)]"
                    />
                  ) : (
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-6 shrink-0 text-white/40 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F2B632] motion-reduce:transition-none"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Contact */}
        <div
          style={{ transitionDelay: open ? `${80 + NAV.length * 50}ms` : "0ms" }}
          className={`relative mt-auto pt-8 transition-all duration-500 ease-out motion-reduce:transition-none ${
            open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <Link
            to="/"
            hash="contact"
            onClick={closeMenu}
            className="flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#F2B632] px-5 py-3 text-base font-bold text-[#103958] shadow-[0_16px_35px_-18px_rgba(242,182,50,0.9)] transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B632] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A2D4B] motion-reduce:transition-none"
          >
            Let's talk
            <ArrowUpRight className="size-5" />
          </Link>

          <a
            href={`mailto:${CONTACT.email}`}
            onClick={closeMenu}
            className="mt-4 flex min-h-11 items-center justify-center gap-2 break-all text-sm font-medium text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B632]"
          >
            <Mail aria-hidden="true" className="size-4 shrink-0" />
            {CONTACT.email}
          </a>
        </div>
      </div>
    </header>
  );
}
