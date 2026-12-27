export const REPO = "https://github.com/wheelshed/ui";
export const SITE = "https://wheelshed.github.io/ui/";
export const RELEASE = `${REPO}/releases/tag/v0.1.0`;
export const PACKAGE_SPEC = `${REPO}/releases/download/v0.1.0/wheelshed-ui-0.1.0.tgz`;

export const projectPath = (id: string, locale: "en" | "zh", local: boolean) =>
  `projects/${locale}/${local ? "source" : "package"}/wheelshed-${id}.zip`;

export const homeHref = new URL(SITE).pathname;
export const catalogHref = `${homeHref}components/`;
export const benchHref = `${homeHref}bench/`;
export const absoluteHref = (href: string) => new URL(href, SITE).href;
