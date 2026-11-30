import { Button } from "@/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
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

function SectionTitle({
  eyebrow,
  title,
  sub,
  headingId,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  headingId: string;
}) {
  return (
    <Reveal className="mx-auto mb-10 max-w-2xl text-left sm:mb-14 sm:text-center">
      <SectionEyebrow className="text-primary">{eyebrow}</SectionEyebrow>

      <h2
        id={headingId}
        className="mt-3 text-[1.75rem] font-bold leading-[1.12] tracking-[-0.025em] sm:mt-4 sm:text-3xl md:text-4xl"
      >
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
          aria-labelledby="hero-heading"
          className="bg-hero relative overflow-hidden text-primary-foreground"
        >
          {/* Dot grid with radial vignette mask so edges dissolve softly */}
          <div
            aria-hidden="true"
            className="grid-dots pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_85%_80%_at_50%_35%,#000_55%,transparent_100%)]"
          />

          {/* Ambient atmospheric glow behind portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-16 h-[28rem] w-[28rem] rounded-full bg-primary-glow/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
          />

          <Squiggle className="right-[8%] top-28 hidden text-primary-foreground/70 md:block" />
          <Squiggle className="left-[42%] top-40 hidden text-primary-foreground/45 md:block" />

          <div className="relative mx-auto grid max-w-6xl items-end gap-8 px-6 pt-28 sm:gap-12 sm:pt-32 md:pt-36 lg:grid-cols-[1.18fr_0.82fr]">
            {/* Left Column: Copy & CTAs */}
            <div className="animate-rise pb-4 sm:pb-10 md:pb-16 lg:pb-20">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] shadow-sm backdrop-blur-md sm:text-[13px]">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Available for new opportunities
              </div>

              <h1
                id="hero-heading"
                className="mt-6 text-balance font-display text-[clamp(1.85rem,6.4vw,2.65rem)] font-extrabold leading-[1.12] tracking-[-0.03em] sm:mt-7 sm:text-[clamp(2.5rem,6.6vw,4.5rem)] sm:leading-[1.05] sm:tracking-[-0.035em] lg:text-[clamp(2.75rem,4.4vw,3.50rem)] lg:leading-[1.07]"
              >
                <span className="block">Full-Stack Developer</span>
                <span className="block">
                  &amp; <span className="text-brand-gradient">Computer Engineer</span>
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/80 md:text-lg">
                Hi, I&apos;m{" "}
                <span className="font-semibold text-primary-foreground">Mohammed Hasen</span>. I
                turn real-world operational challenges into efficient, scalable, and user-friendly
                solutions from databases and APIs to the last pixel of the interface.
              </p>

              {/* Primary & Secondary Actions */}
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <Link
                  to="/"
                  hash="projects"
                  className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-accent-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                >
                  View my work
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                </Link>

                <Link
                  to="/"
                  hash="contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-7 py-3.5 text-base font-semibold backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-foreground/60 hover:bg-primary-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                >
                  <Mail className="h-4 w-4" />
                  Let&apos;s talk
                </Link>
              </div>

              {/* Trust / Availability Micro-bar */}
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-primary-foreground/15 pt-5 text-sm text-primary-foreground/75">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 shrink-0 text-accent" />
                  Freelance &amp; Full-time
                </span>
                <span className="hidden h-1 w-1 rounded-full bg-primary-foreground/30 sm:inline-block" />
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 shrink-0 text-accent" />
                  End-to-End Architecture
                </span>
              </div>
            </div>

            {/* Right Column: Portrait & Floating Bento Badges */}
            <div className="relative mx-auto flex w-full max-w-md justify-center lg:max-w-none">
              {/* Arch Backdrop with subtle inner highlight */}
              <div
                aria-hidden="true"
                className="animate-fade-soft absolute bottom-0 h-[76%] w-[88%] rounded-t-full bg-gradient-to-b from-accent via-accent to-accent/85 shadow-glow ring-1 ring-white/25"
              />

              <img
                src={heroProfile}
                alt="Mohammed Hasen"
                width={600}
                height={800}
                fetchPriority="high"
                decoding="async"
                className="animate-rise-in relative z-10 w-full object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.28)] [animation-delay:150ms]"
              />

              {/* Floating Metric Card */}
              <div className="glass animate-float absolute right-0 top-10 z-20 rounded-2xl border border-white/25 px-4 py-3 text-foreground shadow-soft backdrop-blur-xl transition-transform duration-300 hover:scale-105 sm:right-2 sm:top-16 md:right-0">
                <div className="flex items-baseline gap-1">
                  <p className="font-display text-2xl font-extrabold tracking-tight text-primary">
                    4+
                  </p>
                  <span className="inline-block size-1.5 rounded-full bg-accent" />
                </div>
                <p className="text-xs font-medium text-muted-foreground">Projects built</p>
              </div>

              {/* Floating Stack Card */}
              <div className="glass animate-float absolute bottom-12 left-0 z-20 rounded-2xl border border-white/25 px-4 py-3 text-foreground shadow-soft backdrop-blur-xl transition-transform duration-300 hover:scale-105 sm:bottom-16 [animation-delay:1.5s]">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <span className="grid size-6 place-items-center rounded-lg bg-primary/15 text-primary">
                    <Code2 className="h-3.5 w-3.5" />
                  </span>
                  Full-Stack
                </p>
                <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                  React · Node · Next
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="scroll-mt-24 overflow-x-clip px-6 py-16 sm:py-24"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-10 sm:gap-14 md:grid-cols-2">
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
              <h2
                id="about-heading"
                className="mt-3 text-left text-[1.75rem] font-bold leading-[1.12] tracking-[-0.025em] sm:mt-4 sm:text-3xl md:text-4xl"
              >
                Engineering solutions, not just <span className="text-primary">screens</span>
              </h2>
              <p className="mt-6 text-[15px] leading-7 text-muted-foreground sm:text-base">
                I&apos;m a <span className="font-semibold text-foreground">software developer</span>{" "}
                with practical{" "}
                <span className="font-semibold text-foreground">full-stack experience</span>{" "}
                building real products for organizations, from corporate websites to university
                management systems. I focus on reliable digital solutions through scalable
                architecture, maintainable code, and modern web technologies.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex gap-4 rounded-2xl border border-accent/40 bg-accent/10 p-5">
                  <GraduationCap className="h-6 w-6 shrink-0 text-primary" />
                  <div>
                    <p className="font-semibold">B.Sc. in Computer Science and Engineering</p>
                    <p className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" /> Bule Hora University, Ethiopia
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 rounded-2xl border border-primary/25 bg-secondary p-5">
                  <Layers className="h-6 w-6 shrink-0 text-accent" />
                  <div>
                    <p className="font-semibold">Practical full-stack development</p>
                    <p className="text-sm text-muted-foreground">
                      Interest in scalable architecture and maintainable code.
                    </p>
                  </div>
                </div>
                <div className="mt-10 max-w-xl border-t border-border pt-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                    Working daily with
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
              </div>
            </Reveal>
          </div>
        </section>

        {/* Services */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="relative scroll-mt-24 overflow-hidden px-6 py-16 sm:py-24"
        >
          <Squiggle className="right-[10%] top-12 text-primary max-sm:hidden" />
          <span
            aria-hidden="true"
            className="absolute left-[8%] top-10 h-10 w-10 rounded-full border-4 border-accent/60 max-sm:hidden"
          />
          <div className="mx-auto max-w-6xl">
            <SectionTitle
              eyebrow="What I Do"
              title="What I Can Do for You"
              headingId="services-heading"
            />
            <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map(({ I, t, d }, i) => (
                <Reveal key={t} variant="zoom" delay={i * 100}>
                  <div
                    className={`group h-full rounded-3xl border p-5 transition duration-300 hover:-translate-y-1 hover:bg-primary hover:text-primary-foreground hover:shadow-glow sm:p-7 ${i === 1 ? "border-primary bg-primary text-primary-foreground shadow-glow" : "border-border bg-card"}`}
                  >
                    <div
                      className={`grid h-12 w-12 place-items-center rounded-2xl transition group-hover:bg-primary-foreground/15 group-hover:text-primary-foreground sm:h-14 sm:w-14 ${i === 1 ? "bg-primary-foreground/15" : "bg-secondary text-primary"}`}
                    >
                      <I className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold sm:mt-6">{t}</h3>
                    <p
                      className={`mt-2 text-[15px] group-hover:text-primary-foreground/80 sm:text-sm ${i === 1 ? "text-primary-foreground/80" : "text-muted-foreground"}`}
                    >
                      {d}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="relative scroll-mt-24 overflow-hidden bg-muted px-6 py-16 sm:py-24"
        >
          <Squiggle className="right-[12%] top-16 text-foreground/70 max-sm:hidden" />
          <div className="mx-auto max-w-6xl">
            <SectionTitle
              eyebrow="My Work"
              title="Selected Projects"
              sub="Real products built for businesses, institutions and readers."
              headingId="projects-heading"
            />
            <ProjectTabs filter={filter} setFilter={setFilter} />
            <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
              {PROJECTS.filter((p) => filter === "All" || p.category === filter).map((p, i) => (
                <Reveal key={`${filter}-${p.n}`} delay={(i % 2) * 120}>
                  <article className="group h-full overflow-hidden rounded-3xl border border-border bg-card transition duration-300 hover:-translate-y-1.5 hover:shadow-glow">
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
                      <div className="mb-4 flex items-center justify-between gap-3">
                        <p className="inline-flex items-baseline gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                          Project
                          <span className="font-display text-sm font-bold tabular-nums tracking-normal text-primary">
                            {p.n}
                          </span>
                        </p>
                        <span
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                            p.status === "Completed"
                              ? "border-primary/15 bg-primary/10 text-primary"
                              : "border-accent/40 bg-accent/20 text-accent-foreground"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 rounded-full ${
                              p.status === "Completed" ? "bg-primary" : "bg-accent-foreground"
                            }`}
                          />
                          {p.status}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold">{p.title}</h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground sm:text-sm">
                        {p.desc}
                      </p>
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
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                          >
                            Live Demo <ExternalLink className="h-4 w-4" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-2 rounded-full bg-muted px-5 py-2.5 text-sm font-medium text-muted-foreground">
                            Live Demo
                          </span>
                        )}
                        {p.repo && (
                          <a
                            href={p.repo}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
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
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="scroll-mt-24 bg-muted px-6 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <SectionTitle
              eyebrow="My Toolkit"
              title="Technologies I Work With"
              headingId="skills-heading"
            />
            <ul className="grid gap-6 md:grid-cols-2">
              {SKILLS.map((g, gi) => (
                <li key={g.g}>
                  <Reveal
                    delay={(gi % 2) * 120}
                    className="h-full rounded-3xl border border-border bg-card p-5 sm:p-7"
                  >
                    <h3 className="font-semibold">{g.g}</h3>
                    <ul className="mt-5 flex flex-wrap gap-3">
                      {g.items.map(([name, slug]) => (
                        <li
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
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </li>
              ))}
            </ul>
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
      <div
        role="group"
        aria-label="Filter projects"
        className="flex w-full max-w-full flex-wrap items-center justify-center gap-1.5 bg-muted/40 p-1.5 sm:w-fit"
      >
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
    <section
      aria-labelledby="talk-banner-heading"
      className="bg-hero relative overflow-hidden text-primary-foreground"
    >
      <div className="grid-dots absolute inset-0 opacity-50" />
      <Squiggle className="left-[45%] top-1/2 hidden text-primary-foreground/70 md:block" />
      <Reveal className="relative mx-auto grid max-w-6xl items-end gap-6 px-6 pt-16 max-sm:pt-12 md:grid-cols-2">
        <div className="pb-16 max-sm:pb-12">
          <span className="mb-4 block h-3 w-3 rounded-full bg-accent" />
          <h2
            id="talk-banner-heading"
            className="mt-3 text-left text-[1.75rem] font-bold leading-[1.12] tracking-[-0.025em] sm:mt-4 sm:text-3xl md:text-4xl"
          >
            Got a project?
            <br />
            Let's talk
          </h2>
          <p className="mt-4 max-w-md text-primary-foreground/80">
            From a first idea to a finished product, I'd love to help you build it.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              to="/"
              hash="contact"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 font-semibold text-accent-foreground transition hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary sm:w-auto"
            >
              Contact me
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href="/mohammed-resume.pdf"
              download="mohammed-resume.pdf"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary-foreground/30 px-7 py-3.5 font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-primary-foreground hover:text-primary active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary sm:w-auto"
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
    "w-full rounded-xl border border-border bg-background/80 px-4 py-3.5 text-base text-foreground placeholder:text-muted-foreground/70 outline-none transition-all duration-300 focus:border-primary focus:ring-4 focus:ring-primary/10 sm:text-sm";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 overflow-x-clip px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="bg-hero relative mx-auto grid w-full min-w-0 max-w-6xl gap-10 overflow-hidden rounded-[2rem] p-5 text-primary-foreground max-sm:gap-8 sm:rounded-[2.5rem] sm:p-10 md:grid-cols-2 md:items-center lg:p-14">
        {/* Background */}
        <div className="grid-dots absolute inset-0 opacity-40" />

        {/* Contact information */}
        <Reveal variant="left" className="relative min-w-0">
          <SectionEyebrow className="text-left text-accent">Let's Connect</SectionEyebrow>

          <h2
            id="contact-heading"
            className="mt-3 text-left text-[1.75rem] font-bold leading-[1.12] tracking-[-0.025em] sm:mt-4 sm:text-3xl md:text-4xl"
          >
            Let's Create Something Amazing!
          </h2>

          <p className="mt-5 max-w-md leading-relaxed text-primary-foreground/80">
            Have a project, a role or an idea? Send a message and I'll get back to you.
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
                  className="group flex min-w-0 items-center gap-3 font-medium transition-colors duration-300 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-primary-foreground/10 bg-primary-foreground/10 transition-all duration-300 group-hover:border-accent/40 group-hover:bg-accent/15">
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
        <Reveal variant="right" delay={120} className="relative min-w-0">
          <form
            onSubmit={onSubmit}
            aria-labelledby="contact-form-heading"
            aria-describedby="contact-form-instructions contact-mailto-note"
            className="relative w-full min-w-0 space-y-4 overflow-hidden rounded-3xl border border-border/60 bg-card p-4 text-card-foreground shadow-soft sm:space-y-5 sm:p-7 md:p-8"
          >
            {/* Form heading */}
            <div className="mb-2">
              <h3
                id="contact-form-heading"
                className="mt-2 text-xl font-bold tracking-tight sm:text-2xl"
              >
                Send me a message
              </h3>

              <p
                id="contact-form-instructions"
                className="mt-2 text-sm leading-relaxed text-muted-foreground"
              >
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
                autoComplete="name"
                required
                placeholder="John Doe"
                className={input}
                value={form.name}
                onChange={(e) => setForm((current) => ({ ...current, name: e.target.value }))}
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label htmlFor="contact-email" className="text-sm font-medium">
                Email address
              </label>

              <input
                id="contact-email"
                autoComplete="email"
                required
                type="email"
                placeholder="you@example.com"
                className={input}
                value={form.email}
                onChange={(e) => setForm((current) => ({ ...current, email: e.target.value }))}
              />
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label htmlFor="contact-message" className="text-sm font-medium">
                Project details
              </label>

              <textarea
                id="contact-message"
                required
                rows={5}
                placeholder="Tell me about your project, goals, or ideas..."
                className={`${input} min-h-36 resize-y`}
                value={form.message}
                onChange={(e) => setForm((current) => ({ ...current, message: e.target.value }))}
              />
            </div>

            {/* Submit */}
            <Button
              type="submit"
              className="group h-auto inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-semibold text-accent-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Send message
              <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>

            <p
              id="contact-mailto-note"
              className="text-center text-xs leading-relaxed text-muted-foreground"
            >
              Your message will open in your email application.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
