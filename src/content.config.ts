import { defineCollection } from "astro:content";
import { glob, file } from "astro/loaders";
import { z } from "astro/zod";
import { languageCodes } from "./i18n/languages.ts";
import { servicePageIds } from "./i18n/routes.ts";

const contentFolder = "./src/content";

const pages = defineCollection({
  loader: glob({ base: `${contentFolder}/pages`, pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    heading: z.string(),
    intro: z.string().optional(),
    /** Extra lines under this service on the lists of services. */
    listDetails: z.array(z.string()).optional(),
    aboutHeading: z.string().optional(),
    questionsHeading: z.string().optional(),
  }),
});

/** One file per language, holding all its questions in order. */
const questions = defineCollection({
  loader: glob({
    base: `${contentFolder}/questions`,
    pattern: "*.json",
  }),
  schema: z.array(
    z.object({
      question: z.string(),
      answer: z.string(),
      isOnHomePage: z.boolean(),
    }),
  ),
});

const towns = defineCollection({
  loader: file(`${contentFolder}/towns.json`, {
    parser: (text) =>
      (JSON.parse(text) as { name: string }[]).map((town, position) => ({
        id: town.name,
        position,
        ...town,
      })),
  }),
  schema: z.object({
    name: z.string(),
    position: z.number(),
    otherNames: z.array(z.string()),
  }),
});

/** Published only with the client's permission. See 10-content-rules.md. */
const reviews = defineCollection({
  loader: glob({ base: `${contentFolder}/reviews`, pattern: "*.json" }),
  schema: z.object({
    service: z.enum(servicePageIds),
    displayName: z.string().optional(),
    country: z.string().optional(),
    originalLanguage: z.enum(languageCodes),
    text: z.record(z.enum(languageCodes), z.string()),
  }),
});

export const collections = { pages, questions, towns, reviews };
