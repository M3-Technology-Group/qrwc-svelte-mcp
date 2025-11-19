import { makeRequest } from "./qrwc-common.js";
import { coreConnection } from "../index.js";
import { z } from "zod";
export function registerListComponentsTool(server) {
    server.registerTool("get_components", {
        title: "Get Components",
        description: "Get a list of components that are currently available on a q-sys core.",
        inputSchema: {},
        outputSchema: z.object({
            success: z.boolean(),
            error: z.string().optional(),
            data: z.array(z.object({
                name: z.string(),
                controlCount: z.number(),
            })),
        }),
    }, async () => {
        const res = await listComponents(coreConnection);
        return {
            content: [
                {
                    type: "text",
                    text: res.textData ?? "No data",
                },
            ],
            structuredContent: {
                success: res.success,
                error: res.error,
                data: res.data,
            },
        };
    });
}
export async function listComponents(coreConnection) {
    return await makeRequest((qrwc) => {
        return {
            textData: formatComponents(qrwc.components),
            data: formatStructuredComponents(qrwc.components),
        };
    }, coreConnection);
}
function formatComponents(components) {
    let outString = "Here is a list of components that are currently available on the core:";
    for (const [name, component] of Object.entries(components)) {
        if (component) {
            outString += `\n### **${name}**`;
            outString += `\n   - Name: ${component.name}`;
            outString += `\n   - Control Count: ${Object.keys(component.controls).length}`;
        }
    }
    return outString;
}
function formatStructuredComponents(components) {
    const response = [];
    for (const [name, component] of Object.entries(components)) {
        if (component) {
            response.push({
                name,
                controlCount: Object.keys(component.controls).length,
            });
        }
    }
    return response;
}
