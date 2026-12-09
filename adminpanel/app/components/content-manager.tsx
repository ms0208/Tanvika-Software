"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { apiRequest } from "../../lib/api";

export type ContentKind = "services" | "industries" | "portfolio" | "testimonials";

type ContentItem = {
  _id: string;
  title?: string;
  name?: string;
  slug?: string;
  description?: string;
  quote?: string;
  category?: string;
  designation?: string;
  company?: string;
  imageUrl?: string;
  projectUrl?: string;
  features?: string[];
  tags?: string[];
  technologies?: string[];
  featured?: boolean;
  isPublished: boolean;
};

type ContentForm = {
  title: string;
  slug: string;
  description: string;
  category: string;
  designation: string;
  company: string;
  quote: string;
  imageUrl: string;
  projectUrl: string;
  features: string;
  tags: string;
  technologies: string;
  featured: boolean;
  isPublished: boolean;
};

const emptyForm: ContentForm = {
  title: "",
  slug: "",
  description: "",
  category: "",
  designation: "",
  company: "",
  quote: "",
  imageUrl: "",
  projectUrl: "",
  features: "",
  tags: "",
  technologies: "",
  featured: false,
  isPublished: true,
};

const labels: Record<ContentKind, string> = {
  services: "Services",
  industries: "Industries",
  portfolio: "Portfolio",
  testimonials: "Testimonials",
};

const singularLabels: Record<ContentKind, string> = {
  services: "service",
  industries: "industry",
  portfolio: "portfolio item",
  testimonials: "testimonial",
};

function listValue(value: string) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function ContentManager({ kind }: { kind: ContentKind }) {
  const [items, setItems] = useState<ContentItem[]>([]);
  const [form, setForm] = useState<ContentForm>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadItems = useCallback(async () => {
    try {
      const data = await apiRequest<{ items: ContentItem[] }>(`/admin/${kind}`);
      setItems(data.items);
      setError("");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : `Could not load ${labels[kind].toLowerCase()}.`);
    } finally {
      setLoading(false);
    }
  }, [kind]);

  useEffect(() => {
    let active = true;
    apiRequest<{ items: ContentItem[] }>(`/admin/${kind}`)
      .then((data) => {
        if (!active) return;
        setItems(data.items);
        setError("");
      })
      .catch((requestError: unknown) => {
        if (active) {
          setError(requestError instanceof Error ? requestError.message : `Could not load ${labels[kind].toLowerCase()}.`);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [kind]);

  function refreshItems() {
    setLoading(true);
    setError("");
    void loadItems();
  }

  function editItem(item: ContentItem) {
    setEditingId(item._id);
    setForm({
      ...emptyForm,
      title: item.title ?? item.name ?? "",
      slug: item.slug ?? "",
      description: item.description ?? "",
      category: item.category ?? "",
      designation: item.designation ?? "",
      company: item.company ?? "",
      quote: item.quote ?? "",
      imageUrl: item.imageUrl ?? "",
      projectUrl: item.projectUrl ?? "",
      features: item.features?.join("\n") ?? "",
      tags: item.tags?.join("\n") ?? "",
      technologies: item.technologies?.join("\n") ?? "",
      featured: item.featured ?? false,
      isPublished: item.isPublished,
    });
    setMessage("");
  }

  async function saveItem(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    const common = {
      slug: form.slug,
      imageUrl: form.imageUrl,
      isPublished: form.isPublished,
    };
    const payload =
      kind === "testimonials"
        ? {
            ...common,
            name: form.title,
            designation: form.designation,
            company: form.company,
            quote: form.quote,
          }
        : {
            ...common,
            title: form.title,
            description: form.description,
            ...(kind === "services"
              ? { features: listValue(form.features), tags: listValue(form.tags) }
              : {}),
            ...(kind === "portfolio"
              ? {
                  category: form.category,
                  technologies: listValue(form.technologies),
                  projectUrl: form.projectUrl,
                  featured: form.featured,
                }
              : {}),
          };

    try {
      await apiRequest(
        editingId ? `/admin/${kind}/${editingId}` : `/admin/${kind}`,
        {
          method: editingId ? "PUT" : "POST",
          body: JSON.stringify(payload),
        },
      );
      setForm(emptyForm);
      setEditingId(null);
      setMessage(editingId ? "Content updated." : "Content created.");
      await loadItems();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not save content.");
    } finally {
      setBusy(false);
    }
  }

  async function deleteItem(item: ContentItem) {
    const title = item.title ?? item.name ?? "this item";
    if (!window.confirm(`Delete "${title}"?`)) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await apiRequest(`/admin/${kind}/${item._id}`, { method: "DELETE" });
      setMessage("Content deleted.");
      if (editingId === item._id) {
        setEditingId(null);
        setForm(emptyForm);
      }
      await loadItems();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not delete content.");
    } finally {
      setBusy(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500";

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 lg:grid-cols-[420px_1fr]">
      <section className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">
          {editingId ? `Edit ${singularLabels[kind]}` : `Add ${singularLabels[kind]}`}
        </h2>
        <form onSubmit={saveItem} className="mt-5 space-y-4">
          <input
            required
            placeholder={kind === "testimonials" ? "Client name" : "Title"}
            value={form.title}
            onChange={(event) => setForm({ ...form, title: event.target.value })}
            className={inputClass}
          />
          <input
            placeholder="Slug (generated from title if blank)"
            value={form.slug}
            onChange={(event) => setForm({ ...form, slug: event.target.value })}
            className={inputClass}
          />
          {kind === "testimonials" ? (
            <>
              <input
                placeholder="Designation"
                value={form.designation}
                onChange={(event) => setForm({ ...form, designation: event.target.value })}
                className={inputClass}
              />
              <input
                placeholder="Company"
                value={form.company}
                onChange={(event) => setForm({ ...form, company: event.target.value })}
                className={inputClass}
              />
              <textarea
                required
                rows={5}
                placeholder="Client testimonial"
                value={form.quote}
                onChange={(event) => setForm({ ...form, quote: event.target.value })}
                className={inputClass}
              />
            </>
          ) : (
            <>
              <textarea
                required
                rows={5}
                placeholder="Description"
                value={form.description}
                onChange={(event) => setForm({ ...form, description: event.target.value })}
                className={inputClass}
              />
              {kind === "services" && (
                <>
                  <textarea
                    rows={3}
                    placeholder="Features (one per line)"
                    value={form.features}
                    onChange={(event) => setForm({ ...form, features: event.target.value })}
                    className={inputClass}
                  />
                  <textarea
                    rows={3}
                    placeholder="Tags (one per line)"
                    value={form.tags}
                    onChange={(event) => setForm({ ...form, tags: event.target.value })}
                    className={inputClass}
                  />
                </>
              )}
              {kind === "portfolio" && (
                <>
                  <input
                    required
                    placeholder="Project category"
                    value={form.category}
                    onChange={(event) => setForm({ ...form, category: event.target.value })}
                    className={inputClass}
                  />
                  <textarea
                    rows={3}
                    placeholder="Technologies (one per line)"
                    value={form.technologies}
                    onChange={(event) => setForm({ ...form, technologies: event.target.value })}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    placeholder="Project URL (optional)"
                    value={form.projectUrl}
                    onChange={(event) => setForm({ ...form, projectUrl: event.target.value })}
                    className={inputClass}
                  />
                  <label className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={(event) => setForm({ ...form, featured: event.target.checked })}
                      className="h-4 w-4"
                    />
                    Featured project
                  </label>
                </>
              )}
            </>
          )}
          <input
            type="url"
            placeholder="Image URL or site-relative path"
            value={form.imageUrl}
            onChange={(event) => setForm({ ...form, imageUrl: event.target.value })}
            className={inputClass}
          />
          <label className="flex items-center gap-3 text-sm font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={form.isPublished}
              onChange={(event) => setForm({ ...form, isPublished: event.target.checked })}
              className="h-4 w-4"
            />
            Published and visible on the public website
          </label>
          {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
          {message && <p role="status" className="rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-700">{message}</p>}
          <div className="flex gap-3">
            <button disabled={busy} className="flex-1 rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60">
              {busy ? "Saving..." : editingId ? "Save changes" : `Add ${singularLabels[kind]}`}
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
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
          <h2 className="text-xl font-bold text-slate-900">{labels[kind]} ({items.length})</h2>
          <button
            type="button"
            onClick={refreshItems}
            disabled={loading}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
          >
            {loading ? "Refreshing..." : "Refresh"}
          </button>
        </div>
        {error && items.length === 0 ? (
          <p role="alert" className="m-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        ) : loading && items.length === 0 ? (
          <div className="px-6 py-12 text-center text-sm text-slate-500">Loading {labels[kind].toLowerCase()}...</div>
        ) : items.length === 0 ? (
          <div className="px-6 py-12 text-center text-sm text-slate-500">No {labels[kind].toLowerCase()} have been added yet.</div>
        ) : (
          <div className="divide-y divide-slate-100">
            {items.map((item) => (
              <article key={item._id} className="px-6 py-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-slate-900">{item.title ?? item.name}</h3>
                      <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${item.isPublished ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-600"}`}>
                        {item.isPublished ? "Published" : "Hidden"}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-500">
                      {item.category ?? item.company ?? item.slug}
                    </p>
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                      {item.description ?? item.quote}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button onClick={() => editItem(item)} className="rounded-lg border border-blue-200 px-3 py-2 text-xs font-bold text-blue-700 hover:bg-blue-50">Edit</button>
                    <button onClick={() => void deleteItem(item)} disabled={busy} className="rounded-lg border border-red-200 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-50 disabled:opacity-60">Delete</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
