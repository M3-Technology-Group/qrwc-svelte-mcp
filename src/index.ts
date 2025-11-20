#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CoreConnection } from "./interfaces/core-connection.js";
import { registerListComponentsTool } from "./tools/list-components.js";
import { registerListControlsTool } from "./tools/list-controls.js";
import { registerSetupDoc } from "./resources/setup.js";
import { registerConceptsDoc } from "./resources/core-concepts.js";
import { registerComponentsDoc } from "./resources/components.js";
import { registerButtonExampleDoc } from "./resources/button-examples.js";
import { registerKnobExampleDoc } from "./resources/knob-examples.js";
import { registerTextExampleDoc } from "./resources/text-examples.js";
import { registerQrwcTaskPrompt } from "./prompts/qrwc-task.js";


//Get core IP from the cli args
const coreIp = process.argv[2];
if (!coreIp) {
    console.error("Error: Core IP is required");
    process.exit(1);
}
export const coreConnection: CoreConnection = {
    ip: coreIp,
};

//If the user passes in a --no-svelte flag then we only expose the tools that are not svelte specific.
export const noSvelte = process.argv.includes("--no-svelte");

//Create the server
export const server = new McpServer({
    name: "qrwc-svelte",
    version: "1.0.0",
});

//Register all tools, resources and prompts here.
registerListComponentsTool(server);
registerListControlsTool(server);

//Only provide docs if the user is using qrwc-svelte
if(!noSvelte) {
    registerSetupDoc(server);
    registerConceptsDoc(server);
    registerComponentsDoc(server);
    registerButtonExampleDoc(server);
    registerKnobExampleDoc(server);
    registerTextExampleDoc(server);

    registerQrwcTaskPrompt(server);
}

//ALL tools, resources and prompts should be registered by now - DO NOT ADD ANYTHING ELSE HERE.
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Server is running on stdin/stdout");
}

main().catch((error)=> {
    console.error("Fatal Error: ", error);
    process.exit(1);
});