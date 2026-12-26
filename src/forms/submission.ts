import type { FormValues } from "./definitions.ts";

/** What the page sends to the Worker. */
export interface Submission {
  readonly language: string;
  readonly page: string;
  readonly spamCheckToken: string;
  readonly values: FormValues;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function trimmedStrings(record: Record<string, unknown>): FormValues {
  const strings: FormValues = {};
  for (const [name, value] of Object.entries(record)) {
    if (typeof value === "string") strings[name] = value.trim();
  }
  return strings;
}

export function parseSubmission(body: string): Submission | undefined {
  let parsed: unknown;
  try {
    parsed = JSON.parse(body);
  } catch {
    return undefined;
  }
  if (!isRecord(parsed) || !isRecord(parsed["values"])) return undefined;

  const { language, page, spamCheckToken } = trimmedStrings(parsed);
  if (!language || !page || !spamCheckToken) return undefined;
  return {
    language,
    page,
    spamCheckToken,
    values: trimmedStrings(parsed["values"]),
  };
}
