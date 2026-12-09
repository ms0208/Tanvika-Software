"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { apiRequest } from "../../lib/api";
import LeadershipManager from "./leadership-manager";

function PageContentEditor({ page }: { page: "home" | "about" }) {
  const [jsonText, setJsonText] = useState("{}");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadContent = useCallback(async () => {
    try {
      const data = await apiRequest<{ pageContent: { content: unknown } | null }>(`/content/${page}`);
      setJsonText(JSON.stringify(data.pageContent?.content ?? {}, null, 2));
      setError("");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not load page content.");
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    let active = true;
    apiRequest<{ pageContent: { content: unknown } | null }>(`/content/${page}`)
      .then((data) => {
        if (!active) return;
        setJsonText(JSON.stringify(data.pageContent?.content ?? {}, null, 2));
        setError("");
      })
      .catch((requestError: unknown) => {
        if (active) {
          setError(requestError instanceof Error ? requestError.message : "Could not load page content.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [page]);

  function refreshContent() {
    setLoading(true);
    setError("");
    void loadContent();
  }

  async function saveContent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    let content: unknown;
    try {
      content = JSON.parse(jsonText);
      if (!content || typeof content !== "object" || Array.isArray(content)) {
        throw new Error("Page content must be a JSON object.");
      }
    } catch (parseError) {
      setError(parseError instanceof Error ? parseError.message : "Enter valid JSON.");
      setBusy(false);
      return;
    }
    try {
      await apiRequest(`/admin/content/${page}`, {
        method: "PUT",
        body: JSON.stringify({ content }),
      });
      setMessage("Page content saved.");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not save page content.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold capitalize text-slate-900">{page} page content</h2>
          <p className="mt-1 text-sm text-slate-500">Edit the published page data as a JSON object.</p>
        </div>
        <button type="button" onClick={refreshContent} disabled={loading} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 disabled:opacity-60">
          {loading ? "Loading..." : "Reload"}
        </button>
      </div>
      <form onSubmit={saveContent} className="mt-5">
        <textarea
          required
          aria-label={`${page} page JSON content`}
          spellCheck={false}
          value={jsonText}
          onChange={(event) => setJsonText(event.target.value)}
          rows={14}
          className="w-full rounded-lg border border-slate-300 bg-slate-950 p-4 font-mono text-sm leading-6 text-slate-100 outline-none focus:border-blue-500"
        />
        {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        {message && <p role="status" className="mt-4 rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-700">{message}</p>}
        <button disabled={busy || loading} className="mt-4 rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white disabled:opacity-60">
          {busy ? "Saving..." : "Save page content"}
        </button>
      </form>
    </section>
  );
}

type ContactInfo = {
  email: string;
  phone: string;
  address: string;
  businessHours: string;
  socialLinks: Record<string, string>;
};

const blankContactInfo: ContactInfo = {
  email: "",
  phone: "",
  address: "",
  businessHours: "",
  socialLinks: {},
};

function ContactInformationEditor() {
  const [form, setForm] = useState<ContactInfo>(blankContactInfo);
  const [socialJson, setSocialJson] = useState("{}");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest<{ contactInfo: ContactInfo | null }>("/contact-info")
      .then((data) => {
        if (!active) return;
        const contactInfo = data.contactInfo ?? blankContactInfo;
        setForm(contactInfo);
        setSocialJson(JSON.stringify(contactInfo.socialLinks ?? {}, null, 2));
        setError("");
      })
      .catch((requestError: unknown) => {
        if (active) {
          setError(requestError instanceof Error ? requestError.message : "Could not load contact information.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function saveContactInfo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    let socialLinks: Record<string, string>;
    try {
      const parsed: unknown = JSON.parse(socialJson);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Social links must be a JSON object.");
      }
      socialLinks = parsed as Record<string, string>;
    } catch (parseError) {
      setError(parseError instanceof Error ? parseError.message : "Enter valid social links JSON.");
      setBusy(false);
      return;
    }
    try {
      await apiRequest("/admin/contact-info", {
        method: "PUT",
        body: JSON.stringify({ ...form, socialLinks }),
      });
      setMessage("Contact information saved.");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not save contact information.");
    } finally {
      setBusy(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500";

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-slate-900">Company contact information</h2>
      <p className="mt-1 text-sm text-slate-500">These details are returned by the public contact information API.</p>
      <form onSubmit={saveContactInfo} className="mt-5 grid gap-4 md:grid-cols-2">
        <input aria-label="Company email" type="email" placeholder="Company email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className={inputClass} />
        <input aria-label="Company phone" placeholder="Phone number" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} className={inputClass} />
        <textarea aria-label="Office address" placeholder="Office address" value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} className={`${inputClass} md:col-span-2`} rows={3} />
        <textarea aria-label="Business hours" placeholder="Business hours" value={form.businessHours} onChange={(event) => setForm({ ...form, businessHours: event.target.value })} className={`${inputClass} md:col-span-2`} rows={2} />
        <label className="text-sm font-semibold text-slate-700 md:col-span-2">
          Social links JSON
          <textarea spellCheck={false} value={socialJson} onChange={(event) => setSocialJson(event.target.value)} className={`${inputClass} mt-2 font-mono`} rows={5} />
        </label>
        {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 md:col-span-2">{error}</p>}
        {message && <p role="status" className="rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-700 md:col-span-2">{message}</p>}
        <button disabled={busy || loading} className="w-fit rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white disabled:opacity-60">
          {loading ? "Loading..." : busy ? "Saving..." : "Save contact information"}
        </button>
      </form>
    </section>
  );
}

export function SiteSettings() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-5 py-8">
      <ContactInformationEditor />
      <LeadershipManager />
      <div className="grid gap-6 lg:grid-cols-2">
        <PageContentEditor page="home" />
        <PageContentEditor page="about" />
      </div>
    </div>
  );
}
