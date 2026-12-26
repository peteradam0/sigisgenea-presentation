import type { FormId } from "../forms/definitions.ts";
import en from "./labels/en.json";
import he from "./labels/he.json";
import hu from "./labels/hu.json";
import ro from "./labels/ro.json";
import type { Language } from "./languages.ts";

export type Labels = typeof en;

// The type makes a missing translation fail the type check.
const labels: Record<Language, Labels> = { en, ro, hu, he };

export function labelsFor(language: Language): Labels {
  return labels[language];
}

export function fieldLabelsFor(
  language: Language,
  formId: FormId,
): Record<string, string> {
  return labels[language].forms[formId].fields;
}
