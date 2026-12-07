"use client";

import { useState } from "react";
import CurrentYear from "../../components/current-year";
import {
  ArrowRight, ArrowUpRight, Check, ChevronRight, Code2, Database,
  Gauge, Layers3, LockKeyhole, MonitorSmartphone, Server, ShieldCheck,
  Sparkles, Workflow, Zap, Cloud, GitBranch, Activity, Send, Menu,
  Globe2, Braces, Rocket, CircleCheck, TerminalSquare
} from "lucide-react";

const stack = [
  {
    icon: MonitorSmartphone,
    number: "01",
    title: "Frontend Engineering",
    description:
      "Responsive, accessible interfaces built around thoughtful user journeys and maintainable component systems.",
    tags: ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS"],
  },
  {
    icon: Server,
    number: "02",
    title: "Backend & APIs",
    description:
      "Reliable application logic, secure authentication and well-structured APIs that keep your product connected.",
    tags: ["Node.js", "Express", "REST APIs", "GraphQL", "WebSockets"],
  },
  {
    icon: Database,
    number: "03",
    title: "Database Solutions",
    description:
      "Well-designed data models, optimized queries and dependable storage for growing applications.",
    tags: ["MongoDB", "PostgreSQL", "Redis", "Prisma", "Mongoose"],
  },
  {
    icon: Cloud,
    number: "04",
    title: "Cloud & Deployment",
    description:
      "Smooth releases, production monitoring and infrastructure that can scale as your business grows.",
    tags: ["AWS", "Vercel", "Docker", "CI/CD", "Cloudflare"],
  },
];

const capabilities = [
  {
    icon: Gauge,
    title: "Performance by design",
    description:
      "Fast-loading pages, optimized assets, smart caching and Core Web Vitals improvements.",
    points: ["Performance audits", "Responsive image delivery", "Caching and code splitting"],
  },
  {
    icon: Workflow,
    title: "Seamless integrations",
    description:
      "Connect your platform with the tools and services your team already depends on.",
    points: ["Payment gateway integration", "CRM and third-party APIs", "Automation workflows"],
  },
  {
    icon: ShieldCheck,
    title: "Security & reliability",
    description:
      "Build trust with secure application patterns, tested workflows and dependable releases.",
    points: ["Authentication and authorization", "Input validation and API security", "Testing and monitoring"],
  },
];

const process = [
  ["01", "Discover", "We understand your goals, users, workflows and technical requirements."],
  ["02", "Plan & design", "We map the experience and define a practical, scalable architecture."],
  ["03", "Build", "Our team develops in focused milestones with regular reviews and feedback."],
  ["04", "Launch & improve", "We deploy, monitor and continue improving your product after launch."],
];

const plans = [
  {
    name: "Starter Website",
    subtitle: "For a clear and credible digital presence",
    price: "Custom quote",
    featured: false,
    items: ["Business or service website", "Responsive page layouts", "Contact form integration", "Basic on-page SEO", "Deployment support"],
  },
  {
    name: "Business Application",
    subtitle: "For teams ready to streamline operations",
    price: "Custom quote",
    featured: true,
    items: ["Custom frontend and backend", "Database and user authentication", "Admin dashboard and workflows", "Third-party API integrations", "Testing and launch support"],
  },
  {
    name: "Enterprise Platform",
    subtitle: "For complex products and growing teams",
    price: "Let’s discuss",
    featured: false,
    items: ["Scalable application architecture", "Role-based access and permissions", "Advanced integrations", "Performance and security reviews", "Ongoing engineering support"],
  },
];

export default function WebDevelopmentServicesPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    project: "Business website",
    details: "",
  });

  const updateForm = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const submitForm = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="w-full overflow-hidden bg-[#f8faff] text-slate-900">
      {/* HERO — BRIGHT FIRST */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-white via-blue-50 to-cyan-50">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-blue-300/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-cyan-200/40 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-2 lg:px-10">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-cyan-500" />
              Web development services
            </div>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Digital experiences
              <span className="block bg-gradient-to-r from-blue-700 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                built to move
              </span>
              your business forward.
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              From high-performing websites to powerful web applications, Tanvika
              Software turns complex ideas into secure, scalable and intuitive
              digital products.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                Discuss your project <ArrowRight size={17} />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
              >
                Explore services <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-blue-100 pt-7">
              <div>
                <p className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">01</p>
                <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-base">Clear delivery process</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">360°</p>
                <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-base">End-to-end development</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">Built</p>
                <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-base">For future growth</p>
              </div>
            </div>
          </div>

          {/* Abstract product / browser visual */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-200/70 to-cyan-100/70 blur-2xl" />
            <div className="relative rounded-2xl border border-white bg-white p-3 shadow-[0_30px_90px_-35px_rgba(37,99,235,0.38)]">
              <div className="flex items-center justify-between rounded-t-xl border-b border-slate-100 px-4 py-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="rounded-md bg-slate-50 px-4 py-1.5 text-xs font-medium text-slate-400">
                  app.tanvika.com
                </div>
                <div className="h-5 w-5" />
              </div>
              <div className="grid gap-3 p-4 sm:grid-cols-[1fr_0.8fr] sm:p-6">
                <div className="rounded-xl bg-gradient-to-br from-blue-700 to-indigo-600 p-5 text-white">
                  <div className="mb-8 flex items-center gap-2 text-xs font-semibold text-blue-100">
                    <span className="h-2 w-2 rounded-full bg-cyan-300" /> PRODUCT OVERVIEW
                  </div>
                  <p className="text-2xl font-extrabold leading-tight">Build something remarkable.</p>
                  <p className="mt-3 text-xs leading-5 text-blue-100">
                    A connected digital experience designed around your customers.
                  </p>
                  <div className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-xs font-bold text-blue-700">
                    Explore platform <ArrowRight size={12} />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="rounded-xl border border-slate-100 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-400">SYSTEM STATUS</span>
                      <Activity size={15} className="text-emerald-500" />
                    </div>
                    <p className="mt-3 text-xl font-extrabold text-slate-900">Operational</p>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full w-[88%] rounded-full bg-emerald-400" />
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-100 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                      <Braces size={14} className="text-blue-600" /> TECH STACK
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {["React", "Node.js", "API", "MongoDB"].map((tag) => (
                        <span key={tag} className="rounded-md bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-700">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="mx-4 mb-4 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-xs">
                <span className="font-semibold text-slate-600">Development pipeline</span>
                <span className="flex items-center gap-1.5 font-semibold text-emerald-600"><CircleCheck size={14} /> On track</span>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-xl border border-blue-100 bg-white p-4 shadow-xl sm:flex">
              <div className="rounded-lg bg-cyan-50 p-2 text-cyan-700"><Zap size={20} /></div>
              <div>
                <p className="text-xs font-bold text-slate-900">Performance focused</p>
                <p className="mt-0.5 text-xs text-slate-500">Speed, stability and scale</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST / INTRO STRIP */}
      <section className="border-y border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-7 sm:px-8 md:flex-row lg:px-10">
          <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-slate-400 md:text-left">
            Engineering your next digital milestone
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-bold text-slate-500">
            <span className="flex items-center gap-2"><Code2 size={16} className="text-blue-600" /> Clean code</span>
            <span className="flex items-center gap-2"><LockKeyhole size={16} className="text-blue-600" /> Secure by design</span>
            <span className="flex items-center gap-2"><Rocket size={16} className="text-blue-600" /> Ready to scale</span>
          </div>
        </div>
      </section>

      {/* SERVICES / STACK */}
      <section id="services" className="bg-[#F6F9FF] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-12 grid gap-6 md:grid-cols-[1fr_0.7fr] md:items-end">
            <div>
              <p className="mb-4 inline-flex rounded-full bg-blue-100 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">Our technical foundation</p>
              <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Every layer engineered for a better digital experience.
              </h2>
            </div>
            <p className="max-w-lg text-base leading-7 text-slate-600 md:justify-self-end">
              We bring product thinking, modern frameworks and dependable engineering
              together to create web solutions that work beautifully from day one.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stack.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.number} className="group flex min-h-[330px] flex-col rounded-2xl border border-blue-100/80 bg-white p-6 shadow-[0_8px_30px_-22px_rgba(15,23,42,0.25)] transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl">
                  <div className="mb-7 flex items-center justify-between">
                    <div className="rounded-xl bg-blue-50 p-3 text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white"><Icon size={23} /></div>
                    <span className="font-mono text-xs text-slate-300">{item.number}</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900">{item.title}</h3>
                  <p className="mt-3 flex-1 text-base leading-6 text-slate-500">{item.description}</p>
                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-slate-400">Technologies</p>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => <span key={tag} className="rounded-md bg-slate-50 px-2 py-1 text-xs font-semibold text-slate-600">{tag}</span>)}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHAT WE DELIVER */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="mb-4 inline-flex rounded-full bg-cyan-50 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-800">Built around outcomes</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">More than code. A complete engineering partner.</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">We focus on the details that make your website or application useful, reliable and ready for real-world users.</p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {capabilities.map((item, index) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="rounded-xl bg-indigo-50 p-3 text-indigo-700"><Icon size={22} /></div>
                    <span className="font-mono text-xs text-slate-300">0{index + 1}</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900">{item.title}</h3>
                  <p className="mt-3 text-base leading-7 text-slate-500">{item.description}</p>
                  <ul className="mt-6 space-y-3 border-t border-slate-100 pt-5">
                    {item.points.map((point) => <li key={point} className="flex gap-2 text-sm text-slate-600"><Check size={16} className="mt-0.5 shrink-0 text-blue-600" />{point}</li>)}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-blue-50/70 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 inline-flex rounded-full bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">A clear path forward</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">From first conversation to launch.</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">A collaborative process that keeps priorities clear and progress visible.</p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {process.map(([number, title, description], index) => (
              <div key={number} className="relative rounded-2xl border border-blue-100 bg-white p-6">
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-blue-700">{number}</span>
                  {index < 3 && <ChevronRight className="hidden text-blue-300 xl:block" size={18} />}
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">{title}</h3>
                <p className="mt-3 text-base leading-6 text-slate-500">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DARK CASE STUDY — DARK SECTION COMES AFTER BRIGHT SECTIONS */}
      <section id="case-study" className="dark-dynamic relative overflow-hidden bg-[#0B1120] py-20 text-white md:py-28">
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[110px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
              <Sparkles size={13} /> Featured engineering approach
            </p>
            <h2 className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              Complex challenges deserve thoughtful digital solutions.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300">
              Whether you are launching a new platform or modernizing an existing
              product, we focus on practical architecture, measurable improvements
              and a smooth experience for your users.
            </p>
            <a href="#contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-500">
              Plan your project <ArrowRight size={16} />
            </a>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-5 shadow-2xl shadow-blue-950/30 sm:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">Application architecture</p>
                <p className="mt-1 text-base font-bold text-white">A connected product ecosystem</p>
              </div>
              <TerminalSquare className="text-cyan-300" size={22} />
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                [MonitorSmartphone, "User interface", "Web & mobile-ready"],
                [Server, "Application layer", "Services & APIs"],
                [Database, "Data layer", "Structured & secure"],
                [Cloud, "Infrastructure", "Deploy & monitor"],
              ].map(([Icon, title, desc]) => (
                <div key={title} className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <Icon size={19} className="text-cyan-300" />
                  <p className="mt-4 text-base font-bold text-white">{title}</p>
                  <p className="mt-1 text-xs text-slate-400">{desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.07] p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-200">Delivery health</span>
                <span className="flex items-center gap-1.5 text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Ready for review</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[82%] rounded-full bg-gradient-to-r from-blue-500 to-cyan-300" /></div>
              <p className="mt-2 text-xs text-slate-400">Illustrative project workflow preview</p>
            </div>
          </div>
        </div>
      </section>

      {/* ENGAGEMENT OPTIONS */}
      <section className="bg-[#F6F9FF] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-4 inline-flex rounded-full bg-blue-100 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">Flexible engagement</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">The right team for your next step.</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">Every project is different. We shape the scope around your goals, timeline and requirements.</p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {plans.map((plan) => (
              <article key={plan.name} className={`relative flex flex-col rounded-2xl border p-7 ${plan.featured ? "border-blue-600 bg-[#0B1120] text-white shadow-2xl shadow-blue-900/15" : "border-slate-200 bg-white text-slate-900 shadow-sm"}`}>
                {plan.featured && <span className="absolute right-5 top-5 rounded-full bg-blue-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">Popular choice</span>}
                <p className={`text-xs font-bold uppercase tracking-[0.14em] ${plan.featured ? "text-cyan-300" : "text-blue-700"}`}>Web development</p>
                <h3 className="mt-4 text-2xl font-extrabold">{plan.name}</h3>
                <p className={`mt-2 min-h-12 text-base leading-6 ${plan.featured ? "text-slate-300" : "text-slate-500"}`}>{plan.subtitle}</p>
                <p className="mt-7 text-2xl font-extrabold">{plan.price}</p>
                <div className={`my-7 h-px ${plan.featured ? "bg-white/10" : "bg-slate-100"}`} />
                <ul className="mb-8 flex-1 space-y-4">
                  {plan.items.map((item) => <li key={item} className={`flex gap-2 text-sm ${plan.featured ? "text-slate-200" : "text-slate-600"}`}><Check size={16} className={`mt-0.5 shrink-0 ${plan.featured ? "text-cyan-300" : "text-blue-600"}`} />{item}</li>)}
                </ul>
                <a href="#contact" className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition ${plan.featured ? "bg-blue-600 text-white hover:bg-blue-500" : "bg-blue-50 text-blue-700 hover:bg-blue-100"}`}>
                  Discuss this plan <ArrowRight size={16} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section id="contact" className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <div className="pt-3">
            <p className="mb-4 inline-flex rounded-full bg-cyan-50 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-800">Let’s build together</p>
            <h2 className="max-w-lg text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Tell us what you have in mind.</h2>
            <p className="mt-5 max-w-md text-base leading-7 text-slate-600">
              Share a little about your project. Our team can help you identify
              the right approach, technology and next steps.
            </p>
            <div className="mt-9 space-y-5">
              <div className="flex gap-3"><div className="rounded-xl bg-blue-50 p-3 text-blue-700"><Globe2 size={19} /></div><div><p className="text-base font-bold text-slate-900">A digital partner</p><p className="mt-1 text-xs text-slate-500">From idea validation to production launch.</p></div></div>
              <div className="flex gap-3"><div className="rounded-xl bg-blue-50 p-3 text-blue-700"><GitBranch size={19} /></div><div><p className="text-base font-bold text-slate-900">A transparent process</p><p className="mt-1 text-xs text-slate-500">Clear milestones, communication and reviews.</p></div></div>
              <div className="flex gap-3"><div className="rounded-xl bg-blue-50 p-3 text-blue-700"><ShieldCheck size={19} /></div><div><p className="text-base font-bold text-slate-900">Built with care</p><p className="mt-1 text-xs text-slate-500">Quality, security and maintainability matter.</p></div></div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-[#F8FAFF] p-6 shadow-[0_20px_70px_-45px_rgba(37,99,235,0.35)] sm:p-9">
            {submitted ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <div className="rounded-full bg-emerald-100 p-4 text-emerald-700"><CircleCheck size={30} /></div>
                <h3 className="mt-5 text-2xl font-extrabold text-slate-900">Thanks for reaching out!</h3>
                <p className="mt-3 max-w-sm text-base leading-6 text-slate-500">Your details have been captured in this demo interface. Connect the form to your backend or email service to receive real enquiries.</p>
                <button onClick={() => setSubmitted(false)} className="mt-7 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700">Send another enquiry</button>
              </div>
            ) : (
              <>
                <div className="mb-7">
                  <h3 className="text-xl font-extrabold text-slate-950">Start a conversation</h3>
                  <p className="mt-2 text-base text-slate-500">Fields marked with * are required.</p>
                </div>
                <form onSubmit={submitForm} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block text-xs font-bold text-slate-700">Full name *
                      <input required name="name" value={form.name} onChange={updateForm} placeholder="Your name" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" />
                    </label>
                    <label className="block text-xs font-bold text-slate-700">Work email *
                      <input required type="email" name="email" value={form.email} onChange={updateForm} placeholder="you@company.com" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" />
                    </label>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block text-xs font-bold text-slate-700">Company
                      <input name="company" value={form.company} onChange={updateForm} placeholder="Company name" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" />
                    </label>
                    <label className="block text-xs font-bold text-slate-700">Project type
                      <select name="project" value={form.project} onChange={updateForm} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-normal text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10">
                        <option>Business website</option>
                        <option>E-commerce website</option>
                        <option>Web application</option>
                        <option>Enterprise platform</option>
                        <option>Website redesign</option>
                        <option>Other</option>
                      </select>
                    </label>
                  </div>
                  <label className="block text-xs font-bold text-slate-700">Tell us about your project *
                    <textarea required rows={5} name="details" value={form.details} onChange={updateForm} placeholder="What would you like to build? Share your goals, features and expected timeline..." className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" />
                  </label>
                  <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 sm:w-auto">
                    Send project enquiry <Send size={16} />
                  </button>
                  <p className="text-xs leading-5 text-slate-400">Your information will only be used to respond to your enquiry.</p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* DARK FOOTER */}
      <footer className="dark-dynamic bg-[#0B1120] text-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
          <div className="mb-14 flex flex-col justify-between gap-7 rounded-2xl border border-white/10 bg-white/[0.04] p-7 md:flex-row md:items-center md:p-9">
            <div className="max-w-xl">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300"><span className="h-2 w-2 rounded-full bg-cyan-300" /> Tanvika Software</div>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Have an idea worth building?</h2>
              <p className="mt-3 text-base leading-6 text-slate-400">Let’s turn your next digital challenge into a practical, high-quality solution.</p>
            </div>
            <a href="#contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-500">Talk to our team <ArrowRight size={16} /></a>
          </div>

          <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <a href="#" className="inline-flex items-center gap-1 text-xl font-extrabold tracking-tight">Tanvika <span className="text-blue-400">Software.</span></a>
              <p className="mt-4 max-w-xs text-base leading-6 text-slate-400">Thoughtful web development and digital engineering for businesses ready to grow.</p>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-300">Services</h3>
              <ul className="mt-5 space-y-3 text-sm text-slate-400">
                <li><a href="#services" className="hover:text-white">Frontend development</a></li>
                <li><a href="#services" className="hover:text-white">Backend & APIs</a></li>
                <li><a href="#services" className="hover:text-white">Database solutions</a></li>
                <li><a href="#services" className="hover:text-white">Cloud deployment</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-300">Explore</h3>
              <ul className="mt-5 space-y-3 text-sm text-slate-400">
                <li><a href="#case-study" className="hover:text-white">Our approach</a></li>
                <li><a href="#contact" className="hover:text-white">Contact</a></li>
                <li><a href="#services" className="hover:text-white">Technology stack</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-300">Let’s connect</h3>
              <p className="mt-5 text-base leading-6 text-slate-400">Have a question about your next project? Start a conversation with our team.</p>
              <a href="#contact" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-300 hover:text-white">Send an enquiry <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <div className="flex flex-col gap-3 pt-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© <CurrentYear /> Tanvika Software. All rights reserved.</p>
            <p>Designed for clarity. Engineered for growth.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
