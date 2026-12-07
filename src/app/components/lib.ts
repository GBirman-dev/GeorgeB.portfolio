import { cases, type Case } from "../../content/cases";
import { imageMeta, thumbSize } from "../../content/caseExtras";

export const EMAIL = "birmangeorgi@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/george-birman/";
export const CV = "/Resume-Georgi-Birman.pdf";

export const routeFor = (c: Case) => `/project/${c.slug === "raw-idea" ? "rawidea" : c.slug}`;
export const findCase = (slug?: string) =>
  cases.find((c) => c.slug === slug || (slug === "rawidea" && c.slug === "raw-idea"));

export function view(c: Case) {
  const thumb = c.thumbnail;
  return {
    ...c,
    thumb,
    thumbSize: thumbSize[thumb],
    metric: c.result ?? c.outcome.split(";")[0].trim(),
    imgs: c.images.map((src) => ({ src, ...(imageMeta[src] ?? { w: 1600, h: 1000, alt: c.title }) })),
  };
}
export type CaseView = ReturnType<typeof view>;
