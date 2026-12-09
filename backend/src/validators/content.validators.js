import { httpError } from "../utils/http-error.js";

const resourceKinds = new Set(["services", "industries", "portfolio", "testimonials"]);
const pageKinds = new Set(["home", "about"]);
const enquiryStatuses = new Set(["New", "Contacted", "In Progress", "Converted", "Closed"]);

function objectBody(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw httpError(400, "A JSON object is required.");
  }
  return body;
}

function text(value, field, { required = false, max = 5000 } = {}) {
  if (value == null && !required) return "";
  if (typeof value !== "string") throw httpError(400, `${field} must be a string.`);
  const result = value.trim();
  if ((required && !result) || result.length > max) {
    throw httpError(400, `${field} is required and must be no more than ${max} characters.`);
  }
  return result;
}

function stringList(value, field, limit = 30) {
  if (value == null) return [];
  if (!Array.isArray(value) || value.length > limit) {
    throw httpError(400, `${field} must be an array with no more than ${limit} items.`);
  }
  return value.map((item) => text(item, field, { required: true, max: 300 }));
}

function slugify(value) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function slug(value, title) {
  const result = slugify(text(value, "Slug", { max: 160 }) || title);
  if (!result || result.length > 160) throw httpError(400, "A valid slug is required.");
  return result;
}

function imageUrl(value, field = "Image URL") {
  const result = text(value, field, { max: 2048 });
  if (!result) return "";
  if (result.startsWith("/") && !result.startsWith("//")) return result;
  try {
    const url = new URL(result);
    if (url.protocol === "https:" || url.protocol === "http:") return result;
  } catch {
    throw httpError(400, `${field} must be an HTTP(S) URL or a site-relative path.`);
  }
  throw httpError(400, `${field} must be an HTTP(S) URL or a site-relative path.`);
}

function webUrl(value, field) {
  const result = text(value, field, { max: 2048 });
  if (!result) return "";
  try {
    const url = new URL(result);
    if (url.protocol === "https:" || url.protocol === "http:") return result;
  } catch {
    throw httpError(400, `${field} must be a valid HTTP(S) URL.`);
  }
  throw httpError(400, `${field} must be a valid HTTP(S) URL.`);
}

export function validateContentResource(kind, input) {
  if (!resourceKinds.has(kind)) throw httpError(404, "Content resource not found.");
  const body = objectBody(input);
  const isPublished = body.isPublished === undefined ? true : body.isPublished;
  if (typeof isPublished !== "boolean") throw httpError(400, "isPublished must be a boolean.");

  if (kind === "services") {
    const title = text(body.title, "Title", { required: true, max: 150 });
    return {
      title,
      slug: slug(body.slug, title),
      description: text(body.description, "Description", { required: true, max: 4000 }),
      features: stringList(body.features, "Features"),
      tags: stringList(body.tags, "Tags"),
      imageUrl: imageUrl(body.imageUrl),
      isPublished,
    };
  }

  if (kind === "industries") {
    const title = text(body.title, "Title", { required: true, max: 150 });
    return {
      title,
      slug: slug(body.slug, title),
      description: text(body.description, "Description", { required: true, max: 4000 }),
      imageUrl: imageUrl(body.imageUrl),
      isPublished,
    };
  }

  if (kind === "portfolio") {
    const title = text(body.title, "Title", { required: true, max: 180 });
    const featured = body.featured === undefined ? false : body.featured;
    if (typeof featured !== "boolean") throw httpError(400, "featured must be a boolean.");
    return {
      title,
      slug: slug(body.slug, title),
      description: text(body.description, "Description", { required: true, max: 5000 }),
      category: text(body.category, "Category", { required: true, max: 100 }),
      technologies: stringList(body.technologies, "Technologies"),
      imageUrl: imageUrl(body.imageUrl),
      projectUrl: webUrl(body.projectUrl, "Project URL"),
      featured,
      isPublished,
    };
  }

  return {
    name: text(body.name, "Name", { required: true, max: 150 }),
    designation: text(body.designation, "Designation", { max: 150 }),
    company: text(body.company, "Company", { max: 150 }),
    quote: text(body.quote, "Quote", { required: true, max: 3000 }),
    imageUrl: imageUrl(body.imageUrl),
    isPublished,
  };
}

export function validatePageContent(page, input) {
  if (!pageKinds.has(page)) throw httpError(404, "Page content not found.");
  const body = objectBody(input);
  const serialized = JSON.stringify(body);
  if (serialized.length > 50000) throw httpError(400, "Page content must not exceed 50 KB.");
  return JSON.parse(serialized);
}

export function validateContactInformation(input) {
  const body = objectBody(input);
  const email = text(body.email, "Email", { max: 254 }).toLowerCase();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw httpError(400, "A valid email address is required.");
  }
  const socialLinks = body.socialLinks ?? {};
  if (!socialLinks || typeof socialLinks !== "object" || Array.isArray(socialLinks)) {
    throw httpError(400, "Social links must be a JSON object.");
  }
  const sanitizedLinks = {};
  for (const [name, value] of Object.entries(socialLinks).slice(0, 20)) {
    if (!/^[a-zA-Z0-9_-]{1,40}$/.test(name)) {
      throw httpError(400, "Social link names may only contain letters, numbers, underscores, and hyphens.");
    }
    sanitizedLinks[name] = webUrl(value, `Social link ${name}`);
  }

  return {
    email,
    phone: text(body.phone, "Phone", { max: 30 }),
    address: text(body.address, "Address", { max: 1000 }),
    socialLinks: sanitizedLinks,
    businessHours: text(body.businessHours, "Business hours", { max: 1000 }),
  };
}

export function validateEnquiryUpdate(input) {
  const body = objectBody(input);
  const update = {};
  if (body.status !== undefined) {
    if (!enquiryStatuses.has(body.status)) throw httpError(400, "Select a valid enquiry status.");
    update.status = body.status;
  }
  if (body.internalNote !== undefined) {
    update.internalNote = text(body.internalNote, "Internal note", { required: true, max: 2000 });
  }
  if (!Object.keys(update).length) throw httpError(400, "Provide a status or an internal note to update.");
  return update;
}
