import { Button } from "@/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Server,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { WorkingProcess } from "@/components/site/WorkingProcess";
import { CONTACT } from "@/components/site/data";
import { FadeImg, Reveal } from "@/components/site/Reveal";
import { SectionEyebrow } from "@/components/site/SectionEyebrow";
import { ABOUT_STACK, PROJECTS, SERVICES, SKILLS } from "@/components/site/portfolio-data";
const heroProfile = "/hero-profile.webp";
const aboutProfile = "/about-picture.webp";

// Display typeface used only for the name in the hero
const NAME_FONT = '"Bricolage Grotesque", "Segoe UI", system-ui, sans-serif';

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mohammed Hasen | Portfolio" },
      {
        name: "description",
        content:
          "Mohammed Hasen turns real-world operational challenges into efficient, scalable and user-friendly software.",
      },
      { property: "og:title", content: "Mohammed Hasen — Full-Stack Developer" },
      {
        property: "og:description",
        content:
          "Projects, services and skills of Mohammed Hasen, full-stack developer from Ethiopia.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "preload",
        as: "image",
        href: heroProfile,
        type: "image/webp",
        fetchPriority: "high",
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,800&display=swap",
      },
    ],
  }),
  component: Index,
});

function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 60"
      fill="none"
      aria-hidden
      className={`pointer-events-none absolute h-14 w-28 stroke-current ${className}`}
    >
      <path
        d="M5 45 C 25 5, 40 5, 35 40 S 60 55, 70 20 S 95 10, 115 30"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SectionTitle({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-left sm:mb-14 sm:text-center">
      <SectionEyebrow className="text-primary">{eyebrow}</SectionEyebrow>

      <h2 className="mt-3 text-[1.75rem] font-bold leading-[1.12] tracking-[-0.025em] sm:mt-4 sm:text-3xl md:text-4xl">
        {title}
      </h2>

      {sub && (
        <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground sm:mx-auto sm:mt-4 sm:text-base">
          {sub}
        </p>
      )}
    </Reveal>
  );
}

function Index() {
  const [filter, setFilter] = useState("All");
  const shouldReduceMotion = useReducedMotion();
  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero */}
        <section
          id="home"
          className="hero-section relative isolate overflow-hidden text-white min-h-[100svh] md:min-h-0"
        >
          {/* Background decoration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 size-[28rem] rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-44 -left-32 size-[32rem] rounded-full bg-[#67B4DC]/10 blur-3xl"
          />

          <div className="hero-grid relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-5 pb-12 pt-24 sm:px-8 sm:pt-28 md:grid-cols-[1.08fr_0.92fr] md:gap-8 md:pb-16 lg:min-h-[44rem] lg:gap-16 lg:py-28">
            {/* Hero content */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="relative z-10 min-w-0 max-w-2xl text-center md:text-left"
            >
              {/* Availability */}
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.08] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-white/90 backdrop-blur-md sm:text-xs sm:tracking-[0.13em]">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#F2B632] opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-2 rounded-full bg-[#F2B632]" />
                </span>
                Available for opportunities
              </div>

              {/* Greeting */}
              <p className="mt-5 flex items-center justify-center gap-3 text-center text-[clamp(0.8rem,2.8vw,0.95rem)] font-semibold uppercase leading-tight tracking-[0.28em] text-white/85 md:mt-6 md:justify-start">
                <span aria-hidden="true" className="h-px w-8 bg-[#F2B632] sm:w-12" />
                Hello, I’m
                <span aria-hidden="true" className="h-px w-8 bg-[#F2B632] sm:w-12" />
              </p>

              {/* Name: solid + outlined, stacked */}
              <h1
                style={{ fontFamily: NAME_FONT, fontWeight: 800 }}
                className="mt-2 text-[clamp(3rem,15vw,4.5rem)] leading-[0.95] tracking-[-0.04em] md:mt-3 md:text-6xl lg:text-8xl"
              >
                <span className="block text-white">Mohammed</span>
                <span
                  className="block text-transparent"
                  style={{ WebkitTextStroke: "2px #F2B632" }}
                >
                  Hasen
                  <span style={{ WebkitTextStroke: "0" }} className="text-[#F2B632]">
                    .
                  </span>
                </span>
              </h1>

              {/* Roles: one line */}
              <p className="mt-6 flex justify-center md:justify-start">
                <span className="inline-flex max-w-full items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-white/[0.08] px-3 py-2 text-[clamp(0.68rem,3.3vw,1rem)] font-semibold backdrop-blur-sm sm:gap-3 sm:px-5 sm:py-2.5">
                  <span className="text-[#F2B632]">Full-Stack Developer</span>
                  <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-white/50" />
                  <span className="text-white">Computer Engineer</span>
                </span>
              </p>

              {/* Description */}
              <p className="mx-auto mt-5 max-w-xl text-[15px] leading-7 text-white/75 sm:text-base sm:leading-8 md:mx-0 lg:text-lg">
                I design and build modern web applications, reliable APIs, and scalable database
                solutions — turning complex requirements into practical, user-friendly digital
                experiences.
              </p>

              {/* CTA buttons */}
              <div className="mt-7 flex flex-col justify-center gap-3 sm:mt-8 min-[480px]:flex-row md:justify-start">
                <Link
                  to="/"
                  hash="projects"
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F2B632] px-6 py-3 text-sm font-bold text-[#103958] shadow-[0_16px_35px_-18px_rgba(242,182,50,0.9)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#f7c959] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B632] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--hero-deep)] min-[480px]:w-auto sm:text-base"
                >
                  Explore My Projects
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <a
                  href="/mohammed-resume.pdf"
                  download="mohammed-resume.pdf"
                  aria-label="Download Mohammed Hasen's CV"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.07] px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/15 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B632] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--hero-deep)] min-[480px]:w-auto sm:text-base"
                >
                  <Download className="size-4" />
                  Download CV
                </a>
              </div>
            </motion.div>

            {/* Profile image */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
              animate={shouldReduceMotion ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
              className="relative mx-auto w-full max-w-[14rem] min-[400px]:max-w-[17rem] sm:max-w-[23rem] md:max-w-[25rem] lg:max-w-[30rem]"
            >
              {/* Decorative glow */}
              <div
                aria-hidden="true"
                className="absolute -right-3 top-20 size-28 rounded-full bg-accent/25 blur-3xl sm:size-36"
              />

              {/* Image background */}
              <div className="relative isolate aspect-[3/4] overflow-hidden px-4 pt-5 sm:px-6 sm:pt-8">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-7 bottom-0 h-[78%] rounded-t-full border border-white/10 bg-gradient-to-b from-white/10 via-[#67B4DC]/20 to-[#F2B632]/20"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#104B83]/35 to-transparent"
                />

                <img
                  src={heroProfile}
                  alt="Mohammed Hasen, Full-Stack Developer and Computer Science and Engineering graduate"
                  width={600}
                  height={800}
                  fetchPriority="high"
                  decoding="async"
                  className="relative z-10 mx-auto block h-full w-full object-contain object-bottom drop-shadow-[0_24px_20px_rgba(15,35,70,0.16)]"
                />
              </div>

              {/* Projects badge */}
              <div className="absolute right-0 top-4 z-20 flex items-center gap-2 rounded-xl border border-white/15 bg-[#0A2D4B]/90 px-3 py-2.5 text-white shadow-xl backdrop-blur-xl sm:right-1 sm:top-10">
                <span className="grid size-9 place-items-center rounded-lg bg-[#F2B632] text-[#103958]">
                  <Layers className="size-4" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/70">
                    Projects
                  </p>
                  <p className="font-display text-xl font-bold leading-none">{PROJECTS.length}</p>
                </div>
              </div>

              {/* Floating development card */}
              <div className="absolute -left-2 bottom-12 z-20 hidden items-center gap-2.5 rounded-xl border border-white/45 bg-white/90 px-3 py-2.5 text-[#103958] shadow-soft backdrop-blur-xl xl:flex xl:-left-20 xl:bottom-16 xl:px-4">
                <span className="grid size-9 place-items-center rounded-lg bg-[#DCEFFA] text-[#104B83]">
                  <Code2 className="size-4" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#104B83]/70">
                    Building
                  </p>
                  <p className="mt-0.5 text-sm font-bold">Full-stack applications</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-24 overflow-x-clip px-6 py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
            <Reveal variant="left" className="relative mx-auto w-full max-w-md">
              <div
                aria-hidden="true"
                className="absolute inset-10 rounded-full bg-primary/10 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-dashed border-primary/25"
              />
              <div
                aria-hidden="true"
                className="absolute inset-3 rounded-full border border-accent/35"
              />
              <motion.div
                aria-hidden="true"
                className="absolute inset-0"
                animate={shouldReduceMotion ? false : { rotate: 360 }}
                transition={{ duration: 22, ease: "linear", repeat: Infinity }}
              >
                <span className="absolute left-1/2 top-0 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_18px_4px_color-mix(in_oklab,var(--primary)_40%,transparent)]" />
              </motion.div>
              <motion.div
                aria-hidden="true"
                className="absolute inset-3"
                animate={shouldReduceMotion ? false : { rotate: -360 }}
                transition={{ duration: 30, ease: "linear", repeat: Infinity }}
              >
                <span className="absolute right-0 top-1/2 h-3 w-3 translate-x-1/2 -translate-y-1/2 rounded-full bg-accent ring-4 ring-background shadow-[0_0_14px_3px_color-mix(in_oklab,var(--accent)_40%,transparent)]" />
              </motion.div>
              <motion.div
                className="absolute inset-6 overflow-hidden rounded-full border-4 border-background bg-accent shadow-2xl shadow-primary/15"
                animate={shouldReduceMotion ? false : { y: [0, -5, 0] }}
                transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
              >
                <FadeImg
                  src={aboutProfile}
                  alt="Mohammed Hasen"
                  width={800}
                  height={800}
                  className="absolute bottom-0 left-1/2 w-[90%] -translate-x-1/2"
                />
              </motion.div>
              <div className="aspect-square" />
            </Reveal>
            <Reveal variant="right" delay={120}>
              <SectionEyebrow className="text-left text-primary">About me</SectionEyebrow>
              <h2 className="mt-3 text-left text-[1.75rem] font-bold leading-[1.12] tracking-[-0.025em] sm:mt-4 sm:text-3xl md:text-4xl">
                Engineering solutions, not just <span className="text-primary">screens</span>
              </h2>
              <p className="mt-6 text-base leading-7 text-muted-foreground">
                I'm a <strong>Full Stack Developer</strong> and Computer Science and Engineering
                graduate from <strong>Bule Hora University</strong>. I enjoy building responsive web
                applications, developing backend solutions, and working with databases to solve
                practical problems. My experience includes developing frontend interfaces,
                collaborating with development teams, and deploying web projects. I'm continuously
                improving my skills in modern web technologies and software engineering.
              </p>
              <div className="mt-8">
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                  Education & Experience
                </p>
                <div className="relative ml-4 space-y-4 border-l border-primary/20 pl-6 sm:ml-5 sm:pl-7">
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
                    {...(shouldReduceMotion ? {} : { whileInView: { opacity: 1, x: 0 } })}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                    className="relative"
                  >
                    <motion.span
                      initial={shouldReduceMotion ? false : { scale: 0 }}
                      {...(shouldReduceMotion ? {} : { whileInView: { scale: 1 } })}
                      viewport={{ once: true }}
                      transition={{ delay: 0.12, type: "spring", stiffness: 260, damping: 18 }}
                      className="absolute -left-[42px] top-5 grid h-9 w-9 place-items-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-[0_0_24px_color-mix(in_oklab,var(--primary)_35%,transparent)] sm:-left-[46px]"
                    >
                      <GraduationCap className="h-4 w-4" />
                    </motion.span>
                    <div className="group rounded-2xl border border-accent/40 bg-accent/10 p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[0_18px_45px_-28px_color-mix(in_oklab,var(--primary)_65%,transparent)]">
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <span className="rounded-full border border-primary/15 bg-background/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                          Degree
                        </span>
                        <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_color-mix(in_oklab,var(--accent)_70%,transparent)]" />
                      </div>
                      <p className="font-semibold">B.Sc. in Computer Science and Engineering</p>
                      <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5" /> Bule Hora University, Ethiopia
                      </p>
                    </div>
                  </motion.div>
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
                    {...(shouldReduceMotion ? {} : { whileInView: { opacity: 1, x: 0 } })}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
                    className="relative"
                  >
                    <motion.span
                      initial={shouldReduceMotion ? false : { scale: 0 }}
                      {...(shouldReduceMotion ? {} : { whileInView: { scale: 1 } })}
                      viewport={{ once: true }}
                      transition={{ delay: 0.24, type: "spring", stiffness: 260, damping: 18 }}
                      className="absolute -left-[42px] top-5 grid h-9 w-9 place-items-center rounded-full border-4 border-background bg-accent text-accent-foreground sm:-left-[46px]"
                    >
                      <Code2 className="h-4 w-4" />
                    </motion.span>

                    <div className="group rounded-2xl border border-primary/25 bg-secondary p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_18px_45px_-28px_color-mix(in_oklab,var(--primary)_55%,transparent)]">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                        <span className="rounded-full border border-primary/15 bg-background/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                          Internship
                        </span>
                        <span className="text-xs font-medium text-muted-foreground">
                          Jul 2025 – Oct 2025
                        </span>
                      </div>

                      <p className="font-semibold">Web Development Intern</p>

                      <p className="mt-1 text-sm text-muted-foreground">
                        Madda Walabu University · College of Computing
                      </p>

                      <p className="mt-3 text-sm leading-6 text-muted-foreground">
                        Developed responsive frontend interfaces using Next.js, React, and Tailwind
                        CSS. Collaborated with a development team using Git and GitHub, tested
                        responsive layouts, documented work, and contributed to website deployment.
                      </p>
                    </div>
                  </motion.div>
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
                    {...(shouldReduceMotion ? {} : { whileInView: { opacity: 1, x: 0 } })}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.55, delay: 0.24, ease: "easeOut" }}
                    className="relative"
                  >
                    <motion.span
                      initial={shouldReduceMotion ? false : { scale: 0 }}
                      {...(shouldReduceMotion ? {} : { whileInView: { scale: 1 } })}
                      viewport={{ once: true }}
                      transition={{ delay: 0.36, type: "spring", stiffness: 260, damping: 18 }}
                      className="absolute -left-[42px] top-5 grid h-9 w-9 place-items-center rounded-full border-4 border-background bg-accent text-accent-foreground sm:-left-[46px]"
                    >
                      <Layers className="h-4 w-4" />
                    </motion.span>
                    <div className="group rounded-2xl border border-primary/25 bg-secondary p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_18px_45px_-28px_color-mix(in_oklab,var(--primary)_55%,transparent)]">
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <span className="rounded-full border border-primary/15 bg-background/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                          Continuous learning
                        </span>
                        <motion.span
                          animate={shouldReduceMotion ? false : { opacity: [0.45, 1, 0.45] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                          className="h-2 w-2 rounded-full bg-primary"
                        />
                      </div>
                      <p className="font-semibold">Turning knowledge into practical solutions</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Growing through real-world projects, scalable architecture, and modern
                        full-stack development.
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>
              <div className="mt-10 max-w-xl border-t border-border pt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                  Technologies I work with
                </p>
                <ul className="mt-4 flex flex-wrap items-center gap-2.5">
                  {ABOUT_STACK.map(({ name, slug }) => (
                    <li
                      key={name}
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-card-foreground transition hover:border-primary/40 hover:bg-primary/5"
                    >
                      {slug ? (
                        <img
                          src={`https://cdn.simpleicons.org/${slug}`}
                          alt=""
                          loading="lazy"
                          width={16}
                          height={16}
                          className="h-4 w-4"
                        />
                      ) : null}
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="relative scroll-mt-24 overflow-hidden px-6 py-24">
          <Squiggle className="right-[10%] top-12 hidden text-primary sm:block" />
          <span className="absolute left-[8%] top-10 hidden h-10 w-10 rounded-full border-4 border-accent/60 sm:block" />
          <div className="mx-auto max-w-6xl">
            <SectionTitle
              eyebrow="What I offer"
              title="Building digital solutions that work"
              sub="I develop modern web solutions that help individuals, businesses, and organizations solve practical problems."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map(({ I, t, d }, i) => (
                <Reveal key={t} variant="zoom" delay={i * 100}>
                  <div className="group h-full touch-manipulation rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 active:-translate-y-0.5 active:border-primary/40 active:shadow-xl active:shadow-primary/5">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <I aria-hidden="true" className="h-6 w-6" />
                    </div>

                    <h3 className="mt-6 text-lg font-semibold text-foreground">{t}</h3>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section
          id="projects"
          className="relative scroll-mt-24 overflow-hidden bg-muted px-6 py-24"
        >
          <Squiggle className="right-[12%] top-16 hidden text-foreground/70 sm:block" />
          <div className="mx-auto max-w-6xl">
            <SectionTitle
              eyebrow="Portfolio"
              title="Selected Projects"
              sub="Real products built for businesses, institutions and readers."
            />
            <ProjectTabs filter={filter} setFilter={setFilter} />
            <div className="grid gap-8 md:grid-cols-2">
              {PROJECTS.filter((p) => filter === "All" || p.category === filter).map((p, i) => (
                <Reveal key={`${filter}-${p.n}`} delay={(i % 2) * 120}>
                  <article className="group h-full overflow-hidden rounded-3xl border border-border bg-card touch-manipulation transition duration-300 hover:-translate-y-1.5 hover:shadow-glow focus-within:-translate-y-1.5 focus-within:shadow-glow active:-translate-y-0.5 active:shadow-glow">
                    <div className="relative overflow-hidden">
                      <FadeImg
                        src={p.img}
                        alt={`${p.title} preview`}
                        width={1200}
                        height={800}
                        className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5 sm:p-7">
                      <div className="mb-5 flex items-center justify-between gap-3">
                        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground sm:text-sm">
                          <span className="font-display text-sm font-bold tabular-nums tracking-normal text-primary sm:text-base">
                            {p.n}.
                          </span>
                          <span>{p.category}</span>
                        </p>

                        <span
                          aria-label={`Project status: ${p.status}`}
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-wide transition-colors sm:px-3 sm:text-xs ${
                            p.status === "Completed"
                              ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                              : "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`size-1.5 rounded-full ${
                              p.status === "Completed" ? "bg-emerald-500" : "bg-amber-500"
                            }`}
                          />
                          {p.status}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold">{p.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {p.stack.map((s) => (
                          <span
                            key={s}
                            className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                      <div className="mt-6 flex flex-wrap gap-3">
                        {p.live ? (
                          <a
                            href={p.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex touch-manipulation items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary-glow active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                          >
                            Live Demo
                            <ExternalLink aria-hidden="true" className="h-4 w-4" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center rounded-lg bg-muted px-4 py-2.5 text-sm font-medium text-muted-foreground">
                            Demo coming soon
                          </span>
                        )}
                        {p.repo && (
                          <a
                            href={p.repo}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex touch-manipulation items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-semibold hover:border-primary hover:text-primary active:scale-[0.98] active:border-primary active:text-primary"
                          >
                            <Github className="h-4 w-4" /> GitHub
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-24 bg-background px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <SectionTitle
              eyebrow="Technical Expertise"
              title="Technologies & Tools"
              sub="The technologies and tools I use to build responsive web applications and practical software solutions."
            />
            <div className="grid gap-6 md:grid-cols-2">
              {SKILLS.map((g, gi) => (
                <Reveal
                  key={g.g}
                  delay={(gi % 2) * 120}
                  className="rounded-3xl border border-border bg-card p-7"
                >
                  <h3 className="font-semibold">{g.g}</h3>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {g.items.map(([name, slug]) => (
                      <span
                        key={name}
                        className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-3.5 py-2 text-sm font-medium transition hover:-translate-y-0.5 hover:border-primary hover:text-primary"
                      >
                        {slug ? (
                          <img
                            src={`https://cdn.simpleicons.org/${slug}`}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            width={16}
                            height={16}
                            className="h-4 w-4"
                          />
                        ) : (
                          <Server className="h-4 w-4 text-primary" />
                        )}
                        {name}
                      </span>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <WorkingProcess />
        <TalkBanner />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}

function ProjectTabs({ filter, setFilter }: { filter: string; setFilter: (f: string) => void }) {
  const filters = ["All", "Frontend", "Full-Stack", "Portfolio"];

  return (
    <div className="-mt-6 mb-10 flex justify-center">
      <div className="flex w-full max-w-full items-center gap-1.5 overflow-x-auto rounded-2xl border border-border p-1.5 sm:w-fit sm:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {filters.map((f) => {
          const active = filter === f;

          return (
            <Button
              key={f}
              variant="ghost"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-300 ${
                active
                  ? "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 hover:text-primary-foreground"
                  : "text-muted-foreground hover:bg-background hover:text-foreground"
              }`}
            >
              {f}
            </Button>
          );
        })}
      </div>
    </div>
  );
}

function TalkBanner() {
  return (
    <section className="bg-hero relative overflow-hidden text-white">
      <div className="grid-dots absolute inset-0 opacity-50" />
      <Squiggle className="left-[45%] top-1/2 hidden text-white/70 md:block" />
      <Reveal className="relative mx-auto grid max-w-6xl items-end gap-6 px-6 pt-16 md:grid-cols-2">
        <div className="pb-10 sm:pb-16">
          <span className="mb-4 block h-3 w-3 rounded-full bg-accent" />
          <h2 className="mt-3 text-left text-[1.75rem] font-bold leading-[1.12] tracking-[-0.025em] sm:mt-4 sm:text-3xl md:text-4xl">
            Got a project?
            <br />
            Let's talk
          </h2>
          <p className="mt-4 max-w-md text-white/80">
            From a first idea to a finished product, I'd love to help you build it.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              to="/"
              hash="contact"
              className="group inline-flex w-full touch-manipulation items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-accent-foreground transition hover:-translate-y-0.5 active:scale-[0.97] sm:w-auto sm:px-7 sm:py-3.5"
            >
              Contact me
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href="/mohammed-resume.pdf"
              download="mohammed-resume.pdf"
              className="group inline-flex w-full touch-manipulation items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-[#104B83] active:scale-[0.97] sm:w-auto sm:px-7 sm:py-3.5"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </div>
        </div>

        <div className="relative hidden justify-center md:flex">
          <div className="absolute bottom-0 h-[70%] w-[70%] rounded-t-full bg-primary-foreground/15" />
          <FadeImg src={heroProfile} alt="" width={600} height={800} className="relative w-72" />
        </div>
      </Reveal>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();

    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);

    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      "Project inquiry from " + form.name,
    )}&body=${body}`;
  };

  const input =
    "min-h-12 w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground outline-none transition-colors duration-200 focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15 focus-visible:outline-none motion-reduce:transition-none";

  return (
    <section id="contact" className="scroll-mt-24 overflow-x-clip px-4 py-16 sm:px-6 sm:py-24">
      <div className="bg-hero relative mx-auto grid max-w-6xl gap-10 overflow-hidden rounded-[2rem] p-6 text-white sm:rounded-[2.5rem] sm:p-10 md:grid-cols-2 md:items-center lg:p-14">
        {/* Background */}
        <div className="grid-dots absolute inset-0 opacity-40" />

        {/* Contact information */}
        <Reveal variant="left" className="relative">
          <SectionEyebrow className="text-left text-accent">Get in Touch</SectionEyebrow>

          <h2 className="mt-3 text-left text-3xl font-bold leading-tight tracking-tight sm:mt-4 sm:text-4xl lg:text-5xl">
            Let's Build Something Meaningful Together.
          </h2>

          <p className="mt-4 max-w-md text-base leading-7 text-white/80 sm:text-[17px] sm:leading-8">
            Have a project idea, a development opportunity, or a question? I'd be happy to hear from
            you. Let's discuss how we can bring your ideas to life.
          </p>

          {/* Contact links */}
          <ul className="mt-8 space-y-4">
            {[
              { I: Mail, v: CONTACT.email, h: `mailto:${CONTACT.email}` },
              {
                I: Phone,
                v: CONTACT.phone,
                h: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
              },
              {
                I: Linkedin,
                v: "LinkedIn profile",
                h: CONTACT.linkedin,
              },
            ].map(({ I, v, h }) => (
              <li key={v}>
                <a
                  href={h}
                  target={h.startsWith("mailto:") || h.startsWith("tel:") ? undefined : "_blank"}
                  rel={h.startsWith("mailto:") || h.startsWith("tel:") ? undefined : "noreferrer"}
                  className="group flex min-w-0 touch-manipulation items-center gap-3 font-medium transition-colors duration-300 hover:text-accent active:text-accent"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 bg-white/10 transition-all duration-300 group-hover:border-accent/40 group-hover:bg-accent/15">
                    <I className="h-5 w-5" />
                  </span>

                  <span className="min-w-0 break-words">{v}</span>

                  <ArrowUpRight className="h-4 w-4 shrink-0 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Contact form */}
        <Reveal variant="right" delay={120} className="relative">
          <form
            onSubmit={onSubmit}
            className="relative space-y-5 overflow-hidden rounded-3xl border border-border/60 bg-card p-5 text-card-foreground shadow-soft sm:p-7 md:p-8"
          >
            {/* Form heading */}
            <div className="mb-2">
              <h3 className="mt-2 text-2xl font-bold tracking-tight">Send me a message</h3>

              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Fill out the form below and let's discuss your next project.
              </p>
            </div>

            {/* Name */}
            <div className="space-y-2">
              <label htmlFor="contact-name" className="text-sm font-medium">
                Your name
              </label>

              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                minLength={2}
                maxLength={80}
                placeholder="Your name"
                className={input}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label htmlFor="contact-email" className="text-sm font-medium">
                Email address
              </label>

              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                placeholder="you@example.com"
                className={input}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label htmlFor="contact-message" className="text-sm font-medium">
                Project details
              </label>

              <textarea
                id="contact-message"
                name="message"
                required
                minLength={10}
                maxLength={5000}
                rows={5}
                placeholder="Tell me about your project, goals, or ideas..."
                className={`${input} min-h-36 resize-y`}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            {/* Submit */}
            <Button
              type="submit"
              className="group flex min-h-12 min-w-0 items-center gap-3 rounded-xl font-medium transition-colors duration-200 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#103958]"
            >
              Send message
              <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>

            <p className="text-center text-xs leading-relaxed text-muted-foreground">
              Your message will open in your email application.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
