export const REPO = "https://github.com/wheelshed/ui";
export const SITE = "https://wheelshed.github.io/ui/";
const version = "0.2.0";
export const RELEASE = `${REPO}/releases/tag/v${version}`;
export const PACKAGE_SPEC = `${REPO}/releases/download/v${version}/wheelshed-ui-${version}.tgz`;

export const projectPath = (id: string, locale: "en" | "zh", local: boolean) =>
  `projects/${locale}/${local ? "source" : "package"}/wheelshed-${id}.zip`;

export const homeHref = new URL(SITE).pathname;
export const catalogHref = `${homeHref}components/`;
export const benchHref = `${homeHref}bench/`;
export const drawingHref = `${benchHref}?tool=drawing`;
export const absoluteHref = (href: string) => new URL(href, SITE).href;
