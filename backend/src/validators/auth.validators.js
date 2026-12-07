import { httpError } from "../utils/http-error.js";

const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const validRoles = new Set(["admin", "user"]);
const maxPasswordBytes = 72;

function requireObject(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw httpError(400, "A JSON object is required.");
  }

  return value;
}

function normalizeEmail(value) {
  if (typeof value !== "string") {
    throw httpError(400, "A valid email address is required.");
  }

  const email = value.trim().toLowerCase();
  if (email.length > 254 || !validEmail.test(email)) {
    throw httpError(400, "A valid email address is required.");
  }

  return email;
}

function requirePassword(value, { minLength = 1 } = {}) {
  const passwordLength = typeof value === "string" ? Array.from(value).length : 0;
  const passwordBytes = typeof value === "string" ? Buffer.byteLength(value, "utf8") : 0;
  if (passwordLength < minLength || passwordBytes > maxPasswordBytes) {
    throw httpError(
      400,
      minLength > 1
        ? "Password must be at least 12 characters and no more than 72 bytes."
        : "Password is required and must be no more than 72 bytes.",
    );
  }

  return value;
}

export function validateLogin(body) {
  const input = requireObject(body);

  return {
    email: normalizeEmail(input.email),
    password: requirePassword(input.password),
  };
}

export function validateNewUser(body) {
  const input = requireObject(body);
  const role = input.role ?? "user";

  if (typeof role !== "string" || !validRoles.has(role)) {
    throw httpError(400, "Role must be either 'admin' or 'user'.");
  }

  return {
    email: normalizeEmail(input.email),
    password: requirePassword(input.password, { minLength: 12 }),
    role,
  };
}
