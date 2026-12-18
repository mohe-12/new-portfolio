import { Link } from "@tanstack/react-router";
import { ArrowRight, Code2, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { CONTACT } from "./data";

const heroProfile = "/hero-profile.webp";
const NAME_FONT = '"Bricolage Grotesque", "Segoe UI", system-ui, sans-serif';

const socials = [
  { href: CONTACT.github, label: "Visit my GitHub profile", icon: Github, external: true },
  { href: CONTACT.linkedin, label: "Visit my LinkedIn profile", icon: Linkedin, external: true },
  { href: `mailto:${CONTACT.email}`, label: "Send me an email", icon: Mail, external: false },
];

function HeroDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 80"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute h-20 w-28 stroke-current ${className}`}
    >
      <path
        d="M8 62c22-42 40-48 36-18-3 24 17 21 26-12 8-27 25-20 40 3"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="m98 22 13 13-17 5" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const entrance = (delay = 0) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 20 },
    animate: shouldReduceMotion ? false : { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: "easeOut" as const },
  });

  return (
    <section
      id="home"
      className="hero-section relative isolate overflow-hidden text-hero-foreground"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-48 size-[38rem] rounded-full border border-hero-border"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 size-[30rem] rounded-full bg-hero-cyan/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-32 size-2 rounded-full bg-accent"
      />

      <div className="hero-grid relative mx-auto max-w-7xl px-5 pb-8 pt-24 sm:px-8 sm:pt-28 lg:pb-10 lg:pt-32">
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1.05fr)_minmax(20rem,0.95fr)] lg:gap-12">
          <motion.div {...entrance()} className="relative z-10 min-w-0 text-center md:text-left">
            <div className="mb-5 flex items-center justify-center gap-4 md:hidden">
              <div className="size-20 overflow-hidden rounded-full border-2 border-accent bg-hero-panel shadow-soft">
                <img
                  src={heroProfile}
                  alt="Mohammed Hasen"
                  width={96}
                  height={109}
                  decoding="async"
                  className="size-full scale-110 object-cover object-top"
                />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-hero-muted">
                  2026 . Ethiopia
                </p>
                <p className="mt-1 text-sm font-semibold text-accent">Hello, I’m Mohammed</p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2.5 rounded-full border border-hero-border bg-hero-panel px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-hero-foreground backdrop-blur-md sm:text-xs">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              Available for work &amp; freelance
            </div>

            <p className="mt-6 hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-hero-muted md:flex">
              <span aria-hidden="true" className="h-px w-10 bg-accent" />
              Hello, I’m Mohammed
            </p>

            <h1
              style={{ fontFamily: NAME_FONT, fontWeight: 800 }}
              className="mt-3 text-[clamp(2.3rem,7.5vw,4.25rem)] leading-[0.98] tracking-[-0.035em] md:mt-4 md:border-l-4 md:border-accent md:pl-5"
            >
              <span className="block">Junior Full-Stack</span>
              <span className="block">
                Developer<span className="text-accent">.</span>
              </span>
              <span className="mt-2.5 block text-[0.42em] font-bold uppercase tracking-[0.16em] text-hero-muted">
                CSE Graduate · Web &amp; API Systems
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-7 text-hero-muted sm:text-base sm:leading-8 md:mx-0">
              I turn ideas into responsive web applications, dependable APIs, and practical digital
              experiences that are simple to use and built to grow.
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 min-[420px]:flex-row md:justify-start">
              <a
                href="/mohammed-resume.pdf"
                download="mohammed-resume.pdf"
                aria-label="Download Mohammed Hasen's CV"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-foreground shadow-soft transition duration-300 hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:transition-none"
              >
                <Download aria-hidden="true" className="size-4" />
                Download CV
              </a>
              <Link
                to="/"
                hash="projects"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-hero-border bg-hero-panel px-6 py-3 text-sm font-semibold text-hero-foreground backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:bg-hero-cyan/15 active:scale-[0.98] motion-reduce:transition-none"
              >
                View my work
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            </div>

            <div className="mt-7 flex items-center justify-center gap-3 md:justify-start">
              <p className="text-xs font-medium text-hero-muted">Let’s connect</p>
              <span aria-hidden="true" className="h-px w-6 bg-hero-border" />
              <div className="flex gap-2">
                {socials.map(({ href, label, icon: Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    aria-label={label}
                    className="grid size-10 place-items-center rounded-full border border-hero-border bg-hero-panel text-hero-foreground transition duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-accent-foreground motion-reduce:transition-none"
                  >
                    <Icon aria-hidden="true" className="size-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            {...entrance(0.15)}
            className="relative mx-auto hidden w-full max-w-[29rem] md:block"
          >
            <HeroDoodle className="-left-12 top-8 -rotate-12 text-accent" />
            <div className="relative aspect-[4/4.6]">
              <div
                aria-hidden="true"
                className="absolute inset-[13%] rounded-full border border-hero-border bg-gradient-to-br from-hero-cyan/40 via-hero-cyan/15 to-transparent"
              />
              <img
                src={heroProfile}
                alt="Mohammed Hasen, Junior Full-Stack Developer and Computer Science and Engineering graduate"
                width={1086}
                height={1233}
                fetchPriority="high"
                decoding="async"
                className="absolute inset-x-0 bottom-0 z-10 mx-auto h-[94%] w-full object-contain object-bottom drop-shadow-2xl"
              />

              <div className="absolute -left-4 bottom-14 z-20 flex items-center gap-3 rounded-2xl border border-hero-border bg-hero-panel p-3.5 text-hero-foreground shadow-soft backdrop-blur-xl xl:-left-12">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
                  <Code2 aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-hero-muted">
                    Full-stack focus
                  </p>
                  <p className="mt-1 text-sm font-bold">React · Node.js · Laravel</p>
                </div>
              </div>

              <div className="absolute -right-2 top-16 z-20 flex items-center gap-2 rounded-full border border-hero-border bg-hero-panel px-4 py-2.5 text-xs font-bold text-hero-foreground shadow-soft backdrop-blur-xl xl:-right-6">
                <Sparkles aria-hidden="true" className="size-4 text-accent" />
                CSE Graduate
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
