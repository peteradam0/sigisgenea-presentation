import { fieldsOf, type FormId } from "../src/forms/definitions.ts";
import type { Submission } from "../src/forms/submission.ts";
import labels from "../src/i18n/labels/en.json" with { type: "json" };

const subjects: Record<FormId, string> = {
  enquiry: "New enquiry from the website",
  "probate-enquiry": "PROBATE enquiry from the website",
  review: "New client review from the website",
};

export interface Message {
  readonly subject: string;
  readonly text: string;
}

export function composeMessage(
  formId: FormId,
  { language, page, values }: Submission,
): Message {
  const fieldLabels: Record<string, string> = labels.forms[formId].fields;
  const answers = fieldsOf(formId).map(
    ({ name }) => `${fieldLabels[name] ?? name}\n${values[name] || "-"}`,
  );
  return {
    subject: subjects[formId],
    text: [...answers, `Language: ${language}\nPage: ${page}`].join("\n\n"),
  };
}
