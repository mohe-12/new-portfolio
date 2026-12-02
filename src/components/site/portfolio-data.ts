import { Layers, Palette, Server, Zap } from "lucide-react";

export const ABOUT_STACK: { name: string; slug: string | null }[] = [
  { name: "React.js", slug: "react" },
  { name: "Next.js", slug: "nextdotjs" },
  { name: "Node.js", slug: "nodedotjs" },
  { name: "Laravel", slug: "laravel" },
  { name: "TypeScript", slug: "typescript" },
  { name: "Tailwind CSS", slug: "tailwindcss" },
];

export const PROJECTS = [
  {
    n: "01",
    title: "Yetebabarut Beherawi Petroleum (YBP)",
    category: "Frontend",
    status: "Completed",
    img: "https://i.postimg.cc/JnS2b2nc/ybp.png",
    live: "https://ybp-website-mohe.vercel.app/",
    repo: "https://github.com/mohe-12/ybp-website",
    desc: "A responsive corporate website developed for a petroleum company in Bale Robe, Ethiopia. The platform presents the company's professional identity, services, and business information through a modern and accessible web experience.",
    stack: ["Next.js", "React.js", "Tailwind CSS", "Vercel"],
  },
  {
    n: "02",
    title: "Employee Management System",
    category: "Full-Stack",
    status: "In Progress",
    img: "https://i.postimg.cc/gcK1nmFf/ems.png",
    repo: "https://github.com/mohe-12/employee-management-system",
    desc: "A full-stack employee management platform developed for Bule Hora University to centralize staff administration, attendance tracking, leave workflows, departmental operations, and role-based user management.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    n: "03",
    title: "MoziBlog",
    category: "Full-Stack",
    status: "In Progress",
    img: "https://i.postimg.cc/W4rHjP7R/mozi.png",
    repo: "https://github.com/mohe-12/moziblog",
    desc: "A multi-category content publishing platform designed to organize and present articles across technology, sports, and business. The project combines a modern frontend experience with a Laravel-powered backend.",
    stack: ["Next.js", "TypeScript", "Laravel", "PHP", "MySQL"],
  },
  {
    n: "04",
    title: "Personal Portfolio",
    category: "Portfolio",
    status: "Completed",
    img: "https://i.postimg.cc/YCNS878j/portfolio-(2).png",
    live: "https://mohammedhasen-new-portfolio.vercel.app/",
    repo: "https://github.com/mohe-12/portfolio",
    desc: "A responsive personal portfolio platform developed to present professional experience, technical capabilities, software projects, and career-related information through a refined digital identity.",
    stack: ["React.js", "Next.js", "Tailwind CSS"],
  },
] as {
  n: string;
  title: string;
  category: string;
  status: string;
  img: string;
  live?: string;
  url?: string;
  repo?: string;
  desc: string;
  stack: string[];
}[];

export const SERVICES = [
  {
    I: Layers,
    t: "Full-Stack Development",
    d: "End-to-end web applications, from interface to database, built to scale.",
  },
  {
    I: Server,
    t: "Backend Development",
    d: "Secure RESTful APIs, business logic and data models that stay maintainable.",
  },
  {
    I: Palette,
    t: "UI/UX & Responsive Web Design",
    d: "Wireframes, prototypes and pixel-tidy interfaces that work on every screen.",
  },
  {
    I: Zap,
    t: "Performance & Optimisation",
    d: "Audits, bundle tuning and caching strategies that make applications noticeably faster.",
  },
];

export const SKILLS: { g: string; items: [string, string | null][] }[] = [
  {
    g: "Frontend Development",
    items: [
      ["HTML5", "html5"],
      ["CSS3", "css"],
      ["JavaScript", "javascript"],
      ["TypeScript", "typescript"],
      ["React.js", "react"],
      ["Next.js", "nextdotjs"],
      ["Tailwind CSS", "tailwindcss"],
    ],
  },
  {
    g: "Backend Development",
    items: [
      ["Node.js", "nodedotjs"],
      ["Express.js", "express"],
      ["PHP", "php"],
      ["Laravel", "laravel"],
      ["RESTful APIs", null],
    ],
  },
  {
    g: "Database Management",
    items: [
      ["MongoDB", "mongodb"],
      ["MySQL", "mysql"],
    ],
  },
  {
    g: "Tools & Platforms",
    items: [
      ["Git", "git"],
      ["GitHub", "github"],
      ["VS Code", "vscodium"],
      ["Vercel", "vercel"],
    ],
  },
];
