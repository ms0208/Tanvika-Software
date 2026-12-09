import assert from "node:assert/strict";
import test from "node:test";
import { validateContactInquiry } from "../src/validators/contact.validators.js";

test("contact enquiries are normalized before persistence", () => {
  assert.deepEqual(
    validateContactInquiry({
      name: "  Alex Example ",
      email: "  Alex@Example.com ",
      phone: "  +91 1234567890 ",
      companyName: " Tanvika Labs ",
      service: "Web Development",
      budget: "",
      message: "  Please contact me. ",
    }),
    {
      name: "Alex Example",
      email: "alex@example.com",
      phone: "+91 1234567890",
      companyName: "Tanvika Labs",
      service: "Web Development",
      budget: "",
      message: "Please contact me.",
    },
  );
});

test("contact enquiry validation rejects invalid emails and required contact fields", () => {
  const validInquiry = {
    name: "Alex Example",
    email: "alex@example.com",
    phone: "+91 1234567890",
    service: "Web Development",
    message: "Please contact me.",
  };

  assert.throws(
    () => validateContactInquiry({ ...validInquiry, email: "not-an-email" }),
    { status: 400 },
  );
  assert.throws(
    () => validateContactInquiry({ ...validInquiry, phone: "" }),
    { status: 400 },
  );
});
