import {
  fieldsOf,
  type FieldDefinition,
  type FormId,
  type FormValues,
} from "./definitions.ts";

export type FieldError = "required" | "invalidEmail" | "tooLong";
export type FieldErrors = Record<string, FieldError>;

const maxShortLength = 300;
const maxLongLength = 5000;
const emailPattern = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

export function maxLengthOf(field: FieldDefinition): number {
  return field.kind === "textarea" ? maxLongLength : maxShortLength;
}

function findError(
  field: FieldDefinition,
  value: string,
): FieldError | undefined {
  if (value === "") return field.isRequired ? "required" : undefined;
  if (value.length > maxLengthOf(field)) return "tooLong";
  if (field.kind === "email" && !emailPattern.test(value))
    return "invalidEmail";
  return undefined;
}

export function validate(formId: FormId, values: FormValues): FieldErrors {
  const errors: FieldErrors = {};
  for (const field of fieldsOf(formId)) {
    const error = findError(field, values[field.name] ?? "");
    if (error) errors[field.name] = error;
  }
  return errors;
}
