"use client";

import { useState } from "react";
import CurrentYear from "../../components/current-year";
import {
  ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronUp, Search,
  MousePointerClick, BarChart3, TrendingUp, Target, LineChart, Layers3,
  Code2, Globe2, ShieldCheck, Zap, Activity, Sparkles, Database,
  Workflow, Megaphone, Gauge, CircleCheck, Send, ChartNoAxesCombined,
  Users, ShoppingBag, Bot, FileSearch, RadioTower
} from "lucide-react";

const disciplines = [
  {
    icon: Search,
    eyebrow: "Organic acquisition",
    title: "Programmatic SEO & Dynamic Landing Pages",
    description:
      "Build a scalable organic growth engine with search-led landing pages, structured content and technical SEO foundations.",
    points: ["Keyword and intent mapping", "Template-driven landing pages", "Technical SEO and schema"],
    metric: "Organic visibility",
    value: "Scalable",
  },
  {
    icon: Target,
    eyebrow: "Paid media",
    title: "Paid Acquisition (Google Ads & Meta CPA)",
    description:
      "Reach high-intent audiences with measurable campaigns, disciplined budget allocation and continuous creative testing.",
    points: ["Google and Meta campaign strategy", "Audience and creative testing", "Conversion-focused optimization"],
    metric: "Campaign focus",
    value: "ROI-led",
  },
  {
    icon: TrendingUp,
    eyebrow: "Conversion optimization",
    title: "Conversion Rate Optimization (CRO)",
    description:
      "Turn more qualified visitors into customers through research, experimentation and friction-free user journeys.",
    points: ["Landing page experiments", "Funnel analysis", "User journey improvements"],
    metric: "Optimization",
    value: "Test & learn",
  },
  {
    icon: Workflow,
    eyebrow: "Measurement & intelligence",
    title: "Multi-Touch Attribution Modeling",
    description:
      "Understand how channels contribute to growth with connected analytics, event tracking and clear reporting.",
    points: ["Server-side event tracking", "Attribution and funnel reporting", "Cross-channel insights"],
    metric: "Decision making",
    value: "Data-backed",
  },
];

const frameworks = [
  {
    number: "01",
    title: "Audit & telemetry repair",
    description:
      "Review the acquisition funnel, analytics setup, tracking quality and technical foundations before scaling spend.",
    items: ["Analytics and tag audit", "Conversion event validation", "Technical opportunity map"],
    result: "Reliable measurement",
  },
  {
    number: "02",
    title: "Build & creative velocity",
    description:
      "Create landing page experiences and campaign experiments that help identify the strongest growth opportunities.",
    items: ["Landing page development", "Campaign and creative tests", "Audience refinement"],
    result: "Faster learning cycles",
  },
  {
    number: "03",
    title: "Algorithmic scale & optimization",
    description:
      "Use performance insights to refine channel mix, improve conversion efficiency and scale sustainable acquisition.",
    items: ["Budget and bid optimization", "CRO iteration roadmap", "Executive growth reporting"],
    result: "Sustainable growth",
  },
];

const faqs = [
  {
    question: "How does programmatic SEO avoid Google's helpful content penalties?",
    answer:
      "Programmatic SEO works best when each page offers genuine value. We focus on useful search intent coverage, unique data or insights, strong internal linking and quality review rather than publishing thin, repetitive pages.",
  },
  {
    question: "Why is server-side API necessary if we already run Google Tag Manager?",
    answer:
      "Server-side tracking can improve data control, reliability and event enrichment. It complements a well-configured client-side setup; the right architecture depends on your privacy requirements, analytics stack and advertising platforms.",
  },
  {
    question: "What is the typical timeframe before observing measurable ROAS improvements?",
    answer:
      "The timeframe varies with traffic volume, sales cycle, budget, tracking quality and the current baseline. We establish measurement first, then use structured experiments to identify improvements over an agreed reporting period.",
  },
  {
    question: "How do you interface with our existing in-house creative or engineering teams?",
    answer:
      "We can work alongside your internal teams through shared briefs, sprint planning, documented requirements and regular reviews. Responsibilities and approval workflows are agreed before execution begins.",
  },
];

const growthSignals = [
  {
    icon: RadioTower,
    title: "Full-funnel visibility",
    text: "Connect discovery, engagement and conversion signals into one actionable view.",
  },
  {
    icon: Bot,
    title: "Server-side measurement",
    text: "Build resilient event pipelines and improve the quality of marketing signals.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Experiment-led growth",
    text: "Prioritize tests using impact, confidence and effort rather than guesswork.",
  },
];

function SectionLabel({ children, light = false }) {
  return (
    <p className={`mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] ${light ? "border border-cyan-300/20 bg-cyan-300/10 text-cyan-200" : "bg-blue-100 text-blue-700"
      }`}>
      <span className={`h-1.5 w-1.5 rounded-full ${light ? "bg-cyan-300" : "bg-blue-600"}`} />
      {children}
    </p>
  );
}

export default function DigitalMarketingServicesPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    budget: "$5,000 – $10,000 / month",
    service: "Full-funnel growth audit",
    details: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="w-full overflow-hidden bg-[#f8faff] text-slate-900">
      {/* BRIGHT HERO */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-white via-sky-50 to-indigo-50">
        <div className="pointer-events-none absolute -right-28 -top-24 h-96 w-96 rounded-full bg-cyan-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:px-10">
          <div>
            <SectionLabel>Growth & performance marketing</SectionLabel>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.06] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.7rem]">
              Data-Driven Digital Marketing &
              <span className="block bg-gradient-to-r from-blue-700 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                Programmatic Acquisition
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-base">
              We unite scalable content systems, performance media, engineering
              precision and measurable insights to turn attention into predictable
              business growth. Build acquisition engines that produce accountable,
              sustainable results.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700">
                Request a Growth Audit <ArrowRight size={16} />
              </a>
              <a href="#disciplines" className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-white/80 px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-blue-400 hover:text-blue-700">
                Explore our capabilities <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-1.5"><Check size={13} className="text-blue-600" /> SEO + SEM</span>
              <span className="flex items-center gap-1.5"><Check size={13} className="text-blue-600" /> Conversion optimization</span>
              <span className="flex items-center gap-1.5"><Check size={13} className="text-blue-600" /> Data & analytics</span>
            </div>
          </div>

          {/* Marketing dashboard visual */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-200/70 to-cyan-100/70 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-white bg-white p-3 shadow-[0_30px_90px_-35px_rgba(37,99,235,0.4)]">
              <div className="flex items-center justify-between border-b border-slate-100 px-3 py-3">
                <div className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-rose-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /></div>
                <span className="rounded-md bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-400">growth.analytics / overview</span>
                <Activity size={15} className="text-blue-600" />
              </div>
              <div className="grid gap-3 p-3 sm:grid-cols-[1fr_0.8fr] sm:p-5">
                <div className="rounded-xl bg-[#0C1830] p-4 text-white">
                  <div className="flex items-center justify-between text-xs font-semibold text-cyan-200"><span>ACQUISITION OVERVIEW</span><span>LIVE</span></div>
                  <p className="mt-7 text-3xl font-extrabold tracking-tight">Growth<span className="text-cyan-300">.</span></p>
                  <p className="mt-1 text-xs text-slate-400">Performance at a glance</p>
                  <div className="mt-8 flex h-24 items-end gap-2">
                    {[32, 48, 39, 60, 52, 74, 65, 88, 72, 100, 82, 112].map((height, i) => <div key={i} style={{ height: `${height / 1.2}px` }} className="flex-1 rounded-t-sm bg-gradient-to-t from-blue-700 to-cyan-300 opacity-90" />)}
                  </div>
                  <div className="mt-4 flex justify-between text-xs text-slate-400"><span>WEEK 01</span><span>WEEK 12</span></div>
                </div>
                <div className="space-y-3">
                  <div className="rounded-xl border border-slate-100 p-4">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-400"><span>CONVERSION RATE</span><TrendingUp size={14} className="text-emerald-500" /></div>
                    <p className="mt-3 text-3xl font-extrabold text-slate-950">4.1x</p>
                    <p className="mt-1 text-xs text-emerald-600">Illustrative performance metric</p>
                  </div>
                  <div className="rounded-xl border border-slate-100 p-4">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-400"><span>CHANNEL MIX</span><Layers3 size={14} className="text-blue-600" /></div>
                    <div className="mt-4 space-y-3">
                      {[["Organic", "78%"], ["Paid media", "62%"], ["Referral", "43%"]].map(([name, width]) => <div key={name}><div className="mb-1 flex justify-between text-xs font-semibold text-slate-600"><span>{name}</span><span>{width}</span></div><div className="h-1.5 rounded-full bg-slate-100"><div style={{ width }} className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" /></div></div>)}
                    </div>
                  </div>
                </div>
              </div>
              <div className="mx-3 mb-3 flex items-center justify-between rounded-lg bg-blue-50 px-4 py-3 text-xs">
                <span className="font-bold text-slate-600">Campaign intelligence</span>
                <span className="flex items-center gap-1 font-bold text-emerald-600"><CircleCheck size={13} /> Tracking preview</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METRIC STRIP */}
      <section className="border-y border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-3 px-5 py-7 sm:grid-cols-3 sm:px-8 lg:px-10">
          {[
            ["4.1x", "Illustrative return multiple", "Revenue efficiency focus", TrendingUp],
            ["48k+", "Illustrative monthly reach", "Audience opportunity", Users],
            ["−41%", "Illustrative cost reduction", "Acquisition efficiency", Gauge],
          ].map(([value, label, sub, Icon]) => (
            <div key={label} className="rounded-xl border border-blue-100 bg-gradient-to-br from-white to-blue-50/80 p-5">
              <div className="flex items-center justify-between"><p className="text-3xl font-extrabold tracking-tight text-slate-950">{value}</p><Icon size={18} className="text-blue-600" /></div>
              <p className="mt-1 text-xs font-bold text-slate-700">{label}</p>
              <p className="mt-1 text-xs text-slate-400">{sub}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto max-w-7xl px-5 pb-5 text-xs text-slate-400 sm:px-8 lg:px-10">Illustrative figures for design presentation only; replace with verified client performance data before publishing.</p>
      </section>

      {/* GROWTH PARADIGM */}
      <section className="bg-[#F7F9FF] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <SectionLabel>The growth advantage</SectionLabel>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">The Growth Engineering Paradigm</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">Move beyond disconnected marketing activities with an integrated system that connects acquisition, product experience and measurable business outcomes.</p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <article className="rounded-2xl border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-7 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue-700"><Sparkles size={16} /> The conventional approach</div>
              <h3 className="mt-5 text-xl font-extrabold text-slate-900">Activity without alignment.</h3>
              <ul className="mt-6 space-y-4">
                {[
                  "Cookie-dependent reporting with limited visibility across channels.",
                  "Manual campaign changes and disconnected operational workflows.",
                  "Siloed creative, development and marketing teams.",
                  "Generic landing pages that do not reflect user intent.",
                ].map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />{item}</li>)}
              </ul>
              <p className="mt-7 border-t border-blue-100 pt-5 text-xs font-bold uppercase tracking-wider text-slate-400">The challenge: disconnected signals</p>
            </article>
            <article className="rounded-2xl border border-slate-700 bg-[#0C1830] p-7 text-white shadow-xl shadow-blue-950/10">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-cyan-300"><Zap size={16} /> The Tanvika growth engine</div>
              <h3 className="mt-5 text-xl font-extrabold">One connected growth system.</h3>
              <ul className="mt-6 space-y-4">
                {[
                  "Server-side event collection and reliable measurement foundations.",
                  "Programmatic acquisition systems with repeatable optimization loops.",
                  "Shared experimentation across marketing, product and engineering.",
                  "Intent-led experiences informed by real audience behavior.",
                ].map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-slate-300"><Check size={16} className="mt-1 shrink-0 text-cyan-300" />{item}</li>)}
              </ul>
              <p className="mt-7 border-t border-white/10 pt-5 text-xs font-bold uppercase tracking-wider text-cyan-200">The advantage: measurable momentum</p>
            </article>
          </div>
        </div>
      </section>

      {/* CORE DISCIPLINES */}
      <section id="disciplines" className="bg-[#EEF3FF] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-12 grid gap-5 md:grid-cols-[1fr_0.7fr] md:items-end">
            <div>
              <SectionLabel>Acquisition stack</SectionLabel>
              <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Our Core Marketing Disciplines</h2>
            </div>
            <p className="max-w-lg text-base leading-7 text-slate-600 md:justify-self-end">From search-led growth to paid acquisition and analytics, our services work together to create a connected performance engine.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {disciplines.map((item, index) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="group rounded-2xl border border-white bg-white p-6 shadow-[0_12px_35px_-28px_rgba(15,23,42,0.35)] transition hover:-translate-y-1 hover:shadow-xl sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-blue-700">{item.eyebrow}</span>
                    <div className="rounded-xl bg-blue-50 p-2.5 text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white"><Icon size={19} /></div>
                  </div>
                  <p className="mt-6 text-xs font-bold uppercase tracking-wider text-slate-400">0{index + 1} / Growth discipline</p>
                  <h3 className="mt-2 text-xl font-extrabold tracking-tight text-slate-950">{item.title}</h3>
                  <p className="mt-3 text-base leading-6 text-slate-500">{item.description}</p>
                  {index === 0 && <div className="mt-5 rounded-xl bg-[#0C1830] p-4 text-xs leading-5 text-cyan-100"><span className="text-cyan-300">SEO / STRUCTURE</span><br />Intent mapping → scalable templates → useful content → technical validation</div>}
                  {index === 1 && <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/70 p-4"><div className="flex items-center justify-between text-xs font-bold text-slate-500"><span>CAMPAIGN PERFORMANCE</span><span className="text-emerald-600">Optimization loop</span></div><div className="mt-3 flex h-12 items-end gap-1.5">{[30, 42, 35, 58, 50, 68, 62, 82, 76, 96, 88, 100].map((v, i) => <div key={i} style={{ height: `${v}%` }} className="flex-1 rounded-t-sm bg-gradient-to-t from-blue-600 to-cyan-400" />)}</div></div>}
                  {index === 2 && <div className="mt-5 rounded-xl border border-slate-100 p-4"><div className="flex items-center justify-between text-xs font-bold text-slate-500"><span>CONVERSION JOURNEY</span><span className="text-blue-700">Illustrative</span></div><div className="mt-3 space-y-2">{[["Visitors", "100%"], ["Engaged", "72%"], ["Qualified", "38%"], ["Converted", "16%"]].map(([label, width]) => <div key={label} className="flex items-center gap-3 text-xs"><span className="w-16 text-slate-500">{label}</span><div className="h-2 flex-1 rounded-full bg-slate-100"><div style={{ width }} className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" /></div><span className="w-8 text-right font-bold text-slate-600">{width}</span></div>)}</div></div>}
                  {index === 3 && <div className="mt-5 grid grid-cols-3 gap-2">{[["01", "Discover"], ["02", "Evaluate"], ["03", "Convert"]].map(([n, label]) => <div key={n} className="rounded-lg bg-blue-50 p-3"><p className="text-xs font-bold text-blue-600">{n}</p><p className="mt-1 text-xs font-bold text-slate-700">{label}</p></div>)}</div>}
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-5">{item.points.map((point) => <span key={point} className="rounded-md bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-600">{point}</span>)}</div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* DARK CASE STUDY */}
      <section className="dark-dynamic relative overflow-hidden bg-[#091326] py-20 text-white md:py-28">
        <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[110px]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <SectionLabel light>Featured growth case study</SectionLabel>
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Lumina Living: Engineering a 4.1x ROAS Paradigm</h2>
            </div>
            <p className="text-xs font-semibold text-cyan-200">Omnichannel high-ticket retail</p>
          </div>
          <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">The growth challenge</p>
              <h3 className="mt-3 text-xl font-extrabold">Turning fragmented acquisition into a measurable engine.</h3>
              <p className="mt-4 text-base leading-7 text-slate-300">A conceptual retail growth scenario focused on bringing paid media, organic discovery, landing page experience and analytics into one coordinated operating model.</p>
              <div className="mt-7 border-t border-white/10 pt-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">The Tanvika execution approach</p>
                <ul className="mt-4 space-y-3">{["Server-side event collection and conversion signal validation.", "Programmatic landing pages aligned with search and audience intent.", "Creative testing and campaign optimization across channels.", "CRO experiments informed by funnel and behavior analysis."].map((point) => <li key={point} className="flex gap-2 text-sm leading-6 text-slate-300"><Check size={15} className="mt-1 shrink-0 text-cyan-300" />{point}</li>)}</ul>
              </div>
              <div className="mt-7 grid grid-cols-3 gap-2 border-t border-white/10 pt-6">
                {[["4.1x", "Illustrative ROAS"], ["+42%", "Illustrative lift"], ["$340K", "Illustrative revenue"]].map(([value, label]) => <div key={label} className="rounded-lg bg-white/[0.05] p-3"><p className="text-xl font-extrabold text-white sm:text-2xl">{value}</p><p className="mt-1 text-xs text-slate-400">{label}</p></div>)}
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="relative min-h-64 flex-1 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-700 via-slate-800 to-[#101D35] p-6">
                <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(135deg, transparent 45%, rgba(34,211,238,.25) 45.5%, transparent 46%), linear-gradient(45deg, transparent 60%, rgba(59,130,246,.25) 60.5%, transparent 61%)" }} />
                <div className="relative flex h-full min-h-52 flex-col justify-between">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-cyan-200"><span>Retail experience preview</span><ShoppingBag size={17} /></div>
                  <div><p className="text-3xl font-extrabold tracking-tight">LUMINA<span className="text-cyan-300">.</span></p><p className="mt-2 max-w-xs text-xs leading-5 text-slate-300">A considered digital storefront built around discovery, product storytelling and a smooth path to purchase.</p></div>
                  <div className="flex gap-2"><span className="rounded-full border border-white/20 px-3 py-1 text-xs text-slate-200">Discover</span><span className="rounded-full border border-white/20 px-3 py-1 text-xs text-slate-200">Explore</span><span className="rounded-full border border-cyan-300/40 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-200">Shop</span></div>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">Connected growth channels</p>
                <div className="mt-4 grid grid-cols-2 gap-3">{[["Organic search", "Demand capture"], ["Paid media", "Audience reach"], ["CRO", "Experience"], ["Analytics", "Measurement"]].map(([title, sub]) => <div key={title} className="rounded-lg bg-white/[0.04] p-3"><p className="text-xs font-bold text-white">{title}</p><p className="mt-1 text-xs text-slate-400">{sub}</p></div>)}</div>
              </div>
            </div>
          </div>
          <p className="mt-5 text-xs text-slate-500">Conceptual case study and sample metrics for layout demonstration; replace with approved client data and verified results.</p>
        </div>
      </section>

      {/* SPRINT FRAMEWORK */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <SectionLabel>Execution framework</SectionLabel>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Our Growth Sprint Framework</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">A practical sequence that moves from measurement foundations to faster experimentation and sustainable growth.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {frameworks.map((item, index) => <article key={item.number} className={`rounded-2xl border p-6 ${index === 1 ? "border-blue-200 bg-white shadow-lg shadow-blue-900/5" : "border-blue-100 bg-[#F4F7FF]"}`}>
              <div className="flex items-center justify-between"><span className="font-mono text-sm font-extrabold text-blue-700">SPRINT {item.number}</span><span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-bold text-blue-700">{index === 0 ? "Foundation" : index === 1 ? "Build" : "Scale"}</span></div>
              <h3 className="mt-6 text-xl font-extrabold text-slate-950">{item.title}</h3>
              <p className="mt-3 min-h-20 text-base leading-6 text-slate-500">{item.description}</p>
              <ul className="mt-5 space-y-3 border-t border-blue-100 pt-5">{item.items.map((point) => <li key={point} className="flex gap-2 text-xs leading-5 text-slate-600"><Check size={14} className="mt-0.5 shrink-0 text-blue-600" />{point}</li>)}</ul>
              <p className="mt-6 text-xs font-bold uppercase tracking-wider text-blue-700">Outcome: {item.result}</p>
            </article>)}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#F7F9FF] py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="mb-10 text-center"><SectionLabel>Clarity & confidence</SectionLabel><h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Frequently Asked Questions</h2><p className="mt-3 text-base text-slate-500">A few things teams often ask before starting a growth engagement.</p></div>
          <div className="space-y-3">
            {faqs.map((faq, index) => <div key={faq.question} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index} className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left text-sm font-bold text-slate-800 transition hover:text-blue-700 sm:px-6">
                {faq.question}
                {openFaq === index ? <ChevronUp size={18} className="shrink-0 text-blue-600" /> : <ChevronDown size={18} className="shrink-0 text-slate-400" />}
              </button>
              {openFaq === index && <div className="border-t border-slate-100 px-5 pb-5 pt-4 text-sm leading-7 text-slate-600 sm:px-6">{faq.answer}</div>}
            </div>)}
          </div>
        </div>
      </section>

      {/* CONTACT / AUDIT FORM */}
      <section id="contact" className="bg-[#EEF3FF] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid overflow-hidden rounded-3xl bg-[#0B1428] shadow-2xl shadow-blue-950/15 lg:grid-cols-[1fr_0.85fr]">
            <div className="relative overflow-hidden p-7 text-white sm:p-10 lg:p-12">
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
              <div className="relative">
                <SectionLabel light>Complimentary growth evaluation</SectionLabel>
                <h2 className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Request a Free Marketing & Growth Audit</h2>
                <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">Discover opportunities to improve acquisition efficiency, tracking quality and conversion performance. Share your goals and we can outline a practical next step.</p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {["Acquisition funnel review", "Analytics and tracking audit", "Channel opportunity assessment", "Conversion improvement ideas"].map((item) => <div key={item} className="flex items-start gap-2 text-xs leading-5 text-slate-300"><Check size={15} className="mt-0.5 shrink-0 text-cyan-300" />{item}</div>)}
                </div>
                <div className="mt-10 flex items-center gap-3 border-t border-white/10 pt-6">
                  <div className="rounded-xl bg-white/10 p-3 text-cyan-300"><ShieldCheck size={21} /></div>
                  <div><p className="text-xs font-bold text-white">A focused first conversation</p><p className="mt-1 text-xs text-slate-400">No commitment required to discuss your goals.</p></div>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 sm:p-9 lg:p-10">
              {submitted ? <div className="flex min-h-[420px] flex-col items-center justify-center text-center"><div className="rounded-full bg-emerald-100 p-4 text-emerald-700"><CircleCheck size={30} /></div><h3 className="mt-5 text-2xl font-extrabold text-slate-950">Thank you!</h3><p className="mt-3 max-w-sm text-base leading-6 text-slate-500">Your enquiry has been captured in this demo interface. Connect the form to your API or email service to receive real submissions.</p><button type="button" onClick={() => setSubmitted(false)} className="mt-6 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700">Send another enquiry</button></div> : <>
                <h3 className="text-xl font-extrabold text-slate-950">Tell us about your growth goals</h3>
                <p className="mt-2 text-xs leading-5 text-slate-500">Complete the details below and our team can understand where to start.</p>
                <form onSubmit={submit} className="mt-7 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-bold text-slate-700">Full name *<input required name="name" value={form.name} onChange={update} placeholder="Your name" className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm font-normal text-slate-900 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" /></label>
                    <label className="block text-xs font-bold text-slate-700">Work email *<input required type="email" name="email" value={form.email} onChange={update} placeholder="you@company.com" className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm font-normal text-slate-900 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" /></label>
                  </div>
                  <label className="block text-xs font-bold text-slate-700">Company / website<input name="company" value={form.company} onChange={update} placeholder="Company name or website" className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm font-normal text-slate-900 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" /></label>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-bold text-slate-700">Primary requirement<select name="service" value={form.service} onChange={update} className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm font-normal text-slate-700 outline-none focus:border-blue-500"><option>Full-funnel growth audit</option><option>Programmatic SEO</option><option>Paid acquisition</option><option>Conversion optimization</option><option>Analytics and attribution</option></select></label>
                    <label className="block text-xs font-bold text-slate-700">Monthly budget<select name="budget" value={form.budget} onChange={update} className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm font-normal text-slate-700 outline-none focus:border-blue-500"><option>$5,000 – $10,000 / month</option><option>Under $5,000 / month</option><option>$10,000 – $25,000 / month</option><option>$25,000+ / month</option><option>Not decided yet</option></select></label>
                  </div>
                  <label className="block text-xs font-bold text-slate-700">What would you like to improve? *<textarea required rows={4} name="details" value={form.details} onChange={update} placeholder="Tell us about your goals, current challenges and timeline..." className="mt-2 w-full resize-y rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm font-normal text-slate-900 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" /></label>
                  <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700">Submit growth audit request <Send size={15} /></button>
                  <p className="text-center text-xs leading-5 text-slate-400">Your information will only be used to respond to your enquiry.</p>
                </form>
              </>}
            </div>
          </div>
        </div>
      </section>

      {/* DARK FOOTER */}
      <footer className="dark-dynamic bg-[#081222] text-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
          <div className="mb-14 flex flex-col justify-between gap-7 rounded-2xl border border-white/10 bg-white/[0.04] p-7 md:flex-row md:items-center md:p-9">
            <div className="max-w-xl">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300"><span className="h-1.5 w-1.5 rounded-full bg-cyan-300" /> Tanvika Software</div>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Stay ahead of edge systems & AI architectures.</h2>
              <p className="mt-3 text-base leading-6 text-slate-400">Explore practical ideas across growth engineering, digital platforms and measurable business outcomes.</p>
            </div>
            <a href="#contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-500">Start a conversation <ArrowRight size={16} /></a>
          </div>
          <div className="grid gap-9 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
            <div><a href="#" className="text-xl font-extrabold tracking-tight">Tanvika <span className="text-blue-400">Software.</span></a><p className="mt-4 max-w-xs text-base leading-6 text-slate-400">Data-led marketing, growth engineering and digital experiences designed to move businesses forward.</p></div>
            <div><h3 className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-300">Our disciplines</h3><ul className="mt-5 space-y-3 text-sm text-slate-400"><li><a href="#disciplines" className="hover:text-white">Programmatic SEO</a></li><li><a href="#disciplines" className="hover:text-white">Paid acquisition</a></li><li><a href="#disciplines" className="hover:text-white">Conversion optimization</a></li><li><a href="#disciplines" className="hover:text-white">Attribution modeling</a></li></ul></div>
            <div><h3 className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-300">Growth framework</h3><ul className="mt-5 space-y-3 text-sm text-slate-400"><li><a href="#contact" className="hover:text-white">Growth audit</a></li><li><a href="#disciplines" className="hover:text-white">Marketing technology</a></li><li><a href="#contact" className="hover:text-white">Analytics & tracking</a></li><li><a href="#contact" className="hover:text-white">Talk to our team</a></li></ul></div>
            <div><h3 className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-300">Get in touch</h3><p className="mt-5 text-base leading-6 text-slate-400">Have a growth challenge to solve? Tell us what you are working toward.</p><a href="#contact" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-300 hover:text-white">Request an audit <ArrowUpRight size={15} /></a></div>
          </div>
          <div className="flex flex-col gap-3 pt-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between"><p>© <CurrentYear /> Tanvika Software. All rights reserved.</p><p>Built around insight. Driven by measurable growth.</p></div>
        </div>
      </footer>
    </main>
  );
}
