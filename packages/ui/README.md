# Wheel Shed UI (`@wheelshed/ui`)

Industrial precision & Swiss technical drafting React component library built on **`@base-ui/react@1.10.0`** and **Tailwind CSS v4**.

- **40 Base UI Primitives + 3 Drafting Primitives** (`DraftingCanvas`, `RulerFrame`, `StatusDot`)
- **Dual Distribution**: Installable npm package (`@wheelshed/ui`) + `shadcn`-compatible source registry (`public/r/*.json`)
- **AI-First**: Ships generated `llms.txt` and `SKILL.md` documenting Base UI's `render` prop protocol
- **Cloudflare Ready**: Pure static Vite docs showcase with `apps/docs/wrangler.jsonc` for Cloudflare Workers Static Assets

## Development

```bash
pnpm install
pnpm build:registry
pnpm dev
```

## Build & Verify

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## Deploy Docs & Registry to Cloudflare

```bash
pnpm build:registry && pnpm build
cd apps/docs && cf deploy
```
