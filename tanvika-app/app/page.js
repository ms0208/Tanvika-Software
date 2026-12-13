
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import HeroImage from "./components/hero-image";
import { apiRequest, submitContactEnquiry } from "../lib/api";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Bot,
  Palette,
  Search,
  ShieldCheck,
  Zap,
  Layers3,
  Workflow,
  Sparkles,
  ChevronRight,
  Star,
  Send,
  Play,
  TrendingUp,
  Building2,
} from "lucide-react";

/* --------------------------------
   DATA
--------------------------------- */

const serviceIcons = [Code2, TrendingUp, Palette, Bot, Layers3];

const advantages = [
  {
    icon: ShieldCheck,
    tag: "ENGINEERING FIRST",
    title: "Direct Access to Senior Builders",
    description:
      "Work directly with experienced engineers and decision-makers. We prioritize technical clarity, accountability and measurable delivery.",
    metric: "Senior-led teams",
  },
  {
    icon: Workflow,
    tag: "DELIVERY SYSTEM",
    title: "Transparent Delivery & Weekly Demos",
    description:
      "Stay informed throughout the project with structured milestones, regular progress reviews and clear communication.",
    metric: "Weekly visibility",
  },
  {
    icon: Code2,
    tag: "CODE QUALITY",
    title: "Production-Grade Security & Clean Code",
    description:
      "We build maintainable software with scalable architecture, thoughtful testing and security-conscious engineering practices.",
    metric: "Quality focused",
  },
];

const process = [
  {
    number: "01",
    icon: Search,
    title: "Discovery & Product Architecture",
    description:
      "We understand your business, identify opportunities and define a clear technical roadmap.",
    time: "Week 01",
  },
  {
    number: "02",
    icon: Palette,
    title: "UX & Engineering Prototyping",
    description:
      "We translate requirements into intuitive experiences and validate the product architecture.",
    time: "Week 02–03",
  },
  {
    number: "03",
    icon: Bot,
    title: "Agile Sprints & AI Workflows",
    description:
      "Our team builds, tests and integrates the product through focused development sprints.",
    time: "Week 04–08",
  },
  {
    number: "04",
    icon: Zap,
    title: "Production Launch & Growth Support",
    description:
      "We deploy, monitor and continuously improve your digital product after launch.",
    time: "Ongoing",
  },
];

/* --------------------------------
   REUSABLE COMPONENTS
--------------------------------- */

function SectionLabel({ children }) {
  return (
    <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-700 shadow-sm">
      <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" />
      {children}
    </span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  center = false,
}) {
  return (
    <div className={center ? "mx-auto max-w-4xl text-center" : "max-w-3xl"}>
      <SectionLabel>{eyebrow}</SectionLabel>

      <h2 className="text-[30px] font-bold leading-[1.15] tracking-tight text-[#102e60] sm:text-[34px] lg:text-[36px]">
        {title}
        {highlight && (
          <span className="block bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>

      {description && (
        <p className="mt-6 max-w-2xl text-[15px] leading-8 text-slate-600 md:text-[16px]">
          {description}
        </p>
      )}
    </div>
  );
}

function PrimaryButton({ href, children }) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-[46px] items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-7 py-3.5 text-[15px] font-bold text-white shadow-[0_8px_25px_rgba(37,99,235,0.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(37,99,235,0.3)]"
    >
      {children}
      <ArrowUpRight
        size={19}
        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
      />
    </Link>
  );
}

/* --------------------------------
   HERO DASHBOARD
--------------------------------- */

function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[600px]">
      <div className="absolute -left-12 top-5 h-36 w-48 rounded-full bg-blue-400/20 blur-[80px]" />
      <div className="absolute -right-12 bottom-0 h-48 w-52 rounded-full bg-cyan-300/20 blur-[80px]" />

      <div className="relative rounded-xl border border-white bg-white p-2 shadow-[0_30px_90px_rgba(15,23,42,0.13)]">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Layers3 size={17} />
            </div>
            <span className="text-sm font-bold text-slate-800">
              Tanvika Workspace
            </span>
          </div>

          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
          </div>
        </div>

        <div className="grid grid-cols-[100px_1fr] gap-3 p-3 sm:grid-cols-[125px_1fr] sm:gap-5 sm:p-5">
          <div className="space-y-3 rounded-xl bg-slate-50 p-3">
            <div className="mb-5 h-2 w-16 rounded bg-slate-300" />

            {["Overview", "Projects", "Analytics", "Workflows", "Settings"].map(
              (item, index) => (
                <div
                  key={item}
                  className={`flex items-center gap-2 rounded-md px-2 py-2.5 text-[9px] font-semibold sm:text-xs ${
                    index === 0
                      ? "bg-blue-600 text-white"
                      : "text-slate-500"
                  }`}
                >
                  <span className="h-2 w-2 rounded-sm bg-current opacity-70" />
                  {item}
                </div>
              )
            )}
          </div>

          <div className="min-w-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] font-semibold text-slate-400 sm:text-[11px]">
                  MONDAY, DECEMBER 2026
                </p>
                <h3 className="mt-1 text-[15px] font-bold text-slate-800 sm:text-[20px]">
                  Project Overview
                </h3>
              </div>

              <span className="rounded-md bg-blue-50 px-2.5 py-1.5 text-[9px] font-bold text-blue-600">
                Live Data
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {[
                ["Active Projects", "24", "+12%"],
                ["Team Members", "38", "+8%"],
                ["Completion Rate", "94%", "+16%"],
                ["Performance", "98.6%", "+5%"],
              ].map((stat) => (
                <div
                  key={stat[0]}
                  className="rounded-lg border border-slate-100 bg-white p-3"
                >
                  <p className="text-[9px] text-slate-400 sm:text-[11px]">
                    {stat[0]}
                  </p>
                  <div className="mt-1 flex items-end justify-between gap-1">
                    <span className="text-[16px] font-bold text-slate-800 sm:text-[18px]">
                      {stat[1]}
                    </span>
                    <span className="text-[9px] font-bold text-emerald-500">
                      {stat[2]}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-lg border border-slate-100 p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">
                  Platform Activity
                </span>
                <span className="text-[9px] text-slate-400">
                  Last 7 days
                </span>
              </div>

              <div className="mt-4 flex h-20 items-end gap-2">
                {[35, 55, 42, 75, 58, 90, 65, 100, 72, 86, 62, 95].map(
                  (height, index) => (
                    <div
                      key={index}
                      className="flex-1 rounded-t-sm bg-gradient-to-t from-blue-700 to-cyan-400"
                      style={{ height: `${height}%` }}
                    />
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-6 -left-3 hidden items-center gap-3 rounded-xl border border-slate-100 bg-white p-3 shadow-md sm:flex">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
          <CheckCircle2 size={20} />
        </div>
        <div>
          <p className="text-xs font-bold text-slate-800">
            Deployment Successful
          </p>
          <p className="mt-1 text-[10px] text-slate-400">
            Production environment
          </p>
        </div>
      </div>

      <div className="absolute -right-3 top-5 hidden rounded-xl border border-blue-100 bg-white/95 p-3 shadow-md backdrop-blur-md sm:block">
        <div className="flex items-center gap-2">
          <Sparkles size={17} className="text-blue-600" />
          <span className="text-xs font-bold text-slate-700">
            AI Powered
          </span>
        </div>
        <p className="mt-1 text-[10px] text-slate-400">
          Intelligent workflows
        </p>
      </div>
    </div>
  );
}

/* --------------------------------
   HERO SECTION
--------------------------------- */

function Hero({ content, error }) {
  const textValue = (value, fallback) =>
    typeof value === "string" && value.trim() ? value : fallback;
  const heroTitle = textValue(
    content?.heroTitle,
    "We engineer digital products and software platforms that drive",
  );
  const heroHighlight = textValue(content?.heroHighlight, "real business growth.");
  const heroDescription = textValue(
    content?.heroDescription,
    "Tanvika Software partners with ambitious startups and modern enterprises to build custom web applications, scalable cloud infrastructure, intelligent workflows and next-generation digital systems.",
  );
  const primaryCtaLabel = textValue(content?.primaryCtaLabel, "Book a Project");
  const secondaryCtaLabel = textValue(content?.secondaryCtaLabel, "Explore Solutions");
  const heroImage =
    typeof content?.heroImageUrl === "string" &&
    (content.heroImageUrl.startsWith("/") || content.heroImageUrl.startsWith("https://") || content.heroImageUrl.startsWith("http://"))
      ? content.heroImageUrl
      : "/images/heroes/home-cloud.webp";
  const primaryCtaUrl =
    typeof content?.primaryCtaUrl === "string" && content.primaryCtaUrl.startsWith("/")
      ? content.primaryCtaUrl
      : "/contact";
  const stats = Array.isArray(content?.stats)
    ? content.stats.filter(
        (item) =>
          item &&
          typeof item.value === "string" &&
          typeof item.label === "string",
      )
    : [];
  return (
    <section className="careers-dynamic relative overflow-hidden">
      <div className="careers-orb pointer-events-none absolute -left-48 top-5 h-[500px] w-[500px] rounded-full bg-blue-200/40 blur-[120px]" />
      <div className="careers-orb careers-orb-right pointer-events-none absolute -right-48 top-0 h-[450px] w-[450px] rounded-full bg-cyan-100/60 blur-[120px]" />

      <div className="relative mx-auto max-w-[1280px] px-5 pb-24 pt-20 sm:px-8 sm:pt-28 lg:px-10 lg:pb-28">
      <div className="grid items-center gap-5 md:grid-cols-[1.05fr_.95fr] lg:gap-5">
          <div>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-5 py-2.5 shadow-sm">
            <Sparkles size={16} className="text-blue-600" />
            <span className="text-[11px] font-bold uppercase tracking-[1.5px] text-slate-600 sm:text-xs">
              Enterprise Software & AI Engineering
            </span>
          </div>

          <h1 className="text-[30px] font-bold leading-[1.15] tracking-[-0.03em] text-[#0b1c30] sm:text-[32px] lg:text-[40px] lg:leading-[1.12]">
            {heroTitle}{" "}
            <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
              {heroHighlight}
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-[15px] leading-8 text-slate-500 sm:text-[16px] sm:leading-9">
            {heroDescription}
          </p>
          {error && (
            <p role="status" className="mt-3 text-sm text-slate-500">
              Homepage settings are currently unavailable; displaying the existing page introduction.
            </p>
          )}

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <PrimaryButton href={primaryCtaUrl}>{primaryCtaLabel}</PrimaryButton>

            <Link
              href="/portfolio"
              className="group inline-flex min-h-[46px] items-center justify-center gap-3 rounded-lg border border-blue-200 bg-white px-7 py-3.5 text-[15px] font-bold text-blue-700 transition-all hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-50"
            >
              {secondaryCtaLabel}
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        <HeroImage
          src={heroImage}
          unoptimized={heroImage.startsWith("http")}
          alt="White cloud computing concept with blue data charts and connected systems"
        />
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-5 rounded-xl border border-blue-100/80 bg-white/80 p-5 shadow-[0_12px_45px_rgba(37,99,235,0.04)] backdrop-blur-md sm:grid-cols-4 sm:gap-5 sm:p-5">
          {stats.map((item, index) => (
            <div
              key={`${item.value}-${item.label}`}
              className={
                index % 2 === 1
                  ? "sm:border-l sm:border-slate-100 sm:pl-8"
                  : ""
              }
            >
              <h3 className="text-[26px] font-bold tracking-tight text-blue-700 sm:text-[30px]">
                {item.value}
              </h3>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400 sm:text-xs">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 sm:mt-16">
          <DashboardPreview />
        </div>
      </div>
    </section>
  );
}

/* --------------------------------
   SERVICES
--------------------------------- */

function ServicesSection({ items, loading, error }) {
  return (
    <section className="bg-white py-16 sm:py-16">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-5 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <SectionHeading
            eyebrow="OUR CAPABILITIES"
            title="End-to-End Product"
            highlight="Capabilities"
          />

          <p className="max-w-lg text-[15px] leading-8 text-slate-500 lg:justify-self-end">
            Full-lifecycle product engineering, from discovery and architecture
            to deployment and ongoing scale. We combine technical expertise
            with business understanding.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            <p role="status" className="md:col-span-2 lg:col-span-3 text-center text-sm text-slate-500">
              Loading services...
            </p>
          ) : error ? (
            <p role="alert" className="md:col-span-2 lg:col-span-3 text-center text-sm text-red-600">
              {error}
            </p>
          ) : items.length === 0 ? (
            <p className="md:col-span-2 lg:col-span-3 text-center text-sm text-slate-500">
              Service information will appear here when available.
            </p>
          ) : items.map((service, index) => {
            const Icon = serviceIcons[index % serviceIcons.length];
            const serviceNumber = service.number || String(index + 1).padStart(2, "0");
            const href = service.href || `/services/${service.slug}`;
            const tags = service.tags || service.features || [];

            return (
              <Link
                key={service._id || service.slug}
                href={href}
                className="group relative flex min-h-[310px] flex-col overflow-hidden rounded-xl border border-blue-100/80 bg-white p-5 transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-[0_20px_50px_rgba(37,99,235,0.10)] sm:p-5"
              >
                <div className="absolute -right-10 -top-5 h-32 w-32 rounded-full bg-blue-50 opacity-0 blur-2xl transition group-hover:opacity-100" />

                <div className="relative flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={26} />
                  </span>
                  <span className="text-sm font-semibold text-slate-300">
                    {serviceNumber}
                  </span>
                </div>

                <h3 className="relative mt-7 text-[20px] font-bold leading-snug tracking-tight text-[#0b1c30] sm:text-[18px]">
                  {service.title}
                </h3>

                <p className="relative mt-4 text-[15px] leading-7 text-slate-500">
                  {service.description}
                </p>

                <div className="relative mt-5 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-100 bg-slate-50 px-3 py-2 text-[10px] font-semibold text-slate-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="relative mt-auto flex items-center justify-between border-t border-slate-100 pt-5">
                  <span className="text-sm font-bold text-blue-600">
                    Explore Service
                  </span>
                  <ArrowUpRight
                    size={19}
                    className="text-blue-600 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------
   ADVANTAGES
--------------------------------- */

function AdvantagesSection() {
  return (
    <section className="bg-[#f4f8ff] py-16 sm:py-16">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <SectionHeading
            eyebrow="WHY TANVIKA"
            title="Why Engineering Leaders"
            highlight="Choose Tanvika"
          />

          <p className="max-w-xl text-[15px] leading-8 text-slate-500 lg:justify-self-end">
            We combine experienced engineering teams with transparent
            execution and a delivery mindset built around business outcomes.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {advantages.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group overflow-hidden rounded-xl border border-blue-100 bg-white p-5 transition-all duration-300 hover:-translate-y-2 hover:shadow-md sm:p-5"
              >
                <div className="flex h-36 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-slate-100 via-blue-50 to-blue-100">
                  <div className="relative flex h-20 w-24 items-center justify-center rounded-xl border border-white bg-white/80 text-blue-700 shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <div className="absolute inset-0 rounded-xl bg-blue-300/10 blur-xl" />
                    <Icon size={48} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="mt-7">
                  <span className="text-[10px] font-bold tracking-[1.5px] text-blue-600">
                    {item.tag}
                  </span>

                  <h3 className="mt-3 text-[20px] font-bold leading-snug text-[#0b1c30] sm:text-[18px]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-[15px] leading-7 text-slate-500">
                    {item.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                    <span className="text-sm font-bold text-slate-700">
                      {item.metric}
                    </span>
                    <CheckCircle2 size={19} className="text-blue-600" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------
   DYNAMIC CLIENT PROJECTS
--------------------------------- */

function ProjectsSection({ items, loading, error }) {
  const repeatedProjects = items.length ? [...items, ...items] : [];

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-16">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title="Proven Client"
            highlight="Deployments"
          />

          <div className="max-w-lg">
            <p className="text-[15px] leading-8 text-slate-500">
              Explore examples of digital experiences, intelligent platforms
              and software solutions designed to solve real business challenges.
            </p>

            <Link
              href="/portfolio"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-700 transition hover:text-cyan-600"
            >
              View All Projects
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>

      {loading ? (
        <p role="status" className="mt-14 text-center text-sm text-slate-500">Loading projects...</p>
      ) : error ? (
        <p role="alert" className="mt-14 text-center text-sm text-red-600">{error}</p>
      ) : items.length === 0 ? (
        <p className="mt-14 text-center text-sm text-slate-500">Featured projects will appear here when available.</p>
      ) : <div className="group relative mt-14 overflow-hidden">
        <div className="flex w-max animate-[projectMarquee_45s_linear_infinite] gap-5 px-5 group-hover:[animation-play-state:paused]">
          {repeatedProjects.map((project, index) => (
            <article
              key={`${project.slug}-${index}`}
              className="group/card w-[280px] shrink-0 overflow-hidden rounded-xl border border-blue-100 bg-white shadow-[0_12px_40px_rgba(16,46,96,0.06)] transition-all duration-500 hover:-translate-y-3 hover:border-blue-300 hover:shadow-[0_25px_60px_rgba(37,99,235,0.14)] sm:w-[340px]"
            >
              <div className="relative flex h-60 items-center justify-center overflow-hidden bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200">
                {project.imageUrl && (
                  <Image
                    src={project.imageUrl}
                    alt={`${project.title} project preview`}
                    fill
                    unoptimized={project.imageUrl.startsWith("http")}
                    sizes="(max-width: 640px) 310px, 390px"
                    className="object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(37,99,235,0.18),transparent_65%)] transition-transform duration-700 group-hover/card:scale-125" />

                <div className="relative w-[78%] rounded-xl border border-white bg-white/85 p-4 shadow-md backdrop-blur-lg transition-transform duration-500 group-hover/card:scale-105">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded-md bg-gradient-to-br from-blue-600 to-cyan-500" />
                      <div className="h-2 w-24 rounded-full bg-slate-300" />
                    </div>
                    <div className="h-2 w-10 rounded-full bg-blue-200" />
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {[1, 2, 3].map((n) => (
                      <div key={n} className="rounded-lg bg-blue-50 p-3">
                        <div className="h-2 w-7 rounded bg-blue-200" />
                        <div className="mt-3 h-5 w-12 rounded bg-blue-500/80" />
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex h-16 items-end gap-2 rounded-lg bg-slate-50 p-3">
                    {[35, 60, 45, 85, 55, 100, 72].map((height, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-sm bg-gradient-to-t from-blue-700 to-cyan-400"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>

                <span className="absolute left-4 top-4 rounded-full border border-white bg-white/95 px-3 py-2 text-[9px] font-bold tracking-wider text-blue-700 shadow-sm">
                  {project.category}
                </span>
              </div>

              <div className="p-5 sm:p-5">
                <h3 className="text-[20px] font-bold leading-snug text-[#102e60] sm:text-[18px]">
                  {project.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-[15px]">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {(project.technologies ?? []).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-blue-100 bg-blue-50/70 px-3 py-2 text-[10px] font-semibold text-blue-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/portfolio?project=${encodeURIComponent(project.slug)}`}
                  className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5 text-sm font-bold text-blue-700"
                >
                  Explore Case Study
                  <ArrowUpRight
                    size={19}
                    className="transition-transform group-hover/card:-translate-y-1 group-hover/card:translate-x-1"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent sm:w-32" />
      </div>}

      <p className="mt-10 text-center text-xs font-semibold uppercase tracking-widest text-slate-400">
        Hover over projects to pause the animation
      </p>
    </section>
  );
}

/* --------------------------------
   PROCESS
--------------------------------- */

function ProcessSection() {
  return (
    <section className="bg-[#f4f8ff] py-16 sm:py-16">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="OUR ENGINEERING PROCESS"
          title="How We"
          highlight="Actually Work"
          center
        />

        <div className="mx-auto mt-14 max-w-4xl">
          <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-xl border border-blue-100 bg-gradient-to-br from-[#0b1c30] via-[#102f63] to-[#1d4ed8] p-5 shadow-[0_25px_70px_rgba(29,78,216,0.18)]">
            <div className="absolute -left-20 -top-20 h-52 w-64 rounded-full bg-cyan-400/20 blur-[80px]" />
            <div className="absolute -bottom-20 -right-10 h-52 w-64 rounded-full bg-blue-400/30 blur-[80px]" />

            <div className="relative text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-cyan-300 backdrop-blur-md">
                <Play size={27} />
              </div>

              <h3 className="mt-5 text-[22px] font-bold text-white sm:text-[26px]">
                From Vision to Production
              </h3>

              <p className="mt-2 text-sm text-blue-100">
                A structured process built around your business goals
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.number}
                className="rounded-xl border border-blue-100 bg-white p-5 transition-all hover:-translate-y-1 hover:shadow-lg sm:p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon size={23} />
                  </div>
                  <span className="text-sm font-semibold text-slate-300">
                    {item.number}
                  </span>
                </div>

                <p className="mt-6 text-[10px] font-bold uppercase tracking-wider text-blue-600">
                  {item.time}
                </p>

                <h3 className="mt-3 text-[16px] font-bold leading-snug text-[#0b1c30]">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs font-bold text-blue-600">
                    Learn More
                  </span>
                  <ChevronRight size={18} className="text-blue-600" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------
   INDUSTRIES
--------------------------------- */

function IndustriesSection({ items, loading, error }) {
  const repeatedIndustries = items.length ? [...items, ...items] : [];

  return (
    <section className="relative overflow-hidden bg-[#f7faff] py-16 md:py-16">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-200/40 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-200/40 blur-[100px]" />

      <div className="relative mx-auto mb-12 max-w-7xl px-6 md:px-10">
        <SectionHeading
          eyebrow="INDUSTRIES WE EMPOWER"
          title="Technology for"
          highlight="Ambitious Industries."
          description="We help businesses across industries transform ambitious ideas into powerful digital experiences, intelligent platforms, and scalable technology."
        />
      </div>

      {loading ? (
        <p role="status" className="text-center text-sm text-slate-500">Loading industries...</p>
      ) : error ? (
        <p role="alert" className="text-center text-sm text-red-600">{error}</p>
      ) : items.length === 0 ? (
        <p className="text-center text-sm text-slate-500">Industry solutions will appear here when available.</p>
      ) : <div className="group relative overflow-hidden">
        <div className="flex w-max animate-[industryScroll_35s_linear_infinite] gap-5 px-3 group-hover:[animation-play-state:paused]">
          {repeatedIndustries.map((industry, index) => {
            return (
              <div
                key={`${industry.slug}-${index}`}
                className="group/card relative flex w-[290px] shrink-0 flex-col justify-between overflow-hidden rounded-[28px] border border-blue-100 bg-white p-5 shadow-[0_12px_40px_rgba(16,46,96,0.06)] transition-all duration-500 hover:-translate-y-3 hover:border-blue-300 hover:shadow-[0_25px_60px_rgba(37,99,235,0.14)] md:w-[340px] md:p-5"
              >
                <div>
                  <div className="mb-10 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-200 transition-transform duration-500 group-hover/card:rotate-6 group-hover/card:scale-110">
                      <Building2 size={30} strokeWidth={1.8} />
                    </div>

                    <span className="text-sm font-semibold tracking-widest text-slate-300">
                      {String(index % items.length + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="text-[22px] font-bold leading-snug text-[#102e60] md:text-[27px]">
                    {industry.title}
                  </h3>

                  <p className="mt-4 text-[15px] leading-7 text-slate-500">
                    {industry.description}
                  </p>
                </div>

                <div className="mt-10 flex items-center justify-between border-t border-slate-100 pt-6">
                  <span className="text-sm font-semibold text-blue-700">
                    Discover solutions
                  </span>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-700 transition-all duration-300 group-hover/card:bg-blue-600 group-hover/card:text-white">
                    <ArrowUpRight size={19} />
                  </div>
                </div>

                <div className="absolute -bottom-20 -right-20 h-48 w-44 rounded-full bg-blue-100/60 blur-3xl transition-all duration-500 group-hover/card:bg-cyan-200/70" />
              </div>
            );
          })}
        </div>

        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#f7faff] to-transparent md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#f7faff] to-transparent md:w-32" />
      </div>}

      <div className="relative mt-12 flex items-center justify-center gap-3 text-sm font-medium text-slate-400">
        <span className="h-px w-10 bg-slate-300" />
        Hover over the cards to pause the movement
        <span className="h-px w-10 bg-slate-300" />
      </div>
    </section>
  );
}

/* --------------------------------
   DYNAMIC TESTIMONIALS
--------------------------------- */

function TestimonialsSection({ items, loading, error }) {
  const repeatedTestimonials = items.length ? [...items, ...items] : [];

  return (
    <section className="relative overflow-hidden bg-[#f4f8ff] py-16 sm:py-16">
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-200/40 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-cyan-200/40 blur-[100px]" />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="CLIENT EXPERIENCES"
          title="Trusted by"
          highlight="High-Velocity Product Teams"
          description="We believe strong partnerships are built on clear communication, technical excellence and dependable execution."
          center
        />
      </div>

      {loading ? (
        <p role="status" className="mt-16 text-center text-sm text-slate-500">Loading testimonials...</p>
      ) : error ? (
        <p role="alert" className="mt-16 text-center text-sm text-red-600">{error}</p>
      ) : items.length === 0 ? (
        <p className="mt-16 text-center text-sm text-slate-500">Client testimonials will appear here when available.</p>
      ) : <div className="group relative mt-16 overflow-hidden">
        <div className="flex w-max animate-[reviewMarquee_38s_linear_infinite] gap-5 px-5 group-hover:[animation-play-state:paused]">
          {repeatedTestimonials.map((item, index) => (
            <article
              key={`${item.name}-${index}`}
              className="relative flex w-[280px] shrink-0 flex-col justify-between overflow-hidden rounded-xl border border-blue-100 bg-white p-5 shadow-[0_12px_40px_rgba(16,46,96,0.05)] transition-all duration-500 hover:-translate-y-3 hover:border-blue-300 hover:shadow-[0_25px_60px_rgba(37,99,235,0.13)] sm:w-[360px] sm:p-5"
            >
              <div className="absolute -right-16 -top-16 h-32 w-40 rounded-full bg-blue-50 blur-2xl transition-colors group-hover:bg-cyan-100" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-amber-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={17}
                        fill="currentColor"
                        strokeWidth={1.5}
                      />
                    ))}
                  </div>

                  <span className="text-[30px] font-bold text-blue-100">
                    &quot;
                  </span>
                </div>

                <p className="mt-7 text-[15px] leading-8 text-slate-600">
                  {item.quote}
                </p>
              </div>

              <div className="relative mt-9 flex items-center gap-4 border-t border-slate-100 pt-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-[16px] font-bold text-white shadow-lg shadow-blue-200 transition-transform duration-500 group-hover:scale-105">
                  {item.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}
                </div>

                <div>
                  <h3 className="text-[15px] font-bold text-[#102e60]">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-xs font-medium text-slate-400">
                    {[item.designation, item.company].filter(Boolean).join(" · ")}
                  </p>

                  <div className="mt-2 flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-emerald-500" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                      Client Feedback
                    </span>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-16 -right-16 h-36 w-36 rounded-full bg-cyan-100/50 blur-3xl" />
            </article>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#f4f8ff] to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#f4f8ff] to-transparent sm:w-32" />
      </div>}

      <p className="relative mt-10 text-center text-xs font-semibold uppercase tracking-widest text-slate-400">
        Hover over reviews to pause the animation
      </p>
    </section>
  );
}

/* --------------------------------
   CONTACT FORM
--------------------------------- */

function ContactSection({ services }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    companyName: "",
    service: "",
    budget: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (event) => {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    try {
      await submitContactEnquiry(formData);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        companyName: "",
        service: "",
        budget: "",
        message: "",
      });
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Unable to submit your enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "mt-2.5 w-full rounded-lg border border-slate-200 bg-white px-4 py-3.5 text-[15px] text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-[#edf4ff] py-16 sm:py-16">
      <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-200/30 blur-[100px]" />
      <div className="absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-cyan-200/30 blur-[100px]" />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl rounded-xl border border-blue-100 bg-white p-5 shadow-[0_25px_80px_rgba(15,23,42,0.10)] sm:p-5 lg:p-5">
          <div className="text-center">
            <SectionLabel>LET&apos;S COLLABORATE</SectionLabel>

            <h2 className="text-[26px] font-bold tracking-tight text-[#102e60] sm:text-[30px] lg:text-[50px]">
              Start a Project
              <span className="block bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                with Us.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-8 text-slate-500">
              Tell us about your business goals. Our team will get in touch to
              understand your requirements and discuss the next steps.
            </p>
          </div>

          {submitted ? (
            <div className="mt-10 rounded-xl border border-emerald-100 bg-emerald-50 p-5 text-center">
              <CheckCircle2
                size={42}
                className="mx-auto text-emerald-600"
              />

              <h3 className="mt-4 text-[20px] font-bold text-slate-800">
                Your enquiry was received!
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Our team will be in touch soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-10">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-bold text-slate-700">
                  Full Name *
                  <input
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={inputClass}
                  />
                </label>

                <label className="text-sm font-bold text-slate-700">
                  Work Email *
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className={inputClass}
                  />
                </label>

                <label className="text-sm font-bold text-slate-700">
                  Phone Number *
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className={inputClass}
                  />
                </label>

                <label className="text-sm font-bold text-slate-700">
                  Company Name (optional)
                  <input
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="Your company"
                    className={inputClass}
                  />
                </label>

                <label className="text-sm font-bold text-slate-700">
                  Service Required *
                  <select
                    required
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service._id} value={service.title}>{service.title}</option>
                    ))}
                    <option>Other</option>
                  </select>
                </label>

                <label className="text-sm font-bold text-slate-700 sm:col-span-2">
                  Estimated Project Budget
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select your budget</option>
                    <option>Below ₹50,000</option>
                    <option>₹50,000 – ₹1,00,000</option>
                    <option>₹1,00,000 – ₹5,00,000</option>
                    <option>₹5,00,000 – ₹10,00,000</option>
                    <option>₹10,00,000+</option>
                    <option>Not decided yet</option>
                  </select>
                </label>

                <label className="text-sm font-bold text-slate-700 sm:col-span-2">
                  Project Details *
                  <textarea
                    required
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project, requirements and goals..."
                    className={`${inputClass} resize-none`}
                  />
                </label>
              </div>

              <div className="mt-7 flex flex-col items-center justify-between gap-5 border-t border-slate-100 pt-7 sm:flex-row">
                <p className="max-w-xs text-xs leading-6 text-slate-400">
                  Your project information will be used to respond to your
                  inquiry.
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="group inline-flex min-h-[46px] w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:shadow-md disabled:opacity-60 sm:w-auto"
                >
                  {submitting ? "Sending..." : "Send Project Inquiry"}
                  <Send
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>
              </div>
              {submitError && <p role="alert" className="mt-4 text-center text-sm text-red-600">{submitError}</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------
   HOMEPAGE
--------------------------------- */

export default function HomePage() {
  const [contentData, setContentData] = useState({
    home: null,
    services: [],
    industries: [],
    portfolio: [],
    testimonials: [],
  });
  const [contentErrors, setContentErrors] = useState({});
  const [contentLoading, setContentLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const keys = ["home", "services", "industries", "portfolio", "testimonials"];
    const paths = ["/content/home", "/services", "/industries", "/portfolio", "/testimonials"];

    Promise.allSettled(paths.map((path) => apiRequest(path))).then((results) => {
      if (!active) return;
      const nextData = {
        home: null,
        services: [],
        industries: [],
        portfolio: [],
        testimonials: [],
      };
      const nextErrors = {};

      results.forEach((result, index) => {
        const key = keys[index];
        if (result.status === "rejected") {
          nextErrors[key] =
            result.reason instanceof Error
              ? result.reason.message
              : `Could not load ${key} content.`;
          return;
        }

        if (key === "home") {
          nextData.home = result.value.pageContent?.content ?? null;
        } else if (Array.isArray(result.value.items)) {
          nextData[key] = result.value.items;
        } else {
          nextErrors[key] = `The ${key} API returned an invalid response.`;
        }
      });

      setContentData(nextData);
      setContentErrors(nextErrors);
      setContentLoading(false);
    });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="overflow-hidden">
      <Hero content={contentData.home} error={contentErrors.home} />
      <ServicesSection
        items={contentData.services}
        loading={contentLoading}
        error={contentErrors.services}
      />
      <AdvantagesSection />
      <ProjectsSection
        items={contentData.portfolio}
        loading={contentLoading}
        error={contentErrors.portfolio}
      />
      <ProcessSection />
      <IndustriesSection
        items={contentData.industries}
        loading={contentLoading}
        error={contentErrors.industries}
      />
      <TestimonialsSection
        items={contentData.testimonials}
        loading={contentLoading}
        error={contentErrors.testimonials}
      />
      <ContactSection services={contentData.services} />

      <style jsx global>{`
        @keyframes projectMarquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes reviewMarquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes industryScroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-\\[projectMarquee_45s_linear_infinite\\],
          .animate-\\[reviewMarquee_38s_linear_infinite\\],
          .animate-\\[industryScroll_35s_linear_infinite\\] {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
