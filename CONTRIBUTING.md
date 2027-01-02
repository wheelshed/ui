# 贡献指南

感谢关注 Wheel Shed UI。本仓库为纯中文维护，包含 `@wheelshed/ui` 组件包与 `apps/docs` 文档站。

## 环境要求

- Node.js 22.13 或更高版本
- pnpm 12

## 常用命令

```sh
pnpm install           # 安装依赖
pnpm dev               # 启动文档站本地开发
pnpm build:registry    # 重新生成 shadcn 注册表与 llms.txt
pnpm lint              # Biome 代码检查
pnpm typecheck         # TypeScript 类型检查
pnpm test              # 运行单元测试
pnpm build             # 构建组件包与文档站
pnpm check:package     # 校验发布包、注册表与示例项目 ZIP
pnpm test:e2e          # 运行 Playwright 端到端与无障碍检查
```

## 提交流程

1. 新增或修改组件时，同步更新 `apps/docs/src/docs/catalog.ts`、`apps/docs/src/docs/reference.ts` 与 `apps/docs/src/examples/`。
2. 遵循精密工业极简风格与中文排版规范：使用 `tokens.css` 变量、西文字体优先栈，不要在中文标题上使用负字距。
3. 提交前确保 `pnpm check` 全部通过。
