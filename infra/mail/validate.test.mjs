import assert from "node:assert/strict";
import test from "node:test";
import { validateInquiry } from "./validate.mjs";

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  company: "Analytical Engines",
  interest: "Cloud Solutions",
  message: "We need a calmer way to run this workflow.",
  website: "",
};

test("accepts a complete inquiry", () => {
  const result = validateInquiry(valid);
  assert.equal(result.ok, true);
  assert.equal(result.value.email, "ada@example.com");
});

test("rejects an invalid email and a short message", () => {
  const result = validateInquiry({ ...valid, email: "not-an-email", message: "short" });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => /email/i.test(error)));
  assert.ok(result.errors.some((error) => /10 characters/i.test(error)));
});

test("rejects a honeypot entry without accepting it", () => {
  const result = validateInquiry({ ...valid, website: "https://spam.example" });
  assert.equal(result.ok, false);
  assert.equal(result.honeypot, true);
});

test("rejects an unknown area of interest", () => {
  const result = validateInquiry({ ...valid, interest: "Marketing blasts" });
  assert.equal(result.ok, false);
});

test("rejects header injection", () => {
  const result = validateInquiry({ ...valid, name: "Ada\r\nBcc: other@example.com" });
  assert.equal(result.ok, false);
});
