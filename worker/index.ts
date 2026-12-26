import {
  endpointFor,
  isFormId,
  type FormId,
} from "../src/forms/definitions.ts";
import { parseSubmission } from "../src/forms/submission.ts";
import { validate } from "../src/forms/validation.ts";
import { siteName, siteUrl } from "../src/site.ts";
import type { Environment } from "./environment.ts";
import { composeMessage } from "./message.ts";
import { passesSpamCheck } from "./spam-check.ts";

const maxBodyLength = 40_000;
const sender = {
  name: siteName,
  email: `website@${new URL(siteUrl).hostname}`,
};

function reply(status: number): Response {
  return new Response(null, { status });
}

function requestedForm(request: Request): FormId | undefined {
  const { pathname } = new URL(request.url);
  const formId = pathname.split("/").at(-1) ?? "";
  return isFormId(formId) && pathname === endpointFor(formId)
    ? formId
    : undefined;
}

async function handleForm(
  formId: FormId,
  request: Request,
  environment: Environment,
): Promise<Response> {
  const body = await request.text();
  if (body.length > maxBodyLength) return reply(413);

  const submission = parseSubmission(body);
  if (!submission) return reply(400);
  if (Object.keys(validate(formId, submission.values)).length > 0)
    return reply(422);

  const isHuman = await passesSpamCheck(
    submission.spamCheckToken,
    environment.TURNSTILE_SECRET_KEY,
  );
  if (!isHuman) return reply(403);

  await environment.EMAIL.send({
    from: sender,
    to: environment.ENQUIRY_INBOX,
    replyTo: submission.values["email"] ?? "",
    ...composeMessage(formId, submission),
  });
  return reply(204);
}

export default {
  async fetch(request, environment) {
    const formId = requestedForm(request);
    if (!formId) return environment.ASSETS.fetch(request);
    if (request.method !== "POST") return reply(405);

    try {
      return await handleForm(formId, request, environment);
    } catch (error) {
      // Messages can contain family details, so only the kind of error is logged.
      const errorName = error instanceof Error ? error.name : "unknown";
      console.error(`${formId} not delivered: ${errorName}`);
      return reply(502);
    }
  },
} satisfies ExportedHandler<Environment>;
