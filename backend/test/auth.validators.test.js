import assert from "node:assert/strict";
import test from "node:test";
import { validateLogin, validateNewUser } from "../src/validators/auth.validators.js";

test("login normalizes email addresses", () => {
  assert.deepEqual(
    validateLogin({ email: "  Admin@Example.com ", password: "example-password" }),
    { email: "admin@example.com", password: "example-password" },
  );
});

test("new accounts default to the user role", () => {
  assert.equal(
    validateNewUser({ email: "user@example.com", password: "long-enough-password" }).role,
    "user",
  );
});

test("new passwords enforce character and bcrypt byte limits", () => {
  assert.equal(
    validateNewUser({ email: "user@example.com", password: "🔒".repeat(12) }).password,
    "🔒".repeat(12),
  );
  assert.throws(
    () => validateNewUser({ email: "user@example.com", password: "🔒".repeat(19) }),
    { status: 400 },
  );
});

test("new account validation rejects weak passwords and unknown roles", () => {
  assert.throws(
    () => validateNewUser({ email: "user@example.com", password: "short" }),
    { status: 400 },
  );
  assert.throws(
    () =>
      validateNewUser({
        email: "user@example.com",
        password: "long-enough-password",
        role: "superuser",
      }),
    { status: 400 },
  );
});
