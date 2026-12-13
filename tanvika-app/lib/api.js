const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function apiRequest(path, options = {}) {
  if (!API_URL) {
    throw new Error("Set NEXT_PUBLIC_API_URL in tanvika-app/.env.local before using the website API.");
  }

  const headers = new Headers(options.headers);
  if (
    options.body &&
    !(typeof FormData !== "undefined" && options.body instanceof FormData) &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json; charset=utf-8");
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    credentials: "include",
    headers,
  });
  const responseText = await response.text();
  let data = {};

  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      throw new Error("The API returned an invalid response.");
    }
  }

  if (!response.ok) {
    throw new ApiError(
      typeof data?.error === "string" ? data.error : "Request failed.",
      response.status,
    );
  }

  return data;
}

export function apiAssetUrl(path) {
  if (typeof path !== "string") return "";
  if (!path.startsWith("/uploads/") || !API_URL) return path;
  return new URL(path, API_URL).href;
}

export function submitContactEnquiry(enquiry) {
  return apiRequest("/contact", {
    method: "POST",
    body: JSON.stringify({
      name: enquiry.name,
      email: enquiry.email,
      phone: enquiry.phone,
      companyName: enquiry.companyName ?? "",
      service: enquiry.service || "Other",
      budget: enquiry.budget ?? "",
      message: enquiry.message,
    }),
  });
}
