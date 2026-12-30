import type { Metadata } from "next";

const SITE_NAME = "DPD Framework";

/** Browser tab title: `DPD Framework | {page}`. */
export function pageTitle(page: string): string {
  return `${SITE_NAME} | ${page}`;
}

export function createPageMetadata(
  page: string,
  options?: Omit<Metadata, "title">,
): Metadata {
  return {
    title: pageTitle(page),
    ...options,
  };
}
