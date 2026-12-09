import { httpError } from "../utils/http-error.js";

const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function readText(value, field, { required = false, maxLength }) {
  if (typeof value !== "string") {
    if (value == null && !required) return "";
    if (value == null && required) {
      throw httpError(400, `${field} is required and must be no more than ${maxLength} characters.`);
    }
    throw httpError(400, `${field} must be a string.`);
  }

  const text = value.trim();
  if ((required && !text) || text.length > maxLength) {
    throw httpError(400, `${field} is required and must be no more than ${maxLength} characters.`);
  }

  return text;
}

export function validateContactInquiry(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw httpError(400, "A JSON object is required.");
  }

  const name = readText(body.name, "Name", { required: true, maxLength: 150 });
  const email = readText(body.email, "Email", { required: true, maxLength: 254 }).toLowerCase();
  const phone = readText(body.phone, "Phone", { required: true, maxLength: 30 });
  const companyName = readText(body.companyName, "Company name", { maxLength: 150 });
  const service = readText(body.service, "Service", { required: true, maxLength: 100 });
  const budget = readText(body.budget, "Budget", { maxLength: 100 });
  const message = readText(body.message, "Message", { required: true, maxLength: 5000 });

  if (!validEmail.test(email)) {
    throw httpError(400, "A valid email address is required.");
  }
  if (!/^[+()\d.\-\s]{7,30}$/.test(phone) || !/\d{7,}/.test(phone)) {
    throw httpError(400, "A valid phone number is required.");
  }
  return { name, email, phone, companyName, service, budget, message };
}
