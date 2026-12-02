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
          className="bg-hero relative isolate overflow-hidden text-primary-foreground"
        >
          {/* Background effects */}
          <div
            aria-hidden="true"
            className="grid-dots pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_90%_80%_at_70%_35%,#000_40%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 top-20 size-[26rem] rounded-full bg-primary-glow/25 blur-3xl"
          />

          <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 pb-14 pt-28 sm:px-8 sm:pt-32 lg:min-h-[40rem] lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:py-28">
            {/* Content */}
            <div className="animate-rise min-w-0 max-w-2xl">
              {/* Availability */}
              <span className="availability-badge inline-flex items-center gap-2 rounded-full border border-primary-foreground/30  px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-primary-foreground xl:text-xs">
                <span
                  aria-hidden="true"
                  className="availability-indicator size-2.5 rounded-full bg-accent"
                />
                Open to Junior Developer Roles
              </span>

              {/* Heading */}
              <h1 className="mt-5 font-display text-[clamp(1.85rem,8vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.04em]">
                Hi, I'm Mohammed
                <span className="block text-brand-gradient">
                  Junior <span className="whitespace-nowrap">Full-Stack</span> Developer.
                </span>
              </h1>

              {/* Description */}
              <p className="mt-5 max-w-xl text-base leading-7 text-primary-foreground/75 lg:text-lg">
                I design and build complete web apps, from clean, responsive interfaces to secure
                APIs and databases, and I'm ready to contribute to a real team.
              </p>

              {/* Buttons */}
              <div className="mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                <Link
                  to="/"
                  hash="projects"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-4 py-3 text-sm font-bold text-accent-foreground shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-glow sm:px-7 sm:text-base"
                >
                  View Projects
                  <ArrowRight className="hidden size-4 transition-transform duration-300 group-hover:translate-x-1 sm:block" />
                </Link>

                <a
                  href="/mohammed-resume.pdf"
                  download="mohammed-resume.pdf"
                  aria-label="Download my CV"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/[0.06] px-4 py-3 text-sm font-semibold transition duration-300 hover:border-primary-foreground/50 hover:bg-primary-foreground/10 sm:px-6 sm:text-base"
                >
                  <Download className="size-4 shrink-0" />
                  Download CV
                </a>
              </div>

              {/* Stack */}
              <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-primary-foreground/15 pt-5">
                <span className="mr-1 text-[10px] font-bold uppercase tracking-[0.16em] text-primary-foreground/55 sm:text-xs">
                  Core Stack
                </span>
                {["React", "TypeScript", "Node.js", "Laravel", "MySQL"].map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-primary-foreground/15 bg-primary-foreground/[0.06] px-3 py-1.5 text-[11px] font-medium text-primary-foreground/85 sm:text-xs"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            {/* Photo (single version, all screens) */}
            <div className="relative mx-auto w-full max-w-[16rem] sm:max-w-[20rem] lg:max-w-[26rem]">
              <div className="relative isolate overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-5 bottom-0 h-[76%] rounded-t-full bg-gradient-to-b from-accent/90 to-primary/40"
                />
                <img
                  src={heroProfile}
                  alt="Mohammed Hasen, Junior Full-Stack Developer"
                  width={600}
                  height={800}
                  fetchPriority="high"
                  decoding="async"
                  className="relative z-10 mx-auto block max-h-[30rem] w-full object-contain object-bottom"
                />
              </div>
            </div>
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
              <p className="mt-6 text-muted-foreground">
                I'm a <strong>full-stack developer</strong> and Computer Science graduate from
                <strong> Bule Hora University</strong>. I build responsive, scalable web
                applications using <strong>React.js</strong>, <strong>Next.js</strong>,{" "}
                <strong>Node.js</strong>,<strong> Laravel</strong>, <strong>TypeScript</strong>, and
                modern database technologies. From corporate websites to university management
                systems, I create practical solutions with <strong>clean architecture</strong> and{" "}
                <strong>intuitive user experiences</strong>.
              </p>
              <div className="mt-8">
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                  Educational journey
                </p>
                <div className="relative ml-5 space-y-4 border-l border-primary/20 pl-7">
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
                      className="absolute -left-[46px] top-5 grid h-9 w-9 place-items-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-[0_0_24px_color-mix(in_oklab,var(--primary)_35%,transparent)]"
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
                      className="absolute -left-[46px] top-5 grid h-9 w-9 place-items-center rounded-full border-4 border-background bg-accent text-accent-foreground"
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
            </Reveal>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="relative scroll-mt-24 overflow-hidden px-6 py-24">
          <Squiggle className="right-[10%] top-12 hidden text-primary sm:block" />
          <span className="absolute left-[8%] top-10 hidden h-10 w-10 rounded-full border-4 border-accent/60 sm:block" />
          <div className="mx-auto max-w-6xl">
            <SectionTitle eyebrow="Services" title="What I can do for you" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map(({ I, t, d }, i) => (
                <Reveal key={t} variant="zoom" delay={i * 100}>
                  <div
                    className={`group h-full rounded-3xl border p-7 transition duration-300 hover:-translate-y-1 hover:bg-primary hover:text-primary-foreground hover:shadow-glow ${i === 1 ? "border-primary bg-primary text-primary-foreground shadow-glow" : "border-border bg-card"}`}
                  >
                    <div
                      className={`grid h-14 w-14 place-items-center rounded-2xl transition group-hover:bg-primary-foreground/15 group-hover:text-primary-foreground ${i === 1 ? "bg-primary-foreground/15" : "bg-secondary text-primary"}`}
                    >
                      <I className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 text-lg font-semibold">{t}</h3>
                    <p
                      className={`mt-2 text-sm group-hover:text-primary-foreground/80 ${i === 1 ? "text-primary-foreground/80" : "text-muted-foreground"}`}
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
          className="relative scroll-mt-24 overflow-hidden bg-muted px-6 py-24"
        >
          <Squiggle className="right-[12%] top-16 text-foreground/70" />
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
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary-glow"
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
                            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:border-primary hover:text-primary"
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
        <section id="skills" className="scroll-mt-24 bg-muted px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <SectionTitle eyebrow="Toolkit" title="Technologies I have Used" />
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
    <section className="bg-hero relative overflow-hidden text-primary-foreground">
      <div className="grid-dots absolute inset-0 opacity-50" />
      <Squiggle className="left-[45%] top-1/2 hidden text-primary-foreground/70 md:block" />
      <Reveal className="relative mx-auto grid max-w-6xl items-end gap-6 px-6 pt-16 md:grid-cols-2">
        <div className="pb-10 sm:pb-16">
          <span className="mb-4 block h-3 w-3 rounded-full bg-accent" />
          <h2 className="mt-3 text-left text-[1.75rem] font-bold leading-[1.12] tracking-[-0.025em] sm:mt-4 sm:text-3xl md:text-4xl">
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
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-accent-foreground transition hover:-translate-y-0.5 active:scale-[0.97] sm:w-auto sm:px-7 sm:py-3.5"
            >
              Contact me
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href="/mohammed-resume.pdf"
              download="mohammed-resume.pdf"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary-foreground/30 px-6 py-3 font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-primary-foreground hover:text-primary active:scale-[0.97] sm:w-auto sm:px-7 sm:py-3.5"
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
    "w-full rounded-xl border border-border bg-background/80 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-all duration-300 focus:border-primary focus:ring-4 focus:ring-primary/10";

  return (
    <section id="contact" className="scroll-mt-24 overflow-x-clip px-4 py-16 sm:px-6 sm:py-24">
      <div className="bg-hero relative mx-auto grid max-w-6xl gap-10 overflow-hidden rounded-[2rem] p-6 text-primary-foreground sm:rounded-[2.5rem] sm:p-10 md:grid-cols-2 md:items-center lg:p-14">
        {/* Background */}
        <div className="grid-dots absolute inset-0 opacity-40" />

        {/* Contact information */}
        <Reveal variant="left" className="relative">
          <SectionEyebrow className="text-left text-accent">Contact</SectionEyebrow>

          <h2 className="mt-3 text-left text-[1.75rem] font-bold leading-[1.12] tracking-[-0.025em] sm:mt-4 sm:text-3xl md:text-4xl">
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
                  className="group flex min-w-0 items-center gap-3 font-medium transition-colors duration-300 hover:text-accent"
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
                autoComplete="name"
                required
                placeholder="John Doe"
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
                autoComplete="email"
                required
                type="email"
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
                required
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
              className="group h-auto inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-semibold text-accent-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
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
