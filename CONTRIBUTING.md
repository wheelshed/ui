# 贡献指南

需要 Node.js 22.13+ 与 pnpm 12。

```sh
pnpm install           # 安装依赖
pnpm dev               # 本地开发文档站
pnpm build:registry    # 生成注册表与 llms.txt
pnpm lint              # Biome 检查
pnpm typecheck         # 类型检查
pnpm test              # 单元测试
pnpm build             # 构建组件包与文档站
pnpm check:package     # 校验发布包与示例项目
pnpm test:e2e          # Playwright 端到端与无障碍检查
```

## 提交流程

1. 新增或修改组件时，同步更新 `catalog.ts`、`reference.ts` 与 `examples/`。
2. 沿用 `tokens.css` 变量与中文排版规范，不在中文标题上使用负字距。
3. 提交前通过 `pnpm check`。
