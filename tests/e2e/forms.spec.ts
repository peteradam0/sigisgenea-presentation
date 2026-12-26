import { expect, test, type Page } from "@playwright/test";

const emailField = (page: Page) => page.getByLabel("Your email address");
const sendButton = (page: Page) => page.getByRole("button", { name: "Send" });

test("a family can send an enquiry with only an email address", async ({
  page,
}) => {
  await page.goto("/en/contact/");
  await emailField(page).fill("visitor@example.com");
  await sendButton(page).click();
  await expect(page.getByText("Your message has arrived")).toBeVisible();
  await expect(page.locator("form")).toBeHidden();
});

test("a law firm can send a probate enquiry", async ({ page }) => {
  await page.goto("/en/probate-genealogy/");
  await page.getByLabel("Your name").fill("Invented Lawyer");
  await page.getByLabel("Law firm or company").fill("Invented Firm");
  await emailField(page).fill("lawyer@example.com");
  await sendButton(page).click();
  await expect(page.getByText("Your enquiry has arrived")).toBeVisible();
});

test("a client can send a review", async ({ page }) => {
  await page.goto("/en/write-a-review/");
  await page
    .getByLabel("What were you looking for")
    .fill("An invented review for testing.");
  await page.getByLabel("Which service").selectOption("Jewish genealogy");
  await emailField(page).fill("client@example.com");
  await page.getByLabel("You may publish").check();
  await sendButton(page).click();
  await expect(page.getByText("Your review has arrived")).toBeVisible();
});

test("a mistake is explained beside the field and nothing typed is lost", async ({
  page,
}) => {
  await page.goto("/hu/kapcsolat/");
  await page.getByLabel("A neve").fill("Kitalált Magdolna");
  await page.getByLabel("Az Ön e-mail-címe").fill("hibás");
  await page.getByRole("button", { name: "Küldés" }).click();
  await expect(page.getByText("Ellenőrizze az e-mail-címet")).toBeVisible();
  await expect(page.getByLabel("Az Ön e-mail-címe")).toBeFocused();
  await expect(page.getByLabel("A neve")).toHaveValue("Kitalált Magdolna");
});

test("a message that cannot be delivered is never reported as sent", async ({
  page,
}) => {
  await page.route("**/api/enquiry", (route) => route.fulfill({ status: 502 }));
  await page.goto("/en/contact/");
  await page.getByLabel("Their name").fill("Invented Name");
  await emailField(page).fill("visitor@example.com");
  await sendButton(page).click();
  await expect(page.getByText("Your message was not sent")).toBeVisible();
  await expect(page.getByText("Your message has arrived")).toBeHidden();
  await expect(page.getByLabel("Their name")).toHaveValue("Invented Name");
  await expect(sendButton(page)).toBeEnabled();
});

test("the spam check is loaded only when someone uses a form", async ({
  page,
}) => {
  const outsideRequests: string[] = [];
  page.on("request", (request) => {
    if (!request.url().startsWith("http://localhost"))
      outsideRequests.push(request.url());
  });
  await page.goto("/en/");
  await page.waitForLoadState("networkidle");
  expect(outsideRequests).toEqual([]);
});

test("the server refuses incomplete and unexpected messages", async ({
  request,
}) => {
  const submission = {
    language: "en",
    page: "/en/contact/",
    spamCheckToken: "token",
    values: {},
  };
  const statusOf = async (path: string, data: unknown) =>
    (await request.post(path, { data })).status();

  expect(await statusOf("/api/enquiry", {})).toBe(400);
  expect(await statusOf("/api/enquiry", submission)).toBe(422);
  expect(await statusOf("/api/enquiry", "x".repeat(50_000))).toBe(413);
  expect((await request.get("/api/enquiry")).status()).toBe(405);
  expect(await statusOf("/api/unknown", submission)).not.toBe(204);
});

test("form events are recorded without anything the visitor typed", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const recorded: unknown[][] = [];
    Object.assign(window, {
      recorded,
      umami: { track: (...details: unknown[]) => recorded.push(details) },
    });
  });
  await page.goto("/en/contact/");
  await emailField(page).fill("visitor@example.com");
  await sendButton(page).click();
  await expect(page.getByText("Your message has arrived")).toBeVisible();
  expect(await page.evaluate(() => Reflect.get(window, "recorded"))).toEqual([
    ["enquiry-start"],
    ["enquiry-sent"],
  ]);
});
