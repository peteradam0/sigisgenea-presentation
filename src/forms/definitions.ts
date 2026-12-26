export type FieldKind = "text" | "email" | "textarea" | "service" | "checkbox";

export interface FieldDefinition {
  readonly name: string;
  readonly kind: FieldKind;
  readonly isRequired?: true;
  readonly autocomplete?: AutoFillField;
}

type AutoFillField = "name" | "email" | "organization" | "country-name";

const email = {
  name: "email",
  kind: "email",
  isRequired: true,
  autocomplete: "email",
} as const;

export const forms = {
  enquiry: [
    { name: "person", kind: "text" },
    { name: "placeAndYear", kind: "text" },
    { name: "details", kind: "textarea" },
    { name: "referral", kind: "text" },
    email,
  ],
  "probate-enquiry": [
    { name: "name", kind: "text", isRequired: true, autocomplete: "name" },
    {
      name: "company",
      kind: "text",
      isRequired: true,
      autocomplete: "organization",
    },
    { name: "country", kind: "text", autocomplete: "country-name" },
    email,
    { name: "proofNeeded", kind: "textarea" },
    { name: "deadline", kind: "text" },
    { name: "referral", kind: "text" },
  ],
  review: [
    { name: "reviewText", kind: "textarea", isRequired: true },
    { name: "service", kind: "service" },
    { name: "displayName", kind: "text" },
    { name: "country", kind: "text", autocomplete: "country-name" },
    email,
    { name: "mayPublish", kind: "checkbox" },
  ],
} as const satisfies Record<string, readonly FieldDefinition[]>;

export type FormId = keyof typeof forms;
export type FormValues = Record<string, string>;

export function isFormId(id: string): id is FormId {
  return id in forms;
}

export function fieldsOf(formId: FormId): readonly FieldDefinition[] {
  return forms[formId];
}

export function endpointFor(formId: FormId): string {
  return `/api/${formId}`;
}
