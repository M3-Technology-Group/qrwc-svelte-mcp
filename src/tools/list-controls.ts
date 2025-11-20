/**
 * This module provides functionality to list and retrieve controls
 * from a Q-SYS core system. It includes MCP tool registration and
 * formatting utilities for both human-readable and structured output.
 */

import { Component, Control, Qrwc } from "@q-sys/qrwc";
import { CoreConnection } from "../interfaces/core-connection.js";
import { RequestResponse } from "../interfaces/request-response.js";
import { makeRequest } from "./qrwc-common.js";
import { coreConnection } from "../index.js";
import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";


export function registerListControlsTool(server: McpServer) {
    server.registerTool(
        "get_controls",
        {
            title: "Get Controls",
            description: "Get all controls on a Component, including the type and read/write direction of the control.",
            inputSchema: z.object({
                componentName: z.string().describe("The name of the component to list controls for. use the get_components tool to get a list of component names."),
            }),
            outputSchema: z.object({
                success: z.boolean(),
                error: z.string().optional(),
                data: z.array(z.object({
                    name: z.string(),
                    type: z.string(),
                    direction: z.string(),
                })),
            }),
        },
        async (input) => {
            const controls = await listControls(coreConnection, input.componentName);
            return {
                content: [
                    {
                        type: "text",
                        text: controls.textData ?? "No data",
                    },
                ],
                structuredContent: {
                    success: controls.success,
                    error: controls.error,
                    data: controls.data,
                },
            };
        }
    );
}
type ListControlsResponse = {
    name: string;
    type: string;
    direction: string;
}[];


export async function listControls(coreConnection: CoreConnection, componentName: string) {
    return await makeRequest<ListControlsResponse>((qrwc) => {
        if(!Object.keys(qrwc.components).includes(componentName)) {
            return {
                success: false,
                error: `Component ${componentName} is does not exist in the Q-SYS design.`,
                textData: "",
            };
        }
        const component = qrwc.components[componentName]!;
        const controls = Object.keys(component.controls).map(controlName => component.controls[controlName]!);
        
        const response: ListControlsResponse = controls.map(control => ({
            name: control.name,
            type: control.state.Type,
            direction: control.state.Direction,
        }));
        return {
            success: true, 
            data: response,
            textData: formatControls(response),
        };
    },coreConnection);

}


function formatControls(controls: ListControlsResponse): string {
    let outString = "Here is a list of controls that are currently available on the component:";
    for(const control of controls) {
        outString += `\n### **${control.name}**`;
        outString += `\n   - Type: ${control.type}`;
        outString += `\n   - Direction: ${control.direction}`;
    }
    return outString;
}