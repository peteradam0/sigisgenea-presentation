export const languages = {
  en: { name: "English", direction: "ltr" },
  ro: { name: "Română", direction: "ltr" },
  hu: { name: "Magyar", direction: "ltr" },
  he: { name: "עברית", direction: "rtl" },
} as const;

export type Language = keyof typeof languages;

export const defaultLanguage: Language = "en";
export const languageCodes = Object.keys(languages) as Language[];
