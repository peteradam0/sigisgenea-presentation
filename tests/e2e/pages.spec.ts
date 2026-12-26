import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import {
  languageCodes,
  languages,
  type Language,
} from "../../src/i18n/languages.ts";
import { innerPageIds, pathFor } from "../../src/i18n/routes.ts";

const screenWidths = [320, 390, 768, 1024, 1280, 1920];
const accessibilityRules = ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"];

function pathsIn(language: Language): string[] {
  return (["home", ...innerPageIds] as const).map((pageId) =>
    pathFor(language, pageId),
  );
}

for (const language of languageCodes) {
  test.describe(languages[language].name, () => {
    test.use({ locale: language });

    for (const path of pathsIn(language)) {
      test(`${path} is complete, accessible and fits every screen`, async ({
        page,
      }) => {
        const response = await page.goto(path);
        expect(response?.status()).toBe(200);

        const html = page.locator("html");
        await expect(html).toHaveAttribute("lang", language);
        await expect(html).toHaveAttribute(
          "dir",
          languages[language].direction,
        );
        await expect(page.locator("h1")).toHaveCount(1);
        await expect(page).toHaveTitle(/.+ \| SIGIS Genealogia/);
        await expect(page.locator("meta[name=description]")).toHaveCount(1);
        await expect(page.locator("link[hreflang]")).toHaveCount(
          languageCodes.length + 1,
        );

        for (const width of screenWidths) {
          await page.setViewportSize({ width, height: 800 });
          const overflow = await page.evaluate(
            () =>
              document.documentElement.scrollWidth -
              document.documentElement.clientWidth,
          );
          expect(overflow, `sideways scroll at ${width}px`).toBe(0);
        }

        const { violations } = await new AxeBuilder({ page })
          .withTags(accessibilityRules)
          .analyze();
        expect(violations).toEqual([]);
      });
    }
  });
}

test("titles are different on every page of a language", async ({
  request,
}) => {
  const titles = await Promise.all(
    pathsIn("en").map(async (path) => {
      const html = await (await request.get(path)).text();
      return /<title>(.*?)<\/title>/.exec(html)?.[1];
    }),
  );
  expect(new Set(titles).size).toBe(titles.length);
});

test("every internal link leads to a page", async ({ request }) => {
  const links = new Set<string>();
  for (const path of languageCodes.flatMap(pathsIn)) {
    const html = await (await request.get(path)).text();
    for (const [, link] of html.matchAll(/<a[^>]* href="(\/[^"#]*)/g)) {
      if (link) links.add(link);
    }
  }
  for (const link of links) {
    expect((await request.get(link)).status(), link).toBe(200);
  }
});
