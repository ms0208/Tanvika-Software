"use client";

import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "../../lib/api";

type Enquiry = {
  _id: string;
  name: string;
  email: string;
  service: string;
  status: string;
  createdAt: string;
};

type Activity = {
  type: string;
  title: string;
  date: string;
};

type DashboardData = {
  stats: {
    totalEnquiries: number;
    totalContactSubmissions: number;
    totalProjects: number;
    totalServices: number;
    totalPortfolioItems: number;
    totalTestimonials: number;
  };
  recentEnquiries: Enquiry[];
  recentActivity: Activity[];
};

const emptyData: DashboardData = {
  stats: {
    totalEnquiries: 0,
    totalContactSubmissions: 0,
    totalProjects: 0,
    totalServices: 0,
    totalPortfolioItems: 0,
    totalTestimonials: 0,
  },
  recentEnquiries: [],
  recentActivity: [],
};

export default function DashboardOverview() {
  const [data, setData] = useState<DashboardData>(emptyData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    try {
      setData(await apiRequest<DashboardData>("/admin/dashboard/stats"));
      setError("");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not load dashboard statistics.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    apiRequest<DashboardData>("/admin/dashboard/stats")
      .then((dashboard) => {
        if (!active) return;
        setData(dashboard);
        setError("");
      })
      .catch((requestError: unknown) => {
        if (active) {
          setError(requestError instanceof Error ? requestError.message : "Could not load dashboard statistics.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  function refreshDashboard() {
    setLoading(true);
    setError("");
    void loadDashboard();
  }

  const statCards = [
    ["Enquiries", data.stats.totalEnquiries],
    ["Contact submissions", data.stats.totalContactSubmissions],
    ["Projects", data.stats.totalProjects],
    ["Services", data.stats.totalServices],
    ["Portfolio items", data.stats.totalPortfolioItems],
    ["Testimonials", data.stats.totalTestimonials],
  ];

  return (
    <div className="mx-auto max-w-7xl px-5 py-8">
      {error && <p role="alert" className="mb-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {statCards.map(([label, value]) => (
          <article key={label} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-slate-500">{label}</p>
            <p className="mt-3 text-3xl font-bold text-slate-900">
              {loading || error ? "—" : value}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
            <h2 className="text-lg font-bold text-slate-900">Recent enquiries</h2>
            <button type="button" onClick={refreshDashboard} disabled={loading} className="text-sm font-bold text-blue-700 disabled:opacity-60">
              {loading ? "Refreshing..." : "Refresh"}
            </button>
          </div>
          {loading && data.recentEnquiries.length === 0 ? (
            <p className="px-6 py-10 text-center text-sm text-slate-500">Loading enquiries...</p>
          ) : data.recentEnquiries.length === 0 ? (
            <p className="px-6 py-10 text-center text-sm text-slate-500">No enquiries received yet.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {data.recentEnquiries.map((enquiry) => (
                <article key={enquiry._id} className="px-6 py-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-bold text-slate-900">{enquiry.name}</p>
                      <p className="mt-1 text-sm text-slate-600">{enquiry.email} · {enquiry.service}</p>
                    </div>
                    <time className="text-xs text-slate-500" dateTime={enquiry.createdAt}>
                      {new Date(enquiry.createdAt).toLocaleDateString()}
                    </time>
                  </div>
                  <span className="mt-2 inline-flex rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">{enquiry.status}</span>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-6 py-5">
            <h2 className="text-lg font-bold text-slate-900">Recent website activity</h2>
          </div>
          {loading && data.recentActivity.length === 0 ? (
            <p className="px-6 py-10 text-center text-sm text-slate-500">Loading activity...</p>
          ) : data.recentActivity.length === 0 ? (
            <p className="px-6 py-10 text-center text-sm text-slate-500">No website activity recorded yet.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {data.recentActivity.map((activity, index) => (
                <article key={`${activity.type}-${activity.date}-${index}`} className="flex items-start justify-between gap-4 px-6 py-4">
                  <div>
                    <p className="font-semibold text-slate-900">{activity.title}</p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wide text-blue-700">{activity.type}</p>
                  </div>
                  <time className="shrink-0 text-xs text-slate-500" dateTime={activity.date}>
                    {new Date(activity.date).toLocaleString()}
                  </time>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
