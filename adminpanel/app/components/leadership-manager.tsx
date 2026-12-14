"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import { apiAssetUrl, apiRequest } from "../../lib/api";

type LeadershipProfile = {
  id: string;
  name: string;
  role: string;
  badge: string;
  skills: string;
  description: string;
  imageUrl: string;
};

function normalizeProfiles(value: unknown): LeadershipProfile[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((profile): profile is Record<string, unknown> => (
      Boolean(profile) && typeof profile === "object" && !Array.isArray(profile)
    ))
    .map((profile, index) => ({
      id: typeof profile.id === "string" && profile.id ? profile.id : `leader-${index + 1}`,
      name: typeof profile.name === "string" ? profile.name : "",
      role: typeof profile.role === "string" ? profile.role : "",
      badge: typeof profile.badge === "string" ? profile.badge : "",
      skills: typeof profile.skills === "string" ? profile.skills : "",
      description: typeof profile.description === "string" ? profile.description : "",
      imageUrl: typeof profile.imageUrl === "string" ? profile.imageUrl : "",
    }));
}

export default function LeadershipManager() {
  const [profiles, setProfiles] = useState<LeadershipProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest<{ pageContent: { content: Record<string, unknown> } | null }>("/content/about")
      .then(({ pageContent }) => {
        if (!active) return;
        const content = pageContent?.content ?? {};
        setProfiles(normalizeProfiles(content.leadership));
        setError("");
      })
      .catch((requestError: unknown) => {
        if (active) {
          setError(requestError instanceof Error ? requestError.message : "Could not load team members.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  function updateProfile(id: string, field: keyof LeadershipProfile, value: string) {
    setProfiles((current) =>
      current.map((profile) => (profile.id === id ? { ...profile, [field]: value } : profile)),
    );
  }

  async function saveProfiles(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const current = await apiRequest<{ pageContent: { content: unknown } | null }>("/content/about");
      const existingContent = current.pageContent?.content;
      const content =
        existingContent && typeof existingContent === "object" && !Array.isArray(existingContent)
          ? existingContent as Record<string, unknown>
          : {};
      await apiRequest("/admin/content/about", {
        method: "PUT",
        body: JSON.stringify({ content: { ...content, leadership: profiles } }),
      });
      setMessage("Team members saved.");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not save team members.");
    } finally {
      setBusy(false);
    }
  }

  async function removeProfile(profile: LeadershipProfile) {
    if (!window.confirm(`Remove "${profile.name || "this team member"}" from Founding Leadership?`)) return;

    const nextProfiles = profiles.filter(({ id }) => id !== profile.id);
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const current = await apiRequest<{ pageContent: { content: unknown } | null }>("/content/about");
      const existingContent = current.pageContent?.content;
      const content =
        existingContent && typeof existingContent === "object" && !Array.isArray(existingContent)
          ? existingContent as Record<string, unknown>
          : {};
      await apiRequest("/admin/content/about", {
        method: "PUT",
        body: JSON.stringify({ content: { ...content, leadership: nextProfiles } }),
      });
      setProfiles(nextProfiles);
      setMessage("Team member removed.");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not remove team member.");
    } finally {
      setBusy(false);
    }
  }

  async function uploadProfileImage(profile: LeadershipProfile, file: File) {
    setUploadingId(profile.id);
    setError("");
    setMessage("");
    const formData = new FormData();
    formData.append("image", file);

    try {
      const data = await apiRequest<{ imageUrl: string }>(
        "/admin/content/about/image",
        { method: "POST", body: formData },
      );
      updateProfile(profile.id, "imageUrl", data.imageUrl);
      setMessage(`${profile.name || "Team member"} image uploaded. Save team members to publish it.`);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not upload the profile image.");
    } finally {
      setUploadingId(null);
    }
  }

  function addProfile() {
    setProfiles((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        name: "",
        role: "",
        badge: "",
        skills: "",
        description: "",
        imageUrl: "",
      },
    ]);
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500";

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Founding Leadership</h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage the names, roles, details, and profile images shown in Leadership &amp; Practice Leads.
          </p>
        </div>
        <button
          type="button"
          onClick={addProfile}
          disabled={loading || busy || uploadingId !== null}
          className="rounded-lg border border-blue-200 px-4 py-2 text-sm font-bold text-blue-700 hover:bg-blue-50 disabled:opacity-60"
        >
          Add team member
        </button>
      </div>

      <form onSubmit={saveProfiles} className="mt-5 space-y-5">
        {loading ? (
          <p className="py-6 text-center text-sm text-slate-500">Loading team members...</p>
        ) : profiles.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-500">No team members yet. Add one to get started.</p>
        ) : (
          profiles.map((profile, index) => (
            <article key={profile.id} className="rounded-xl border border-slate-200 p-4">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="font-bold text-slate-800">Team member {index + 1}</h3>
                <button
                  type="button"
                  onClick={() => void removeProfile(profile)}
                  disabled={busy || uploadingId !== null}
                  className="rounded-lg border border-red-200 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-50 disabled:opacity-60"
                >
                  Remove
                </button>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <input
                  required
                  aria-label={`Team member ${index + 1} name`}
                  placeholder="Name"
                  value={profile.name}
                  onChange={(event) => updateProfile(profile.id, "name", event.target.value)}
                  className={inputClass}
                />
                <input
                  required
                  aria-label={`Team member ${index + 1} role`}
                  placeholder="Role"
                  value={profile.role}
                  onChange={(event) => updateProfile(profile.id, "role", event.target.value)}
                  className={inputClass}
                />
                <input
                  aria-label={`Team member ${index + 1} badge`}
                  placeholder="Badge (optional)"
                  value={profile.badge}
                  onChange={(event) => updateProfile(profile.id, "badge", event.target.value)}
                  className={inputClass}
                />
                <input
                  aria-label={`Team member ${index + 1} skills`}
                  placeholder="Skills"
                  value={profile.skills}
                  onChange={(event) => updateProfile(profile.id, "skills", event.target.value)}
                  className={inputClass}
                />
                <textarea
                  required
                  aria-label={`Team member ${index + 1} description`}
                  placeholder="Description"
                  value={profile.description}
                  onChange={(event) => updateProfile(profile.id, "description", event.target.value)}
                  rows={3}
                  className={`${inputClass} md:col-span-2`}
                />
              </div>

              {profile.imageUrl && (
                <Image
                  src={apiAssetUrl(profile.imageUrl)}
                  alt={`${profile.name || "Team member"} profile`}
                  width={240}
                  height={180}
                  unoptimized
                  className="mt-4 h-32 w-40 rounded-lg object-cover"
                />
              )}
              <label className="mt-3 inline-flex cursor-pointer items-center rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50">
                {uploadingId === profile.id ? "Uploading..." : "Upload profile image"}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  aria-label={`Upload image for ${profile.name || `team member ${index + 1}`}`}
                  disabled={loading || busy || uploadingId !== null}
                  onChange={(event) => {
                    const file = event.currentTarget.files?.[0];
                    event.currentTarget.value = "";
                    if (file) void uploadProfileImage(profile, file);
                  }}
                  className="sr-only"
                />
              </label>
            </article>
          ))
        )}

        {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        {message && <p role="status" className="rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-700">{message}</p>}
        <button
          disabled={busy || loading || uploadingId !== null}
          className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white disabled:opacity-60"
        >
          {busy ? "Saving..." : "Save team members"}
        </button>
      </form>
    </section>
  );
}
