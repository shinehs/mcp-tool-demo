"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// src/index.ts
const mcp_1 = require("@modelcontextprotocol/sdk/server/mcp");
const stdio_1 = require("@modelcontextprotocol/sdk/server/stdio");
const zod_1 = require("zod");
// 创建 MCP 服务器实例
const server = new mcp_1.McpServer({
    name: "my-mcp-tool",
    description: "A simple MCP tool for demonstration",
    version: "1.0.0"
});
// 注册一个工具（Tool）
server.tool("add", {
    a: zod_1.z.number(),
    b: zod_1.z.number()
}, async (params) => {
    const { a, b } = params;
    return {
        content: [
            { type: "text", text: `Result: ${a + b}` }
        ]
    };
});
// 启动 MCP 服务器，使用 stdio 作为传输层
const transport = new stdio_1.StdioServerTransport();
server.listen(transport);
