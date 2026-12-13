"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Mail } from "lucide-react";
import HeroImage from "../components/hero-image";
import { apiRequest } from "../../lib/api";

const careerTeams = [
  {
    title: "Web Development",
    description:
      "Web applications, cloud infrastructure, and scalable digital platforms.",
    href: "/services/web-development",
  },
  {
    title: "Digital Marketing & SEO",
    description:
      "Search strategy, digital campaigns, and performance-driven growth.",
    href: "/services/digital-marketing",
  },
  {
    title: "Graphic Design & UI Systems",
    description:
      "Brand identity, visual design, and user-centered digital experiences.",
    href: "/services/graphic-design",
  },
  {
    title: "AI Agents & Chatbots",
    description:
      "Intelligent automation, AI agents, and conversational systems.",
    href: "/services/ai-agents",
  },
  {
    title: "WordPress & WooCommerce",
    description:
      "Custom WordPress websites and e-commerce solutions.",
    href: "/services/wordpress",
  },
];

export default function CareersPage() {
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    apiRequest("/careers")
      .then((data) => setCareers(data.careers ?? []))
      .catch((error) => setLoadError(error instanceof Error ? error.message : "Could not load career opportunities."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="careers-page min-h-screen text-[#0b1c30]">
      <section className="careers-dynamic relative isolate overflow-hidden px-5 py-20 sm:px-8 sm:py-16 lg:px-10">
        <div
          aria-hidden="true"
          className="careers-orb pointer-events-none absolute -left-48 top-5 h-[500px] w-[500px] rounded-full bg-blue-200/40 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="careers-orb careers-orb-right pointer-events-none absolute -right-48 top-0 h-[450px] w-[450px] rounded-full bg-cyan-100/60 blur-[120px]"
        />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid items-center gap-5 lg:grid-cols-2 lg:gap-5">
          <div>
          <p className="text-[15px] font-bold uppercase tracking-[0.2em] text-blue-700 sm:text-[16px]">
            Careers at Tanvika
          </p>
          <h1 className="mt-5 max-w-3xl text-[30px] font-bold leading-tight tracking-tight sm:text-[34px] lg:text-[38px]">
            Do meaningful work with a team that builds for what&apos;s next.
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-7 text-slate-600 sm:text-[16px]">
            Explore the teams and roles you could grow with at Tanvika Software.
            Current openings are displayed below when available.
          </p>
          <a
            href="#service-teams"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-900/10 transition hover:-translate-y-0.5 hover:bg-blue-700"
          >
            Explore service teams
            <ArrowRight size={17} />
          </a>
          </div>
          <HeroImage
            src="/images/heroes/careers-office.webp"
            alt="Professionals collaborating around a table in a bright, modern office"
          />
          </div>
        </div>
      </section>

      <section
        id="service-teams"
        className="bg-white"
      >
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Vacancies by service
            </p>
            <h2 className="mt-3 text-[26px] font-bold tracking-tight sm:text-[30px]">
              {loading ? "Loading opportunities" : careers.length > 0 ? "Open opportunities" : "Find your area"}
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-[15px]">
              {loadError
                ? loadError
                : loading
                ? "Checking current vacancies."
                : careers.length > 0
                  ? "Explore roles currently open at Tanvika Software."
                  : "There are no current vacancies across these teams. Check back for future roles or contact us with a general career enquiry."}
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {!loading && !loadError && careers.map((career, index) => (
              <article
                key={career._id}
                style={{ animationDelay: `${index * 90}ms` }}
                className="careers-team-card flex h-full flex-col rounded-xl border border-blue-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <BriefcaseBusiness size={20} />
                  </span>
                  <span className="rounded-full bg-green-100 px-3 py-1 text-[11px] font-semibold text-green-700">
                    Open position
                  </span>
                </div>
                <h3 className="mt-5 text-[16px] font-bold">{career.title}</h3>
                <p className="mt-2 text-xs font-semibold text-blue-700">
                  {career.department} · {career.location} · {career.employmentType}
                </p>
                <p className="mt-3 flex-1 line-clamp-3 text-sm leading-6 text-slate-600">
                  {career.description}
                </p>
                {career.requirements?.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
                    {career.requirements.slice(0, 3).map((requirement) => (
                      <li key={requirement}>• {requirement}</li>
                    ))}
                  </ul>
                )}
                {career.applyUrl ? (
                  <a
                    href={career.applyUrl}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-cyan-700"
                  >
                    Apply now
                    <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <a
                    href="mailto:careers@tanvikasoftware.com"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-cyan-700"
                  >
                    Apply by email
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </article>
            ))}
            {!loading && careers.length === 0 && careerTeams.map((team, index) => (
              <article
                key={team.href}
                style={{ animationDelay: `${index * 90}ms` }}
                className="careers-team-card flex h-full flex-col rounded-xl border border-blue-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <BriefcaseBusiness size={20} />
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-500">
                    No current vacancies
                  </span>
                </div>
                <h3 className="mt-5 text-[16px] font-bold">{team.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
                  {team.description}
                </p>
                <Link
                  href={team.href}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-cyan-700"
                >
                  Explore this service
                  <ArrowUpRight size={16} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-blue-100 bg-gradient-to-b from-white to-[#edf4ff] px-5 py-14 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Stay in touch
            </p>
            <h2 className="mt-2 text-[22px] font-bold">
              Interested in working with us?
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Send a general enquiry to our careers team.
            </p>
          </div>
          <a
            href="mailto:careers@tanvikasoftware.com?subject=Career%20enquiry"
            className="inline-flex items-center gap-2 rounded-lg border border-blue-200 px-5 py-3 text-sm font-bold text-blue-700 transition hover:border-blue-600 hover:bg-blue-50"
          >
            <Mail size={17} />
            Email Careers
          </a>
        </div>
      </section>
    </main>
  );
}
