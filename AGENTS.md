# AGENTS.md — my-pi-agent

本仓库是一个 Pi package，用于定制个人 pi-agent。通过 `pi install git:github.com/yanickxia/my-pi-agent` 安装。

## 目录约定

- `extensions/` — TypeScript extensions（jiti 直接加载 .ts，无需编译）
- `skills/` — `SKILL.md` 形式的领域能力
- `prompts/` — markdown prompt 模板（`/name` 触发）
- `themes/` — JSON 终端主题

## 开发约定

- Extensions 导出 `export default function(pi: ExtensionAPI)`，参数 schema 用 `typebox` 的 `Type.Object`。
- 带运行时依赖的 extension 在其目录下单独放 `package.json` 并 `npm install`，pi 会自动解析 `node_modules/`。
- 不要在 factory 里启动后台资源——推迟到 `session_start`，在 `session_shutdown` 清理。
- Skill 的 `SKILL.md` 必须有 `name` 和 `description`（description 决定 agent 何时加载它，要具体）。

## 本地测试

```bash
pi -e ./extensions/greeting/index.ts   # 临时加载单个 extension
pi install .                            # 本地安装整个包
```

修改后用 `/reload` 热加载。
