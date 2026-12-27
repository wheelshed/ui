# Contributing to Wheel Shed UI

## Run the site

Use Node.js 22.13 or newer and the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm build:registry
pnpm dev
```

Open the local Vite URL with the `/ui/` prefix. The dev server watches component sources. Production builds consume the package entry points.

## Change a component

1. Work in `packages/ui/src/components`. Preserve Base UI props, refs, accessible names and keyboard behavior. Prefer shared tokens in `packages/ui/src/styles` over component-specific colors.
2. For a new component, export it from `packages/ui/src/index.ts` and add a subpath in `packages/ui/package.json`. Register its description in `apps/docs/src/docs/catalog.ts` and its key props in `reference.ts`.
3. Add a runnable example to `apps/docs/src/examples/<slug>.tsx`. Import from `@wheelshed/ui/<slug>`. Use `{ zh = false } = {}` for bilingual examples and plain `zh ? … : …` expressions. Each copyable snippet is built from that file. Register additional examples in `EXAMPLES` in `apps/docs/src/docs/registry.ts`.
4. Add a regression test for interactions or markup you changed. Include loading, disabled and error states where applicable.
5. Run `pnpm build:registry` and commit the resulting files in `apps/docs/public` and `apps/docs/src/generated` alongside the implementation.

## Add a block

Keep each block self-contained under `apps/docs/src/blocks`. Use a default export with an optional props object. Put the docs-only `zh` flag last so it can be removed from the localized source. Register the block and a usage example in `apps/docs/src/docs/blocks.ts`. The registry generator reads UI imports from the source and publishes separate English and Chinese items. Cover the user workflow in `e2e/blocks.spec.ts`, including the content of any downloads.

## Verify a change

```sh
pnpm exec playwright install chromium
pnpm check
```

The check regenerates the registry, lints, type-checks, runs Vitest, builds the package and site, verifies the npm file list and compiles every localized example against both distributions. It also opens every starter ZIP, compares the example with the displayed source and checks each imported dependency. Vite generates the archives in `apps/docs/dist/projects` during builds and serves them on demand in development. Playwright then exercises the production site, including keyboard paths, mobile navigation and accessibility checks. On macOS it uses Chrome when installed.

## Documentation URLs and previews

The Vite build emits a static entry point for each route, a sitemap and English and Chinese component references under `dist/docs/components/<slug>/`. Keep public paths in `apps/docs/src/docs/registry.ts` and `pages.ts`. Legacy hash links still resolve, including `?section=` links.

Run `pnpm build:previews` after `pnpm build` to regenerate page-specific social cards from the production site. The full check does this automatically. Adjust the captured state in `apps/docs/scripts/previews.ts` when changing a popup demo.

For a visual change, include screenshots at desktop and phone widths. For a bug, include the smallest example that reproduces it and the browser or framework version. Please check keyboard focus and dark mode as well as the default appearance.
