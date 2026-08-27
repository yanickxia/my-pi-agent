import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { Type } from "typebox";

/**
 * greeting — 最小示例 extension。
 * 演示：注册一个 LLM 可调用的工具、一个 slash 命令、订阅会话启动事件。
 *
 * 用 `pi -e ./extensions/greeting/index.ts` 临时加载测试，
 * 或通过 `pi install .` 安装整个包后由 auto-discovery 自动加载。
 */
export default function (pi: ExtensionAPI) {
  // 1. 会话启动时通知
  pi.on("session_start", async (_event, ctx) => {
    ctx.ui.notify("greeting extension 已加载", "info");
  });

  // 2. 注册一个 LLM 可调用的工具
  pi.registerTool({
    name: "greet",
    label: "Greet",
    description: "向给定名字的人打招呼。",
    parameters: Type.Object({
      name: Type.String({ description: "要打招呼的名字" }),
    }),
    async execute(_toolCallId, params, _signal, _onUpdate, _ctx) {
      return {
        content: [{ type: "text", text: `Hello, ${params.name}!` }],
        details: {},
      };
    },
  });

  // 3. 注册一个 slash 命令
  pi.registerCommand("hello", {
    description: "在终端打印一句问候",
    handler: async (args, ctx) => {
      ctx.ui.notify(`Hello ${args || "world"}!`, "info");
    },
  });
}
