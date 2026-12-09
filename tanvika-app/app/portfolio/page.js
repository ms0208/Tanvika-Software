
"use client";

import { useEffect, useState } from "react";
import HeroImage from "../components/hero-image";
import { apiRequest, submitContactEnquiry } from "../../lib/api";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Code2,
  Database,
  Globe,
  Layers3,
  Lock,
  Mail,
  Menu,
  Monitor,
  Network,
  Palette,
  Search,
  Send,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Star,
  TrendingUp,
  Workflow,
  X,
  Zap,
  Bot,
  Cpu,
  Gauge,
  Smartphone,
  Cloud,
} from "lucide-react";

/* =========================================================
   PORTFOLIO DATA
========================================================= */

const footerGroups = [
  {
    title: "01 / CORE DISCIPLINES",
    links: [
      "Web Development & Cloud",
      "Digital Marketing & SEO",
      "Graphic Design & UI Systems",
      "AI Agents & Chatbots",
      "WordPress & WooCommerce",
    ],
  },
  {
    title: "02 / ENGINEERING & DELIVERY",
    links: [
      "Product Architecture",
      "Modern Software Systems",
      "Cloud Infrastructure",
      "Client Engagement",
      "Security & Architecture",
    ],
  },
  {
    title: "03 / GLOBAL PRESENCE",
    links: [
      "Hyderabad, India",
      "Global Engineering Delivery",
      "Remote Collaboration",
      "Worldwide Project Partnerships",
    ],
  },
];

/* =========================================================
   REUSABLE COMPONENTS
========================================================= */

function SectionLabel({ children, light = false }) {
  return (
    <div
      className={`mb-4 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.17em] ${
        light ? "text-cyan-300" : "text-blue-600"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {children}
    </div>
  );
}

function Metric({ value, label, dark = false }) {
  return (
    <div>
      <div
        className={`text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl ${
          dark ? "text-white" : "text-blue-700"
        }`}
      >
        {value}
      </div>
      <div
        className={`mt-2 font-mono text-xs font-semibold tracking-[0.12em] sm:text-xs ${
          dark ? "text-slate-400" : "text-slate-500"
        }`}
      >
        {label}
      </div>
    </div>
  );
}

/* =========================================================
   PROJECT IMAGE
========================================================= */

function ProjectImage({ project, className = "" }) {
  return (
    <div className={`group/image relative overflow-hidden bg-slate-200 ${className}`}>
      {project.image ? (
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover/image:scale-105"
        />
      ) : (
        <div
          role="img"
          aria-label={`${project.name} project image not provided`}
          className="h-full w-full bg-gradient-to-br from-blue-100 via-slate-100 to-cyan-100"
        />
      )}
      {project.image && <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120]/40 via-transparent to-transparent opacity-70" />}

      <div className="absolute left-4 top-4 flex flex-wrap gap-2">
        <span className="rounded-full border border-white/20 bg-[#0b1120]/70 px-3 py-1.5 font-mono text-xs font-bold text-white backdrop-blur-md">
          {project.type}
        </span>

        <span className="rounded-full bg-blue-600 px-3 py-1.5 font-mono text-xs font-bold text-white">
          Portfolio project
        </span>
      </div>

      <div className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover/image:rotate-45 group-hover/image:bg-blue-600">
        <ArrowUpRight size={17} />
      </div>
    </div>
  );
}

/* =========================================================
   PROJECT METRICS
========================================================= */

/* =========================================================
   PROJECT TAGS
========================================================= */

function ProjectTags({ tags, dark = false }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className={`rounded-full border px-2.5 py-1.5 font-mono text-xs ${
            dark
              ? "border-white/10 bg-white/5 text-slate-300"
              : "border-blue-100 bg-white text-slate-500"
          }`}
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

/* =========================================================
   STANDARD PROJECT CARD
========================================================= */

function StandardProject({ project }) {
  const dark = project.layout === "dark";

  return (
    <article
      className={`group overflow-hidden rounded-xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-25px_rgba(37,99,235,0.35)] ${
        dark
          ? "border-[#1d304b] bg-[#0c1729] text-white"
          : "border-blue-100 bg-white text-[#0b1c30]"
      }`}
    >
      <div className="relative h-52 overflow-hidden sm:h-64">
        <ProjectImage project={project} className="h-full w-full" />
      </div>

      <div className="p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span
            className={`font-mono text-xs font-bold uppercase tracking-widest ${
              dark ? "text-cyan-300" : "text-blue-600"
            }`}
          >
            {project.label}
          </span>
          <span
            className={`text-xs ${
              dark ? "text-slate-500" : "text-slate-400"
            }`}
          >
            {project.category}
          </span>
        </div>

        <h3 className="text-xl font-extrabold leading-tight tracking-tight sm:text-2xl">
          {project.name}
        </h3>

        <p
          className={`mt-3 text-xs leading-6 ${
            dark ? "text-slate-400" : "text-slate-600"
          }`}
        >
          {project.description}
        </p>

        <ProjectTags tags={project.tags} dark={dark} />

        <a
          href={project.link}
          className={`mt-6 inline-flex items-center gap-2 text-xs font-bold transition-colors ${
            dark
              ? "text-cyan-300 hover:text-white"
              : "text-blue-700 hover:text-blue-500"
          }`}
        >
          Explore Case Study
          <ArrowRight
            size={15}
            className="transition-transform group-hover:translate-x-1"
          />
        </a>
      </div>
    </article>
  );
}

/* =========================================================
   FEATURED PROJECT
========================================================= */

function FeaturedProject({ project }) {
  return (
    <article className="group grid overflow-hidden rounded-xl border border-blue-100 bg-white shadow-sm transition-all duration-300 hover:shadow-xl lg:grid-cols-12">

      <div className="relative min-h-[260px] lg:col-span-7 lg:min-h-[390px]">
        <ProjectImage project={project} className="absolute inset-0" />
      </div>

      <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5 lg:p-9">

        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">
            {project.client}
          </span>
          <span className="rounded-full bg-blue-50 px-3 py-1.5 font-mono text-xs font-bold text-blue-700">
            {project.label}
          </span>
        </div>

        <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-[#0b1c30] sm:text-3xl">
          {project.name}
        </h3>

        <p className="mt-4 text-xs leading-7 text-slate-600">
          {project.description}
        </p>

        <ProjectTags tags={project.tags} />

        <a
          href={project.link}
          className="group/link mt-6 inline-flex items-center gap-2 text-xs font-bold text-blue-700"
        >
          Inspect Technical Breakdown
          <ArrowRight
            size={15}
            className="transition-transform group-hover/link:translate-x-1"
          />
        </a>
      </div>
    </article>
  );
}

/* =========================================================
   FEATURED DARK PROJECT
========================================================= */

function DarkFeaturedProject({ project }) {
  return (
    <article className="group grid overflow-hidden rounded-xl border border-blue-100 bg-white shadow-sm transition-all duration-300 hover:shadow-xl lg:grid-cols-12">

      <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-9">

        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">
            {project.client}
          </span>
          <span className="rounded-full bg-blue-50 px-3 py-1.5 font-mono text-xs font-bold text-blue-700">
            {project.label}
          </span>
        </div>

        <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-[#0b1c30] sm:text-3xl">
          {project.name}
        </h3>

        <p className="mt-4 text-xs leading-7 text-slate-600">
          {project.description}
        </p>

        <ProjectTags tags={project.tags} />

        <a
          href={project.link}
          className="group/link mt-6 inline-flex items-center gap-2 text-xs font-bold text-blue-700"
        >
          Explore Component Documentation
          <ArrowRight
            size={15}
            className="transition-transform group-hover/link:translate-x-1"
          />
        </a>

      </div>

      <div className="relative min-h-[260px] lg:col-span-5 lg:min-h-[390px]">
        <ProjectImage project={project} className="absolute inset-0" />
      </div>

    </article>
  );
}

/* =========================================================
   TESTIMONIAL CARD
========================================================= */

function TestimonialCard({ item }) {
  return (
    <article className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7">
      <div className="mb-5 flex gap-1 text-blue-600">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} size={13} fill="currentColor" />
        ))}
      </div>

      <p className="min-h-[135px] text-xs leading-7 text-slate-600">
        "{item.quote}"
      </p>

      <div className="mt-7 flex items-center gap-3 border-t border-blue-50 pt-5">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white"
        >
          {item.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}
        </div>
        <div>
          <div className="text-xs font-bold text-[#0b1c30]">{item.name}</div>
          <div className="mt-1 text-xs text-slate-500">
            {[item.designation, item.company].filter(Boolean).join(" · ")}
          </div>
        </div>
      </div>
    </article>
  );
}

/* =========================================================
   MAIN PORTFOLIO PAGE
========================================================= */

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [projects, setProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [contentLoading, setContentLoading] = useState(true);
  const [contentErrors, setContentErrors] = useState({});
  const categories = ["All Projects", ...new Set(projects.map((project) => project.category))];

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    project: "Web Application",
    budget: "35k-75k",
    details: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.allSettled([apiRequest("/portfolio"), apiRequest("/testimonials")]).then(
      ([portfolioResult, testimonialResult]) => {
        if (!active) return;
        const nextErrors = {};
        if (portfolioResult.status === "fulfilled" && Array.isArray(portfolioResult.value.items)) {
          setProjects(
            portfolioResult.value.items.map((item) => ({
              id: item._id,
              slug: item.slug,
              name: item.title,
              client: "Case study",
              category: item.category,
              label: item.featured ? "Featured project" : "Portfolio project",
              type: item.category,
              description: item.description,
              image: item.imageUrl,
              imageAlt: `${item.title} project image`,
              tags: item.technologies ?? [],
              link: item.projectUrl || "/work",
              layout: item.featured ? "featured" : "standard",
            })),
          );
        } else {
          nextErrors.portfolio =
            portfolioResult.status === "rejected"
              ? portfolioResult.reason instanceof Error
                ? portfolioResult.reason.message
                : "Could not load projects."
              : "The portfolio API returned an invalid response.";
        }

        if (testimonialResult.status === "fulfilled" && Array.isArray(testimonialResult.value.items)) {
          setTestimonials(testimonialResult.value.items);
        } else {
          nextErrors.testimonials =
            testimonialResult.status === "rejected"
              ? testimonialResult.reason instanceof Error
                ? testimonialResult.reason.message
                : "Could not load testimonials."
              : "The testimonials API returned an invalid response.";
        }
        setContentErrors(nextErrors);
        setContentLoading(false);
      },
    );
    return () => {
      active = false;
    };
  }, []);

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const handleChange = (event) => {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
    setSubmitted(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    try {
      await submitContactEnquiry({
        name: form.name,
        email: form.email,
        phone: form.phone,
        companyName: form.company,
        service: form.project,
        budget: form.budget,
        message: form.details,
      });
      setSubmitted(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Unable to submit your enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="overflow-hidden bg-[#f8faff] text-[#0b1c30]">

      {/* =====================================================
          01. HERO SECTION
      ===================================================== */}

      <section className="dark-dynamic relative isolate overflow-hidden bg-[#0b1120] pb-16 pt-16 text-white sm:pb-20 sm:pt-20 lg:pt-24">

        <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[550px] w-[550px] rounded-full bg-blue-600/20 blur-[130px]" />
        <div className="pointer-events-none absolute -bottom-64 left-1/4 -z-10 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[130px]" />

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">

          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <SectionLabel light>
              SELECTED WORK / PRODUCT CASE STUDIES
            </SectionLabel>

            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Selected Engineering Projects
            </div>
          </div>

          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">

            <div className="lg:col-span-7">

              <h1 className="max-w-3xl text-[42px] font-extrabold leading-[1.1] tracking-[-0.055em] sm:text-5xl lg:text-[68px]">
                Crafting resilient,
                <span className="block">high-impact</span>
                <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-200 bg-clip-text text-transparent">
                  digital experiences
                </span>
                at scale.
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-base">
                A thoughtfully selected collection of web applications,
                mobile platforms, headless commerce technologies, and
                intelligent software systems crafted for ambitious brands.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-3 rounded-full bg-blue-600 px-6 py-3.5 text-xs font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-1 hover:bg-blue-500"
                >
                  Explore Our Projects
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>

                <a
                  href="#architecture"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-xs font-semibold text-white transition-all hover:border-cyan-300 hover:bg-white/10"
                >
                  Start a Conversation
                  <ArrowUpRight size={15} />
                </a>
              </div>

            </div>

            <div className="lg:col-span-5">
              <HeroImage
                src="/images/heroes/portfolio-dashboard.webp"
                alt="Modern software project dashboard showing analytics and product performance"
              />
              <div className="relative mx-3 -mt-12 grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-[#101d32]/95 p-4 shadow-xl backdrop-blur-xl sm:p-5">
                <div className="rounded-lg border border-white/10 bg-white/[0.055] p-4">
                  <div className="text-2xl font-extrabold tracking-tight text-cyan-300 sm:text-3xl">
                    {contentLoading ? "—" : projects.length}
                  </div>
                  <div className="mt-2 font-mono text-xs font-semibold tracking-widest text-slate-400">
                    PUBLISHED PROJECTS
                  </div>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/[0.055] p-4">
                  <div className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {contentLoading ? "—" : projects.filter((project) => project.featured).length}
                  </div>
                  <div className="mt-2 font-mono text-xs font-semibold tracking-widest text-slate-400">
                    FEATURED CASE STUDIES
                  </div>
                </div>
                <div className="col-span-2 flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.035] px-4 py-3">
                  <div>
                    <div className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
                      ENGINEERING PHILOSOPHY
                    </div>
                    <div className="mt-2 text-xs font-semibold text-white">
                      Build for performance. Engineer for scale.
                    </div>
                  </div>
                  <Network size={24} className="text-blue-300" />
                </div>
              </div>
            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          02. PROJECT FILTERS
      ===================================================== */}

      <section
        id="projects"
        className="sticky top-0 z-20 border-b border-blue-100 bg-white/95 backdrop-blur-xl"
      >

        <div className="mx-auto flex max-w-[1280px] items-center gap-2 overflow-x-auto px-5 py-4 scrollbar-none sm:px-8 lg:px-12">

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-full px-4 py-2.5 font-mono text-xs font-bold transition-all duration-300 ${
                activeCategory === category
                  ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                  : "border border-transparent text-slate-600 hover:border-blue-100 hover:bg-blue-50 hover:text-blue-700"
              }`}
            >
              {category}
            </button>
          ))}

          <div className="ml-auto hidden shrink-0 items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400 xl:flex">
            <Layers3 size={13} />
            {filteredProjects.length} PROJECTS
          </div>

        </div>

      </section>

      {/* =====================================================
          03. PROJECT COLLECTION
      ===================================================== */}

      <section className="bg-[#f8faff] py-12 sm:py-16 lg:py-20">

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">

          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

            <div>
              <SectionLabel>SELECTED PROJECTS</SectionLabel>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0b1c30] sm:text-4xl">
                Engineering That
                <span className="text-blue-600"> Makes an Impact.</span>
              </h2>
              <p className="mt-3 max-w-xl text-xs leading-7 text-slate-500">
                Explore the platforms, products, and digital systems that
                demonstrate our engineering capabilities.
              </p>
            </div>

            <div className="font-mono text-xs font-semibold text-slate-400">
              SHOWING {filteredProjects.length} / {projects.length} PROJECTS
            </div>

          </div>

          <div className="space-y-5">

            {contentLoading ? (
              <p role="status" className="rounded-xl border border-blue-100 bg-white p-12 text-center text-sm text-slate-500">
                Loading projects...
              </p>
            ) : contentErrors.portfolio ? (
              <p role="alert" className="rounded-xl border border-red-100 bg-white p-12 text-center text-sm text-red-600">
                {contentErrors.portfolio}
              </p>
            ) : filteredProjects.length > 0 ? (
              filteredProjects.map((project) => (
                project.layout === "featured" ? (
                  <FeaturedProject key={project.id} project={project} />
                ) : (
                  <StandardProject key={project.id} project={project} />
                )
              ))
            ) : (
              <div className="rounded-xl border border-blue-100 bg-white p-12 text-center">
                <Search size={32} className="mx-auto text-blue-500" />
                <h3 className="mt-4 text-xl font-bold text-[#0b1c30]">
                  No projects found
                </h3>
                <p className="mt-2 text-base text-slate-500">
                  Try selecting another project category.
                </p>
              </div>
            )}

          </div>

        </div>

      </section>

      {/* =====================================================
          04. TESTIMONIALS
      ===================================================== */}

      <section className="bg-[#edf3ff] py-20 sm:py-24 lg:py-28">

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">

          <SectionLabel>BUILT ON PARTNERSHIP</SectionLabel>

          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#0b1c30] sm:text-4xl lg:text-[44px]">
              Trusted by product leaders who value craftsmanship.
            </h2>
            <p className="mt-4 text-xs leading-7 text-slate-500">
              Strong engineering partnerships are built on transparency,
              consistent delivery, and a shared commitment to quality.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">

            {contentLoading ? (
              <p role="status" className="col-span-full text-center text-sm text-slate-500">Loading testimonials...</p>
            ) : contentErrors.testimonials ? (
              <p role="alert" className="col-span-full text-center text-sm text-red-600">{contentErrors.testimonials}</p>
            ) : testimonials.length === 0 ? (
              <p className="col-span-full text-center text-sm text-slate-500">No testimonials have been published yet.</p>
            ) : testimonials.map((item) => (
              <TestimonialCard key={item.name} item={item} />
            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          05. ARCHITECTURE DISCOVERY
      ===================================================== */}

      <section
        id="architecture"
        className="dark-dynamic relative isolate overflow-hidden bg-[#0b1120] py-20 text-white sm:py-24 lg:py-28"
      >

        <div className="pointer-events-none absolute -right-32 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[130px]" />
        <div className="pointer-events-none absolute -bottom-40 left-0 -z-10 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">

          {/* Left content */}

          <div className="lg:col-span-5">

            <SectionLabel light>
              SELECTED WORK / PRODUCT CASE STUDIES
            </SectionLabel>

            <h2 className="text-4xl font-extrabold leading-[1.12] tracking-[-0.05em] sm:text-5xl lg:text-[54px]">
              Got a Product Vision?
              <span className="mt-1 block text-blue-400">
                Book an Architecture Discovery.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-400">
              Skip the generic account manager pitch. Discuss system
              architecture, latency parameters, and delivery milestones
              directly with a senior engineering practitioner.
            </p>

            <div className="mt-9 space-y-5">

              {[
                {
                  icon: ShieldCheck,
                  title: "Technical NDA Guaranteed",
                  description:
                    "Confidential technical discussions and responsible project handling.",
                },
                {
                  icon: Workflow,
                  title: "48-Hour Technical Scope Blueprint",
                  description:
                    "A clear preliminary technical direction and recommended next steps.",
                },
                {
                  icon: Code2,
                  title: "Direct Senior Engineering Access",
                  description:
                    "Discuss your architecture with experienced technical practitioners.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                      <Icon size={19} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">
                        {item.title}
                      </div>
                      <p className="mt-1 text-xs leading-6 text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>

          </div>

          {/* Right form */}

          <div className="rounded-xl border border-white/10 bg-white/[0.065] p-5 shadow-[0_25px_80px_-30px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:p-8 lg:col-span-7">

            <div className="mb-7 flex items-center justify-between gap-3">
              <div>
                <div className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
                  PROJECT INQUIRY
                </div>
                <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                  Request Architecture Session
                </h3>
                <p className="mt-2 text-xs leading-5 text-slate-400">
                  A focused discussion to understand your project.
                </p>
              </div>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/15 text-cyan-300">
                <Network size={22} />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full rounded-lg border border-white/10 bg-[#111e32] px-4 py-3.5 text-xs text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full rounded-lg border border-white/10 bg-[#111e32] px-4 py-3.5 text-xs text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
                    Work Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="w-full rounded-lg border border-white/10 bg-[#111e32] px-4 py-3.5 text-xs text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

              </div>

              <div>
                <label className="mb-2 block font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Company / Organization
                </label>
                <input
                  type="text"
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Company name"
                  className="w-full rounded-lg border border-white/10 bg-[#111e32] px-4 py-3.5 text-xs text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
                    Project Scope
                  </label>
                  <select
                    name="project"
                    value={form.project}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-white/10 bg-[#111e32] px-4 py-3.5 text-xs text-white outline-none focus:border-blue-400"
                  >
                    <option>Web Application</option>
                    <option>Mobile Application</option>
                    <option>AI & Enterprise RAG</option>
                    <option>Headless Commerce</option>
                    <option>Brand & UI Systems</option>
                    <option>Multiple Services</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
                    Estimated Budget
                  </label>
                  <select
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-white/10 bg-[#111e32] px-4 py-3.5 text-xs text-white outline-none focus:border-blue-400"
                  >
                    <option value="under-15k">Under $15k</option>
                    <option value="15k-35k">$15k – $35k</option>
                    <option value="35k-75k">$35k – $75k</option>
                    <option value="75k-plus">$75k+</option>
                    <option value="discuss">Let's Discuss</option>
                  </select>
                </div>

              </div>

              <div>
                <label className="mb-2 block font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Tell Us About Your Project
                </label>
                <textarea
                  name="details"
                  rows={4}
                  required
                  value={form.details}
                  onChange={handleChange}
                  placeholder="Describe your technical requirements, business goals, preferred technology stack, or current challenges..."
                  className="w-full resize-none rounded-lg border border-white/10 bg-[#111e32] px-4 py-3.5 text-xs leading-6 text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="group flex w-full items-center justify-center gap-3 rounded-lg bg-blue-600 px-6 py-4 text-xs font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-500 disabled:opacity-60"
              >
                {submitting ? "Sending..." : "Submit Technical Brief"}
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              {submitError && (
                <p role="alert" className="rounded-lg border border-red-400/20 bg-red-400/10 p-4 text-center text-xs text-red-200">
                  {submitError}
                </p>
              )}

              {submitted && (
                <div
                  role="status"
                  className="rounded-lg border border-emerald-400/20 bg-emerald-400/10 p-4 text-center text-xs text-emerald-300"
                >
                  Your enquiry was received. Our team will be in touch soon.
                </div>
              )}

              <p className="text-center font-mono text-xs tracking-wider text-slate-500">
                CONFIDENTIAL DISCUSSION · NO OBLIGATION · DIRECT ENGINEERING ACCESS
              </p>

            </form>

          </div>

        </div>

      </section>

      {/* =====================================================
          06. NEWSLETTER
      ===================================================== */}

      <section className="dark-dynamic bg-[#0b1120] px-5 pb-12 sm:px-8 lg:px-12">

        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-6 rounded-xl border border-white/10 bg-white/[0.055] p-6 sm:p-8 lg:flex-row lg:items-center">

          <div className="max-w-xl">
            <SectionLabel light>ENGINEERING NEWSLETTER</SectionLabel>

            <h3 className="text-xl font-bold text-white sm:text-2xl">
              Stay Ahead of Edge Systems & AI Architectures
            </h3>

            <p className="mt-2 text-xs leading-6 text-slate-400">
              Engineering insights, modern distributed systems, high-performance
              platforms, and practical AI architecture.
            </p>
          </div>

          <a
            href="mailto:info@tanvikasoftware.com"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-lg bg-blue-600 px-6 py-3.5 text-xs font-bold text-white transition-all hover:bg-blue-500"
          >
            Contact Our Team
            <ArrowRight size={15} />
          </a>

        </div>

      </section>

      {/* =====================================================
          07. FOOTER
      ===================================================== */}

      <footer className="dark-dynamic bg-[#0b1120] pb-8 text-white">

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">

          <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">

            {footerGroups.map((group) => (
              <div key={group.title}>
                <div className="mb-6 font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
                  {group.title}
                </div>

                <ul className="space-y-4">
                  {group.links.map((link) => (
                    <li
                      key={link}
                      className="text-xs leading-5 text-slate-400 transition-colors hover:text-cyan-300"
                    >
                      {link}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <div className="mb-6 font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">
                04 / INTERNATIONAL REACH
              </div>

              <div className="space-y-4 text-xs leading-5 text-slate-400">
                <div className="flex items-center gap-2">
                  <Globe size={13} />
                  Global Engineering Delivery
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={13} />
                  100% Direct Engineering Access
                </div>
                <div className="flex items-center gap-2">
                  <Lock size={13} />
                  Secure & Reliable Collaboration
                </div>

                <a
                  href="mailto:info@tanvikasoftware.com"
                  className="inline-flex rounded-full bg-blue-600 px-4 py-2 font-mono text-xs font-bold text-white transition-colors hover:bg-blue-500"
                >
                  CONTACT OUR TEAM
                </a>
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
