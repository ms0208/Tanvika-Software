"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { apiRequest } from "../lib/api";
import ContentManager, { type ContentKind } from "./components/content-manager";
import DashboardOverview from "./components/dashboard-overview";
import { SiteSettings } from "./components/site-settings";

type Career = {
  _id: string;
  title: string;
  department: string;
  location: string;
  employmentType: "Full-time" | "Part-time" | "Contract" | "Internship" | "Remote";
  description: string;
  requirements: string[];
  applyUrl: string;
  isActive: boolean;
  createdAt: string;
};

type ContactInquiry = {
  _id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
  companyName: string;
  status: string;
  internalNotes: { text: string; createdBy: string; createdAt: string }[];
  createdAt: string;
};

type AdminView = "dashboard" | "careers" | "enquiries" | ContentKind | "settings";

const emptyForm = {
  title: "",
  department: "",
  location: "",
  employmentType: "Full-time",
  description: "",
  requirements: "",
  applyUrl: "",
  isActive: true,
};

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [careers, setCareers] = useState<Career[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);
  const [inquiriesError, setInquiriesError] = useState("");
  const [activeView, setActiveView] = useState<AdminView>("dashboard");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [login, setLogin] = useState({ email: "", password: "" });
  const [registrationMode, setRegistrationMode] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [enquirySearch, setEnquirySearch] = useState("");
  const [enquiryStatus, setEnquiryStatus] = useState("");
  const [enquiryNotes, setEnquiryNotes] = useState<Record<string, string>>({});

  const loadCareers = useCallback(async () => {
    try {
      const data = await apiRequest<{ careers: Career[] }>("/careers?includeInactive=true");
      setCareers(data.careers);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not load careers.");
    }
  }, []);

  const loadInquiries = useCallback(async (search = "", status = "") => {
    setInquiriesLoading(true);
    setInquiriesError("");
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("q", search.trim());
      if (status) params.set("status", status);
      const suffix = params.size ? `?${params.toString()}` : "";
      const data = await apiRequest<{ inquiries: ContactInquiry[] }>(`/admin/enquiries${suffix}`);
      setInquiries(data.inquiries ?? []);
    } catch (error) {
      setInquiriesError(error instanceof Error ? error.message : "Could not load enquiries.");
    } finally {
      setInquiriesLoading(false);
    }
  }, []);

  useEffect(() => {
    apiRequest("/auth/me")
      .then(() => {
        setAuthenticated(true);
        void Promise.all([loadCareers(), loadInquiries()]);
      })
      .catch(() => setAuthenticated(false))
      .finally(() => setCheckingSession(false));
  }, [loadCareers, loadInquiries]);

  useEffect(() => {
    function handleSessionExpired() {
      setAuthenticated(false);
      setCareers([]);
      setInquiries([]);
      setMessage("Your admin session expired. Please sign in again.");
    }
    window.addEventListener("tanvika:session-expired", handleSessionExpired);
    return () => window.removeEventListener("tanvika:session-expired", handleSessionExpired);
  }, []);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      if (registrationMode) {
        await apiRequest("/auth/register-admin", {
          method: "POST",
          body: JSON.stringify(login),
        });
        setMessage("Initial admin account created.");
      }
      await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify(login),
      });
      setAuthenticated(true);
      await Promise.all([loadCareers(), loadInquiries()]);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Authentication failed.");
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    try {
      await apiRequest("/auth/logout", { method: "POST" });
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not sign out.");
    }
    setAuthenticated(false);
    setCareers([]);
    setInquiries([]);
    setActiveView("dashboard");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const payload = {
        ...form,
        requirements: form.requirements
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
      };
      await apiRequest(editingId ? `/careers/${editingId}` : "/careers", {
        method: editingId ? "PUT" : "POST",
        body: JSON.stringify(payload),
      });
      setForm(emptyForm);
      setEditingId(null);
      setMessage(editingId ? "Career updated." : "Career added.");
      await loadCareers();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save career.");
    } finally {
      setBusy(false);
    }
  }

  function editCareer(career: Career) {
    setEditingId(career._id);
    setForm({
      title: career.title,
      department: career.department,
      location: career.location,
      employmentType: career.employmentType,
      description: career.description,
      requirements: career.requirements?.join("\n") ?? "",
      applyUrl: career.applyUrl ?? "",
      isActive: career.isActive,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteCareer(career: Career) {
    if (!window.confirm(`Delete "${career.title}"?`)) return;
    setBusy(true);
    setMessage("");
    try {
      await apiRequest(`/careers/${career._id}`, { method: "DELETE" });
      setMessage("Career deleted.");
      await loadCareers();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not delete career.");
    } finally {
      setBusy(false);
    }
  }

  async function updateEnquiry(
    inquiry: ContactInquiry,
    update: { status?: string; internalNote?: string },
  ) {
    try {
      await apiRequest(`/admin/enquiries/${inquiry._id}`, {
        method: "PUT",
        body: JSON.stringify(update),
      });
      setInquiriesError("");
      setEnquiryNotes((current) => ({ ...current, [inquiry._id]: "" }));
      await loadInquiries(enquirySearch, enquiryStatus);
    } catch (error) {
      setInquiriesError(error instanceof Error ? error.message : "Could not update enquiry.");
    }
  }

  async function deleteEnquiry(inquiry: ContactInquiry) {
    if (!window.confirm(`Delete the enquiry from "${inquiry.name}"?`)) return;
    try {
      await apiRequest(`/admin/enquiries/${inquiry._id}`, { method: "DELETE" });
      await loadInquiries(enquirySearch, enquiryStatus);
    } catch (error) {
      setInquiriesError(error instanceof Error ? error.message : "Could not delete enquiry.");
    }
  }

  if (checkingSession) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100">
        <p className="text-sm font-semibold text-slate-500">Loading admin panel...</p>
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100 px-5">
        <form onSubmit={handleLogin} className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">Tanvika Admin</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            {registrationMode ? "Create initial admin" : "Sign in"}
          </h1>
          <div className="mt-8 space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Email</span>
              <input
                type="email"
                required
                value={login.email}
                onChange={(event) => setLogin({ ...login, email: event.target.value })}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Password</span>
              <input
                type="password"
                required
                minLength={12}
                value={login.password}
                onChange={(event) => setLogin({ ...login, password: event.target.value })}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </label>
          </div>
          {message && <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{message}</p>}
          <button disabled={busy} className="mt-6 w-full rounded-lg bg-blue-600 px-5 py-3 font-bold text-white hover:bg-blue-700 disabled:opacity-60">
            {busy
              ? registrationMode ? "Creating admin..." : "Signing in..."
              : registrationMode ? "Create admin account" : "Sign in"}
          </button>
          <button
            type="button"
            onClick={() => {
              setRegistrationMode((current) => !current);
              setMessage("");
            }}
            className="mt-4 w-full text-sm font-bold text-blue-700 hover:text-blue-800"
          >
            {registrationMode ? "Back to sign in" : "Create the initial admin account"}
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">Tanvika Admin</p>
            <h1 className="mt-1 text-xl font-bold text-slate-900">Admin Dashboard</h1>
          </div>
          <button onClick={handleLogout} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50">
            Sign out
          </button>
        </div>
      </header>

      <nav className="mx-auto flex max-w-7xl flex-wrap gap-3 px-5 pt-6" aria-label="Admin sections">
        {([
          ["dashboard", "Overview"],
          ["enquiries", `Enquiries (${inquiries.length})`],
          ["services", "Services"],
          ["industries", "Industries"],
          ["portfolio", "Portfolio"],
          ["testimonials", "Testimonials"],
          ["settings", "Website content"],
          ["careers", "Careers"],
        ] as const).map(([view, label]) => (
          <button
            key={view}
            type="button"
            onClick={() => setActiveView(view)}
            className={`rounded-lg px-4 py-2 text-sm font-bold ${activeView === view ? "bg-blue-600 text-white" : "border border-slate-300 bg-white text-slate-700"}`}
          >
            {label}
          </button>
        ))}
      </nav>

      {activeView === "dashboard" && <DashboardOverview />}
      {(activeView === "services" ||
        activeView === "industries" ||
        activeView === "portfolio" ||
        activeView === "testimonials") && <ContentManager kind={activeView} />}
      {activeView === "settings" && <SiteSettings />}

      {activeView === "careers" && (
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 lg:grid-cols-[420px_1fr]">
        <section className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">{editingId ? "Edit career" : "Add new career"}</h2>
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <input
              required
              placeholder="Job title"
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                placeholder="Department"
                value={form.department}
                onChange={(event) => setForm({ ...form, department: event.target.value })}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />
              <input
                required
                placeholder="Location"
                value={form.location}
                onChange={(event) => setForm({ ...form, location: event.target.value })}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>
            <select
              value={form.employmentType}
              onChange={(event) => setForm({ ...form, employmentType: event.target.value })}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
            >
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Contract</option>
              <option>Internship</option>
              <option>Remote</option>
            </select>
            <textarea
              required
              rows={5}
              placeholder="Job description"
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
            />
            <textarea
              rows={4}
              placeholder="Requirements (one per line)"
              value={form.requirements}
              onChange={(event) => setForm({ ...form, requirements: event.target.value })}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
            />
            <input
              type="text"
              placeholder="Apply URL or mailto link"
              value={form.applyUrl}
              onChange={(event) => setForm({ ...form, applyUrl: event.target.value })}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
            />
            <label className="flex items-center gap-3 text-sm font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(event) => setForm({ ...form, isActive: event.target.checked })}
                className="h-4 w-4"
              />
              Published and visible
            </label>
            {message && <p className="rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-700">{message}</p>}
            <div className="flex gap-3">
              <button disabled={busy} className="flex-1 rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60">
                {busy ? "Saving..." : editingId ? "Save changes" : "Add career"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm(emptyForm);
                  }}
                  className="rounded-lg border border-slate-300 px-4 py-3 text-sm font-bold text-slate-700"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-6 py-5">
            <h2 className="text-xl font-bold text-slate-900">Careers ({careers.length})</h2>
          </div>
          {careers.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-slate-500">No careers added yet.</div>
          ) : (
            <div className="divide-y divide-slate-100">
              {careers.map((career) => (
                <article key={career._id} className="px-6 py-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-bold text-slate-900">{career.title}</h3>
                        <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${career.isActive ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-600"}`}>
                          {career.isActive ? "Published" : "Hidden"}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-slate-500">{career.department} · {career.location} · {career.employmentType}</p>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <button onClick={() => editCareer(career)} className="rounded-lg border border-blue-200 px-3 py-2 text-xs font-bold text-blue-700 hover:bg-blue-50">Edit</button>
                      <button onClick={() => deleteCareer(career)} className="rounded-lg border border-red-200 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-50">Delete</button>
                    </div>
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">{career.description}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
      )}

      {activeView === "enquiries" && (
        <section className="mx-auto max-w-7xl px-5 py-8">
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-6 py-5">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Contact enquiries ({inquiries.length})
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Search, update status, and add notes for each enquiry.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <input
                  type="search"
                  aria-label="Search enquiries"
                  placeholder="Search name, email, company..."
                  value={enquirySearch}
                  onChange={(event) => setEnquirySearch(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") void loadInquiries(enquirySearch, enquiryStatus);
                  }}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
                <select
                  aria-label="Filter enquiries by status"
                  value={enquiryStatus}
                  onChange={(event) => {
                    setEnquiryStatus(event.target.value);
                    void loadInquiries(enquirySearch, event.target.value);
                  }}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                >
                  <option value="">All statuses</option>
                  <option>New</option>
                  <option>Contacted</option>
                  <option>In Progress</option>
                  <option>Converted</option>
                  <option>Closed</option>
                </select>
                <button
                  type="button"
                  onClick={() => void loadInquiries(enquirySearch, enquiryStatus)}
                  disabled={inquiriesLoading}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
                >
                  {inquiriesLoading ? "Loading..." : "Search"}
                </button>
              </div>
            </div>
            {inquiriesError ? (
              <p role="alert" className="m-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                {inquiriesError}
              </p>
            ) : inquiriesLoading && inquiries.length === 0 ? (
              <div className="px-6 py-12 text-center text-sm text-slate-500">
                Loading enquiries...
              </div>
            ) : inquiries.length === 0 ? (
              <div className="px-6 py-12 text-center text-sm text-slate-500">
                No contact enquiries received yet.
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {inquiries.map((inquiry) => (
                  <article key={inquiry._id} className="px-6 py-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">{inquiry.name}</h3>
                        <p className="mt-1 text-sm font-semibold text-blue-700">{inquiry.service}</p>
                        {inquiry.companyName && <p className="mt-1 text-sm text-slate-500">{inquiry.companyName}</p>}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          aria-label={`Status for ${inquiry.name}`}
                          value={inquiry.status ?? "New"}
                          onChange={(event) => void updateEnquiry(inquiry, { status: event.target.value })}
                          className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700"
                        >
                          <option>New</option>
                          <option>Contacted</option>
                          <option>In Progress</option>
                          <option>Converted</option>
                          <option>Closed</option>
                        </select>
                        <time dateTime={inquiry.createdAt} className="text-sm text-slate-500">
                          {new Date(inquiry.createdAt).toLocaleString()}
                        </time>
                        <button
                          type="button"
                          onClick={() => void deleteEnquiry(inquiry)}
                          className="rounded-lg border border-red-200 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                      <a className="text-blue-700 hover:underline" href={`mailto:${inquiry.email}`}>
                        {inquiry.email}
                      </a>
                      {inquiry.phone && (
                        <a className="text-blue-700 hover:underline" href={`tel:${inquiry.phone}`}>
                          {inquiry.phone}
                        </a>
                      )}
                    </div>
                    {inquiry.budget && (
                      <p className="mt-3 text-sm text-slate-600">
                        <span className="font-semibold">Budget:</span> {inquiry.budget}
                      </p>
                    )}
                    <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">
                      {inquiry.message}
                    </p>
                    {!!inquiry.internalNotes?.length && (
                      <div className="mt-4 rounded-lg bg-slate-50 p-4">
                        <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500">Internal notes</h4>
                        <ul className="mt-2 space-y-2">
                          {inquiry.internalNotes.map((note, index) => (
                            <li key={`${note.createdAt}-${index}`} className="text-sm text-slate-700">
                              <p>{note.text}</p>
                              <p className="mt-1 text-xs text-slate-500">
                                {note.createdBy} · {new Date(note.createdAt).toLocaleString()}
                              </p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <div className="mt-4 flex flex-wrap gap-2">
                      <input
                        aria-label={`Internal note for ${inquiry.name}`}
                        placeholder="Add an internal note"
                        value={enquiryNotes[inquiry._id] ?? ""}
                        onChange={(event) => setEnquiryNotes({ ...enquiryNotes, [inquiry._id]: event.target.value })}
                        className="min-w-[220px] flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                      />
                      <button
                        type="button"
                        disabled={!enquiryNotes[inquiry._id]?.trim()}
                        onClick={() => void updateEnquiry(inquiry, { internalNote: enquiryNotes[inquiry._id] })}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white disabled:opacity-50"
                      >
                        Add note
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </main>
  );
}
