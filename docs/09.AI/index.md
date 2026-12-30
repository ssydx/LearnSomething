# 概览

```shell
Claude # Anthropic
Copilot # Microsoft
Cursor # SpaceX
Codex # OpenAI

Qoder # Alibaba
CodeGeeX # 智谱
Trae # Bytedance
DeepSeek TUI # Deepseek
Kimi Code # Kimi
CodeBuddy Code # Tencent
Qwen Code # Alibaba

@modelcontextprotocol/inspector
@modelcontextprotocol/hono

@hono/mcp

pnpx @modelcontextprotocol/inspector@latest --server-url http://localhost:3000/mcp --transport http
```



```shell
import { Hono } from "hono";
import { McpServer } from "@modelcontextprotocol/server";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/server";
import { z } from "zod";

const app = new Hono();

// 创建 MCP Server 并注册工具
function createServer() {
  const server = new McpServer({ name: "my-server", version: "1.0.0" });

  server.registerTool(
    "add",
    {
      title: "Addition Tool",
      description: "Add two numbers together",
      inputSchema: { a: z.number(), b: z.number() },
    },
    ({ a, b }) => ({
      content: [{ type: "text", text: String(a + b) }],
    })
  );

  return server;
}

// 无状态模式：每个请求创建独立的 server + transport
app.post("/mcp", async (c) => {
  const server = createServer();
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined, // 无状态，不生成 session ID
  });

  await server.connect(transport);
  return transport.handleRequest(c.req.raw);
});

// 无状态模式下拒绝 GET/DELETE，避免挂起空闲 SSE 流
app.on(["GET", "DELETE"], "/mcp", (c) =>
  c.json(
    {
      jsonrpc: "2.0",
      error: { code: -32000, message: "Method not allowed." },
      id: null,
    },
    405,
    { Allow: "POST" }
  )
);

export default app;
```

