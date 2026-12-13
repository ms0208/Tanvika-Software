
"use client";

import { useEffect, useState } from "react";
import HeroImage from "../components/hero-image";
import { apiRequest } from "../../lib/api";

import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  FileText,
  Gauge,
  Layers3,
  Mail,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Workflow,
  Fingerprint,
} from "lucide-react";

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
        className={`text-[22px] font-bold tracking-tight sm:text-[26px] ${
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
          &quot;{quote}&quot;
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
      className={`relative overflow-hidden py-20 md:py-16 ${
        dark ? "dark-dynamic bg-[#0b1120] text-white" : "bg-[#f0f5ff] text-slate-900"
      }`}
    >
      {dark && (
        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />
      )}

      <div className="relative mx-auto grid max-w-7xl items-center gap-5 px-5 sm:px-8 lg:grid-cols-12 lg:gap-5 lg:px-10">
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
              PROJECT CASE STUDY
            </span>
          </div>

          <h2
            className={`max-w-2xl text-[22px] font-bold leading-tight tracking-tight sm:text-[26px] lg:text-[36px] ${
              dark ? "text-white" : "text-slate-950"
            }`}
          >
            {item.title}
          </h2>

          <p
            className={`mt-4 max-w-2xl text-xs leading-6 sm:text-[15px] ${
              dark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            {item.description}
          </p>

          {item.technologies?.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {item.technologies.map((technology) => (
                <span key={technology} className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${dark ? "border-white/10 bg-white/5 text-slate-300" : "border-blue-100 bg-white text-blue-700"}`}>
                  {technology}
                </span>
              ))}
            </div>
          )}

          {(item.challenge || item.solution) && (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {item.challenge && (
                <InfoCard icon={ShieldCheck} title="The Challenge" description={item.challenge} dark={dark} />
              )}
              {item.solution && (
                <InfoCard icon={Workflow} title="The Engineering" description={item.solution} dark={dark} />
              )}
            </div>
          )}

          {item.stats?.length > 0 && (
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
          )}

          {item.quote && item.author && (
            <Testimonial
              quote={item.quote}
              author={item.author}
              designation={item.designation}
              dark={dark}
            />
          )}

          {item.projectUrl && (
            <a href={item.projectUrl} target="_blank" rel="noopener noreferrer" className={`mt-6 inline-flex items-center gap-2 text-sm font-bold ${dark ? "text-cyan-300" : "text-blue-700"}`}>
              Visit project <ArrowUpRight size={16} />
            </a>
          )}
        </div>

        <div
          className={`lg:col-span-5 ${
            reverse ? "lg:order-1" : ""
          }`}
        >
          {item.imageUrl ? (
            <HeroImage
              src={item.imageUrl}
              alt={`${item.title} project`}
              unoptimized={item.imageUrl.startsWith("http")}
            />
          ) : (
            <div className={`flex min-h-52 items-center justify-center rounded-xl border p-5 text-center text-sm ${dark ? "border-white/10 bg-white/5 text-slate-400" : "border-blue-100 bg-white text-slate-500"}`}>
              No project image has been added.
            </div>
          )}
          <div
            className={`mt-4 flex items-center justify-between rounded-xl border p-3 text-xs ${
              dark
                ? "border-white/10 bg-white/[0.04] text-slate-400"
                : "border-blue-100 bg-white text-slate-500"
            }`}
          >
            <span className="flex items-center gap-2">
              <Activity size={13} className="text-emerald-500" />
              PUBLISHED PROJECT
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
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest("/portfolio")
      .then((response) => {
        if (!Array.isArray(response.items)) {
          throw new Error("The portfolio API returned an invalid response.");
        }
        if (active) setProjects(response.items);
      })
      .catch((error) => {
        if (active) {
          setProjectsError(error instanceof Error ? error.message : "Could not load published projects.");
        }
      })
      .finally(() => {
        if (active) setProjectsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const filters = [
    { label: "All Work", value: "all" },
    ...Array.from(new Set(projects.map((project) => project.category).filter(Boolean))).map(
      (category) => ({ label: category, value: category }),
    ),
  ];

  const filteredStudies =
    activeFilter === "all"
      ? projects
      : projects.filter((item) => item.category === activeFilter);

  return (
    <main className="w-full overflow-hidden bg-[#f8faff] font-sans">

      {/* HERO SECTION */}

      <section className="dark-dynamic relative overflow-hidden bg-[#0b1120] pb-16 pt-20 text-white md:pb-20 md:pt-24">
        <div className="pointer-events-none absolute -right-20 -top-40 h-[500px] w-[650px] rounded-full bg-blue-600/20 blur-[150px]" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-cyan-400/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-5 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SectionBadge dark>
                MEASURABLE ENGINEERING OUTCOMES
              </SectionBadge>

              <h1 className="max-w-4xl text-[30px] font-bold leading-[1.08] tracking-tight sm:text-[34px] md:text-[38px]">
                Architectural Case Studies &{" "}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
                  Measurable Commercial Impact
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-[15px] leading-7 text-slate-400 sm:text-[15px]">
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
              <div className="relative mx-3 -mt-12 rounded-xl border border-white/10 bg-[#101d32]/95 p-5 shadow-md backdrop-blur-xl">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-slate-400">
                    PUBLISHED CASE STUDIES
                  </span>
                  <TrendingUp size={17} className="text-cyan-300" />
                </div>

                <p className="text-[30px] font-bold tracking-tight text-white sm:text-[34px]">
                  {projectsLoading ? "..." : projects.length}
                </p>

                <p className="mt-3 text-xs leading-6 text-slate-400">
                  Projects published by the Tanvika team through the admin dashboard.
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
                {filter.value === "all" && ` (${projects.length})`}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}

      {projectsLoading ? (
        <section className="bg-[#f0f5ff] px-5 py-16 text-center">
          <p role="status" className="text-sm text-slate-500">Loading published projects...</p>
        </section>
      ) : projectsError ? (
        <section className="bg-[#f0f5ff] px-5 py-16 text-center">
          <p role="alert" className="text-sm text-red-600">{projectsError}</p>
        </section>
      ) : filteredStudies.length > 0 ? (
        filteredStudies.map((item, index) => (
          <CaseStudySection
            key={item._id}
            item={{ ...item, theme: index % 2 === 1 ? "dark" : "light" }}
            reverse={index % 2 === 1}
          />
        ))
      ) : (
        <section className="bg-[#f0f5ff] px-5 py-16 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
            <Layers3 size={30} />
          </div>
          <h2 className="mt-5 text-[22px] font-bold text-slate-900">
            {projects.length === 0 ? "No published case studies yet" : "No projects in this category"}
          </h2>
          <p className="mt-3 text-[15px] text-slate-500">
            Published projects added in the admin dashboard will appear here.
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

      <section className="dark-dynamic bg-[#0b1120] py-20 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <SectionBadge dark>
              ENGINEERING PRINCIPLES & RELIABILITY
            </SectionBadge>

            <h2 className="text-[26px] font-bold leading-tight tracking-tight sm:text-[30px]">
              Engineered for Enterprise Stability, Not Prototypes
            </h2>

            <p className="mt-5 text-[15px] leading-7 text-slate-400">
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

                <h3 className="text-sm font-bold text-white">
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

          <div className="relative mt-12 overflow-hidden rounded-xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 p-5 shadow-lg shadow-blue-950/40 sm:p-5">
            <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[40px] border-white/5" />

            <div className="relative flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold tracking-widest text-blue-100">
                  <FileText size={12} />
                  FREE TECHNICAL WHITEPAPER
                </div>

                <h2 className="text-[22px] font-bold leading-tight text-white sm:text-[26px]">
                  Download Our 2025 Enterprise Migration Blueprint
                </h2>

                <p className="mt-4 text-xs leading-6 text-blue-100 sm:text-[15px]">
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
        <div className="mx-auto max-w-7xl rounded-xl border border-white/10 bg-[#111d30] p-5 sm:p-5">
          <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
            <div>
              <SectionBadge dark>
                TECHNOLOGY & ENGINEERING INSIGHTS
              </SectionBadge>

              <h3 className="text-[20px] font-bold text-white">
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
