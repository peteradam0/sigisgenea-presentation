const verificationUrl =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export async function passesSpamCheck(
  token: string,
  secretKey: string,
): Promise<boolean> {
  const response = await fetch(verificationUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret: secretKey, response: token }),
  });
  const result = await response.json<{ success: boolean }>();
  return result.success;
}
