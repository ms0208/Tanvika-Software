"use client";

import { useState } from "react";
import CurrentYear from "../../components/current-year";
import {
  ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronUp,
  Code2, Database, Gauge, Layers3, Zap, ShieldCheck, Globe2,
  ShoppingCart, FileText, Blocks, Workflow, LockKeyhole, Activity,
  Server, Search, Terminal, Cpu, ChartNoAxesCombined, RefreshCw,
  CircleCheck, Menu, Monitor, Settings2, Sparkles
} from "lucide-react";

const schemaFeatures = [
  {
    icon: Database,
    label: "CONTENT MODELING",
    title: "Isolated CMS Layer",
    desc: "Decouple WordPress content management from the customer-facing experience. Keep editorial teams productive while frontend applications evolve independently.",
    tags: ["WPGraphQL", "Custom Post Types", "ACF"],
  },
  {
    icon: Code2,
    label: "DELIVERY ENGINE",
    title: "WPGraphQL Engine",
    desc: "A typed, query-efficient content API with caching, persisted queries, and predictable data contracts for high-performance frontend delivery.",
    tags: ["GraphQL", "Persisted Queries", "API Caching"],
  },
  {
    icon: Zap,
    label: "EDGE & APP ROUTING",
    title: "Next.js ISR App Router",
    desc: "Render pages close to users with static generation, incremental regeneration, and selective server rendering for dynamic commerce experiences.",
    tags: ["Next.js", "ISR", "Edge Runtime"],
  },
  {
    icon: ShieldCheck,
    label: "SEARCH & DISCOVERY",
    title: "Decoupled Edge CDN",
    desc: "Deliver optimized assets and cacheable content globally, with precise invalidation and resilient routing across storefront surfaces.",
    tags: ["CDN", "Cache Tags", "Image Optimization"],
  },
];

const engineering = [
  {
    icon: Layers3,
    label: "HEADLESS ARCHITECTURE",
    title: "Decoupled / Headless WordPress",
    desc: "Separate the WordPress editorial backend from the presentation layer. Deliver content to Next.js, mobile apps, and other channels through a secure API boundary.",
    tags: ["WPGraphQL", "Next.js App Router", "Preview Workflows"],
  },
  {
    icon: Blocks,
    label: "EDITORIAL EXPERIENCE",
    title: "Custom Gutenberg Block Suites",
    desc: "Build reusable, composable blocks that preserve editorial flexibility while enforcing design consistency, accessibility, and frontend performance.",
    tags: ["Gutenberg API", "ACF Blocks", "Design Tokens"],
  },
  {
    icon: ShoppingCart,
    label: "COMMERCE PERFORMANCE",
    title: "High-Concurrency WooCommerce",
    desc: "Engineer resilient commerce flows for product discovery, cart operations, and checkout under traffic spikes, with caching boundaries that protect transactional data.",
    tags: ["WooCommerce", "Store API", "Queue Processing"],
  },
  {
    icon: LockKeyhole,
    label: "SECURITY & RELIABILITY",
    title: "Security Hardening & VIP Audits",
    desc: "Harden WordPress infrastructure through access controls, dependency governance, secure deployment pipelines, and continuous vulnerability reviews.",
    tags: ["WAF", "OWASP", "Audit Trails"],
  },
];

const comparisonRows = [
  ["Page Speed (LCP)", "3.8s – 6.2s", "0.8s–1.4s (ISR / Edge Cache)", "Faster page delivery"],
  ["Attack Surface", "Monolithic plugins & theme layer", "Isolated API + managed frontend", "Reduced public surface"],
  ["Checkout Scale", "Bottlenecks at peak traffic", "10,000+ auto-scaling tier (architecture target)", "Independent scaling"],
  ["Editorial Workflow", "Marketing tied to theme releases", "Preview, draft & publish independently", "Faster content cycles"],
];

const migrationSteps = [
  {
    title: "Content Modeling & GraphQL Schema Synthesis",
    desc: "Audit existing post types, taxonomies, custom fields, and editorial relationships. Define a stable GraphQL schema and map legacy content into clean, reusable models.",
    details: ["Content inventory and field mapping", "WPGraphQL schema design", "Redirect and URL preservation"],
  },
  {
    title: "Next.js 15 Client & Gutenberg Component Alignment",
    desc: "Create a reusable component system that maps Gutenberg blocks to accessible Next.js components, with preview states and consistent design tokens.",
    details: ["Block-to-component mapping", "Preview and draft mode", "Responsive and accessible UI"],
  },
  {
    title: "Redis Object Cache & Database Partitioning",
    desc: "Profile database workloads, introduce object caching, optimize expensive queries, and isolate read-heavy workloads from transactional operations.",
    details: ["Redis cache strategy", "Query and index optimization", "Background job processing"],
  },
  {
    title: "SEO Preservation & Zero-Downtime DNS Cutover",
    desc: "Protect organic visibility and customer journeys with metadata parity, canonical rules, redirects, staged traffic migration, and a tested rollback plan.",
    details: ["Metadata and structured data parity", "Redirect validation", "Staged cutover and rollback"],
  },
];

const faqs = [
  {
    q: "How do you migrate existing WordPress content without losing SEO?",
    a: "We inventory current URLs, metadata, canonical tags, structured data, and internal links before migration. The new frontend preserves route behavior where possible, adds explicit redirects where needed, and is validated with crawl checks before traffic is switched.",
  },
  {
    q: "Can editors continue using the familiar WordPress dashboard?",
    a: "Yes. WordPress remains the content management layer. Editors can continue creating and reviewing content in the familiar dashboard, while preview and publishing workflows are connected to the new frontend.",
  },
  {
    q: "How do you handle WooCommerce cart and checkout in a headless setup?",
    a: "We keep transactional operations on supported WooCommerce APIs and define clear boundaries for cart state, customer sessions, payment handoff, and order confirmation. The architecture is load-tested around the actual payment and fulfillment integrations.",
  },
  {
    q: "Will a headless WordPress setup work with our existing plugins?",
    a: "Some plugins remain useful in the CMS layer, while plugins that render frontend templates may need replacement or API integration. We audit the plugin estate early and classify each dependency as retain, adapt, replace, or retire.",
  },
];

const metrics = [
  { value: "99.9%", label: "EDGE AVAILABILITY", note: "Target service availability", icon: Activity },
  { value: "<400ms", label: "API RESPONSE", note: "Optimized cached response target", icon: Gauge },
  { value: "10,000+", label: "CONCURRENT SESSIONS", note: "Scalable architecture target", icon: Globe2 },
];

function Eyebrow({ children, dark = false }) {
  return (
    <div className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-[.15em] ${
      dark ? "border-cyan-300/20 bg-cyan-300/[0.08] text-cyan-200" : "border-blue-200 bg-blue-50 text-blue-700"
    }`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-cyan-300" : "bg-blue-600"}`} />
      {children}
    </div>
  );
}

function PrimaryButton({ children, href = "#contact" }) {
  return (
    <a href={href} className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:shadow-blue-600/30">
      {children}<ArrowRight size={13} />
    </a>
  );
}

function MetricCard({ item }) {
  const Icon = item.icon;
  return (
    <div className="rounded-xl border border-blue-100 bg-white p-4 shadow-[0_8px_24px_rgba(37,99,235,.05)] sm:p-5">
      <div className="flex items-center justify-between"><p className="font-mono text-xs font-bold tracking-widest text-slate-500">{item.label}</p><Icon size={14} className="text-blue-600" /></div>
      <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">{item.value}</p>
      <p className="mt-2 text-xs text-slate-500">{item.note}</p>
    </div>
  );
}

export default function HeadlessWordPressPage() {
  const [openFaq, setOpenFaq] = useState(-1);
  const [openStep, setOpenStep] = useState(-1);
  const [form, setForm] = useState({ name: "", email: "", website: "", traffic: "100k–500k monthly visits", goals: "" });
  const [submitted, setSubmitted] = useState(false);

  function updateForm(e) {
    setForm((current) => ({ ...current, [e.target.name]: e.target.value }));
  }

  function submitForm(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="w-full overflow-hidden bg-[#f8faff] font-sans text-[#0B1C30]">
      {/* HERO — dark opening as in supplied reference */}
      <section className="dark-dynamic relative isolate overflow-hidden bg-[#0B1120] text-white">
        <div className="pointer-events-none absolute -right-20 -top-24 h-[28rem] w-[28rem] rounded-full bg-blue-600/20 blur-[100px]" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-cyan-500/10 blur-[90px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:py-20 lg:grid-cols-[1fr_1fr] lg:px-10">
          <div>
            <Eyebrow dark>Headless commerce & enterprise WordPress</Eyebrow>
            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-[-.035em] sm:text-5xl lg:text-[3.5rem]">
              Headless WordPress & <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">High-Scale WooCommerce</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-base">
              Transform WordPress from a monolithic CMS into a high-performance,
              decoupled content and commerce platform—engineered for speed,
              resilience, and uncompromising scale.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <PrimaryButton>Explore Architecture</PrimaryButton>
              <a href="#comparison" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-3 text-xs font-bold text-slate-200 transition hover:bg-white/10"><Code2 size={13} /> Compare legacy vs headless</a>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-slate-400">
              <span className="flex items-center gap-1.5"><ShieldCheck size={12} className="text-cyan-300" /> Secure by architecture</span>
              <span className="flex items-center gap-1.5"><Zap size={12} className="text-cyan-300" /> Edge-first delivery</span>
              <span className="flex items-center gap-1.5"><ShoppingCart size={12} className="text-cyan-300" /> Commerce-ready systems</span>
            </div>
          </div>

          {/* Architecture preview visual */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-[2rem] bg-blue-500/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111D30] p-3 shadow-[0_30px_90px_-35px_rgba(37,99,235,.55)]">
              <div className="flex items-center justify-between border-b border-white/10 px-2 pb-3 pt-1"><div className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-rose-400" /><span className="h-2 w-2 rounded-full bg-amber-400" /><span className="h-2 w-2 rounded-full bg-emerald-400" /></div><span className="font-mono text-xs text-slate-400">TANVIKA / COMMERCE CONTROL PLANE</span><span className="rounded-full bg-emerald-400/10 px-2 py-1 font-mono text-xs text-emerald-300">● HEALTHY</span></div>
              <div className="grid gap-3 p-3 sm:grid-cols-[.85fr_1.15fr]">
                <div className="rounded-xl border border-white/10 bg-[#0B1424] p-3">
                  <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">Content layer</p>
                  <div className="mt-4 rounded-lg border border-white/10 bg-[#14243A] p-3"><div className="flex items-center gap-2"><div className="rounded-md bg-blue-500/20 p-2 text-blue-300"><Database size={14} /></div><div><p className="text-xs font-bold">WordPress CMS</p><p className="text-xs text-slate-500">Editorial & content</p></div></div></div>
                  <div className="my-2 flex justify-center text-cyan-300"><ArrowDownIcon /></div>
                  <div className="rounded-lg border border-cyan-300/20 bg-cyan-300/[0.06] p-3"><div className="flex items-center gap-2"><div className="rounded-md bg-cyan-300/10 p-2 text-cyan-200"><Code2 size={14} /></div><div><p className="text-xs font-bold">WPGraphQL API</p><p className="text-xs text-slate-500">Typed data contracts</p></div></div></div>
                  <div className="my-2 flex justify-center text-cyan-300"><ArrowDownIcon /></div>
                  <div className="rounded-lg border border-white/10 bg-[#14243A] p-3"><div className="flex items-center gap-2"><div className="rounded-md bg-indigo-400/10 p-2 text-indigo-300"><Layers3 size={14} /></div><div><p className="text-xs font-bold">Next.js Frontend</p><p className="text-xs text-slate-500">ISR · Edge rendering</p></div></div></div>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#0B1424] p-3">
                  <div className="flex items-center justify-between"><p className="font-mono text-xs uppercase tracking-widest text-cyan-300">Storefront telemetry</p><Activity size={13} className="text-emerald-300" /></div>
                  <div className="mt-3 grid grid-cols-2 gap-2">{[["99.9%", "Availability"], ["<400ms", "API response"], ["10k+", "Sessions"], ["0.8s", "LCP target"]].map(([v, l]) => <div key={l} className="rounded-lg bg-[#14243A] p-2"><p className="text-base font-extrabold text-white">{v}</p><p className="mt-1 text-xs text-slate-400">{l}</p></div>)}</div>
                  <div className="mt-3 rounded-lg border border-white/10 bg-[#14243A] p-3"><div className="flex items-center justify-between text-xs"><span className="font-bold">Edge delivery</span><span className="text-emerald-300">Operational</span></div><div className="mt-3 flex h-12 items-end gap-1">{[32,45,40,60,52,72,65,90,74,100,86,95].map((v,i)=><div key={i} style={{height:`${v}%`}} className={`flex-1 rounded-t-sm ${i>8?"bg-cyan-300":"bg-blue-600"}`}/>)}</div><div className="mt-2 flex justify-between font-mono text-xs text-slate-500"><span>ORIGIN</span><span>EDGE CACHE</span><span>USER</span></div></div>
                  <div className="mt-3 rounded-lg bg-[#14243A] p-3 font-mono text-xs leading-5 text-cyan-200"><p className="text-slate-500">// delivery pipeline</p><p>content.fetch() <span className="text-emerald-300">✓</span></p><p>cache.revalidate() <span className="text-emerald-300">✓</span></p><p>storefront.render() <span className="text-emerald-300">✓</span></p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METRICS */}
      <section className="bg-[#F8FAFC] py-8 sm:py-10">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:grid-cols-3 sm:px-8 lg:px-10">{metrics.map((item) => <MetricCard key={item.label} item={item} />)}</div>
        <p className="mx-auto mt-3 max-w-7xl px-5 text-xs text-slate-400 sm:px-8 lg:px-10">Illustrative performance targets. Final service levels and capacity depend on infrastructure, workload, and validation testing.</p>
      </section>

      {/* SCHEMA */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-10 max-w-3xl"><Eyebrow>Decoupled architecture plan</Eyebrow><h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Precision Engineering from Content Schema to Edge Caching</h2><p className="mt-4 text-base leading-7 text-slate-600">Modernize the complete content delivery chain—from structured editorial data and typed APIs to globally distributed frontend experiences. Every layer is designed for predictable performance and operational control.</p></div>
          <div className="rounded-2xl border border-blue-100 bg-[#F8FAFF] p-4 shadow-[0_10px_35px_rgba(37,99,235,.05)] sm:p-6">
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {schemaFeatures.map((item) => { const Icon=item.icon; return <article key={item.title} className="rounded-xl border border-blue-100 bg-white p-4"><div className="flex items-center justify-between"><span className="font-mono text-xs font-bold tracking-widest text-blue-700">{item.label}</span><Icon size={15} className="text-blue-600"/></div><h3 className="mt-4 text-sm font-extrabold text-slate-900">{item.title}</h3><p className="mt-2 text-xs leading-5 text-slate-500">{item.desc}</p><div className="mt-4 flex flex-wrap gap-1.5">{item.tags.map((tag)=><span key={tag} className="rounded-md bg-blue-50 px-2 py-1 font-mono text-xs text-blue-700">{tag}</span>)}</div></article>; })}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-blue-100 bg-blue-50/80 px-4 py-3 text-xs font-semibold text-blue-800"><span>CONTENT MODEL → GRAPHQL → NEXT.JS → EDGE CDN</span><span className="font-mono text-blue-600">CACHE-AWARE DELIVERY PIPELINE</span></div>
          </div>
        </div>
      </section>

      {/* ENGINEERING */}
      <section className="bg-[#F0F7FF] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-10 grid gap-4 md:grid-cols-[1fr_.7fr] md:items-end"><div><Eyebrow>Technical capabilities</Eyebrow><h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Engineered for Scale, Security, and Editorial Autonomy</h2></div><p className="max-w-lg text-base leading-7 text-slate-600 md:justify-self-end">Build a flexible digital platform where editorial teams publish independently and engineering teams control performance, security, and release velocity.</p></div>
          <div className="grid gap-4 md:grid-cols-2">{engineering.map((item)=>{const Icon=item.icon;return <article key={item.title} className="rounded-xl border border-blue-100 bg-white p-5 shadow-[0_8px_24px_rgba(37,99,235,.04)] transition hover:-translate-y-1 hover:shadow-lg sm:p-6"><div className="flex items-center justify-between"><div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><Icon size={19}/></div><span className="font-mono text-xs font-bold tracking-widest text-slate-400">{item.label}</span></div><h3 className="mt-5 text-lg font-extrabold text-slate-900">{item.title}</h3><p className="mt-3 text-xs leading-6 text-slate-600">{item.desc}</p><div className="mt-5 rounded-lg border border-blue-100 bg-[#F0F7FF] p-3"><p className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-blue-700">Engineering stack</p><div className="flex flex-wrap gap-1.5">{item.tags.map((tag)=><span key={tag} className="rounded-md bg-white px-2 py-1 font-mono text-xs text-blue-700">{tag}</span>)}</div></div></article>;})}</div>
        </div>
      </section>

      {/* COMPARISON */}
      <section id="comparison" className="bg-[#EAF2FF] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-9 text-center"><Eyebrow>Platform modernization</Eyebrow><h2 className="mx-auto max-w-3xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Legacy Monolith WordPress vs. Tanvika Headless</h2><p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">Why leading teams decouple the frontend from the CMS to gain control over performance, security, and delivery.</p></div>
          <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-[0_12px_35px_rgba(37,99,235,.07)]">
            <div className="grid grid-cols-[.8fr_1fr_1.2fr] bg-blue-700 px-4 py-4 text-xs font-bold uppercase tracking-wider text-white sm:px-6"><span>Architecture metric</span><span>Legacy monolith</span><span>Tanvika headless architecture</span></div>
            {comparisonRows.map((row,i)=><div key={row[0]} className={`grid grid-cols-[.8fr_1fr_1.2fr] gap-3 px-4 py-5 text-xs sm:px-6 ${i%2===0?"bg-white":"bg-[#F8FAFF]"}`}><div className="font-extrabold text-slate-900">{row[0]}</div><div className="leading-5 text-rose-700">{row[1]}</div><div><p className="font-bold leading-5 text-blue-800">{row[2]}</p><p className="mt-1 text-xs text-emerald-700">✓ {row[3]}</p></div></div>)}
          </div>
          <p className="mt-3 text-center text-xs text-slate-400">Illustrative architecture comparison; actual performance depends on implementation and workload.</p>
        </div>
      </section>

      {/* DARK CASE STUDY */}
      <section className="bg-[#F8FAFC] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1120] text-white shadow-[0_24px_70px_rgba(15,23,42,.2)]">
            <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:p-10">
              <div><Eyebrow dark>Commerce performance case study</Eyebrow><h2 className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Lumina Living: Decoupling a Global DTC Luxury Home Retailer</h2><p className="mt-4 max-w-xl text-xs leading-6 text-slate-300">Redesign the commerce experience for a premium home retailer with a modern headless stack. Separate editorial storytelling from transactional systems while improving speed, resilience, and the shopping journey.</p>
                <div className="mt-6 grid grid-cols-3 gap-3 border-y border-white/10 py-5">{[["+42%", "Conversion uplift"], ["99.8%", "Availability"], ["0.41s", "Edge response"]].map(([v,l])=><div key={l}><p className="text-2xl font-extrabold text-cyan-300">{v}</p><p className="mt-1 text-xs text-slate-400">{l}</p></div>)}</div>
                <div className="mt-5 rounded-lg border border-white/10 bg-white/[0.04] p-4"><p className="font-mono text-xs uppercase tracking-widest text-cyan-300">Transformation summary</p><p className="mt-2 text-xs leading-5 text-slate-300">A composable storefront, cache-aware content APIs, and resilient checkout boundaries support faster merchandising and more predictable peak-season operations.</p></div>
                <p className="mt-3 text-xs text-slate-500">Illustrative case study. Replace metrics and client details with approved, verified evidence.</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#111D30] p-4 sm:p-5">
                <div className="flex items-center justify-between"><p className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">Live commerce telemetry</p><span className="text-xs text-emerald-300">● HEALTHY</span></div>
                <div className="mt-4 rounded-lg bg-[#0B1424] p-4"><div className="flex justify-between text-xs text-slate-400"><span>Origin response vs edge cache</span><span>ms</span></div><div className="mt-4 space-y-3">{[["Origin response",82,"bg-rose-400"],["Edge cache response",24,"bg-cyan-300"],["API processing",38,"bg-blue-500"]].map(([l,v,c])=><div key={l}><div className="mb-1 flex justify-between text-xs"><span className="text-slate-300">{l}</span><span className="font-mono text-slate-400">{v}%</span></div><div className="h-2 overflow-hidden rounded-full bg-white/10"><div className={`h-full rounded-full ${c}`} style={{width:`${v}%`}}/></div></div>)}</div></div>
                <div className="mt-3 grid grid-cols-2 gap-2">{[["Cache hit ratio","94.6%"],["Checkout status","Protected"],["Image delivery","Optimized"],["Queue health","Normal"]].map(([l,v])=><div key={l} className="rounded-lg border border-white/10 bg-[#0B1424] p-3"><p className="text-xs text-slate-500">{l}</p><p className="mt-1 text-xs font-bold text-white">{v}</p></div>)}</div>
                <div className="mt-3 rounded-lg bg-[#0B1424] p-3 font-mono text-xs leading-5 text-cyan-200"><p className="text-slate-500">// edge event stream</p><p>cache.revalidate(product_id) <span className="text-emerald-300">200 OK</span></p><p>checkout.session.validate() <span className="text-emerald-300">PASS</span></p><p>inventory.sync() <span className="text-emerald-300">QUEUED</span></p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MIGRATION FAQ */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="mb-10 text-center"><Eyebrow>Migration methodology</Eyebrow><h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">How Tanvika Executes Enterprise WordPress Migrations</h2><p className="mt-3 text-base text-slate-600">A controlled delivery process that protects content, customer journeys, and search visibility.</p></div>
          <div className="space-y-2">{migrationSteps.map((step,i)=><div key={step.title} className="overflow-hidden rounded-xl border border-blue-100 bg-[#FBFDFF]"><button type="button" onClick={()=>setOpenStep(openStep===i?-1:i)} aria-expanded={openStep===i} className="flex w-full items-center gap-3 px-5 py-4 text-left transition hover:bg-blue-50/60 sm:px-6"><span className="font-mono text-xs font-bold text-blue-600">0{i+1}</span><span className="flex-1 text-xs font-bold text-slate-800">{step.title}</span>{openStep===i?<ChevronUp size={15} className="text-blue-600"/>:<ChevronDown size={15} className="text-slate-400"/>}</button>{openStep===i&&<div className="border-t border-blue-50 px-5 pb-5 pt-4 sm:px-6"><p className="text-xs leading-6 text-slate-600">{step.desc}</p><div className="mt-4 grid gap-2 sm:grid-cols-3">{step.details.map((d)=><div key={d} className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-800"><Check size={12}/>{d}</div>)}</div></div>}</div>)}</div>
          <div className="mt-8 border-t border-slate-100 pt-6">{faqs.map((item,i)=><div key={item.q} className="border-b border-slate-100"><button type="button" onClick={()=>setOpenFaq(openFaq===i?-1:i)} aria-expanded={openFaq===i} className="flex w-full items-center gap-3 py-4 text-left text-xs font-bold text-slate-800 hover:text-blue-700"><span className="font-mono text-xs text-blue-600">Q0{i+1}</span><span className="flex-1">{item.q}</span>{openFaq===i?<ChevronUp size={14}/>:<ChevronDown size={14}/>}</button>{openFaq===i&&<p className="pb-5 pl-9 text-xs leading-6 text-slate-600">{item.a}</p>}</div>)}</div>
        </div>
      </section>

      {/* DARK CONTACT + FOOTER */}
      <section id="contact" className="relative overflow-hidden bg-[#0B1120] py-16 text-white md:py-20">
        <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[110px]"/>
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 rounded-2xl border border-white/10 bg-gradient-to-br from-[#172942] to-[#101B2E] p-6 shadow-2xl sm:p-9 lg:grid-cols-[.9fr_1.1fr] lg:p-10">
            <div><Eyebrow dark>Performance & architecture review</Eyebrow><h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Schedule a WordPress Performance & Headless Architecture Review</h2><p className="mt-4 text-xs leading-6 text-slate-300">Discuss your current WordPress stack, WooCommerce workload, editorial requirements, and growth plans. We will review your architecture and outline a practical modernization roadmap.</p><ul className="mt-6 space-y-3 text-xs text-slate-300">{["Architecture review and CMS/API boundary assessment","Performance and Core Web Vitals review","Commerce scaling and security considerations","Migration roadmap with milestones and risks"].map(x=><li key={x} className="flex gap-2"><Check size={13} className="shrink-0 text-cyan-300"/>{x}</li>)}</ul></div>
            <form onSubmit={submitForm} className="rounded-xl border border-white/10 bg-[#0B1729]/80 p-5 sm:p-6">
              <div className="mb-5 flex items-center justify-between"><div><p className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">Initiate architecture review</p><p className="mt-1 text-base font-bold">Tell us about your platform</p></div><div className="rounded-lg bg-blue-500/15 p-2 text-blue-300"><Server size={17}/></div></div>
              {submitted?<div className="rounded-lg border border-emerald-300/20 bg-emerald-300/10 p-5 text-center"><CircleCheck size={28} className="mx-auto text-emerald-300"/><p className="mt-3 text-base font-bold text-white">Request captured</p><p className="mt-2 text-xs leading-5 text-slate-300">This is a frontend demo. Connect the form to your API to deliver submissions.</p><button type="button" onClick={()=>setSubmitted(false)} className="mt-4 text-xs font-bold text-cyan-300">Submit another request</button></div>:<div className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-2"><label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Full name<input name="name" value={form.name} onChange={updateForm} required placeholder="Your name" className="mt-2 w-full rounded-lg border border-white/10 bg-[#111F34] px-3 py-3 text-xs normal-case tracking-normal text-white outline-none placeholder:text-slate-500 focus:border-blue-500"/></label><label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Work email<input type="email" name="email" value={form.email} onChange={updateForm} required placeholder="name@company.com" className="mt-2 w-full rounded-lg border border-white/10 bg-[#111F34] px-3 py-3 text-xs normal-case tracking-normal text-white outline-none placeholder:text-slate-500 focus:border-blue-500"/></label></div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Current website<input name="website" value={form.website} onChange={updateForm} placeholder="https://yourstore.com" className="mt-2 w-full rounded-lg border border-white/10 bg-[#111F34] px-3 py-3 text-xs normal-case tracking-normal text-white outline-none placeholder:text-slate-500 focus:border-blue-500"/></label>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Monthly traffic<select name="traffic" value={form.traffic} onChange={updateForm} className="mt-2 w-full rounded-lg border border-white/10 bg-[#111F34] px-3 py-3 text-xs normal-case tracking-normal text-white outline-none focus:border-blue-500"><option>Under 100k monthly visits</option><option>100k–500k monthly visits</option><option>500k–1m monthly visits</option><option>1m+ monthly visits</option></select></label>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Project goals<textarea name="goals" value={form.goals} onChange={updateForm} rows={3} placeholder="Tell us about performance, commerce or migration goals..." className="mt-2 w-full resize-y rounded-lg border border-white/10 bg-[#111F34] px-3 py-3 text-xs normal-case tracking-normal text-white outline-none placeholder:text-slate-500 focus:border-blue-500"/></label>
                <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-xs font-bold text-white transition hover:bg-blue-500">Request Architecture Review <ArrowRight size={13}/></button>
              </div>}
            </form>
          </div>

          <footer className="mt-12">
            <div className="mb-10 flex flex-col gap-5 rounded-xl border border-white/10 bg-[#111F34] p-5 sm:p-7 md:flex-row md:items-center md:justify-between"><div><Eyebrow dark>Engineering newsletter</Eyebrow><h2 className="text-base font-extrabold">Stay Ahead of Edge Systems & AI Architectures</h2><p className="mt-2 max-w-xl text-xs leading-5 text-slate-400">Insights on headless commerce, modern WordPress, edge delivery, and enterprise engineering.</p></div><form onSubmit={(e)=>e.preventDefault()} className="flex w-full max-w-sm gap-2"><input type="email" required placeholder="engineering-lead@company.com" className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#0B1729] px-3 py-3 text-xs text-white outline-none placeholder:text-slate-500 focus:border-blue-500"/><button type="submit" className="shrink-0 rounded-lg bg-blue-600 px-4 py-3 text-xs font-bold text-white hover:bg-blue-500">Subscribe <ArrowRight size={11} className="ml-1 inline"/></button></form></div>
            <div className="grid gap-8 border-b border-white/10 pb-9 sm:grid-cols-2 lg:grid-cols-4">
              <div><h3 className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">01 // Core disciplines</h3><ul className="mt-4 space-y-2 text-xs text-slate-400"><li>Headless WordPress</li><li>Digital Marketing & SEO</li><li>High-Scale WooCommerce</li><li>API & GraphQL Engineering</li><li>Performance & Edge Caching</li></ul></div>
              <div><h3 className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">02 // Engineering & delivery</h3><ul className="mt-4 space-y-2 text-xs text-slate-400"><li>Selected Case Studies</li><li>Migration Methodology</li><li>Client Environments</li><li>Security & Architecture</li><li>Support & Optimization</li></ul></div>
              <div><h3 className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">03 // Global presence</h3><ul className="mt-4 space-y-2 text-xs text-slate-400"><li>India: Engineering Hub</li><li>United States: Remote Delivery</li><li>United Kingdom: Digital Services</li><li>Enterprise collaboration</li></ul></div>
              <div><h3 className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">04 // Institutional rigor</h3><ul className="mt-4 space-y-2 text-xs text-slate-400"><li className="flex items-center gap-2"><ShieldCheck size={11}/> Security-first architecture</li><li className="flex items-center gap-2"><LockKeyhole size={11}/> Privacy-aware delivery</li><li className="flex items-center gap-2"><Activity size={11}/> Observable operations</li></ul><a href="#contact" className="mt-4 inline-flex rounded-full bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-500">Discuss an enterprise project <ArrowUpRight size={11} className="ml-1"/></a></div>
            </div>
            <div className="flex flex-col gap-3 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between"><p>© <CurrentYear /> Tanvika Software. All rights reserved.</p><div className="flex flex-wrap gap-4"><a href="#" className="hover:text-white">Privacy Policy</a><a href="#" className="hover:text-white">Terms of Service</a><a href="#" className="hover:text-white">Accessibility</a></div></div>
          </footer>
        </div>
      </section>
    </main>
  );
}

function ArrowDownIcon() {
  return <ArrowRight size={13} className="rotate-90" />;
}
