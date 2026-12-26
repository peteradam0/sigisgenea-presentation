import { expect, test } from "@playwright/test";

const screens = [
  { width: 1280, height: 800 },
  { width: 390, height: 844 },
];

for (const viewport of screens) {
  test(`the home page says what it offers without scrolling at ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/en/");
    await expect(page.locator("h1")).toBeInViewport({ ratio: 1 });
    await expect(
      page.getByText("Jewish genealogy, family history and heir research"),
    ).toBeInViewport({ ratio: 1 });
    await expect(
      page.getByRole("link", { name: "Start with a name" }),
    ).toBeInViewport({ ratio: 1 });
  });
}

for (const viewport of [...screens, { width: 900, height: 800 }]) {
  test(`the menu stays at the top of the home page at ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/en/");
    const header = await page.locator("header").boundingBox();
    expect(header?.y).toBe(0);
    expect(header?.height).toBeLessThan(viewport.height * 0.15);
  });
}

test("words and links do not run together", async ({ page }) => {
  await page.goto("/en/contact/");
  await expect(page.locator("main")).toContainText(/write to\s+\S+@/);
  await expect(page.locator("main")).toContainText("email address (required)");
});

test("the collage is loaded and shown", async ({ page }) => {
  await page.goto("/en/");
  const collage = page.locator(".opening-picture");
  await expect(collage).toBeVisible();
  await expect
    .poll(() =>
      collage.evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);
});

test("the bare address opens the English site", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL("/en/");
});

test("the language menu keeps the visitor on the same page", async ({
  page,
}) => {
  await page.goto("/en/probate-genealogy/");
  await page.getByRole("link", { name: "Magyar", exact: true }).click();
  await expect(page).toHaveURL("/hu/hagyateki-kutatas/");
});

test("a past client finds the review page from the bottom of any page", async ({
  page,
}) => {
  await page.goto("/hu/rolam/");
  await page
    .getByRole("contentinfo")
    .getByRole("link", { name: "Írjon véleményt" })
    .click();
  await expect(page).toHaveURL("/hu/velemeny/");
});

test("the menu opens on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en/");
  await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL("/en/about/");
});

test("a page that does not exist answers in the visitor's language", async ({
  page,
}) => {
  const response = await page.goto("/ro/nu-exista/");
  expect(response?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("Pagina nu a fost găsită");
});

test("no page mentions a price", async ({ request }) => {
  for (const path of [
    "/en/",
    "/en/how-it-works/",
    "/en/faq/",
    "/en/services/",
  ]) {
    const html = await (await request.get(path)).text();
    expect(html).not.toMatch(/€|\bEUR\b|\$\d/);
  }
});

test("previews are hidden from search engines", async ({ page }) => {
  await page.goto("/en/");
  await expect(page.locator("meta[name=robots]")).toHaveAttribute(
    "content",
    "noindex",
  );
});

test.describe("a visitor whose browser is in Hebrew", () => {
  test.use({ locale: "he-IL" });

  test("is offered the Hebrew page, not sent there", async ({ page }) => {
    await page.goto("/en/about/");
    await expect(page).toHaveURL("/en/about/");
    await page.getByRole("link", { name: "לקריאה בעברית" }).click();
    await expect(page).toHaveURL("/he/about/");
  });

  test("still sees the button on the first screen", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/en/");
    await expect(page.getByText("הדף הזה זמין גם בעברית.")).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Start with a name" }),
    ).toBeInViewport({ ratio: 1 });
  });

  test("does not see the page jump when the offer appears", async ({
    page,
  }) => {
    await page.goto("/en/about/");
    await expect(page.getByText("הדף הזה זמין גם בעברית.")).toBeVisible();
    const movement = await page.evaluate(
      () =>
        new Promise<number>((resolve) => {
          new PerformanceObserver((list) => {
            const shifts = list.getEntries() as (PerformanceEntry & {
              value: number;
            })[];
            resolve(shifts.reduce((total, { value }) => total + value, 0));
          }).observe({ type: "layout-shift", buffered: true });
          setTimeout(resolve, 500, 0);
        }),
    );
    expect(movement).toBeLessThan(0.1);
  });

  test("is not asked again after saying no", async ({ page }) => {
    await page.goto("/en/");
    await page.getByRole("button", { name: "לא, תודה" }).click();
    await page.goto("/en/about/");
    await expect(page.getByText("הדף הזה זמין גם בעברית.")).toBeHidden();
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the contact page shows an email address instead of the form", async ({
    page,
  }) => {
    await page.goto("/en/contact/");
    await expect(page.locator("form")).toBeHidden();
    await expect(
      page.locator("main").getByRole("link", { name: /@/ }),
    ).toBeVisible();
  });
});
