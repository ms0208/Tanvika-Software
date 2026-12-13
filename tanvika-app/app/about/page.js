
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import HeroImage from "../components/hero-image";
import { apiAssetUrl, apiRequest, submitContactEnquiry } from "../../lib/api";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ShieldCheck,
  Rocket,
  MessageSquare,
  Award,
  Terminal,
  Globe2,
  Send,
  Workflow,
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
      className={`text-[26px] font-bold leading-tight tracking-[-0.04em] sm:text-[30px] lg:text-[30px] ${
        light ? "text-white" : "text-[#0b1c30]"
      }`}
    >
      {children}
    </h2>
  );
}

export default function AboutPage() {
  const [pageContent, setPageContent] = useState(null);
  const [pageContentError, setPageContentError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    discipline: "cloud",
    timeline: "immediate",
    objective: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [newsletter, setNewsletter] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  useEffect(() => {
    apiRequest("/content/about")
      .then((data) => setPageContent(data.pageContent?.content ?? null))
      .catch((error) => setPageContentError(error instanceof Error ? error.message : "About page content could not be loaded."));
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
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
        ...formData,
        service: formData.discipline,
        message: `Target timeline: ${formData.timeline}\n\n${formData.objective}`,
      });
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        discipline: "cloud",
        timeline: "immediate",
        objective: "",
      });
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Unable to submit your enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (newsletter.trim()) {
      setNewsletterSubmitted(true);
      setNewsletter("");
    }
  };

  const heroTitle =
    typeof pageContent?.heroTitle === "string" && pageContent.heroTitle.trim()
      ? pageContent.heroTitle
      : "We are senior engineers, architects, and designers who build for";
  const heroHighlight =
    typeof pageContent?.heroHighlight === "string" && pageContent.heroHighlight.trim()
      ? pageContent.heroHighlight
      : "production.";
  const heroDescription =
    typeof pageContent?.heroDescription === "string" && pageContent.heroDescription.trim()
      ? pageContent.heroDescription
      : "Founded by senior systems architects who were tired of bloated agency layers, opaque account managers, and junior developers learning on client budgets. At Tanvika, you collaborate directly with practitioners who write code, architect distributed infrastructure, and take end-to-end responsibility.";
  const leadership = Array.isArray(pageContent?.leadership) ? pageContent.leadership : [];

  return (
    <main className="overflow-hidden bg-[#f8faff] text-[#0b1c30]">

      {/* =====================================================
          SECTION 1 — HERO
      ===================================================== */}

      <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#f8faff] via-[#f4f8ff] to-[#edf4ff] py-20 sm:py-16 lg:py-16">

        <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-blue-400/10 blur-[110px]" />

        <div className="pointer-events-none absolute right-[-150px] top-40 -z-10 h-[450px] w-[450px] rounded-full bg-cyan-300/20 blur-[110px]" />

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">

          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-white/80 px-4 py-2 shadow-sm backdrop-blur-md">

            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-600" />
            </span>

            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              Independent Engineering Studio · Established 2019
            </span>

          </div>

          <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-5">

            <div className="lg:col-span-7">

              <h1 className="max-w-4xl text-[38px] font-bold leading-[1.12] tracking-[-0.055em] text-[#0b1c30] sm:text-[34px] lg:text-[36px]">

                {heroTitle}{" "}

                <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                  {heroHighlight}
                </span>

              </h1>

              <p className="mt-7 max-w-2xl text-[15px] leading-8 text-slate-600 sm:text-[15px]">
                {heroDescription}
              </p>
              {pageContentError && (
                <p role="status" className="mt-3 text-xs text-slate-500">
                  Live About page content is unavailable; showing the current introduction.
                </p>
              )}

              <div className="group relative mt-8 max-w-md overflow-hidden rounded-xl border border-blue-100 bg-white p-5 shadow-[0_20px_60px_-20px_rgba(37,99,235,0.18)]">

                <div className="absolute -right-10 -top-5 h-36 w-36 rounded-full bg-blue-100/70 blur-3xl" />

                <div className="relative">

                  <div className="mb-4 flex items-center justify-between">

                    <span className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-500">
                      Engineering Rigor
                    </span>

                    <Terminal className="h-5 w-5 text-blue-600" />

                  </div>

                  <div className="text-[38px] font-bold leading-none tracking-tight text-blue-600">
                    8.4
                    <span className="ml-1 text-[20px] font-bold text-[#0b1c30]">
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

            <div className="relative lg:col-span-5">
              <HeroImage
                src="/images/heroes/about-team.webp"
                alt="Software engineers collaborating around a laptop in a modern technology office"
              />
              <div className="absolute inset-x-0 bottom-0 rounded-b-[1.75rem] bg-gradient-to-t from-[#0b1120]/95 via-[#0b1120]/75 to-transparent p-5 pt-20 text-white sm:p-5 sm:pt-24">
                <div className="mb-2 flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
                    Daily Engineering Cadence
                  </span>
                </div>
                <h3 className="text-[15px] font-bold leading-snug sm:text-[16px]">
                  Direct GitHub PR Dispatches & Live Architectural Walkthroughs
                </h3>
                <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs text-slate-200">
                  {["TypeScript 5.6", "Go 1.23", "Kubernetes"].map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/10 bg-white/10 px-2.5 py-1.5 backdrop-blur-md"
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
          SECTION 2 — ENGINEERING PRINCIPLES
      ===================================================== */}

      <section className="relative bg-[#eff4ff] py-20 sm:py-16 lg:py-16">

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">

          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">

            <div className="max-w-2xl">

              <SectionLabel>Studio Principles</SectionLabel>

              <SectionTitle>
                Our Founding Engineering Principles
              </SectionTitle>

            </div>

            <p className="max-w-md text-[15px] leading-7 text-slate-600">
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
                  className="group flex flex-col justify-between overflow-hidden rounded-xl border border-blue-100/80 bg-white p-5 shadow-[0_8px_30px_-18px_rgba(15,23,42,0.2)] transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-[0_20px_40px_-18px_rgba(37,99,235,0.2)]"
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

                    <h3 className="mb-4 text-[20px] font-bold leading-snug tracking-tight text-[#0b1c30]">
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

          <div className="mt-10 rounded-xl border border-white/10 bg-[#0b1120] p-5 text-white shadow-lg sm:p-5">

            <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">

              <div className="lg:col-span-4">

                <SectionLabel light>
                  Our Engineering Delivery Lifecycle
                </SectionLabel>

                <h3 className="text-[22px] font-bold leading-tight tracking-tight sm:text-[26px]">
                  From Architecture RFC to Ephemeral Deployment
                </h3>

              </div>

              <div className="grid grid-cols-2 gap-5 sm:grid-cols-4 lg:col-span-8">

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

      <section className="bg-[#f8faff] py-20 sm:py-16 lg:py-16">

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">

          <div className="mb-12 max-w-3xl">

            <SectionLabel>Founding Leadership</SectionLabel>

            <SectionTitle>
              Leadership & Practice Leads
            </SectionTitle>

            <p className="mt-5 text-[15px] leading-8 text-slate-600 sm:text-[15px]">
              Meet the senior architects and designers directly guiding your
              projects. We work hands-on every week—refining systems,
              reviewing code alongside client engineers, and shaping
              thoughtful user experiences.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {leadership.map((person, index) => {
              const teamImage = typeof person.imageUrl === "string" ? apiAssetUrl(person.imageUrl) : "";
              return (
              <article
                key={person.id || person.name || index}
                className="group overflow-hidden rounded-xl border border-blue-100 bg-white shadow-[0_10px_35px_-22px_rgba(15,23,42,0.3)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_55px_-22px_rgba(37,99,235,0.24)]"
              >

                <div className="relative h-[280px] overflow-hidden bg-[#e5eeff]">

                  {teamImage ? (
                    <Image
                      src={teamImage}
                      alt={person.name}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                      <div className="flex h-full items-center justify-center text-center text-sm font-medium text-slate-500">
                        Add a profile image in Admin site settings.
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120]/30 to-transparent opacity-60" />

                  <span className="absolute right-3 top-3 rounded-full border border-white/20 bg-[#0b1120]/80 px-3 py-2 font-mono text-xs font-semibold text-white backdrop-blur-md">
                    {person.badge}
                  </span>

                </div>

                <div className="flex min-h-[235px] flex-col justify-between p-5">

                  <div>

                    <h3 className="text-[20px] font-bold tracking-tight text-[#0b1c30]">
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
              );
            })}

          </div>

        </div>

      </section>

      {/* =====================================================
          SECTION 4 — GLOBAL ENGINEERING HUBS
      ===================================================== */}

      <section className="dark-dynamic relative overflow-hidden bg-[#0b1120] py-20 text-white sm:py-16 lg:py-16">

        <div className="pointer-events-none absolute -left-48 bottom-0 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[130px]" />

        <div className="pointer-events-none absolute -right-40 top-0 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">

          <div className="mb-14 grid grid-cols-1 items-center gap-5 lg:grid-cols-12">

            <div className="lg:col-span-6">

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">

                <Globe2 size={14} className="text-cyan-300" />

                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
                  Follow-the-Sun Delivery
                </span>

              </div>

              <h2 className="text-[26px] font-bold leading-tight tracking-[-0.04em] text-white sm:text-[30px] lg:text-[30px]">

                Follow-the-Sun Engineering Across San Francisco & Hyderabad

              </h2>

              <p className="mt-6 max-w-xl text-[15px] leading-8 text-slate-400 sm:text-[15px]">
                We maintain physical engineering squads in the world&apos;s two
                most critical tech epicenters. San Francisco handles
                architectural strategy and advisory; Hyderabad drives rigorous
                24/7 core systems execution.
              </p>

            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">

              <div className="group rounded-xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/[0.09]">

                <div className="mb-5 flex items-center justify-between">

                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    India Engineering Hub
                  </span>

                  <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />

                </div>

                <h3 className="text-[20px] font-bold leading-snug text-white">
                  Cyber Gateway, HITEC City
                </h3>

                <p className="mt-3 text-[15px] text-slate-400">
                  Hyderabad, Telangana 500081
                </p>

                <div className="mt-6 border-t border-white/10 pt-4 text-xs leading-6 text-cyan-200">
                  Core R&D · 24/7 Systems Reliability · Data Pipelines
                </div>

              </div>

              <div className="group rounded-xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl transition-all duration-300 hover:border-blue-400/40 hover:bg-white/[0.09]">

                <div className="mb-5 flex items-center justify-between">

                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-300">
                    United States HQ
                  </span>

                  <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />

                </div>

                <h3 className="text-[20px] font-bold leading-snug text-white">
                  580 Howard St, Suite 400
                </h3>

                <p className="mt-3 text-[15px] text-slate-400">
                  San Francisco, CA 94105
                </p>

                <div className="mt-6 border-t border-white/10 pt-4 text-xs leading-6 text-blue-200">
                  Client Architecture · Executive Advisory · Product UX
                </div>

              </div>

            </div>

          </div>

          {/* Global collaboration */}

          <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">

            <div className="overflow-hidden rounded-xl border border-white/10 shadow-lg lg:col-span-7">

              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuKIBXajUgRJkFKECRGHAr6vGCszxW61Kwhhg1NimhnJJatEEm2owawBXrRncJfOHbBMeZwXUX6KVZMjOKhiTjlWHT8QEPz-i5FKkUoqErxxxqkAruHnY4HKT99ORUBoLEa-0e_Ma7Z3QD5GW52RtP1BJjEHA3m7WuxDGMNaAvLFdP0_-fGVcrkgwZDv7y1aF27GGXSHkuDURYutdWg6wq0RcFG_uicGvYFm5lNQRw"
                alt="Senior engineers reviewing architecture together"
                width={1200}
                height={800}
                loading="lazy"
                unoptimized
                className="h-[240px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[280px]"
              />

            </div>

            <div className="lg:col-span-5">

              <div className="rounded-xl border border-white/10 bg-white/[0.045] p-5 sm:p-5">

                <div className="mb-5 flex items-center gap-3 text-cyan-300">

                  <Workflow size={21} />

                  <span className="font-mono text-xs font-semibold uppercase tracking-widest">
                    Continuous Delivery Cadence
                  </span>

                </div>

                <h3 className="text-[22px] font-bold leading-tight text-white">
                  Overlapping Timezones = Zero Blocked Pull Requests
                </h3>

                <p className="mt-5 text-[15px] leading-7 text-slate-400">
                  While Pacific teams specify domain requirements and validate
                  client acceptance criteria, our Hyderabad squad executes
                  comprehensive system builds and integration test passes.
                  Work moves forward 24 hours a day without quality compromise.
                </p>

                <div className="my-7 h-px bg-white/10" />

                <div className="grid grid-cols-2 gap-5">

                  <div>

                    <div className="text-[26px] font-bold text-cyan-300 sm:text-[30px]">
                      99.98%
                    </div>

                    <div className="mt-2 font-mono text-xs uppercase leading-5 tracking-wider text-slate-400">
                      Sprint Delivery On-Time Rate
                    </div>

                  </div>

                  <div>

                    <div className="text-[26px] font-bold text-blue-300 sm:text-[30px]">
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
          SECTION 5 — CAREERS
      ===================================================== */}

      <section className="bg-[#eff4ff] py-20 sm:py-16 lg:py-16">

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">

          <div className="flex flex-col items-start justify-between gap-5 rounded-xl border border-blue-100 bg-white p-5 shadow-sm sm:p-5 lg:flex-row lg:items-center">
            <div>
              <SectionLabel>Careers</SectionLabel>
              <SectionTitle>No current vacancies</SectionTitle>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-[15px]">
                We do not have any open positions listed right now. Visit our
                Careers page to explore the teams and check for future openings.
              </p>
            </div>

            <Link
              href="/careers"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              Explore Careers
              <ArrowRight size={16} />
            </Link>
          </div>

        </div>

      </section>

      {/* =====================================================
          SECTION 7 — FOOTER / NEWSLETTER
      ===================================================== */}

      <footer className="dark-dynamic bg-[#0b1120] pb-8 pt-16 text-white sm:pt-20">

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">

          {/* Newsletter */}

          <div className="mb-12 flex flex-col justify-between gap-5 rounded-xl border border-white/10 bg-white/[0.055] p-5 backdrop-blur-xl sm:p-5 lg:flex-row lg:items-center">

            <div className="max-w-xl">

              <div className="mb-4 flex items-center gap-3">

                <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />

                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
                  Architecture Newsletter
                </span>

              </div>

              <h3 className="text-[22px] font-bold leading-tight text-white sm:text-[26px]">
                Stay Ahead of Edge Systems & AI Architectures
              </h3>

              <p className="mt-3 text-[15px] leading-7 text-slate-400">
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

          <div className="grid grid-cols-1 gap-5 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">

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
                    <Link
                      href="/services"
                      className="transition-colors hover:text-cyan-300"
                    >
                      {item}
                    </Link>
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
              © 2026 Tanvika Software Inc. All architectural rights reserved.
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
