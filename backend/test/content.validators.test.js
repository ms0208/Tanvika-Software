import assert from "node:assert/strict";
import test from "node:test";
import {
  validateContactInformation,
  validateContentResource,
  validateEnquiryUpdate,
  validatePageContent,
} from "../src/validators/content.validators.js";

test("service content is normalized and receives a stable slug", () => {
  assert.deepEqual(
    validateContentResource("services", {
      title: "  Web Development ",
      description: " Scalable websites ",
      features: ["Fast delivery"],
      tags: ["React"],
      imageUrl: "/images/service.webp",
    }),
    {
      title: "Web Development",
      slug: "web-development",
      description: "Scalable websites",
      features: ["Fast delivery"],
      tags: ["React"],
      imageUrl: "/images/service.webp",
      isPublished: true,
    },
  );
});

test("content validation rejects unsafe URLs and invalid publication flags", () => {
  assert.throws(
    () =>
      validateContentResource("industries", {
        title: "Healthcare",
        description: "Healthcare software",
        imageUrl: "javascript:alert(1)",
      }),
    { status: 400 },
  );
  assert.throws(
    () =>
      validateContentResource("services", {
        title: "Web Development",
        description: "Web apps",
        isPublished: "true",
      }),
    { status: 400 },
  );
});

test("page content is bounded and limited to supported pages", () => {
  assert.deepEqual(validatePageContent("home", { heading: "Build better" }), {
    heading: "Build better",
  });
  assert.throws(() => validatePageContent("careers", {}), { status: 404 });
  assert.throws(
    () => validatePageContent("home", { content: "x".repeat(50001) }),
    { status: 400 },
  );
});

test("page content accepts the backend-hosted About hero image path", () => {
  assert.deepEqual(validatePageContent("about", { heroImageUrl: "/uploads/about-image.webp" }), {
    heroImageUrl: "/uploads/about-image.webp",
  });
});

test("contact information accepts only HTTP(S) social links", () => {
  assert.deepEqual(
    validateContactInformation({
      email: " SALES@EXAMPLE.COM ",
      phone: "+91 9911169001",
      socialLinks: { linkedin: "https://linkedin.com/company/tanvika" },
    }),
    {
      email: "sales@example.com",
      phone: "+91 9911169001",
      address: "",
      socialLinks: { linkedin: "https://linkedin.com/company/tanvika" },
      businessHours: "",
    },
  );
  assert.throws(
    () => validateContactInformation({ socialLinks: { x: "javascript:alert(1)" } }),
    { status: 400 },
  );
});

test("enquiry updates require a known status or a bounded internal note", () => {
  assert.deepEqual(validateEnquiryUpdate({ status: "In Progress" }), {
    status: "In Progress",
  });
  assert.deepEqual(validateEnquiryUpdate({ internalNote: "Call tomorrow" }), {
    internalNote: "Call tomorrow",
  });
  assert.throws(() => validateEnquiryUpdate({ status: "Unknown" }), { status: 400 });
  assert.throws(() => validateEnquiryUpdate({}), { status: 400 });
});
