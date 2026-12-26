import {
  isFormId,
  type FormId,
  type FormValues,
} from "../forms/definitions.ts";
import type { Submission } from "../forms/submission.ts";
import {
  validate,
  type FieldError,
  type FieldErrors,
} from "../forms/validation.ts";
import { recordEvent } from "./analytics.ts";
import { loadSpamCheck, requestToken } from "./spam-check.ts";

function find<Found extends HTMLElement>(
  container: ParentNode,
  selector: string,
): Found {
  const element = container.querySelector<Found>(selector);
  if (!element) throw new Error(`The form has no ${selector}`);
  return element;
}

function readValues(form: HTMLFormElement): FormValues {
  const values: FormValues = {};
  for (const [name, value] of new FormData(form)) {
    if (typeof value === "string") values[name] = value.trim();
  }
  return values;
}

function showErrors(form: HTMLFormElement, errors: FieldErrors): void {
  const messages = JSON.parse(form.dataset["errors"] ?? "{}") as Record<
    FieldError,
    string
  >;
  const inputs = form.querySelectorAll<HTMLElement>("[name]");
  for (const input of inputs) {
    const error = errors[input.getAttribute("name") ?? ""];
    input.setAttribute("aria-invalid", String(Boolean(error)));
    find(form, `#${input.id}-error`).textContent = error ? messages[error] : "";
  }
  form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
}

async function send(
  form: HTMLFormElement,
  formId: FormId,
  values: FormValues,
): Promise<void> {
  const submission: Submission = {
    language: document.documentElement.lang,
    page: location.pathname,
    spamCheckToken: await requestToken(
      find(form, "[data-spam-check]"),
      form.dataset["siteKey"] ?? "",
    ),
    values,
  };
  const response = await fetch(form.action, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(submission),
  });
  if (!response.ok) throw new Error(`${formId} answered ${response.status}`);
}

function showSuccess(form: HTMLFormElement): void {
  const success = find(form.parentElement ?? document, "[data-success]");
  form.hidden = true;
  success.hidden = false;
  success.focus();
}

async function submit(form: HTMLFormElement, formId: FormId): Promise<void> {
  const failure = find(form, "[data-failure]");
  const button = find<HTMLButtonElement>(form, "button[type=submit]");
  const sendLabel = button.textContent;
  const values = readValues(form);
  const errors = validate(formId, values);

  failure.hidden = true;
  showErrors(form, errors);
  if (Object.keys(errors).length > 0) return;

  button.disabled = true;
  button.textContent = button.dataset["sendingLabel"] ?? sendLabel;
  try {
    await send(form, formId, values);
    recordEvent(`${formId}-sent`);
    showSuccess(form);
  } catch (error) {
    console.error(error);
    failure.hidden = false;
  } finally {
    button.disabled = false;
    button.textContent = sendLabel;
  }
}

export function connectForm(form: HTMLFormElement): void {
  const formId = form.dataset["formId"] ?? "";
  if (!isFormId(formId)) return;

  form.addEventListener(
    "input",
    () => {
      recordEvent(`${formId}-start`);
      // A failure here is reported when the visitor sends the form.
      loadSpamCheck().catch(() => undefined);
    },
    { once: true },
  );
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    void submit(form, formId);
  });
}
