import type { Language } from "./languages.ts";
import { pathFor, type PageId } from "./routes.ts";

// The review copy on GitHub Pages lives in a subfolder; the real site does not.
const baseFolder = import.meta.env.BASE_URL.replace(/\/$/, "");

/** The address to use in links. `pathFor` gives the address on the real site. */
export function linkTo(language: Language, pageId: PageId): string {
  return baseFolder + pathFor(language, pageId);
}
