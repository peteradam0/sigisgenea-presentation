import assert from "node:assert/strict";
import { test } from "node:test";
import { parseSubmission } from "../../src/forms/submission.ts";
import { composeMessage } from "../../worker/message.ts";

const submission = {
  language: "hu",
  page: "/hu/kapcsolat/",
  spamCheckToken: "token",
  values: { person: " Kitalált Magdolna ", email: "visitor@example.com" },
};

test("a complete submission is read and trimmed", () => {
  assert.deepEqual(parseSubmission(JSON.stringify(submission)), {
    ...submission,
    values: { ...submission.values, person: "Kitalált Magdolna" },
  });
});

test("anything else is refused", () => {
  const withoutToken = { ...submission, spamCheckToken: "" };
  const bodies = [
    "",
    "not json",
    "null",
    "[]",
    "{}",
    JSON.stringify(withoutToken),
  ];
  for (const body of bodies) assert.equal(parseSubmission(body), undefined);
});

test("the email shows every field, the language and the page", () => {
  const { subject, text } = composeMessage("enquiry", submission);
  assert.equal(subject, "New enquiry from the website");
  assert.match(text, /Their name, in any spelling\n.*Kitalált Magdolna/);
  assert.match(text, /What else do you know\?\n-/);
  assert.match(text, /Language: hu\nPage: \/hu\/kapcsolat\//);
});

test("probate enquiries stand out in the inbox", () => {
  assert.match(
    composeMessage("probate-enquiry", submission).subject,
    /PROBATE/,
  );
});
