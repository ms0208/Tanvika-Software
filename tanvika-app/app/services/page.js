
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import HeroImage from "../components/hero-image";
import { apiRequest, submitContactEnquiry } from "../../lib/api";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Database,
  Globe,
  Layers3,
  LineChart,
  Palette,
  Search,
  ShieldCheck,
  Workflow,
  Bot,
  Zap,
  PenTool,
  ShoppingCart,
  Send,
  Braces,
  Rocket,
} from "lucide-react";

const principles = [
  {
    number: "01",
    icon: GitHubIcon,
    title: "Direct GitHub PR Delivery",
    description:
      "Review actual commits, pull requests, technical decisions, and implementation progress directly with our engineers.",
    tag: "FULL TRANSPARENCY",
  },
  {
    number: "02",
    icon: Workflow,
    title: "Bi-Weekly Live Sprint Demos",
    description:
      "See working software throughout development. Every sprint includes a demonstrable milestone and clear next steps.",
    tag: "PREDICTABLE DELIVERY",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Enterprise Response SLAs",
    description:
      "Clear communication channels, documented responsibilities, structured testing, and production-ready delivery standards.",
    tag: "RELIABLE PARTNERSHIP",
  },
];

function GitHubIcon({ size = 22, className = "" }) {
  return <Braces size={size} className={className} />;
}

const plans = [
  {
    name: "Starter Project",
    price: "$15k – $35k",
    description: "For focused digital products and clearly defined projects.",
    features: [
      "Single product or service scope",
      "Dedicated engineering lead",
      "Weekly progress updates",
      "Core testing and deployment",
      "30-day launch support",
    ],
    action: "Start Small",
    featured: false,
  },
  {
    name: "Growth Engineering",
    price: "$35k – $75k",
    description: "For growing businesses building scalable digital systems.",
    features: [
      "Multi-feature product development",
      "Senior engineering team",
      "Bi-weekly sprint demonstrations",
      "Advanced integrations and testing",
      "90-day technical support",
    ],
    action: "Build With Us",
    featured: true,
  },
  {
    name: "Enterprise Partnership",
    price: "$75k+ / Year",
    description: "For complex systems requiring continuous engineering.",
    features: [
      "Dedicated cross-functional team",
      "Enterprise architecture planning",
      "Cloud and infrastructure support",
      "Priority engineering response",
      "Long-term product ownership",
    ],
    action: "Discuss Enterprise",
    featured: false,
  },
];

function SectionLabel({ children, dark = false }) {
  return (
    <div
      className={`mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.17em] ${
        dark ? "text-cyan-300" : "text-blue-600"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, title, highlight, description, center = false, dark = false }) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      <SectionLabel dark={dark}>{eyebrow}</SectionLabel>
      <h2
        className={`text-[26px] font-bold leading-[1.15] tracking-[-0.045em] sm:text-[30px] lg:text-[30px] ${
          dark ? "text-white" : "text-[#0b1c30]"
        }`}
      >
        {title}{" "}
        {highlight && (
          <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>
      {description && (
        <p
          className={`mt-5 text-[15px] leading-8 sm:text-[15px] ${
            dark ? "text-slate-400" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

/* =========================================================
   VISUAL 1 — WEB DEVELOPMENT DASHBOARD
========================================================= */

function WebDashboard() {
  return (
    <div className="overflow-hidden rounded-xl border border-blue-100 bg-white shadow-[0_20px_55px_-25px_rgba(15,23,42,0.25)]">
      <div className="flex items-center justify-between border-b border-blue-100 px-5 py-4">
        <div className="flex items-center gap-2">
          <Code2 size={16} className="text-blue-600" />
          <span className="text-xs font-bold text-[#0b1c30]">
            Monorepo Architecture
          </span>
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-1 font-mono text-xs font-semibold text-emerald-600">
          ● SYSTEM HEALTHY
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3">
        {[
          ["SSR & ISR Optimization", "Next.js"],
          ["Zero-Trust API Protocols", "Security"],
          ["Horizontal Scaling", "Cloud"],
          ["Prisma / MongoDB ORM", "Database"],
          ["Design System", "Frontend"],
          ["CI/CD Automation", "DevOps"],
        ].map(([name, category]) => (
          <div
            key={name}
            className="rounded-lg border border-blue-100 bg-[#f8faff] p-3"
          >
            <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-md bg-blue-100 text-blue-600">
              <Layers3 size={16} />
            </div>
            <div className="text-xs font-bold text-[#0b1c30]">
              {name}
            </div>
            <div className="mt-1 font-mono text-xs text-slate-400">
              {category}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-4 mb-4 rounded-lg bg-[#0b1120] p-4 font-mono text-xs leading-6 text-cyan-300">
        <div className="text-slate-500">{"// Production deployment"}</div>
        <div>
          <span className="text-purple-300">const</span> application ={" "}
          <span className="text-emerald-300">&quot;Tanvika Platform&quot;</span>;
        </div>
        <div>
          application.<span className="text-blue-300">deploy</span>
          (production);
        </div>
        <div className="text-emerald-400">
          ✓ Build completed successfully
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   VISUAL 2 — SEO ANALYTICS
========================================================= */

function SEOVisual() {
  return (
    <div className="rounded-xl border border-blue-100 bg-white p-5 shadow-[0_20px_55px_-25px_rgba(15,23,42,0.25)] sm:p-5">
      <div className="mb-7 flex items-center justify-between gap-3">
        <div>
          <div className="text-xs font-bold text-[#0b1c30]">
            Organic Search Performance
          </div>
          <div className="mt-1 text-xs text-slate-400">
            Illustrative analytics dashboard
          </div>
        </div>
        <span className="rounded-md bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700">
          LAST 90 DAYS
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          ["3.4x", "Traffic Growth"],
          ["48k", "Organic Clicks"],
          ["+42%", "Conversions"],
        ].map(([value, label]) => (
          <div key={label} className="rounded-lg bg-[#f0f7ff] p-3">
            <div className="text-[20px] font-bold text-blue-700 sm:text-[18px]">
              {value}
            </div>
            <div className="mt-1 text-xs font-medium text-slate-500">
              {label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-7">
        <div className="mb-3 flex justify-between text-xs font-semibold text-slate-500">
          <span>Organic visibility trend</span>
          <span className="text-emerald-600">→ Improving</span>
        </div>

        <div className="relative h-36 overflow-hidden rounded-lg bg-gradient-to-b from-blue-50 to-white">
          <div className="absolute inset-0 flex flex-col justify-between">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="border-t border-blue-100" />
            ))}
          </div>
          <svg
            viewBox="0 0 500 140"
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="seoFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity=".25" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 115 C45 108 55 92 100 99 S170 80 210 77 S270 83 310 56 S390 52 420 32 S470 23 500 8 V140 H0Z"
              fill="url(#seoFill)"
            />
            <path
              d="M0 115 C45 108 55 92 100 99 S170 80 210 77 S270 83 310 56 S390 52 420 32 S470 23 500 8"
              fill="none"
              stroke="#2563eb"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {["Technical SEO", "Content Strategy", "Keyword Research", "GA4"].map(
          (item) => (
            <span
              key={item}
              className="rounded-full border border-blue-100 bg-white px-3 py-1.5 font-mono text-xs text-slate-500"
            >
              {item}
            </span>
          )
        )}
      </div>
    </div>
  );
}

/* =========================================================
   VISUAL 3 — DESIGN SYSTEM
========================================================= */

function DesignVisual() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="overflow-hidden rounded-xl border border-blue-100 bg-white shadow-lg">
        <Image
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=700&q=85"
          alt="Modern collaborative design workspace"
          width={700}
          height={450}
          unoptimized
          className="h-32 w-full object-cover sm:h-36"
          loading="lazy"
        />
        <div className="p-4">
          <div className="text-xs font-bold text-[#0b1c30]">
            Design System Architecture
          </div>
          <p className="mt-2 text-xs leading-5 text-slate-500">
            Consistent, reusable product experiences.
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-blue-100 bg-white p-4 shadow-lg">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs font-bold text-[#0b1c30]">
            Brand Identity
          </span>
          <Palette size={15} className="text-blue-600" />
        </div>

        <div className="space-y-3">
          <div className="h-3 w-full rounded-full bg-blue-600" />
          <div className="h-3 w-4/5 rounded-full bg-cyan-400" />
          <div className="h-3 w-3/5 rounded-full bg-indigo-500" />
        </div>

        <div className="mt-7 grid grid-cols-3 gap-2">
          {["#2563EB", "#06B6D4", "#0B1120"].map((color) => (
            <div key={color}>
              <div
                className="h-10 rounded-md"
                style={{ backgroundColor: color }}
              />
              <div className="mt-1 text-xs text-slate-400">{color}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-md bg-[#eff4ff] p-3">
          <div className="text-xs font-bold text-[#0b1c30]">
            Aa Typography
          </div>
          <div className="mt-1 text-xs text-slate-500">
            Modern · Clear · Consistent
          </div>
        </div>
      </div>

      <div className="dark-dynamic col-span-2 flex items-center justify-between gap-4 rounded-xl bg-[#0b1120] p-5 text-white shadow-md">
        <div>
          <div className="text-sm font-bold">
            Impact. Copy. Code. Ship Faster.
          </div>
          <div className="mt-2 text-xs text-slate-400">
            A design-to-development workflow built for scale.
          </div>
        </div>
        <PenTool size={25} className="shrink-0 text-cyan-300" />
      </div>
    </div>
  );
}

/* =========================================================
   VISUAL 4 — AI AGENT ARCHITECTURE
========================================================= */

function AIVisual() {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#101d32] shadow-[0_25px_70px_-20px_rgba(0,0,0,0.5)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/20 text-cyan-300">
            <Bot size={19} />
          </div>
          <div>
            <div className="text-xs font-bold text-white">
              Enterprise Agent Workspace
            </div>
            <div className="mt-1 font-mono text-xs text-slate-400">
              ORCHESTRATION ENGINE v2.4
            </div>
          </div>
        </div>
        <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 font-mono text-xs text-emerald-300">
          ● AGENTS ONLINE
        </span>
      </div>

      <div className="space-y-3 p-5">
        <div className="rounded-lg border border-blue-400/20 bg-blue-500/10 p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold text-cyan-300">
              Master Orchestrator
            </span>
            <Workflow size={15} className="text-cyan-300" />
          </div>
          <p className="text-xs leading-5 text-slate-400">
            Receives requests, understands intent, and distributes work to
            specialized agents.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="h-6 border-l border-dashed border-blue-400/50" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            ["Research Agent", Search],
            ["Knowledge Agent", Database],
            ["Automation Agent", Zap],
            ["Response Agent", MessageSquareIcon],
          ].map(([name, Icon]) => (
            <div
              key={name}
              className="rounded-lg border border-white/10 bg-[#17263c] p-4"
            >
              <Icon size={17} className="mb-3 text-blue-300" />
              <div className="text-xs font-bold text-white">{name}</div>
              <div className="mt-2 font-mono text-xs text-emerald-300">
                ● ACTIVE
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-cyan-400/20 bg-cyan-400/5 p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-300">
            <Database size={15} />
            Enterprise Knowledge Layer
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {["Vector DB", "RAG Pipeline", "LLM", "API Tools"].map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-xs text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MessageSquareIcon(props) {
  return <Workflow {...props} />;
}

/* =========================================================
   VISUAL 5 — WORDPRESS / COMMERCE
========================================================= */

function WordPressVisual() {
  const rows = [
    ["Product Catalog", "Connected", "Optimized"],
    ["Payment Gateway", "Connected", "Secure"],
    ["Inventory API", "Connected", "Synced"],
    ["Order Management", "Connected", "Active"],
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-blue-100 bg-white shadow-[0_20px_55px_-25px_rgba(15,23,42,0.25)]">
      <div className="flex items-center justify-between border-b border-blue-100 p-5">
        <div className="flex items-center gap-2">
          <ShoppingCart size={17} className="text-blue-600" />
          <span className="text-xs font-bold text-[#0b1c30]">
            Headless Commerce Platform
          </span>
        </div>
        <span className="rounded-full bg-blue-50 px-3 py-1.5 font-mono text-xs font-bold text-blue-700">
          LIVE
        </span>
      </div>

      <div className="overflow-x-auto p-5">
        <div className="min-w-[340px]">
          <div className="mb-4 grid grid-cols-3 gap-4 font-mono text-xs font-bold uppercase tracking-wider text-slate-400">
            <span>Integration</span>
            <span>Status</span>
            <span>Health</span>
          </div>

          {rows.map(([name, status, health]) => (
            <div
              key={name}
              className="grid grid-cols-3 gap-4 border-t border-blue-50 py-4 text-xs"
            >
              <span className="font-semibold text-[#0b1c30]">{name}</span>
              <span className="text-emerald-600">● {status}</span>
              <span className="font-semibold text-blue-600">{health}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-5 mb-5 flex items-start gap-3 rounded-lg bg-blue-50 p-4">
        <ShieldCheck size={20} className="shrink-0 text-blue-600" />
        <div>
          <div className="text-xs font-bold text-[#0b1c30]">
            99.9% Edge-Cache Hit Guarantee
          </div>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Architecture designed for fast content delivery and reliable
            commerce operations.
          </p>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default function ServicesPage() {
  const [publishedServices, setPublishedServices] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [servicesError, setServicesError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    companyName: "",
    service: "Other",
    budget: "",
    details: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    apiRequest("/services")
      .then((data) => {
        if (!Array.isArray(data.items)) throw new Error("The services API returned an invalid response.");
        const icons = [Code2, LineChart, Palette, Bot, Globe];
        setPublishedServices(
          data.items.map((service, index) => ({
            ...service,
            number: String(index + 1).padStart(2, "0"),
            href: `/services/${service.slug}`,
            eyebrow: service.tags?.[0] || "SERVICE CAPABILITY",
            points: service.features ?? [],
            stack: service.tags ?? [],
            icon: icons[index % icons.length],
            reverse: index % 2 === 1,
          })),
        );
      })
      .catch((error) => setServicesError(error instanceof Error ? error.message : "Could not load services."))
      .finally(() => setServicesLoading(false));
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setSubmitted(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    try {
      await submitContactEnquiry({
        ...form,
        message: form.details,
      });
      setSubmitted(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Unable to submit your enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  const visuals = [
    <WebDashboard key="web" />,
    <SEOVisual key="seo" />,
    <DesignVisual key="design" />,
    <AIVisual key="ai" />,
    <WordPressVisual key="wordpress" />,
  ];

  return (
    <main className="overflow-hidden bg-[#f8faff] text-[#0b1c30]">

      {/* =====================================================
          01 — HERO
      ===================================================== */}

      <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#f8faff] via-[#f0f6ff] to-[#f8faff] pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pt-24">

        <div className="pointer-events-none absolute -left-40 top-0 -z-10 h-[450px] w-[450px] rounded-full bg-blue-400/15 blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 top-32 -z-10 h-[450px] w-[450px] rounded-full bg-cyan-300/20 blur-[120px]" />

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">

          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-blue-600">
              TANVIKA SOFTWARE / ENGINEERING CAPABILITIES
            </div>
            <div className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-slate-500">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Available for New Projects
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">

            <div className="lg:col-span-7">

              <h1 className="max-w-4xl text-[40px] font-bold leading-[1.12] tracking-[-0.055em] text-[#0b1c30] sm:text-[34px] lg:text-[36px]">

                Service Capabilities.

                <span className="mt-1 block bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                  Zero Bloated Agency Layers.
                </span>

              </h1>

              <p className="mt-7 max-w-2xl text-[15px] leading-8 text-slate-600 sm:text-[15px]">
                We partner directly with founders, CTOs, and product leaders
                to engineer, build, and scale world-class systems. No
                middlemen. No unnecessary intermediaries. Just senior
                engineering, design, and programmatic execution.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">

              <a
                href="#consultation"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 text-sm font-bold text-white shadow-[0_8px_25px_-8px_rgba(37,99,235,0.55)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-8px_rgba(37,99,235,0.5)]"
              >
                Start Engineering With Us
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <a
                href="#capabilities"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-white/80 px-6 py-3.5 text-xs font-semibold text-blue-700 transition-all hover:border-blue-500 hover:bg-blue-50"
              >
                Explore Our Capabilities
                <ArrowUpRight size={15} />
              </a>

              </div>
            </div>

            <div className="relative lg:col-span-5">
              <HeroImage
                src="/images/heroes/services-infrastructure.webp"
                alt="Modern data center infrastructure representing connected software, cloud, and automation services"
              />
              <div className="absolute inset-x-0 bottom-0 rounded-b-[1.75rem] bg-gradient-to-t from-[#0b1120]/95 via-[#0b1120]/75 to-transparent p-5 pt-20 text-white sm:p-5 sm:pt-24">
                <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 font-mono text-xs font-semibold text-cyan-300 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                  ENGINEERING-FIRST DELIVERY
                </div>
                <h2 className="text-[16px] font-bold sm:text-[20px]">
                  Senior Engineers. Direct Repository Access.
                </h2>
                <p className="mt-2 text-xs leading-6 text-slate-300">
                  From technical discovery to production deployment, your
                  project stays in the hands of experienced practitioners.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["GitHub PRs", "Live Demos", "Cloud Ready"].map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/20 bg-white/10 px-2.5 py-1.5 font-mono text-xs text-white backdrop-blur-md"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

      </section>

      {/* =====================================================
          02 — SERVICE CAPABILITIES
      ===================================================== */}

      <section id="capabilities" className="bg-[#f8faff] py-16 sm:py-16 lg:py-16">

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">

          <div className="mb-14">
            <SectionHeading
              eyebrow="OUR ENGINEERING CAPABILITIES"
              title="Service Capabilities."
              highlight="One Engineering Partner."
              description="A connected set of technology capabilities designed to help ambitious businesses launch, scale, automate, and grow."
            />
          </div>

          {servicesLoading ? (
            <p role="status" className="text-center text-sm text-slate-500">Loading services...</p>
          ) : servicesError ? (
            <p role="alert" className="text-center text-sm text-red-600">{servicesError}</p>
          ) : publishedServices.length === 0 ? (
            <p className="text-center text-sm text-slate-500">No services have been published yet.</p>
          ) : <div className="space-y-20 lg:space-y-28">

            {publishedServices.map((service, index) => {
              const Icon = service.icon;
              const dark = service.dark ?? false;
              const visual = visuals[index % visuals.length];

              return (
                <div
                  key={service.number}
                  className={`relative grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-5 ${
                    dark
                      ? "dark-dynamic overflow-hidden rounded-xl bg-[#0b1120] p-5 sm:p-5 lg:p-5"
                      : ""
                  }`}
                >

                  {dark && (
                    <>
                      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/15 blur-[100px]" />
                      <div className="pointer-events-none absolute -bottom-40 left-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[100px]" />
                    </>
                  )}

                  <div
                    className={`relative z-10 lg:col-span-5 ${
                      service.reverse ? "lg:order-2" : ""
                    }`}
                  >

                    <SectionLabel dark={dark}>
                      {service.number} / {service.eyebrow}
                    </SectionLabel>

                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
                      <Icon size={24} />
                    </div>

                    <h2
                      className={`text-[26px] font-bold leading-tight tracking-[-0.04em] sm:text-[30px] ${
                        dark ? "text-white" : "text-[#0b1c30]"
                      }`}
                    >
                      {service.title}
                    </h2>

                    <p
                      className={`mt-5 text-[15px] leading-8 ${
                        dark ? "text-slate-400" : "text-slate-600"
                      }`}
                    >
                      {service.description}
                    </p>

                    <div className="mt-7">
                      <div
                        className={`mb-4 font-mono text-xs font-bold uppercase tracking-widest ${
                          dark ? "text-cyan-300" : "text-blue-700"
                        }`}
                      >
                        Engineering Capabilities
                      </div>

                      <div className="space-y-3">
                        {service.points.map((point) => (
                          <div
                            key={point}
                            className="flex items-start gap-3"
                          >
                            <CheckCircle2
                              size={16}
                              className={`mt-0.5 shrink-0 ${
                                dark ? "text-cyan-300" : "text-blue-600"
                              }`}
                            />
                            <span
                              className={`text-xs font-medium leading-6 ${
                                dark ? "text-slate-300" : "text-slate-700"
                              }`}
                            >
                              {point}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {service.stack.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-md border px-3 py-2 font-mono text-xs ${
                            dark
                              ? "border-white/10 bg-white/5 text-slate-300"
                              : "border-blue-100 bg-white text-slate-500"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href="#consultation"
                      className={`group mt-8 inline-flex items-center gap-3 text-xs font-bold ${
                        dark
                          ? "text-cyan-300 hover:text-white"
                          : "text-blue-700 hover:text-blue-500"
                      }`}
                    >
                      Discuss Your {service.title.split(" ")[0]} Project
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </a>

                  </div>

                  <div
                    className={`relative z-10 lg:col-span-7 ${
                      service.reverse ? "lg:order-1" : ""
                    }`}
                  >
                    {service.imageUrl ? (
                      <HeroImage
                        src={service.imageUrl}
                        alt={`${service.title} service image`}
                        unoptimized={service.imageUrl.startsWith("http")}
                      />
                    ) : visual}
                  </div>

                </div>
              );
            })}

          </div>}

        </div>

      </section>

      {/* =====================================================
          03 — TRANSPARENCY PRINCIPLES
      ===================================================== */}

      <section className="bg-[#eff4ff] py-20 sm:py-16 lg:py-16">

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">

          <SectionHeading
            eyebrow="WHY TANVIKA SOFTWARE"
            title="Radical Transparency."
            highlight="Senior Ownership."
            description="We operate as an embedded engineering team, not a traditional agency. Direct access, measurable delivery, and real engineering ownership."
            center
          />

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">

            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="group rounded-xl border border-blue-100 bg-white p-5 shadow-[0_10px_35px_-25px_rgba(15,23,42,0.3)] transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-[0_20px_45px_-20px_rgba(37,99,235,0.2)] sm:p-5"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={23} />
                    </div>
                    <span className="font-mono text-xs text-slate-300">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="text-[20px] font-bold text-[#0b1c30]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-xs leading-7 text-slate-600">
                    {item.description}
                  </p>

                  <div className="mt-7 border-t border-blue-100 pt-5 font-mono text-xs font-bold tracking-widest text-blue-700">
                    {item.tag}
                  </div>
                </div>
              );
            })}

          </div>

          {/* =================================================
              04 — ENGAGEMENT PLANS
          ================================================= */}

          <div className="mt-16">

            <SectionHeading
              eyebrow="ENGAGEMENT MODELS"
              title="Predictable, Scope-Locked"
              highlight="Engagements."
              description="Flexible engineering partnerships with clear deliverables, defined responsibilities, and transparent project milestones."
              center
            />

            <div className="mt-12 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3">

              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`relative flex flex-col rounded-xl border p-5 transition-all duration-300 hover:-translate-y-2 sm:p-5 ${
                    plan.featured
                      ? "border-blue-500 bg-white shadow-[0_20px_60px_-20px_rgba(37,99,235,0.3)]"
                      : "border-blue-100 bg-white shadow-sm hover:border-blue-300"
                  }`}
                >

                  {plan.featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-blue-600 px-5 py-2 font-mono text-xs font-bold tracking-widest text-white shadow-lg">
                      MOST POPULAR
                    </div>
                  )}

                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-blue-600">
                    {plan.name}
                  </div>

                  <div className="mt-6 text-[26px] font-bold tracking-tight text-[#0b1c30] sm:text-[30px]">
                    {plan.price}
                  </div>

                  <p className="mt-4 min-h-[44px] text-xs leading-6 text-slate-500">
                    {plan.description}
                  </p>

                  <div className="my-7 h-px bg-blue-100" />

                  <div className="mb-4 font-mono text-xs font-bold uppercase tracking-widest text-slate-500">
                    Engagement Includes
                  </div>

                  <div className="flex-1 space-y-4">
                    {plan.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-3 text-xs text-slate-600"
                      >
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-blue-600"
                        />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <a
                    href="#consultation"
                    className={`mt-9 flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-xs font-bold transition-all ${
                      plan.featured
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-200 hover:bg-blue-700"
                        : "border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white"
                    }`}
                  >
                    {plan.action}
                    <ArrowRight size={15} />
                  </a>

                </div>
              ))}

            </div>

            <p className="mt-6 text-center text-xs leading-6 text-slate-500">
              Indicative engagement ranges only. Final pricing depends on
              project scope, technical complexity, and delivery requirements.
            </p>

          </div>

        </div>

      </section>

      {/* =====================================================
          05 — CONSULTATION FORM
      ===================================================== */}

      <section
        id="consultation"
        className="bg-white py-20 sm:py-16 lg:py-16"
      >

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">

          <div className="grid grid-cols-1 gap-5 rounded-xl border border-blue-100 bg-gradient-to-br from-[#f0f7ff] via-white to-[#eaf3ff] p-5 shadow-[0_25px_80px_-35px_rgba(37,99,235,0.25)] sm:p-5 lg:grid-cols-12 lg:items-center lg:gap-5 lg:p-5">

            <div className="lg:col-span-5">

              <SectionLabel>DIRECT ENGINEERING ENGAGEMENT</SectionLabel>

              <h2 className="text-[26px] font-bold leading-tight tracking-[-0.045em] text-[#0b1c30] sm:text-[30px] lg:text-[30px]">
                Schedule an Architectural Discovery Session
              </h2>

              <p className="mt-6 text-[15px] leading-8 text-slate-600">
                Tell us what you&apos;re building. Our team will understand your
                technical requirements, identify the right engineering
                approach, and help define your next milestone.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Direct consultation with senior engineers",
                  "Technical discovery and requirements review",
                  "Recommended architecture and delivery roadmap",
                  "Clear scope and transparent project estimation",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-blue-600"
                    />
                    <span className="text-xs leading-6 text-slate-700">
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex items-center gap-3 border-t border-blue-100 pt-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0b1c30]">
                    Confidential Project Discussion
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    Your project information is handled responsibly.
                  </div>
                </div>
              </div>

            </div>

            <div className="rounded-xl border border-blue-100 bg-white p-5 shadow-[0_15px_50px_-25px_rgba(15,23,42,0.2)] sm:p-5 lg:col-span-7">

              <div className="mb-7 flex items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-blue-600">
                    Project Discovery / Intake
                  </div>
                  <h3 className="mt-2 text-[20px] font-bold text-[#0b1c30]">
                    Tell us about your project
                  </h3>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Rocket size={22} />
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                      Full Name
                    </label>
                    <input
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full rounded-lg border border-slate-200 bg-[#f8faff] px-4 py-3.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                      Work Email
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full rounded-lg border border-slate-200 bg-[#f8faff] px-4 py-3.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                      Phone Number *
                    </span>
                    <input
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full rounded-lg border border-slate-200 bg-[#f8faff] px-4 py-3.5 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                      Company Name (optional)
                    </span>
                    <input
                      name="companyName"
                      value={form.companyName}
                      onChange={handleChange}
                      placeholder="Your company"
                      className="w-full rounded-lg border border-slate-200 bg-[#f8faff] px-4 py-3.5 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                      Primary Service
                    </label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-200 bg-[#f8faff] px-4 py-3.5 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >
                      {publishedServices.map((service) => (
                        <option key={service._id} value={service.title}>{service.title}</option>
                      ))}
                      <option value="Other">Other / Multiple services</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                      Estimated Budget
                    </label>
                    <select
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-200 bg-[#f8faff] px-4 py-3.5 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="">Let&apos;s discuss</option>
                      <option value="under-15k">Under $15k</option>
                      <option value="15k-35k">$15k – $35k</option>
                      <option value="35k-75k">$35k – $75k</option>
                      <option value="75k-plus">$75k+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                    Project Requirements
                  </label>
                  <textarea
                    name="details"
                    rows={4}
                    required
                    value={form.details}
                    onChange={handleChange}
                    placeholder="Describe your product, current technology stack, business objectives, or technical challenges..."
                    className="w-full resize-none rounded-lg border border-slate-200 bg-[#f8faff] px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="group flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 text-sm font-bold text-white shadow-[0_8px_25px_-8px_rgba(37,99,235,0.5)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_-8px_rgba(37,99,235,0.5)] disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Request Engineering Discovery"}
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>

                {submitError && (
                  <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-center text-xs font-semibold text-red-700">
                    {submitError}
                  </p>
                )}

                {submitted && (
                  <div
                    role="status"
                    className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-center text-xs font-semibold text-emerald-700"
                  >
                    Your enquiry was received. Our team will be in touch soon.
                  </div>
                )}

                <p className="text-center font-mono text-xs text-slate-400">
                  NO OBLIGATION. NO SALES PRESSURE. JUST ENGINEERING.
                </p>

              </form>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          06 — FOOTER
      ===================================================== */}

      <footer className="dark-dynamic bg-[#0b1120] pb-8 pt-16 text-white sm:pt-20">

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">

          <div className="mb-12 flex flex-col justify-between gap-5 rounded-xl border border-white/10 bg-white/[0.055] p-5 sm:p-5 lg:flex-row lg:items-center">

            <div className="max-w-xl">
              <SectionLabel dark>ENGINEERING NEWSLETTER</SectionLabel>

              <h3 className="text-[22px] font-bold leading-tight text-white sm:text-[26px]">
                Stay Ahead of Edge Systems & AI Architectures
              </h3>

              <p className="mt-3 text-[15px] leading-7 text-slate-400">
                Engineering insights, modern software architecture, AI
                developments, and practical technology perspectives.
              </p>
            </div>

            <a
              href="mailto:info@tanvikasoftware.com"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-lg bg-blue-600 px-6 py-4 text-sm font-bold text-white transition-all hover:bg-blue-500"
            >
              Contact Our Team
              <ArrowRight size={17} />
            </a>

          </div>

          <div className="grid grid-cols-1 gap-5 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">

            <div>
              <div className="mb-6 font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
                01 / Core Services
              </div>
              <ul className="space-y-4 text-xs text-slate-400">
                {publishedServices.map((service) => (
                  <li key={service._id}>
                    <Link
                      href={service.href}
                      className="transition-colors hover:text-cyan-300"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-6 font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
                02 / Company
              </div>
              <ul className="space-y-4 text-xs text-slate-400">
                {[
                  ["About Tanvika", "/about"],
                  ["Our Portfolio", "/portfolio"],
                  ["Industries", "/industries"],
                  ["Case Studies", "/work"],
                  ["Contact", "/contact"],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="transition-colors hover:text-cyan-300"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-6 font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
                03 / Technology
              </div>
              <ul className="space-y-4 text-xs text-slate-400">
                {[
                  "Modern Web Architecture",
                  "Cloud & DevOps Engineering",
                  "AI & Intelligent Automation",
                  "Digital Product Design",
                  "Enterprise Integrations",
                ].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-6 font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
                04 / Get In Touch
              </div>
              <div className="space-y-4 text-xs text-slate-400">
                <a
                  href="mailto:info@tanvikasoftware.com"
                  className="flex items-center gap-3 transition-colors hover:text-cyan-300"
                >
                  <Send size={15} />
                  info@tanvikasoftware.com
                </a>
                <a
                  href="/contact"
                  className="flex items-center gap-3 transition-colors hover:text-cyan-300"
                >
                  <Globe size={15} />
                  Contact Our Team
                </a>
                <div className="flex items-center gap-3">
                  <ShieldCheck size={15} />
                  Quality-Driven Engineering
                </div>
              </div>
            </div>

          </div>

          <div className="flex flex-col justify-between gap-5 pt-8 text-center sm:flex-row sm:items-center sm:text-left">
            <div className="flex flex-wrap justify-center gap-5 text-xs text-slate-500 sm:justify-end">
              <a href="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </a>
              <a href="/terms" className="hover:text-white">
                Terms of Service
              </a>
              <a href="/contact" className="hover:text-white">
                Contact
              </a>
            </div>
          </div>

        </div>

      </footer>

    </main>
  );
}
