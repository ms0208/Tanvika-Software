
"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ShieldCheck,
  Users,
  Rocket,
  MessageSquare,
  Award,
  Terminal,
  Globe2,
  MapPin,
  Clock3,
  Send,
  Cpu,
  Workflow,
  Zap,
  Database,
  Cloud,
  Mail,
  ChevronRight,
  BriefcaseBusiness,
  Layers3,
  GitBranch,
  Activity,
} from "lucide-react";

const principles = [
  {
    icon: MessageSquare,
    eyebrow: "Direct Client Collaboration",
    title: "Direct Access, Zero Account Managers",
    description:
      "You speak directly to the lead architect designing your system on Slack and GitHub. Direct feedback loops eliminate latency and translation errors.",
    footer: "Slack Connect Channels",
    number: "01",
  },
  {
    icon: Award,
    eyebrow: "Practitioner-Led Teams",
    title: "Senior Talent Only",
    description:
      "Average 8+ years experience across full-stack TypeScript, Go, Python, and cloud infrastructure. We don't train apprentices on your critical path.",
    footer: "Verified Pedigrees",
    number: "02",
  },
  {
    icon: Rocket,
    eyebrow: "Bi-Weekly Working Demos",
    title: "Predictable Sprints & Continuous Demos",
    description:
      "Bi-weekly demo deployments on ephemeral staging environments with real telemetry. You see working, auditable code every 10 business days.",
    footer: "Preview Branch Previews",
    number: "03",
  },
  {
    icon: ShieldCheck,
    eyebrow: "Production Craft & SLAs",
    title: "Code Quality & Production SLAs",
    description:
      "100% test coverage benchmarks on core business logic, strict PR reviews, and automated security scans before anything merges into the main branch.",
    footer: "SAST & Zero CVE Mandate",
    number: "04",
  },
];

const leaders = [
  {
    name: "Rajeshwar V.",
    role: "Principal Systems Architect",
    badge: "14+ yrs exp",
    skills: "Go • Rust • Edge",
    description:
      "Ex-Cloudflare distributed systems engineer. Specializes in edge compute pipelines, zero-trust topologies, and low-latency financial settlement engines.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBCArBMLte84Eyv-kAAPhLj-Xa9zQfWwbuex38VkIwYEMrUL7cMKry105vke_pv-6EeQMOtQ7NQRC7dZKkRJujVz1daBE5Dm9eWk66rXWXOCEEBVpQ5koDzVEeNpquHMfomGNHFCJMuhhBBPFsN7sDdqaNqpR7vPUENjaGCCXodSS6P7sUAVGEjaMTD63G028ywJ7_XM_ObOrz2Fecjm489lIl7IDiezqHMGAnyv1tJ",
  },
  {
    name: "Priya Sharma",
    role: "VP of Engineering & AI Practice",
    badge: "AI Practice Lead",
    skills: "Python • PyTorch • Ray",
    description:
      "Active LangChain and vector database core contributor. Leads enterprise retrieval-augmented generation (RAG) deployments and agentic orchestration.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA1ak_Dgq0K8zOyrws7nadc_43O2NHGzt6l1lXWNfSRc4kg8TGxnxmrCbOEDmP3VLUFuv3Ghg67lHWQ3gZew8dgVFf7aRDjOSyMUCQZLlQ3Kr8ARXLsn3xQ2q4AFs_I1HqA4m5ROMqbXrEZt_AzchmDEWlYEuK38QFjgeXolU1qJieybJ1aaESexpeMlRRzb6a1EPFNwCBUSU2oFmqkybob6O0nh8FPZ5Fnw85_vmUc",
  },
  {
    name: "David Chen",
    role: "Head of Design Systems & UX",
    badge: "UX Architect",
    skills: "Figma • React • Micro-UI",
    description:
      "Ex-Figma community contributor and design technologist. Bridges the boundary between high-fidelity component libraries and production React tokens.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAEyLWZtCR1gBQJ9FaDysC_sHuZnV-LfuUHRj5ExkyB3BJYFr_ix15E3hXODCSxCoYEZd7GnafoOuGhdymbLqhplIQ7o7JGBV9EZJreE_xWSQkA6Q_CG6NXMrRMcRW5r6Pb9cmahkM1DEbRq7kpK0whpZTp9Ydsql-urJgH8_NcHei_HIAoVf4IxApwIXaFofqjmvsWkwOSxc1-zubk9zaPUAK08oyLbswxD97VwaUU",
  },
  {
    name: "Michael Santos",
    role: "Lead DevOps & Cloud Infra",
    badge: "Infra SRE",
    skills: "Terraform • K8s • AWS",
    description:
      "Certified AWS Solutions Architect & CKA. Architect of zero-downtime multi-region Kubernetes clusters with automated canary rollbacks.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBbF5bnRQS8-z0E91Gw-A3tigHYW-bcMqnPe-YEu-YNIrTY2SVSMeMLJPc2G7H6ZZVeds5sVaMSgQEwlJO4SXAVHEA1EDLMK_AmDXa1JeBakJaPZ-zXhBsTCuVTJDYNJTcxa3773D_okJPRWQSc00qejVOsYeRnUXCl_NOalQBXPYXde4EhdG9_Or_bC9Hdwwa6ZtUM-9C6x-ZWI981x51dKAJSLvxVOOg2MdNL_fXl",
  },
];

const roles = [
  {
    title: "Staff Distributed Systems Engineer",
    location: "San Francisco or Remote",
    description:
      "Deep experience in distributed KV stores, Raft consensus, Go microservices, and multi-region network failover.",
    salary: "$210k – $260k • Equity",
  },
  {
    title: "Principal AI Infrastructure Engineer",
    location: "Hyderabad, HITEC City",
    description:
      "Architecting production RAG architectures, tensor caching, model fine-tuning with vLLM, and enterprise guardrail pipelines.",
    salary: "Competitive INR • ESOPs",
  },
  {
    title: "Lead Frontend Architect (Next.js 15)",
    location: "Hybrid / Remote",
    description:
      "Expert in React Server Components, high-concurrency state synchronization, web workers, and zero-layout-shift UI components.",
    salary: "$175k – $215k • Equity",
  },
];

const deliverySteps = [
  { number: "01", title: "System RFC Document", label: "DISCOVERY" },
  { number: "02", title: "10-Day Sprints", label: "CADENCE" },
  { number: "03", title: "E2E Playwright Tests", label: "VERIFY" },
  { number: "04", title: "Canary Rollout", label: "SHIP" },
];

const inputClass =
  "w-full rounded-lg border border-[#dce5f2] bg-white px-4 py-3 text-sm text-[#0b1c30] outline-none transition-all placeholder:text-[#94a3b8] focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

function SectionLabel({ children, light = false }) {
  return (
    <div
      className={`mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] ${
        light ? "text-cyan-300" : "text-blue-600"
      }`}
    >
      {children}
    </div>
  );
}

function SectionTitle({ children, light = false }) {
  return (
    <h2
      className={`text-3xl font-extrabold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-[46px] ${
        light ? "text-white" : "text-[#0b1c30]"
      }`}
    >
      {children}
    </h2>
  );
}

export default function AboutPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    discipline: "cloud",
    timeline: "immediate",
    objective: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [newsletter, setNewsletter] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      discipline: "cloud",
      timeline: "immediate",
      objective: "",
    });
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (newsletter.trim()) {
      setNewsletterSubmitted(true);
      setNewsletter("");
    }
  };

  return (
    <main className="overflow-hidden bg-[#f8faff] text-[#0b1c30]">

      {/* =====================================================
          SECTION 1 — HERO
      ===================================================== */}

      <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#f8faff] via-[#f4f8ff] to-[#edf4ff] py-20 sm:py-24 lg:py-28">

        <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-blue-400/10 blur-[110px]" />

        <div className="pointer-events-none absolute right-[-150px] top-40 -z-10 h-[450px] w-[450px] rounded-full bg-cyan-300/20 blur-[110px]" />

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">

          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-white/80 px-4 py-2 shadow-sm backdrop-blur-md">

            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-600" />
            </span>

            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              Independent Engineering Studio • Established 2019
            </span>

          </div>

          <div className="mb-14 grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">

            <div className="lg:col-span-8">

              <h1 className="max-w-4xl text-[38px] font-extrabold leading-[1.12] tracking-[-0.055em] text-[#0b1c30] sm:text-5xl lg:text-[62px]">

                We are senior engineers, architects, and designers who build for{" "}

                <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                  production.
                </span>

              </h1>

              <p className="mt-7 max-w-2xl text-[15px] leading-8 text-slate-600 sm:text-base">
                Founded by senior systems architects who were tired of bloated
                agency layers, opaque account managers, and junior developers
                learning on client budgets. At Tanvika, you collaborate directly
                with practitioners who write code, architect distributed
                infrastructure, and take end-to-end responsibility.
              </p>

            </div>

            <div className="lg:col-span-4">

              <div className="group relative overflow-hidden rounded-2xl border border-blue-100 bg-white p-6 shadow-[0_20px_60px_-20px_rgba(37,99,235,0.18)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_65px_-20px_rgba(37,99,235,0.25)]">

                <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-100/70 blur-3xl" />

                <div className="relative">

                  <div className="mb-4 flex items-center justify-between">

                    <span className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-500">
                      Engineering Rigor
                    </span>

                    <Terminal className="h-5 w-5 text-blue-600" />

                  </div>

                  <div className="text-6xl font-extrabold leading-none tracking-tight text-blue-600">
                    8.4
                    <span className="ml-1 text-xl font-bold text-[#0b1c30]">
                      yrs
                    </span>
                  </div>

                  <div className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-slate-600">
                    Avg. Senior Engineer Experience
                  </div>

                  <div className="mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />

                  <p className="mt-4 text-xs leading-6 text-slate-500">
                    Zero junior handoffs. Every sprint executed by engineers
                    with battle-tested fault domain intuition.
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* Hero image */}

          <div className="group relative overflow-hidden rounded-2xl border border-white/80 bg-[#0b1120] shadow-[0_30px_80px_-20px_rgba(15,23,42,0.3)]">

            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuATeKkRNjS5Esf7hGrp2BsO1H6--lZcV0XU9oh_Fs6kYbmGEq67hBVsjNWwZzVeOvPLdKFLXVdkZP-UclvSJccMAUmYoLpGlM_qkQrfLT2ngOTFlYpbvUDQ4sAln6a7BtF8P7xbmvL_SmXxbCla5L8hGfx18D8iyU0q6igy3rl3FkUcn0DN7wAldzDBsrvp256fMpWY0lhfbSOM1-RRWmE-hyo_9T39y7iVRHowplnp"
              alt="Engineering team collaborating in a modern technology office"
              className="h-[320px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.025] sm:h-[440px] lg:h-[530px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120]/95 via-[#0b1120]/10 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 z-10 flex flex-col justify-between gap-5 p-5 sm:flex-row sm:items-end sm:p-8">

              <div>

                <div className="mb-2 flex items-center gap-2">

                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-cyan-400" />

                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
                    Daily Engineering Cadence
                  </span>

                </div>

                <h3 className="max-w-2xl text-lg font-bold leading-snug text-white sm:text-xl">
                  Direct GitHub PR Dispatches & Live Architectural Walkthroughs
                </h3>

              </div>

              <div className="flex flex-wrap gap-2 font-mono text-xs text-slate-200">

                {["TypeScript 5.6", "Go 1.23", "Kubernetes"].map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/10 bg-white/10 px-3 py-2 backdrop-blur-md"
                  >
                    {item}
                  </span>
                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          SECTION 2 — ENGINEERING PRINCIPLES
      ===================================================== */}

      <section className="relative bg-[#eff4ff] py-20 sm:py-24 lg:py-28">

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">

          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div className="max-w-2xl">

              <SectionLabel>Studio Principles</SectionLabel>

              <SectionTitle>
                Our Founding Engineering Principles
              </SectionTitle>

            </div>

            <p className="max-w-md text-base leading-7 text-slate-600">
              How we build production software. No hand-waving, no intermediate
              account tier, no corporate theater.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="group flex flex-col justify-between overflow-hidden rounded-xl border border-blue-100/80 bg-white p-6 shadow-[0_8px_30px_-18px_rgba(15,23,42,0.2)] transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-[0_20px_40px_-18px_rgba(37,99,235,0.2)]"
                >

                  <div>

                    <div className="mb-6 flex items-center justify-between">

                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e5eeff] text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                        <Icon size={23} strokeWidth={1.8} />
                      </div>

                      <span className="font-mono text-xs font-bold text-slate-300">
                        {item.number}
                      </span>

                    </div>

                    <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
                      {item.eyebrow}
                    </div>

                    <h3 className="mb-4 text-xl font-bold leading-snug tracking-tight text-[#0b1c30]">
                      {item.title}
                    </h3>

                    <p className="text-[13px] leading-7 text-slate-600">
                      {item.description}
                    </p>

                  </div>

                  <div className="-mx-6 -mb-6 mt-7 flex items-center justify-between border-t border-blue-50 bg-[#f6f9ff] px-6 py-4 text-xs font-semibold text-blue-700 transition-colors group-hover:bg-blue-50">

                    <span>{item.footer}</span>

                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />

                  </div>

                </div>
              );
            })}

          </div>

          {/* Delivery workflow */}

          <div className="mt-10 rounded-2xl border border-white/10 bg-[#0b1120] p-7 text-white shadow-2xl sm:p-9">

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">

              <div className="lg:col-span-4">

                <SectionLabel light>
                  Our Engineering Delivery Lifecycle
                </SectionLabel>

                <h3 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                  From Architecture RFC to Ephemeral Deployment
                </h3>

              </div>

              <div className="grid grid-cols-2 gap-7 sm:grid-cols-4 lg:col-span-8">

                {deliverySteps.map((step) => (
                  <div key={step.number}>

                    <div className="mb-3 font-mono text-xs tracking-wider text-cyan-300">
                      {step.number} / {step.label}
                    </div>

                    <div className="text-sm font-semibold leading-6 text-white">
                      {step.title}
                    </div>

                    <div className="mt-4 h-1 w-10 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />

                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          SECTION 3 — LEADERSHIP
      ===================================================== */}

      <section className="bg-[#f8faff] py-20 sm:py-24 lg:py-28">

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">

          <div className="mb-12 max-w-3xl">

            <SectionLabel>Founding Leadership</SectionLabel>

            <SectionTitle>
              Leadership & Practice Leads
            </SectionTitle>

            <p className="mt-5 text-base leading-8 text-slate-600 sm:text-base">
              Meet the senior architects and designers directly guiding your
              projects. We work hands-on every week—refining systems,
              reviewing code alongside client engineers, and shaping
              thoughtful user experiences.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {leaders.map((person) => (
              <article
                key={person.name}
                className="group overflow-hidden rounded-xl border border-blue-100 bg-white shadow-[0_10px_35px_-22px_rgba(15,23,42,0.3)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_55px_-22px_rgba(37,99,235,0.24)]"
              >

                <div className="relative h-[280px] overflow-hidden bg-[#e5eeff]">

                  <img
                    src={person.image}
                    alt={person.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120]/30 to-transparent opacity-60" />

                  <span className="absolute right-3 top-3 rounded-full border border-white/20 bg-[#0b1120]/80 px-3 py-2 font-mono text-xs font-semibold text-white backdrop-blur-md">
                    {person.badge}
                  </span>

                </div>

                <div className="flex min-h-[235px] flex-col justify-between p-5">

                  <div>

                    <h3 className="text-xl font-bold tracking-tight text-[#0b1c30]">
                      {person.name}
                    </h3>

                    <div className="mb-4 mt-1 text-xs font-semibold text-blue-600">
                      {person.role}
                    </div>

                    <p className="text-xs leading-6 text-slate-600">
                      {person.description}
                    </p>

                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-blue-100 pt-4">

                    <span className="font-mono text-xs font-medium text-slate-500">
                      {person.skills}
                    </span>

                    <ArrowUpRight
                      size={17}
                      className="text-blue-600 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />

                  </div>

                </div>

              </article>
            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          SECTION 4 — GLOBAL ENGINEERING HUBS
      ===================================================== */}

      <section className="dark-dynamic relative overflow-hidden bg-[#0b1120] py-20 text-white sm:py-24 lg:py-28">

        <div className="pointer-events-none absolute -left-48 bottom-0 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[130px]" />

        <div className="pointer-events-none absolute -right-40 top-0 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">

          <div className="mb-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">

            <div className="lg:col-span-6">

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">

                <Globe2 size={14} className="text-cyan-300" />

                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
                  Follow-the-Sun Delivery
                </span>

              </div>

              <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.04em] text-white sm:text-4xl lg:text-[46px]">

                Follow-the-Sun Engineering Across San Francisco & Hyderabad

              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-base">
                We maintain physical engineering squads in the world's two
                most critical tech epicenters. San Francisco handles
                architectural strategy and advisory; Hyderabad drives rigorous
                24/7 core systems execution.
              </p>

            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">

              <div className="group rounded-xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/[0.09]">

                <div className="mb-5 flex items-center justify-between">

                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    India Engineering Hub
                  </span>

                  <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />

                </div>

                <h3 className="text-xl font-bold leading-snug text-white">
                  Cyber Gateway, HITEC City
                </h3>

                <p className="mt-3 text-base text-slate-400">
                  Hyderabad, Telangana 500081
                </p>

                <div className="mt-6 border-t border-white/10 pt-4 text-xs leading-6 text-cyan-200">
                  Core R&D • 24/7 Systems Reliability • Data Pipelines
                </div>

              </div>

              <div className="group rounded-xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-xl transition-all duration-300 hover:border-blue-400/40 hover:bg-white/[0.09]">

                <div className="mb-5 flex items-center justify-between">

                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-300">
                    United States HQ
                  </span>

                  <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />

                </div>

                <h3 className="text-xl font-bold leading-snug text-white">
                  580 Howard St, Suite 400
                </h3>

                <p className="mt-3 text-base text-slate-400">
                  San Francisco, CA 94105
                </p>

                <div className="mt-6 border-t border-white/10 pt-4 text-xs leading-6 text-blue-200">
                  Client Architecture • Executive Advisory • Product UX
                </div>

              </div>

            </div>

          </div>

          {/* Global collaboration */}

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">

            <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl lg:col-span-7">

              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuKIBXajUgRJkFKECRGHAr6vGCszxW61Kwhhg1NimhnJJatEEm2owawBXrRncJfOHbBMeZwXUX6KVZMjOKhiTjlWHT8QEPz-i5FKkUoqErxxxqkAruHnY4HKT99ORUBoLEa-0e_Ma7Z3QD5GW52RtP1BJjEHA3m7WuxDGMNaAvLFdP0_-fGVcrkgwZDv7y1aF27GGXSHkuDURYutdWg6wq0RcFG_uicGvYFm5lNQRw"
                alt="Senior engineers reviewing architecture together"
                loading="lazy"
                className="h-[340px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[430px]"
              />

            </div>

            <div className="lg:col-span-5">

              <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-6 sm:p-8">

                <div className="mb-5 flex items-center gap-3 text-cyan-300">

                  <Workflow size={21} />

                  <span className="font-mono text-xs font-semibold uppercase tracking-widest">
                    Continuous Delivery Cadence
                  </span>

                </div>

                <h3 className="text-2xl font-bold leading-tight text-white">
                  Overlapping Timezones = Zero Blocked Pull Requests
                </h3>

                <p className="mt-5 text-base leading-7 text-slate-400">
                  While Pacific teams specify domain requirements and validate
                  client acceptance criteria, our Hyderabad squad executes
                  comprehensive system builds and integration test passes.
                  Work moves forward 24 hours a day without quality compromise.
                </p>

                <div className="my-7 h-px bg-white/10" />

                <div className="grid grid-cols-2 gap-5">

                  <div>

                    <div className="text-3xl font-extrabold text-cyan-300 sm:text-4xl">
                      99.98%
                    </div>

                    <div className="mt-2 font-mono text-xs uppercase leading-5 tracking-wider text-slate-400">
                      Sprint Delivery On-Time Rate
                    </div>

                  </div>

                  <div>

                    <div className="text-3xl font-extrabold text-blue-300 sm:text-4xl">
                      {"< 15m"}
                    </div>

                    <div className="mt-2 font-mono text-xs uppercase leading-5 tracking-wider text-slate-400">
                      P1 Incident Triage SLA
                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          SECTION 5 — OPEN ENGINEERING POSITIONS
      ===================================================== */}

      <section className="bg-[#eff4ff] py-20 sm:py-24 lg:py-28">

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">

          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

            <div>

              <SectionLabel>Careers & Open Roles</SectionLabel>

              <SectionTitle>
                Open Engineering Positions
              </SectionTitle>

            </div>

            <p className="max-w-lg text-base leading-7 text-slate-600">
              We hire thoughtful, experienced engineers who love deep
              technical work and craft. Autonomous squads, candid
              collaboration, and no bureaucratic red tape.
            </p>

          </div>

          <div className="space-y-4">

            {roles.map((role, index) => (
              <div
                key={role.title}
                className="group flex flex-col justify-between gap-5 rounded-xl border border-blue-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_15px_35px_-15px_rgba(37,99,235,0.2)] md:flex-row md:items-center md:p-7"
              >

                <div className="min-w-0 flex-1">

                  <div className="mb-3 flex flex-wrap items-center gap-3">

                    <span className="text-lg font-bold text-[#0b1c30] sm:text-xl">
                      {role.title}
                    </span>

                    <span className="rounded-full border border-blue-100 bg-[#eff5ff] px-3 py-1 font-mono text-xs font-medium text-blue-700">
                      {role.location}
                    </span>

                  </div>

                  <p className="max-w-3xl text-xs leading-7 text-slate-600 sm:text-base">
                    {role.description}
                  </p>

                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-blue-50 pt-4 md:border-0 md:pt-0">

                  <span className="whitespace-nowrap font-mono text-xs font-medium text-slate-500">
                    {role.salary}
                  </span>

                  <a
                    href={`mailto:careers@tanvikasoftware.com?subject=${encodeURIComponent(
                      `Application - ${role.title}`
                    )}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#eff4ff] px-5 py-2.5 text-xs font-semibold text-blue-700 transition-all hover:bg-blue-600 hover:text-white"
                  >
                    Apply

                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover:translate-x-1"
                    />

                  </a>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          SECTION 6 — START A PROJECT / CONSULTATION FORM
      ===================================================== */}

      <section className="relative overflow-hidden bg-gradient-to-b from-[#f8faff] to-[#edf4ff] py-20 sm:py-24 lg:py-28">

        <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-blue-300/20 blur-[100px]" />

        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">

          <div className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-blue-100 bg-white p-6 shadow-[0_25px_80px_-35px_rgba(15,23,42,0.25)] sm:p-9 lg:grid-cols-12 lg:gap-12 lg:p-12">

            {/* Left content */}

            <div className="lg:col-span-5">

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-[#eff5ff] px-4 py-2">

                <span className="h-2 w-2 rounded-full bg-blue-600" />

                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-700">
                  Direct Architectural Engagement
                </span>

              </div>

              <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.04em] text-[#0b1c30] sm:text-4xl lg:text-[46px]">

                Start a Project with Our Senior Engineering Studio

              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600">
                Schedule an architectural scoping consultation. You will speak
                with a principal engineer within 24 hours, not a business
                development executive.
              </p>

              <div className="mt-8 space-y-5">

                {[
                  "Mutual NDA signed before detailed architecture review",
                  "Written technical discovery scope within 48 hours",
                  "Fixed-capacity sprint teams or dedicated retained pods",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">

                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-blue-600"
                    />

                    <span className="text-xs leading-6 text-slate-700">
                      {item}
                    </span>

                  </div>
                ))}

              </div>

            </div>

            {/* Right form */}

            <div className="rounded-xl border border-blue-100 bg-[#eff4ff] p-5 sm:p-7 lg:col-span-7 lg:p-8">

              <div className="mb-7 flex items-center justify-between gap-3">

                <div>

                  <div className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
                    Project Intake
                  </div>

                  <h3 className="mt-2 text-xl font-bold text-[#0b1c30]">
                    Tell us about your project
                  </h3>

                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                  <Code2 size={22} />
                </div>

              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  <div>

                    <label className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Your Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Alex Morgan"
                      className={inputClass}
                    />

                  </div>

                  <div>

                    <label className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Work Email
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="alex@enterprise.com"
                      className={inputClass}
                    />

                  </div>

                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  <div>

                    <label className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Primary Discipline
                    </label>

                    <select
                      name="discipline"
                      value={formData.discipline}
                      onChange={handleChange}
                      className={inputClass}
                    >

                      <option value="cloud">
                        Full-Stack Cloud & Web Platform
                      </option>

                      <option value="ai">
                        AI Agent Orchestration & RAG
                      </option>

                      <option value="infra">
                        Distributed Systems & Kubernetes SRE
                      </option>

                      <option value="ui">
                        Design Systems & Product Redesign
                      </option>

                    </select>

                  </div>

                  <div>

                    <label className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-slate-600">
                      Target Timeline
                    </label>

                    <select
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleChange}
                      className={inputClass}
                    >

                      <option value="immediate">
                        Immediate (Next 14 Days)
                      </option>

                      <option value="quarter">
                        Q3/Q4 Strategic Sprint
                      </option>

                      <option value="discovery">
                        Exploratory Architecture Review
                      </option>

                    </select>

                  </div>

                </div>

                <div>

                  <label className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Brief Technical Objective
                  </label>

                  <textarea
                    name="objective"
                    value={formData.objective}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Describe your current tech stack, scale constraints, or architecture milestone..."
                    className={`${inputClass} resize-none`}
                  />

                </div>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 text-sm font-bold text-white shadow-[0_8px_25px_-8px_rgba(37,99,235,0.6)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_-8px_rgba(37,99,235,0.65)]"
                >

                  Request Senior Architecture Review

                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />

                </button>

                {submitted && (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-center text-sm font-semibold text-emerald-700">
                    ✓ Your form has been submitted successfully.
                  </div>
                )}

                <p className="text-center font-mono text-xs text-slate-400">
                  YOUR INFORMATION IS HANDLED WITH CONFIDENTIALITY.
                </p>

              </form>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          SECTION 7 — FOOTER / NEWSLETTER
      ===================================================== */}

      <footer className="dark-dynamic bg-[#0b1120] pb-8 pt-16 text-white sm:pt-20">

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">

          {/* Newsletter */}

          <div className="mb-16 flex flex-col justify-between gap-8 rounded-2xl border border-white/10 bg-white/[0.055] p-6 backdrop-blur-xl sm:p-9 lg:flex-row lg:items-center">

            <div className="max-w-xl">

              <div className="mb-4 flex items-center gap-3">

                <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />

                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
                  Architecture Newsletter
                </span>

              </div>

              <h3 className="text-2xl font-bold leading-tight text-white sm:text-3xl">
                Stay Ahead of Edge Systems & AI Architectures
              </h3>

              <p className="mt-3 text-base leading-7 text-slate-400">
                Engineering dispatches on distributed micro-frontends,
                high-concurrency RAG pipelines, and digital growth mechanics.
              </p>

            </div>

            <form
              onSubmit={handleNewsletter}
              className="flex w-full flex-col gap-3 sm:flex-row lg:max-w-md"
            >

              <input
                type="email"
                required
                value={newsletter}
                onChange={(e) => {
                  setNewsletter(e.target.value);
                  setNewsletterSubmitted(false);
                }}
                placeholder="engineering-lead@company.com"
                className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#0b1120] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />

              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-500"
              >
                Subscribe
                <Send size={15} />
              </button>

            </form>

            {newsletterSubmitted && (
              <p className="text-xs text-cyan-300">
                Subscription received.
              </p>
            )}

          </div>

          {/* Footer columns */}

          <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">

            {/* Column 1 */}

            <div>

              <div className="mb-6 font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
                01 // Core Disciplines
              </div>

              <ul className="space-y-4 text-sm text-slate-400">

                {[
                  "Web Development (Next.js 15)",
                  "Digital Marketing & SEO",
                  "Graphic Design & UI Systems",
                  "AI Agents & Chatbots (RAG)",
                  "WordPress & Headless CMS",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="/services"
                      className="transition-colors hover:text-cyan-300"
                    >
                      {item}
                    </a>
                  </li>
                ))}

              </ul>

            </div>

            {/* Column 2 */}

            <div>

              <div className="mb-6 font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
                02 // Engineering & Delivery
              </div>

              <ul className="space-y-4 text-sm text-slate-400">

                {[
                  ["Selected Case Studies", "/work"],
                  ["Methodology & Cadence", "/about"],
                  ["Client Endorsements", "/portfolio"],
                  ["Security & Architecture", "/about"],
                ].map(([item, href]) => (
                  <li key={item}>
                    <a
                      href={href}
                      className="transition-colors hover:text-cyan-300"
                    >
                      {item}
                    </a>
                  </li>
                ))}

              </ul>

            </div>

            {/* Column 3 */}

            <div>

              <div className="mb-6 font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
                03 // Global Presence
              </div>

              <div className="space-y-6 text-sm text-slate-400">

                <div>

                  <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-white">
                    India Engineering Hub
                  </div>

                  <p className="leading-7">
                    Cyber Gateway, HITEC City
                    <br />
                    Hyderabad, Telangana 500081
                  </p>

                </div>

                <div>

                  <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-white">
                    United States HQ
                  </div>

                  <p className="leading-7">
                    580 Howard St, Suite 400
                    <br />
                    San Francisco, CA 94105
                  </p>

                </div>

                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-cyan-300">
                  <span className="h-2 w-2 rounded-full bg-cyan-400" />
                  24/7/365 On-Call Reliability
                </div>

              </div>

            </div>

            {/* Column 4 */}

            <div>

              <div className="mb-6 font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
                04 // Institutional Rigor
              </div>

              <div className="space-y-4 text-sm text-slate-400">

                {[
                  "SOC 2 Type II Certified",
                  "ISO 27001 Certified Infosec",
                  "GDPR & HIPAA Compliant",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">

                    <ShieldCheck
                      size={17}
                      className="shrink-0 text-blue-300"
                    />

                    <span>{item}</span>

                  </div>
                ))}

              </div>

              <div className="mb-3 mt-8 font-mono text-xs font-semibold uppercase tracking-widest text-slate-500">
                Engagement Status
              </div>

              <span className="inline-flex rounded-full bg-blue-600 px-4 py-2 font-mono text-xs font-semibold text-white">
                Accepting Q3/Q4 Enterprise RFPs
              </span>

            </div>

          </div>

          {/* Copyright */}

          <div className="flex flex-col justify-between gap-5 pt-8 text-center sm:flex-row sm:items-center sm:text-left">

            <p className="text-xs text-slate-500">
              © 2025 Tanvika Software Inc. All architectural rights reserved.
            </p>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs text-slate-500 sm:justify-end">

              {[
                ["Privacy Policy", "/privacy-policy"],
                ["Terms of Service", "/terms"],
                ["SOC 2 Compliance Hub", "/compliance"],
                ["Responsible Disclosure", "/disclosure"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="transition-colors hover:text-white"
                >
                  {label}
                </a>
              ))}

            </div>

          </div>

        </div>

      </footer>

    </main>
  );
}
