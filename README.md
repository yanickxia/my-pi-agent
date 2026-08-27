# my-pi-agent

A custom [Pi](https://pi.dev) package bundling my personal extensions, skills, prompt templates, and themes.

## 安装

通过 git 安装到 Pi：

```bash
pi install git:github.com/yanickxia/my-pi-agent
```

或本地路径安装（开发时）：

```bash
pi install /absolute/path/to/my-pi-agent
```

临时试用某个 extension 而不安装：

```bash
pi -e ./extensions/greeting/index.ts
```

## 内容

| 目录 | 类型 | 说明 |
| --- | --- | --- |
| `extensions/` | TypeScript Extensions | LLM 可调用的工具、slash 命令、事件拦截 |
| `skills/` | Skills (SKILL.md) | 按需加载的领域能力 / 工作流 |
| `prompts/` | Prompt Templates | 由 `/name` 触发的 markdown 提示模板 |
| `themes/` | Themes (JSON) | 终端配色主题 |

各目录下均含一个最小示例，可作为新增定制内容的模板。

## 定制

修改后，在 pi 会话内用 `/reload` 热加载 extensions/skills/prompts；编辑当前主题文件会自动重新加载。详见 https://pi.dev/docs/latest 。

## License

MIT
