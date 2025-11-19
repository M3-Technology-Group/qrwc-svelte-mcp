import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { listComponents } from './tools/list-components.js';
//Get core IP from the cli args
const coreIp = process.argv[2];
if (!coreIp) {
    console.error("Error: Core IP is required");
    process.exit(1);
}
const coreConnection = {
    ip: coreIp,
};
const server = new McpServer({
    name: "qrwc-svelte",
    version: "1.0.0",
});
server.registerTool("get_components", {
    title: "Get Components",
    description: "Get a list of components that are currently available on a q-sys core.",
    outputSchema: { success: z.boolean(), error: z.string().optional(), data: z.string().optional() },
}, async (args, extra) => {
    const res = await listComponents(coreConnection);
    if (res.success) {
        return {
            content: [{
                    type: "text",
                    text: res.data ?? "No data",
                }],
            structuredContent: res,
        };
    }
    else {
        return {
            content: [{
                    type: "text",
                    text: res.error ?? "An unknown error occurred.",
                }],
            structuredContent: res,
        };
    }
});
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Server is running on stdin/stdout");
}
main().catch((error) => {
    console.error("Fatal Error: ", error);
    process.exit(1);
});
