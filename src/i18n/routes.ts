import type { Language } from "./languages.ts";

export const servicePageIds = [
  "jewish-genealogy",
  "church-records",
  "family-graves",
  "probate",
] as const;

/** The last part of each address. Hebrew uses Latin letters because Hebrew ones turn into long codes when a link is copied. */
const slugs = {
  services: {
    en: "services",
    ro: "servicii",
    hu: "szolgaltatasok",
    he: "services",
  },
  "jewish-genealogy": {
    en: "jewish-genealogy",
    ro: "genealogie-evreiasca",
    hu: "zsido-csaladfakutatas",
    he: "jewish-genealogy",
  },
  "church-records": {
    en: "church-records",
    ro: "registre-bisericesti",
    hu: "egyhazi-anyakonyvek",
    he: "church-records",
  },
  "family-graves": {
    en: "family-graves",
    ro: "gasirea-mormintelor",
    hu: "sirok-felkutatasa",
    he: "family-graves",
  },
  probate: {
    en: "probate-genealogy",
    ro: "genealogie-succesorala",
    hu: "hagyateki-kutatas",
    he: "probate-genealogy",
  },
  "how-it-works": {
    en: "how-it-works",
    ro: "cum-lucrez",
    hu: "hogyan-dolgozom",
    he: "how-it-works",
  },
  about: { en: "about", ro: "despre", hu: "rolam", he: "about" },
  faq: { en: "faq", ro: "intrebari", hu: "gyakori-kerdesek", he: "faq" },
  contact: { en: "contact", ro: "contact", hu: "kapcsolat", he: "contact" },
  review: {
    en: "write-a-review",
    ro: "scrie-o-parere",
    hu: "velemeny",
    he: "write-a-review",
  },
  privacy: {
    en: "privacy",
    ro: "confidentialitate",
    hu: "adatvedelem",
    he: "privacy",
  },
} as const satisfies Record<string, Record<Language, string>>;

export type ServicePageId = (typeof servicePageIds)[number];
export type InnerPageId = keyof typeof slugs;
export type PageId = InnerPageId | "home";

export const innerPageIds = Object.keys(slugs) as InnerPageId[];

export const menuPageIds = [
  "home",
  "services",
  "how-it-works",
  "about",
  "faq",
  "contact",
] as const satisfies PageId[];

export function slugFor(language: Language, pageId: InnerPageId): string {
  return slugs[pageId][language];
}

export function pathFor(language: Language, pageId: PageId): string {
  return pageId === "home"
    ? `/${language}/`
    : `/${language}/${slugFor(language, pageId)}/`;
}
