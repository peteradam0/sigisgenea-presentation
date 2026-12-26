import { getCollection, getEntry, type CollectionEntry } from "astro:content";
import type { Language } from "./i18n/languages.ts";
import type { PageId } from "./i18n/routes.ts";

const minimumReviewsToShow = 2;

export async function getPage(
  language: Language,
  pageId: PageId,
): Promise<CollectionEntry<"pages">> {
  const id = `${language}/${pageId}`;
  const page = await getEntry("pages", id);
  if (!page) throw new Error(`Missing page text: src/content/pages/${id}.md`);
  return page;
}

export async function getQuestions(language: Language) {
  const entry = await getEntry("questions", language);
  if (!entry)
    throw new Error(
      `Missing questions: src/content/questions/${language}.json`,
    );
  return entry.data;
}

export async function getTowns() {
  const towns = await getCollection("towns");
  return towns
    .map(({ data }) => data)
    .sort((first, second) => first.position - second.position);
}

/** Empty until there are enough reviews for the section to be worth showing. */
export async function getPublishedReviews() {
  const reviews = await getCollection("reviews");
  return reviews.length < minimumReviewsToShow
    ? []
    : reviews.map(({ data }) => data);
}
