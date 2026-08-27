---
name: example
description: A minimal example skill showing the SKILL.md structure. Use as a template when adding new domain capabilities to this package.
---

# Example Skill

这是一个占位 skill，演示 `SKILL.md` 的最小结构，可当作新增 skill 的模板。

## 何时使用

当需要添加新的领域能力 / 工作流时，复制本目录、改写 frontmatter 的 `name` 与 `description`，并在正文中给出具体指令。

## 指令

- `name`：小写字母 / 数字 / 连字符，1–64 字符，无前后或连续连字符。
- `description`：写清楚这个 skill 做什么、何时该用它——agent 靠它决定是否加载。
- 正文可用相对路径引用同目录下的脚本与参考文档（如 `./scripts/run.sh`、`./references/api.md`）。
