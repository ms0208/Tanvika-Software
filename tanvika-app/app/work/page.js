
"use client";

import { useState } from "react";
import HeroImage from "../components/hero-image";

import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  CheckCircle2,
  Clock3,
  Cloud,
  Code2,
  Cpu,
  Database,
  Download,
  FileText,
  Gauge,
  Globe,
  Headphones,
  Layers3,
  LockKeyhole,
  Mail,
  MessageSquare,
  Monitor,
  Network,
  RefreshCw,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  TrendingUp,
  Workflow,
  Zap,
  Server,
  CircleDot,
  Fingerprint,
} from "lucide-react";

// CASE STUDY DATA

const caseStudies = [
  {
    id: 1,
    category: "FinTech & High-Frequency Trading",
    filter: "fintech",
    client: "Apex Markets",
    title:
      "Migrating a legacy FX trading platform to Next.js 14 & WebSockets with zero downtime",
    description:
      "Apex Markets executes over 1.2M daily currency orders. Their legacy PHP/Angular monolith suffered from distribution delays, socket disconnections, and dropped trading frames during non-market-hour deployments.",
    challenge:
      "2.8-second order execution latency under peak volatility. Frequent frame loss led to slippage disputes and significant client churn across institutional liquidity providers.",
    solution:
      "Refactored core services into isolated Next.js micro-frontends with edge-rendered data delivery. Deployed a no-downtime migration between legacy and modern WebSocket architecture.",
    stats: [
      { value: "3.4x", label: "Faster execution" },
      { value: "100%", label: "Zero downtime" },
      { value: "$45M", label: "Daily transaction volume" },
    ],
    quote:
      "Tanvika engineered our core financial platform from scratch in under four months with zero downtime. Our app execution latency fell below 280ms, outperforming vendor benchmarks.",
    author: "Vikram Rao",
    designation: "Chief Technology Officer, Apex Markets",
    visual: "fintech",
    theme: "light",
  },
  {
    id: 2,
    category: "Enterprise AI & Automation",
    filter: "ai",
    client: "DataSync Labs",
    title:
      "Custom enterprise RAG copilot resolving 8,000+ support tickets weekly with CRM bidirectional sync",
    description:
      "DataSync Labs serves over 650 SaaS brands. Exponential customer growth created their support queue to bottleneck at a 35-minute response time, requiring a knowledge-grounded automation framework for immediate case resolution.",
    challenge:
      "Support queues grew by 65%, with fragmented knowledge repositories and manual CRM updates creating operational bottlenecks.",
    solution:
      "Implemented an enterprise RAG architecture with vector-based retrieval, contextual reasoning, and real-time bidirectional CRM synchronization.",
    stats: [
      { value: "68%", label: "Support automation" },
      { value: "<1.1s", label: "Response latency" },
      { value: "8,000+", label: "Weekly resolutions" },
    ],
    quote:
      "The AI copilot handles the majority of our tier-one enquiries without sacrificing accuracy. It has completely transformed our engineering support team's focus and saved us hundreds of hours annually.",
    author: "Sarah Lin",
    designation: "VP of Digital Operations, DataSync Labs",
    visual: "ai",
    theme: "dark",
  },
  {
    id: 3,
    category: "E-Commerce Transformation",
    filter: "ecommerce",
    client: "Lumina Living",
    title:
      "Headless WooCommerce transformation boosting international checkout conversions by 42%",
    description:
      "Lumina Living is an upscale Scandinavian furniture and decor retailer selling in 14 countries. Their legacy monolithic WordPress setup crumbled under peak marketing campaigns, with cart abandonment surging past 78% due to its checkout loading constraints.",
    challenge:
      "A 2.8-second mobile navigation delay and sluggish checkout flows resulted in lost revenue during seasonal campaigns.",
    solution:
      "Decoupled the WooCommerce CMS into a Next.js storefront with an edge-first architecture, optimized payment processing, and global caching.",
    stats: [
      { value: "+42%", label: "Checkout conversion" },
      { value: "99.8%", label: "Edge cache hit rate" },
      { value: "4.1x", label: "Faster page loads" },
    ],
    quote:
      "The transformed storefront gave our international customers a significantly faster shopping experience and helped us improve conversion across all major markets.",
    author: "Elena Martin",
    designation: "Director of E-Commerce, Lumina Living",
    visual: "ecommerce",
    theme: "light",
  },
];

const filters = [
  { label: "All Work", value: "all" },
  { label: "Data Development", value: "data" },
  { label: "FinTech & High-Frequency", value: "fintech" },
  { label: "AI & RAG Workflows", value: "ai" },
  { label: "Healthcare Workflows", value: "healthcare" },
  { label: "Digital Marketing", value: "marketing" },
  { label: "E-Commerce", value: "ecommerce" },
];

const principles = [
  {
    icon: Gauge,
    title: "P99 Sub-300ms SLA",
    description:
      "Edge routing and distributed caching ensure consistent performance during high-concurrency traffic and demanding workloads.",
    tags: ["EDGE COMPUTING", "LOW LATENCY"],
  },
  {
    icon: ShieldCheck,
    title: "SOC 2 & HIPAA Rigor",
    description:
      "Field-level data encryption, zero-trust access control, and immutable audit trails for enterprise environments.",
    tags: ["ZERO TRUST", "COMPLIANCE"],
  },
  {
    icon: Fingerprint,
    title: "Zero-Hallucination RAG",
    description:
      "Deterministic citation engines and cross-source retrieval that ensure AI answers are grounded in verified information.",
    tags: ["AI GOVERNANCE", "RAG"],
  },
  {
    icon: RefreshCw,
    title: "Zero-Downtime Cutover",
    description:
      "Canary releases and blue-green migration pipelines minimize operational interruptions and deployment risk.",
    tags: ["CI/CD", "HIGH AVAILABILITY"],
  },
];

// REUSABLE COMPONENTS

function SectionBadge({ children, dark = false }) {
  return (
    <div
      className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold tracking-wider ${
        dark
          ? "border-cyan-400/20 bg-cyan-400/10 text-cyan-300"
          : "border-blue-100 bg-blue-50 text-blue-700"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
      {children}
    </div>
  );
}

function Stat({ value, label, dark = false }) {
  return (
    <div
      className={`rounded-xl p-3 sm:p-4 ${
        dark ? "bg-white/[0.06]" : "bg-white shadow-sm"
      }`}
    >
      <p
        className={`text-2xl font-extrabold tracking-tight sm:text-3xl ${
          dark ? "text-cyan-300" : "text-blue-700"
        }`}
      >
        {value}
      </p>
      <p
        className={`mt-1 text-xs font-medium sm:text-xs ${
          dark ? "text-slate-400" : "text-slate-500"
        }`}
      >
        {label}
      </p>
    </div>
  );
}

function CaseButton({ children, href = "/contact" }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-xs font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-1 hover:bg-blue-700"
    >
      {children}
      <ArrowRight size={16} />
    </a>
  );
}

// FINTECH DASHBOARD VISUAL

function FintechVisual() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#07111f] p-3 shadow-2xl sm:p-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-400">
            <TrendingUp size={17} />
          </div>
          <div>
            <p className="text-xs font-bold text-white">APEX MARKETS</p>
            <p className="text-xs text-slate-500">Institutional FX Terminal</p>
          </div>
        </div>
        <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-xs font-bold text-emerald-400">
          ● Live Market
        </span>
      </div>

      <div className="mt-4 flex items-end justify-between">
        <div>
          <p className="text-xs text-slate-500">TOTAL TRADING VOLUME</p>
          <p className="mt-1 text-xl font-extrabold text-white sm:text-2xl">
            $12,845,900.50
          </p>
        </div>
        <p className="text-xs font-bold text-emerald-400">+18.42%</p>
      </div>

      <div className="mt-5 rounded-xl bg-[#101e31] p-3">
        <div className="mb-3 flex justify-between text-xs text-slate-400">
          <span>Market performance</span>
          <span>24H / USD</span>
        </div>

        <svg viewBox="0 0 420 170" className="w-full" fill="none">
          {[30, 70, 110, 150].map((y) => (
            <path
              key={y}
              d={`M0 ${y} H420`}
              stroke="#334155"
              strokeDasharray="3 5"
            />
          ))}
          <path
            d="M0 125 C30 120 30 95 65 100 S105 135 130 105 S165 35 200 68 S240 120 270 80 S310 115 340 45 S380 65 420 15"
            stroke="#22d3ee"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M0 125 C30 120 30 95 65 100 S105 135 130 105 S165 35 200 68 S240 120 270 80 S310 115 340 45 S380 65 420 15 V170 H0Z"
            fill="url(#tradeGradient)"
            opacity=".25"
          />
          <defs>
            <linearGradient id="tradeGradient" x1="200" y1="15" x2="200" y2="170">
              <stop stopColor="#22d3ee" />
              <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          ["EUR/USD", "1.1242", "+0.42%"],
          ["GBP/USD", "1.2742", "+0.28%"],
          ["USD/JPY", "154.21", "-0.12%"],
        ].map(([name, value, change]) => (
          <div key={name} className="rounded-lg bg-white/[0.05] p-2">
            <p className="text-xs text-slate-500">{name}</p>
            <p className="mt-1 text-xs font-bold text-white">{value}</p>
            <p className="mt-1 text-xs text-emerald-400">{change}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-500">
        <span>WEBSOCKET CONNECTION</span>
        <span className="text-emerald-400">● CONNECTED</span>
      </div>
    </div>
  );
}

// AI DASHBOARD VISUAL

function AIDashboardVisual() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101d30] p-4 shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <p className="text-xs font-bold text-white">RAG COPILOT</p>
          <p className="mt-1 text-xs text-slate-500">
            Enterprise AI Knowledge Engine
          </p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
          <Sparkles size={19} />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          ["8,000+", "Weekly tickets"],
          ["68%", "Automation"],
          ["1.1s", "Response time"],
        ].map(([value, label]) => (
          <div key={label} className="rounded-lg bg-white/[0.05] p-2">
            <p className="text-base font-extrabold text-cyan-300">{value}</p>
            <p className="mt-1 text-xs text-slate-400">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 space-y-3">
        <div className="flex gap-2">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-500/20 text-blue-300">
            <MessageSquare size={14} />
          </div>
          <div className="rounded-xl bg-white/[0.06] p-3">
            <p className="text-xs font-bold text-white">Customer Query</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">
              How can I integrate my account with the CRM platform?
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-400/20 text-cyan-300">
            <Sparkles size={14} />
          </div>
          <div className="flex-1 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-3">
            <p className="text-xs font-bold text-cyan-300">
              AI Generated Response
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-300">
              Your account can be connected using our secure API integration.
              Follow the documented authentication process.
            </p>
            <div className="mt-3 flex items-center gap-2 text-xs text-emerald-400">
              <CheckCircle2 size={12} />
              Source verified · Knowledge Base
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-white/10 bg-black/20 p-3">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs font-bold text-slate-300">
            KNOWLEDGE RETRIEVAL
          </p>
          <span className="text-xs text-emerald-400">ACTIVE</span>
        </div>
        <div className="space-y-2">
          {["Vector Search", "Context Retrieval", "CRM Synchronization"].map(
            (item) => (
              <div key={item} className="flex items-center gap-2 text-xs text-slate-400">
                <CheckCircle2 size={12} className="text-emerald-400" />
                {item}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

// E-COMMERCE DASHBOARD VISUAL

function EcommerceVisual() {
  return (
    <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white p-3 shadow-xl sm:p-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <p className="text-xs font-extrabold text-slate-900">LUMINA LIVING</p>
          <p className="mt-1 text-xs text-slate-500">
            Premium Home & Lifestyle
          </p>
        </div>
        <ShoppingCart size={19} className="text-blue-700" />
      </div>

      <div className="mt-4 overflow-hidden rounded-xl bg-[#e9e5df]">
        <div className="flex h-44 items-center justify-center bg-gradient-to-br from-[#e7e0d6] to-[#c9bba8] sm:h-52">
          <div className="relative h-32 w-4/5 rounded-lg border border-white/60 bg-[#f7f4ef] shadow-xl">
            <div className="absolute inset-x-4 top-4 h-2 rounded bg-slate-300/60" />
            <div className="absolute bottom-0 left-0 h-2/3 w-full bg-[#c9bba8]/40" />
            <div className="absolute bottom-0 left-1/2 h-20 w-24 -translate-x-1/2 rounded-t-full bg-[#b29e83] shadow-lg" />
            <div className="absolute bottom-0 left-5 h-12 w-12 rounded-t-full bg-[#d8c7ac]" />
            <div className="absolute right-5 top-9 h-10 w-10 rounded-full bg-[#e2d7c6]" />
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-slate-900">
            International Storefront
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Next.js Headless Commerce
          </p>
        </div>
        <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-600">
          ● LIVE
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {[
          ["Page Performance", "99/100"],
          ["Cache Hit Rate", "99.8%"],
          ["Checkout Speed", "280ms"],
          ["Global Coverage", "14 Countries"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg bg-slate-50 p-3">
            <p className="text-xs text-slate-500">{label}</p>
            <p className="mt-1 text-xs font-extrabold text-blue-700">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-lg border border-emerald-100 bg-emerald-50 p-3">
        <ShieldCheck size={16} className="text-emerald-600" />
        <p className="text-xs font-semibold text-emerald-700">
          Secure global payment infrastructure
        </p>
      </div>
    </div>
  );
}

function CaseVisual({ type }) {
  if (type === "fintech") return <FintechVisual />;
  if (type === "ai") return <AIDashboardVisual />;
  return <EcommerceVisual />;
}

// CHALLENGE AND SOLUTION CARD

function InfoCard({ icon: Icon, title, description, dark = false }) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        dark
          ? "border-white/10 bg-white/[0.05]"
          : "border-blue-100 bg-white/80"
      }`}
    >
      <div className="mb-2 flex items-center gap-2">
        <Icon size={15} className="text-blue-500" />
        <h4
          className={`text-xs font-bold ${
            dark ? "text-white" : "text-slate-900"
          }`}
        >
          {title}
        </h4>
      </div>
      <p
        className={`text-xs leading-5 ${
          dark ? "text-slate-400" : "text-slate-500"
        }`}
      >
        {description}
      </p>
    </div>
  );
}

// TESTIMONIAL

function Testimonial({ quote, author, designation, dark = false }) {
  return (
    <div
      className={`mt-5 rounded-xl border p-4 ${
        dark
          ? "border-white/10 bg-white/[0.07]"
          : "border-blue-100 bg-white"
      }`}
    >
      <div className="mb-3 flex gap-2">
        <MessageSquare
          size={14}
          className="shrink-0 text-blue-500"
        />
        <p
          className={`text-xs italic leading-6 ${
            dark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          "{quote}"
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
          {author
            .split(" ")
            .map((word) => word[0])
            .join("")}
        </div>
        <div>
          <p
            className={`text-xs font-bold ${
              dark ? "text-white" : "text-slate-900"
            }`}
          >
            {author}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            {designation}
          </p>
        </div>
      </div>
    </div>
  );
}

// CASE STUDY SECTION

function CaseStudySection({ item, reverse = false }) {
  const dark = item.theme === "dark";

  return (
    <section
      className={`relative overflow-hidden py-20 md:py-24 ${
        dark ? "dark-dynamic bg-[#0b1120] text-white" : "bg-[#f0f5ff] text-slate-900"
      }`}
    >
      {dark && (
        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />
      )}

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
        <div
          className={`lg:col-span-7 ${
            reverse ? "lg:order-2" : ""
          }`}
        >
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <SectionBadge dark={dark}>{item.category}</SectionBadge>
            <span
              className={`text-xs ${
                dark ? "text-slate-500" : "text-slate-400"
              }`}
            >
              {item.client}
            </span>
          </div>

          <h2
            className={`max-w-2xl text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-[36px] ${
              dark ? "text-white" : "text-slate-950"
            }`}
          >
            {item.title.split(" ").map((word, index, words) => {
              const highlightWords =
                item.id === 1
                  ? ["zero", "downtime"]
                  : item.id === 2
                  ? ["8,000+", "support", "tickets", "weekly"]
                  : ["42%"];

              return (
                <span
                  key={`${word}-${index}`}
                  className={
                    highlightWords.includes(word.replace(/[.,]/g, ""))
                      ? "text-blue-600"
                      : ""
                  }
                >
                  {word}{" "}
                </span>
              );
            })}
          </h2>

          <p
            className={`mt-4 max-w-2xl text-xs leading-6 sm:text-base ${
              dark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            {item.description}
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <InfoCard
              icon={ShieldCheck}
              title="The Challenge"
              description={item.challenge}
              dark={dark}
            />
            <InfoCard
              icon={Workflow}
              title="The Engineering"
              description={item.solution}
              dark={dark}
            />
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2">
            {item.stats.map((stat) => (
              <Stat
                key={stat.label}
                value={stat.value}
                label={stat.label}
                dark={dark}
              />
            ))}
          </div>

          <Testimonial
            quote={item.quote}
            author={item.author}
            designation={item.designation}
            dark={dark}
          />
        </div>

        <div
          className={`lg:col-span-5 ${
            reverse ? "lg:order-1" : ""
          }`}
        >
          <CaseVisual type={item.visual} />
          <div
            className={`mt-4 flex items-center justify-between rounded-xl border p-3 text-xs ${
              dark
                ? "border-white/10 bg-white/[0.04] text-slate-400"
                : "border-blue-100 bg-white text-slate-500"
            }`}
          >
            <span className="flex items-center gap-2">
              <Activity size={13} className="text-emerald-500" />
              PROJECT STATUS: OPERATIONAL
            </span>
            <span>ENGINEERING CASE STUDY</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// MAIN PAGE

export default function WorkCaseStudiesPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredStudies =
    activeFilter === "all"
      ? caseStudies
      : caseStudies.filter((item) => item.filter === activeFilter);

  return (
    <main className="w-full overflow-hidden bg-[#f8faff] font-sans">

      {/* HERO SECTION */}

      <section className="dark-dynamic relative overflow-hidden bg-[#0b1120] pb-16 pt-20 text-white md:pb-20 md:pt-24">
        <div className="pointer-events-none absolute -right-20 -top-40 h-[500px] w-[650px] rounded-full bg-blue-600/20 blur-[150px]" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-cyan-400/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SectionBadge dark>
                MEASURABLE ENGINEERING OUTCOMES
              </SectionBadge>

              <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
                Architectural Case Studies &{" "}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
                  Measurable Commercial Impact
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-base">
                Deep-dive performance detailing how our senior engineering
                squads solve high-stakes, enterprise-level monoliths, and
                orchestrate high-performance architectures with zero client
                downtime.
              </p>
            </div>

            <div className="lg:col-span-4">
              <HeroImage
                src="/images/heroes/work-code.webp"
                alt="Software professional reviewing a digital project dashboard on a laptop"
              />
              <div className="relative mx-3 -mt-12 rounded-xl border border-white/10 bg-[#101d32]/95 p-5 shadow-xl backdrop-blur-xl">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-slate-400">
                    AGGREGATE CLIENT VALUE
                  </span>
                  <TrendingUp size={17} className="text-cyan-300" />
                </div>

                <p className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  $4.2B+
                </p>

                <p className="mt-3 text-xs leading-6 text-slate-400">
                  Transaction volumes and enterprise operational value
                  supported across engineered platforms.
                </p>

                <div className="mt-5 h-1 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[85%] rounded-full bg-gradient-to-r from-blue-500 to-cyan-300" />
                </div>
              </div>
            </div>
          </div>

          {/* FILTERS */}

          <div className="mt-14 flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`rounded-full border px-4 py-2.5 text-xs font-semibold transition-all ${
                  activeFilter === filter.value
                    ? "border-blue-500 bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                    : "border-white/10 bg-white/[0.04] text-slate-400 hover:border-blue-400/40 hover:text-white"
                }`}
              >
                {filter.label}
                {filter.value === "all" && " (03)"}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}

      {filteredStudies.length > 0 ? (
        filteredStudies.map((item, index) => (
          <CaseStudySection
            key={item.id}
            item={item}
            reverse={index % 2 === 1}
          />
        ))
      ) : (
        <section className="bg-[#f0f5ff] px-5 py-24 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
            <Layers3 size={30} />
          </div>
          <h2 className="mt-5 text-2xl font-extrabold text-slate-900">
            More case studies coming soon
          </h2>
          <p className="mt-3 text-base text-slate-500">
            We are preparing additional industry success stories.
          </p>
          <button
            onClick={() => setActiveFilter("all")}
            className="mt-6 rounded-full bg-blue-600 px-6 py-3 text-xs font-bold text-white"
          >
            View All Projects
          </button>
        </section>
      )}

      {/* ENGINEERING PRINCIPLES */}

      <section className="dark-dynamic bg-[#0b1120] py-20 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <SectionBadge dark>
              ENGINEERING PRINCIPLES & RELIABILITY
            </SectionBadge>

            <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              Engineered for Enterprise Stability, Not Prototypes
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-400">
              Every client engagement is built upon strict architectural
              foundations that prioritize low latency, zero-regression
              pipelines, and documented security compliance.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item) => (
              <div
                key={item.title}
                className="group rounded-xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/30 hover:bg-white/[0.07]"
              >
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 transition-all group-hover:bg-cyan-400/20">
                  <item.icon size={21} strokeWidth={1.8} />
                </div>

                <h3 className="text-sm font-extrabold text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-xs leading-6 text-slate-400">
                  {item.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-white/[0.06] px-2 py-1 text-xs font-bold tracking-wider text-cyan-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* BLUEPRINT CTA */}

          <div className="relative mt-12 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 p-6 shadow-2xl shadow-blue-950/40 sm:p-9">
            <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[40px] border-white/5" />

            <div className="relative flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold tracking-widest text-blue-100">
                  <FileText size={12} />
                  FREE TECHNICAL WHITEPAPER
                </div>

                <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                  Download Our 2025 Enterprise Migration Blueprint
                </h2>

                <p className="mt-4 text-xs leading-6 text-blue-100 sm:text-base">
                  A 48-page technical architecture guide on decomposing
                  monolithic stacks, orchestrating high-concurrency vector
                  RAG pipelines, and mitigating risk during live production
                  cutovers.
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold text-blue-700 transition-all hover:-translate-y-1 hover:bg-blue-50"
                >
                  Request System Blueprint
                  <ArrowUpRight size={15} />
                </a>

                <a
                  href="/book-a-consultation"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-xs font-bold text-white transition-all hover:bg-white/20"
                >
                  Book Architect Review
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}

      <section className="dark-dynamic bg-[#0b1120] px-5 pb-12 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-2xl border border-white/10 bg-[#111d30] p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <SectionBadge dark>
                TECHNOLOGY & ENGINEERING INSIGHTS
              </SectionBadge>

              <h3 className="text-xl font-extrabold text-white">
                Stay Ahead of Edge Systems & AI Architectures
              </h3>

              <p className="mt-2 max-w-xl text-xs leading-6 text-slate-400">
                Engineering perspectives on distributed systems,
                high-concurrency RAG pipelines, and digital growth
                infrastructure.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                // Connect your newsletter API here.
              }}
              className="flex w-full max-w-lg flex-col gap-2 sm:flex-row"
            >
              <label className="flex flex-1 items-center gap-2 rounded-lg border border-white/10 bg-black/20 px-4">
                <Mail size={16} className="text-slate-500" />
                <input
                  type="email"
                  required
                  placeholder="engineering@example.com"
                  className="w-full bg-transparent py-3 text-xs text-white outline-none placeholder:text-slate-500"
                />
              </label>

              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-6 py-3 text-xs font-bold text-white transition-all hover:bg-blue-700"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER NOT INCLUDED: Use your shared layout footer */}

    </main>
  );
}
