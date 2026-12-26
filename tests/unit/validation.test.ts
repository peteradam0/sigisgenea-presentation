import assert from "node:assert/strict";
import { test } from "node:test";
import { validate } from "../../src/forms/validation.ts";

test("a family enquiry needs only an email address", () => {
  assert.deepEqual(validate("enquiry", { email: "visitor@example.com" }), {});
  assert.deepEqual(validate("enquiry", {}), { email: "required" });
});

test("a probate enquiry also needs a name and a company", () => {
  assert.deepEqual(validate("probate-enquiry", {}), {
    name: "required",
    company: "required",
    email: "required",
  });
});

test("a review needs its text", () => {
  assert.deepEqual(validate("review", { email: "visitor@example.com" }), {
    reviewText: "required",
  });
});

test("email addresses that could not receive a reply are refused", () => {
  const badAddresses = [
    "visitor",
    "visitor@example",
    "a@example.com, b@example.com",
    "a@example.com\nBcc: b@example.com",
  ];
  for (const email of badAddresses) {
    assert.deepEqual(validate("enquiry", { email }), { email: "invalidEmail" });
  }
});

test("text over the limit is refused", () => {
  const values = {
    email: "visitor@example.com",
    person: "x".repeat(301),
    details: "x".repeat(5001),
  };
  assert.deepEqual(validate("enquiry", values), {
    person: "tooLong",
    details: "tooLong",
  });
});
