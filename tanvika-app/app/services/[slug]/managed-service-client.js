"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import HeroImage from "../../components/hero-image";
import { apiRequest } from "../../../lib/api";

export default function ManagedServiceClient({ slug }) {
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest(`/services/${encodeURIComponent(slug)}`)
      .then((response) => {
        if (!response.item) throw new Error("The requested service was not found.");
        if (active) setService(response.item);
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError instanceof Error ? requestError.message : "Could not load this service.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return <p role="status" className="px-5 py-16 text-center text-sm text-slate-500">Loading service...</p>;
  }

  if (error || !service) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-16 text-center">
        <p role="alert" className="text-sm text-red-600">{error || "The requested service was not found."}</p>
        <Link href="/services" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-700">
          Browse services <ArrowRight size={16} />
        </Link>
      </main>
    );
  }

  return (
    <main className="overflow-hidden bg-[#f8faff] text-slate-900">
      <section className="bg-gradient-to-br from-white via-blue-50 to-cyan-50 py-16 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-5 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">Tanvika Software service</p>
            <h1 className="mt-5 text-[30px] font-bold leading-tight tracking-tight text-slate-950 sm:text-[34px]">
              {service.title}
            </h1>
            <p className="mt-6 text-[15px] leading-8 text-slate-600">{service.description}</p>
            <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700">
              Discuss this service <ArrowRight size={16} />
            </Link>
          </div>
          {service.imageUrl ? (
            <HeroImage
              src={service.imageUrl}
              alt={`${service.title} service`}
              unoptimized={service.imageUrl.startsWith("http")}
            />
          ) : (
            <div className="flex min-h-52 items-center justify-center rounded-xl border border-blue-100 bg-white p-5 text-center text-sm text-slate-500 shadow-lg">
              Service image not provided.
            </div>
          )}
        </div>
      </section>

      {service.features?.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <h2 className="text-[22px] font-bold text-slate-950">What this service includes</h2>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.features.map((feature) => (
              <li key={feature} className="flex gap-3 rounded-xl border border-blue-100 bg-white p-5 text-sm leading-6 text-slate-700">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-blue-600" />
                {feature}
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
