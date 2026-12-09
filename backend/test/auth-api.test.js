import assert from "node:assert/strict";
import test from "node:test";

process.env.JWT_SECRET = "test-only-secret-with-at-least-32-bytes";
const { default: app } = await import("../src/app.js");

test("health and protected user routes return expected security responses", async () => {
  const server = app.listen(0, "127.0.0.1");
  try {
    await new Promise((resolve) => server.once("listening", resolve));
    const address = server.address();
    const baseUrl = `http://127.0.0.1:${address.port}`;

    const health = await fetch(`${baseUrl}/api/health`);
    assert.equal(health.status, 200);
    assert.equal(health.headers.get("x-content-type-options"), "nosniff");

    const uploadedAsset = await fetch(`${baseUrl}/uploads/nonexistent-image.webp`);
    assert.equal(uploadedAsset.headers.get("cross-origin-resource-policy"), "cross-origin");

    const users = await fetch(`${baseUrl}/api/users`);
    assert.equal(users.status, 401);
    assert.deepEqual(await users.json(), { error: "Authentication required." });

    const inquiries = await fetch(`${baseUrl}/api/contact`);
    assert.equal(inquiries.status, 401);
    assert.deepEqual(await inquiries.json(), { error: "Authentication required." });

    const aboutImageUpload = await fetch(`${baseUrl}/api/admin/content/about/image`, {
      method: "POST",
    });
    assert.equal(aboutImageUpload.status, 401);
    assert.deepEqual(await aboutImageUpload.json(), { error: "Authentication required." });

    const invalidInquiry = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({}),
    });
    assert.equal(invalidInquiry.status, 400);
    assert.deepEqual(
      await invalidInquiry.json(),
      { error: "Name is required and must be no more than 150 characters." },
    );
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});
