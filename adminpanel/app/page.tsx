"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api";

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
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [login, setLogin] = useState({ email: "", password: "" });
  const [registrationMode, setRegistrationMode] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const apiRequest = useCallback(async (path: string, options: RequestInit = {}) => {
    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.error ?? "Request failed.");
    }
    return data;
  }, []);

  const loadCareers = useCallback(async () => {
    const data = await apiRequest("/careers?includeInactive=true");
    setCareers(data.careers ?? []);
  }, [apiRequest]);

  useEffect(() => {
    apiRequest("/auth/me")
      .then(() => {
        setAuthenticated(true);
        return loadCareers();
      })
      .catch(() => setAuthenticated(false))
      .finally(() => setCheckingSession(false));
  }, [apiRequest, loadCareers]);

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
      await loadCareers();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Authentication failed.");
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    await apiRequest("/auth/logout", { method: "POST" }).catch(() => null);
    setAuthenticated(false);
    setCareers([]);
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
            <h1 className="mt-1 text-xl font-bold text-slate-900">Careers Management</h1>
          </div>
          <button onClick={handleLogout} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50">
            Sign out
          </button>
        </div>
      </header>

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
    </main>
  );
}
