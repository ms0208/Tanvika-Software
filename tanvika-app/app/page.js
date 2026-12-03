
"use client";

import { useState } from "react";
import Link from "next/link";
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
  GraduationCap,
  HeartPulse,
  ShoppingBag,
  Landmark,
  Factory,
  Truck,
  Plane,
} from "lucide-react";

/* --------------------------------
   DATA
--------------------------------- */

const services = [
  {
    number: "01",
    icon: Code2,
    title: "Web & Cloud Platforms",
    description:
      "Modern web applications, scalable architectures and cloud-native platforms engineered for performance, reliability and growth.",
    tags: ["Web Applications", "Cloud Infrastructure", "API Development"],
    href: "/services/web-development",
  },
  {
    number: "02",
    icon: TrendingUp,
    title: "Digital Marketing & SEO",
    description:
      "Data-driven digital strategies that improve search visibility, generate qualified leads and accelerate business growth.",
    tags: ["SEO Strategy", "Performance Marketing", "Analytics"],
    href: "/services/digital-marketing",
  },
  {
    number: "03",
    icon: Palette,
    title: "Graphic Design & UI Systems",
    description:
      "Distinctive brand identities and intuitive digital experiences designed to connect with customers and strengthen your brand.",
    tags: ["UI/UX Design", "Brand Identity", "Design Systems"],
    href: "/services/graphic-design",
  },
  {
    number: "04",
    icon: Bot,
    title: "AI Agents & Chatbots",
    description:
      "Intelligent AI agents and conversational systems that automate workflows and make business operations smarter.",
    tags: ["AI Automation", "AI Chatbots", "LLM Integration"],
    href: "/services/ai-agents",
  },
  {
    number: "05",
    icon: Layers3,
    title: "WordPress & WooCommerce",
    description:
      "Flexible WordPress websites and e-commerce platforms built to deliver excellent user experiences and easy management.",
    tags: ["WordPress", "WooCommerce", "Custom Themes"],
    href: "/services/wordpress",
  },
];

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

const projects = [
  {
    category: "FULL-STACK DEVELOPMENT",
    title: "High-Performance Trading Platform",
    description:
      "A modern trading experience with streamlined workflows, real-time information and a responsive user interface.",
    result: "3.4x",
    resultLabel: "Faster workflows",
    second: "200k+",
    secondLabel: "Data points",
    tech: ["Next.js", "Node.js", "MongoDB"],
  },
  {
    category: "AI & AUTOMATION",
    title: "Customer Intelligence AI Platform",
    description:
      "An intelligent customer support and automation platform designed to improve response quality and operational efficiency.",
    result: "68%",
    resultLabel: "Less manual work",
    second: "<1.1s",
    secondLabel: "Response time",
    tech: ["AI Agents", "Python", "APIs"],
  },
  {
    category: "E-COMMERCE",
    title: "Headless WooCommerce Experience",
    description:
      "A high-conversion commerce experience with flexible product discovery and a seamless shopping journey.",
    result: "+42%",
    resultLabel: "Conversion uplift",
    second: "4.1k",
    secondLabel: "Monthly orders",
    tech: ["WordPress", "React", "WooCommerce"],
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

const testimonials = [
  {
    name: "Product Manager",
    company: "Technology Company",
    initials: "PM",
    quote:
      "The team brought excellent technical clarity to our project. Communication was transparent, and the delivery process was structured from the beginning.",
  },
  {
    name: "Technology Lead",
    company: "Enterprise Business",
    initials: "TL",
    quote:
      "We appreciated the engineering-first approach. The solution was thoughtfully designed, scalable and aligned with our business requirements.",
  },
  {
    name: "Business Founder",
    company: "Digital Commerce",
    initials: "BF",
    quote:
      "A collaborative team with a strong focus on execution. They understood our goals and helped turn our product vision into a practical solution.",
  },
];

const industries = [
  {
    title: "Technology & SaaS",
    description:
      "Scalable digital platforms and intelligent software solutions.",
    icon: Building2,
    number: "01",
  },
  {
    title: "Education & EdTech",
    description:
      "Modern learning experiences built for the next generation.",
    icon: GraduationCap,
    number: "02",
  },
  {
    title: "Healthcare",
    description:
      "Connected healthcare experiences powered by technology.",
    icon: HeartPulse,
    number: "03",
  },
  {
    title: "E-commerce & Retail",
    description:
      "Digital shopping experiences that drive business growth.",
    icon: ShoppingBag,
    number: "04",
  },
  {
    title: "Finance & FinTech",
    description:
      "Secure and efficient financial technology solutions.",
    icon: Landmark,
    number: "05",
  },
  {
    title: "Manufacturing",
    description:
      "Smarter operations through automation and digital systems.",
    icon: Factory,
    number: "06",
  },
  {
    title: "Logistics",
    description:
      "Connected supply chains and intelligent logistics platforms.",
    icon: Truck,
    number: "07",
  },
  {
    title: "Travel & Hospitality",
    description:
      "Seamless digital journeys for modern travelers.",
    icon: Plane,
    number: "08",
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

      <h2 className="font-[family-name:var(--font-poppins)] text-4xl font-bold leading-[1.15] tracking-tight text-[#102e60] sm:text-5xl lg:text-[60px]">
        {title}
        {highlight && (
          <span className="block bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>

      {description && (
        <p className="mt-6 max-w-2xl font-[family-name:var(--font-inter)] text-base leading-8 text-slate-600 md:text-lg">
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
      className="group inline-flex min-h-[54px] items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-7 py-3.5 font-[family-name:var(--font-inter)] text-[15px] font-bold text-white shadow-[0_8px_25px_rgba(37,99,235,0.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(37,99,235,0.3)]"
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
    <div className="relative mx-auto w-full max-w-[650px]">
      <div className="absolute -left-12 top-10 h-48 w-48 rounded-full bg-blue-400/20 blur-[80px]" />
      <div className="absolute -right-12 bottom-0 h-52 w-52 rounded-full bg-cyan-300/20 blur-[80px]" />

      <div className="relative rounded-2xl border border-white bg-white p-2 shadow-[0_30px_90px_rgba(15,23,42,0.13)]">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Layers3 size={17} />
            </div>
            <span className="font-[family-name:var(--font-poppins)] text-sm font-bold text-slate-800">
              Tanvika Workspace
            </span>
          </div>

          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
          </div>
        </div>

        <div className="grid grid-cols-[110px_1fr] gap-3 p-3 sm:grid-cols-[155px_1fr] sm:gap-5 sm:p-5">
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
                <h3 className="mt-1 font-[family-name:var(--font-poppins)] text-base font-bold text-slate-800 sm:text-xl">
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
                    <span className="font-[family-name:var(--font-poppins)] text-lg font-bold text-slate-800 sm:text-2xl">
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
                <span className="font-[family-name:var(--font-poppins)] text-xs font-bold text-slate-700">
                  Platform Activity
                </span>
                <span className="text-[9px] text-slate-400">
                  Last 7 days
                </span>
              </div>

              <div className="mt-4 flex h-24 items-end gap-2">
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

      <div className="absolute -bottom-6 -left-3 hidden items-center gap-3 rounded-xl border border-slate-100 bg-white p-3 shadow-xl sm:flex">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
          <CheckCircle2 size={20} />
        </div>
        <div>
          <p className="font-[family-name:var(--font-poppins)] text-xs font-bold text-slate-800">
            Deployment Successful
          </p>
          <p className="mt-1 text-[10px] text-slate-400">
            Production environment
          </p>
        </div>
      </div>

      <div className="absolute -right-3 top-12 hidden rounded-xl border border-blue-100 bg-white/95 p-3 shadow-xl backdrop-blur-md sm:block">
        <div className="flex items-center gap-2">
          <Sparkles size={17} className="text-blue-600" />
          <span className="font-[family-name:var(--font-poppins)] text-xs font-bold text-slate-700">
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

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#f8faff]">
      <div className="pointer-events-none absolute -left-48 top-10 h-[500px] w-[500px] rounded-full bg-blue-200/40 blur-[120px]" />
      <div className="pointer-events-none absolute -right-48 top-0 h-[450px] w-[450px] rounded-full bg-cyan-100/60 blur-[120px]" />

      <div className="relative mx-auto max-w-[1280px] px-5 pb-24 pt-20 sm:px-8 sm:pt-28 lg:px-10 lg:pb-28">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-5 py-2.5 shadow-sm">
            <Sparkles size={16} className="text-blue-600" />
            <span className="text-[11px] font-bold uppercase tracking-[1.5px] text-slate-600 sm:text-xs">
              Enterprise Software & AI Engineering
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-poppins)] text-[38px] font-bold leading-[1.15] tracking-[-1.8px] text-[#0b1c30] sm:text-5xl md:text-6xl lg:text-[68px] lg:leading-[1.12]">
            We engineer digital products and software platforms that drive{" "}
            <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
              real business growth.
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-base leading-8 text-slate-500 sm:text-lg sm:leading-9">
            Tanvika Software partners with ambitious startups and modern
            enterprises to build custom web applications, scalable cloud
            infrastructure, intelligent workflows and next-generation digital
            systems.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton href="/contact">Book a Project</PrimaryButton>

            <Link
              href="/portfolio"
              className="group inline-flex min-h-[54px] items-center justify-center gap-3 rounded-lg border border-blue-200 bg-white px-7 py-3.5 text-[15px] font-bold text-blue-700 transition-all hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-50"
            >
              Explore Solutions
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        <div className="mt-20 sm:mt-24">
          <DashboardPreview />
        </div>

        <div className="mx-auto mt-20 grid max-w-5xl grid-cols-2 gap-6 rounded-2xl border border-blue-100/80 bg-white/80 p-7 shadow-[0_12px_45px_rgba(37,99,235,0.04)] backdrop-blur-md sm:grid-cols-4 sm:gap-8 sm:p-9">
          {[
            ["120+", "Projects Delivered"],
            ["99.8%", "Platform Reliability"],
            ["35+", "Technology Experts"],
            ["$140M+", "Client Business Impact"],
          ].map((item, index) => (
            <div
              key={item[0]}
              className={
                index % 2 === 1
                  ? "sm:border-l sm:border-slate-100 sm:pl-8"
                  : ""
              }
            >
              <h3 className="font-[family-name:var(--font-poppins)] text-3xl font-bold tracking-tight text-blue-700 sm:text-4xl">
                {item[0]}
              </h3>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400 sm:text-xs">
                {item[1]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------
   SERVICES
--------------------------------- */

function ServicesSection() {
  return (
    <section className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-7 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <SectionHeading
            eyebrow="OUR CAPABILITIES"
            title="End-to-End Product"
            highlight="Capabilities"
          />

          <p className="max-w-lg text-base leading-8 text-slate-500 lg:justify-self-end">
            Full-lifecycle product engineering, from discovery and architecture
            to deployment and ongoing scale. We combine technical expertise
            with business understanding.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                key={service.number}
                href={service.href}
                className="group relative flex min-h-[310px] flex-col overflow-hidden rounded-xl border border-blue-100/80 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-[0_20px_50px_rgba(37,99,235,0.10)] sm:p-8"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-50 opacity-0 blur-2xl transition group-hover:opacity-100" />

                <div className="relative flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={26} />
                  </span>
                  <span className="text-sm font-semibold text-slate-300">
                    {service.number}
                  </span>
                </div>

                <h3 className="relative mt-7 font-[family-name:var(--font-poppins)] text-xl font-bold leading-snug tracking-tight text-[#0b1c30] sm:text-[22px]">
                  {service.title}
                </h3>

                <p className="relative mt-4 text-[15px] leading-7 text-slate-500">
                  {service.description}
                </p>

                <div className="relative mt-5 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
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
    <section className="bg-[#f4f8ff] py-24 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <SectionHeading
            eyebrow="WHY TANVIKA"
            title="Why Engineering Leaders"
            highlight="Choose Tanvika"
          />

          <p className="max-w-xl text-base leading-8 text-slate-500 lg:justify-self-end">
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
                className="group overflow-hidden rounded-xl border border-blue-100 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-7"
              >
                <div className="flex h-48 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-slate-100 via-blue-50 to-blue-100">
                  <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-white bg-white/80 text-blue-700 shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <div className="absolute inset-0 rounded-3xl bg-blue-300/10 blur-xl" />
                    <Icon size={48} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="mt-7">
                  <span className="text-[10px] font-extrabold tracking-[1.5px] text-blue-600">
                    {item.tag}
                  </span>

                  <h3 className="mt-3 font-[family-name:var(--font-poppins)] text-xl font-bold leading-snug text-[#0b1c30] sm:text-2xl">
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

function ProjectsSection() {
  const repeatedProjects = [...projects, ...projects];

  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title="Proven Client"
            highlight="Deployments"
          />

          <div className="max-w-lg">
            <p className="text-base leading-8 text-slate-500">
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

      <div className="group relative mt-14 overflow-hidden">
        <div className="flex w-max animate-[projectMarquee_45s_linear_infinite] gap-6 px-5 group-hover:[animation-play-state:paused]">
          {repeatedProjects.map((project, index) => (
            <article
              key={`${project.title}-${index}`}
              className="group/card w-[310px] shrink-0 overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-[0_12px_40px_rgba(16,46,96,0.06)] transition-all duration-500 hover:-translate-y-3 hover:border-blue-300 hover:shadow-[0_25px_60px_rgba(37,99,235,0.14)] sm:w-[390px]"
            >
              <div className="relative flex h-60 items-center justify-center overflow-hidden bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(37,99,235,0.18),transparent_65%)] transition-transform duration-700 group-hover/card:scale-125" />

                <div className="relative w-[78%] rounded-xl border border-white bg-white/85 p-4 shadow-xl backdrop-blur-lg transition-transform duration-500 group-hover/card:scale-105">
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

              <div className="p-6 sm:p-7">
                <h3 className="font-[family-name:var(--font-poppins)] text-xl font-bold leading-snug text-[#102e60] sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-[15px]">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-blue-100 bg-blue-50/70 px-3 py-2 text-[10px] font-semibold text-blue-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5">
                  <div>
                    <p className="font-[family-name:var(--font-poppins)] text-3xl font-bold text-blue-700">
                      {project.result}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {project.resultLabel}
                    </p>
                  </div>

                  <div>
                    <p className="font-[family-name:var(--font-poppins)] text-3xl font-bold text-[#102e60]">
                      {project.second}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {project.secondLabel}
                    </p>
                  </div>
                </div>

                <Link
                  href="/portfolio"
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
      </div>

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
    <section className="bg-[#f4f8ff] py-24 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="OUR ENGINEERING PROCESS"
          title="How We"
          highlight="Actually Work"
          center
        />

        <div className="mx-auto mt-14 max-w-4xl">
          <div className="relative flex h-52 items-center justify-center overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-[#0b1c30] via-[#102f63] to-[#1d4ed8] p-8 shadow-[0_25px_70px_rgba(29,78,216,0.18)]">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-[80px]" />
            <div className="absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-blue-400/30 blur-[80px]" />

            <div className="relative text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-cyan-300 backdrop-blur-md">
                <Play size={27} />
              </div>

              <h3 className="mt-5 font-[family-name:var(--font-poppins)] text-2xl font-bold text-white sm:text-3xl">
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
                className="rounded-xl border border-blue-100 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg sm:p-7"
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

                <h3 className="mt-3 font-[family-name:var(--font-poppins)] text-lg font-bold leading-snug text-[#0b1c30]">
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

function IndustriesSection() {
  const repeatedIndustries = [...industries, ...industries];

  return (
    <section className="relative overflow-hidden bg-[#f7faff] py-24 md:py-32">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-200/40 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-200/40 blur-[100px]" />

      <div className="relative mx-auto mb-16 max-w-7xl px-6 md:px-10">
        <SectionHeading
          eyebrow="INDUSTRIES WE EMPOWER"
          title="Technology for"
          highlight="Ambitious Industries."
          description="We help businesses across industries transform ambitious ideas into powerful digital experiences, intelligent platforms, and scalable technology."
        />
      </div>

      <div className="group relative overflow-hidden">
        <div className="flex w-max animate-[industryScroll_35s_linear_infinite] gap-6 px-3 group-hover:[animation-play-state:paused]">
          {repeatedIndustries.map((industry, index) => {
            const Icon = industry.icon;

            return (
              <div
                key={`${industry.number}-${index}`}
                className="group/card relative flex w-[290px] shrink-0 flex-col justify-between overflow-hidden rounded-[28px] border border-blue-100 bg-white p-7 shadow-[0_12px_40px_rgba(16,46,96,0.06)] transition-all duration-500 hover:-translate-y-3 hover:border-blue-300 hover:shadow-[0_25px_60px_rgba(37,99,235,0.14)] md:w-[340px] md:p-9"
              >
                <div>
                  <div className="mb-10 flex items-center justify-between">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-200 transition-transform duration-500 group-hover/card:rotate-6 group-hover/card:scale-110">
                      <Icon size={30} strokeWidth={1.8} />
                    </div>

                    <span className="font-[family-name:var(--font-poppins)] text-sm font-semibold tracking-widest text-slate-300">
                      {industry.number}
                    </span>
                  </div>

                  <h3 className="font-[family-name:var(--font-poppins)] text-2xl font-bold leading-snug text-[#102e60] md:text-[27px]">
                    {industry.title}
                  </h3>

                  <p className="mt-4 text-base leading-7 text-slate-500">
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

                <div className="absolute -bottom-20 -right-20 h-44 w-44 rounded-full bg-blue-100/60 blur-3xl transition-all duration-500 group-hover/card:bg-cyan-200/70" />
              </div>
            );
          })}
        </div>

        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#f7faff] to-transparent md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#f7faff] to-transparent md:w-32" />
      </div>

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

function TestimonialsSection() {
  const repeatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="relative overflow-hidden bg-[#f4f8ff] py-24 sm:py-28">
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

      <div className="group relative mt-16 overflow-hidden">
        <div className="flex w-max animate-[reviewMarquee_38s_linear_infinite] gap-6 px-5 group-hover:[animation-play-state:paused]">
          {repeatedTestimonials.map((item, index) => (
            <article
              key={`${item.name}-${index}`}
              className="relative flex w-[310px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-blue-100 bg-white p-7 shadow-[0_12px_40px_rgba(16,46,96,0.05)] transition-all duration-500 hover:-translate-y-3 hover:border-blue-300 hover:shadow-[0_25px_60px_rgba(37,99,235,0.13)] sm:w-[400px] sm:p-9"
            >
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-50 blur-2xl transition-colors group-hover:bg-cyan-100" />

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

                  <span className="font-[family-name:var(--font-poppins)] text-4xl font-bold text-blue-100">
                    "
                  </span>
                </div>

                <p className="mt-7 text-base leading-8 text-slate-600">
                  {item.quote}
                </p>
              </div>

              <div className="relative mt-9 flex items-center gap-4 border-t border-slate-100 pt-6">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 font-[family-name:var(--font-poppins)] text-lg font-bold text-white shadow-lg shadow-blue-200 transition-transform duration-500 group-hover:scale-105">
                  {item.initials}
                </div>

                <div>
                  <h3 className="font-[family-name:var(--font-poppins)] text-base font-bold text-[#102e60]">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-xs font-medium text-slate-400">
                    {item.company}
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
      </div>

      <p className="relative mt-10 text-center text-xs font-semibold uppercase tracking-widest text-slate-400">
        Hover over reviews to pause the animation
      </p>
    </section>
  );
}

/* --------------------------------
   CONTACT FORM
--------------------------------- */

function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Project Inquiry - ${formData.name}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company}\nService: ${formData.service}\nBudget: ${formData.budget}\n\nProject Details:\n${formData.message}`
    );

    window.location.href = `mailto:info@tanvikasoftware.com?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  const inputClass =
    "mt-2.5 w-full rounded-lg border border-slate-200 bg-white px-4 py-3.5 text-[15px] text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-[#edf4ff] py-24 sm:py-28">
      <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-200/30 blur-[100px]" />
      <div className="absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-cyan-200/30 blur-[100px]" />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl rounded-2xl border border-blue-100 bg-white p-6 shadow-[0_25px_80px_rgba(15,23,42,0.10)] sm:p-10 lg:p-12">
          <div className="text-center">
            <SectionLabel>LET'S COLLABORATE</SectionLabel>

            <h2 className="font-[family-name:var(--font-poppins)] text-3xl font-bold tracking-tight text-[#102e60] sm:text-4xl lg:text-[50px]">
              Start a Project
              <span className="block bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                with Us.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-slate-500">
              Tell us about your business goals. Our team will get in touch to
              understand your requirements and discuss the next steps.
            </p>
          </div>

          {submitted ? (
            <div className="mt-10 rounded-xl border border-emerald-100 bg-emerald-50 p-7 text-center">
              <CheckCircle2
                size={42}
                className="mx-auto text-emerald-600"
              />

              <h3 className="mt-4 font-[family-name:var(--font-poppins)] text-xl font-bold text-slate-800">
                Your email draft is ready!
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Please send the email from your email application to complete
                your inquiry.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-10">
              <div className="grid gap-6 sm:grid-cols-2">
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
                  Company Name
                  <input
                    name="company"
                    value={formData.company}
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
                    <option>Web Development</option>
                    <option>Digital Marketing & SEO</option>
                    <option>Graphic Design & UI/UX</option>
                    <option>AI Agents & Chatbots</option>
                    <option>WordPress & WooCommerce</option>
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
                  className="group inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:shadow-xl sm:w-auto"
                >
                  Send Project Inquiry
                  <Send
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>
              </div>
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
  return (
    <div className="overflow-hidden">
      <Hero />
      <ServicesSection />
      <AdvantagesSection />
      <ProjectsSection />
      <ProcessSection />
      <IndustriesSection />
      <TestimonialsSection />
      <ContactSection />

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
